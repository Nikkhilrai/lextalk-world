import crypto from "crypto";
import Razorpay from "razorpay";
import { prisma } from "@/lib/prisma";
import { awardeeCartTotalUsd, awardeePassById } from "@/lib/awardee-passes";

/**
 * Turns a paid Razorpay order for Singapore/Malaysia 2027 awardee passes into saved
 * ticket orders. Called by the buyer's browser (verify-payment) and by Razorpay itself
 * (webhook), in any order and possibly at the same time.
 */

export type AwardeeCustomer = { firstName?: string; lastName?: string; email?: string; phone?: string; organization?: string; designation?: string };

const CUSTOMER_KEYS = ["firstName", "lastName", "email", "phone", "organization", "designation"] as const;

/** The buyer's details as Razorpay order notes, so the webhook can work without the browser. */
export function customerToNotes(c: unknown): Record<string, string> {
    const src = (c && typeof c === "object" ? c : {}) as Record<string, unknown>;
    const out: Record<string, string> = {};
    for (const k of CUSTOMER_KEYS) {
        const v = typeof src[k] === "string" ? (src[k] as string).trim() : "";
        // Razorpay allows 256 characters per note.
        if (v) out[k] = v.slice(0, 250);
    }
    return out;
}

export type ConfirmResult =
    | { kind: "not-awardee" }
    | { kind: "mismatch" }
    | { kind: "ok"; ticketNumbers: string[]; sendReceipts: () => Promise<void> };

/** Throws when an order can't be saved, so the caller reports failure and Razorpay retries. */
export async function confirmAwardeePasses(orderId: string, paymentId: string, fallback: AwardeeCustomer = {}): Promise<ConfirmResult> {
    const razorpay = new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID || "rzp_test_placeholder",
        key_secret: process.env.RAZORPAY_KEY_SECRET || "placeholder_secret",
    });
    // Reading the order is safe to repeat, and a brief network failure here shouldn't fail a paid purchase.
    const fetchOrder = () => razorpay.orders.fetch(orderId);
    const pause = () => new Promise(r => setTimeout(r, 400));
    const order = await fetchOrder().catch(() => pause().then(fetchOrder)).catch(() => pause().then(fetchOrder));
    const spec = String(order.notes?.awardeePasses ?? "");
    if (!spec) return { kind: "not-awardee" };

    const items = spec.split(",").filter(Boolean)
        .map(s => {
            const [id, q] = s.split(":");
            const hit = awardeePassById(id);
            return hit ? { ...hit, quantity: Math.min(Math.max(1, Number(q) || 1), 10) } : null;
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

    const paid = Number(order.amount_paid || order.amount);
    const usdTotal = awardeeCartTotalUsd(items.map(i => ({ id: i.pass.id, quantity: i.quantity })));
    if (!items.length || (order.currency === "USD" && paid !== usdTotal * 100)) {
        console.error("[awardee-confirm] order mismatch", { orderId, paid, usdTotal });
        return { kind: "mismatch" };
    }

    const customer: AwardeeCustomer = { ...fallback, ...customerToNotes(order.notes) };
    const buyerName = `${customer.firstName ?? ""} ${customer.lastName ?? ""}`.trim() || "Awardee";
    const buyerEmail = String(customer.email ?? "");
    const base = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const ticketNumbers: string[] = [];
    const receipts: { orderId: string; body: Record<string, unknown> }[] = [];

    for (const [index, { event, pass, quantity }] of items.entries()) {
        // The id comes from the payment, so the database refuses a second copy of the same purchase.
        const id = `${paymentId}_${index}`;
        const findExisting = () => prisma.ticketOrder.findUnique({ where: { id }, select: { ticketNumber: true } });

        const existing = await findExisting();
        if (existing) {
            if (existing.ticketNumber) ticketNumbers.push(existing.ticketNumber);
            continue;
        }

        const ticketType = await prisma.ticketType.findFirst({
            where: { type: pass.tier, conference: { slug: event.slug } },
        });
        if (!ticketType) throw new Error(`no ticket type ${pass.tier} for ${event.slug}`);

        const amount = pass.priceUsd * quantity;
        const ticketNumber = `${event.ticketPrefix}-LTW-2027-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
        // The PDF is built on demand by the download route from the saved order.
        const ticketPdfUrl = `/api/tickets/${ticketNumber}/download`;
        try {
            await prisma.ticketOrder.create({
                data: {
                    id,
                    ticketTypeId: ticketType.id,
                    buyerName,
                    buyerEmail,
                    buyerPhone: customer.phone || null,
                    quantity,
                    totalAmount: amount,
                    currency: "USD",
                    status: "paid",
                    paymentId,
                    ticketNumber,
                    ticketPdfUrl,
                    notes: [
                        `Organization: ${customer.organization || "N/A"}`,
                        `Designation: ${customer.designation || "N/A"}`,
                        order.currency === "INR" ? `Paid in INR: ₹${(paid / 100).toLocaleString("en-IN")}` : null,
                    ].filter(Boolean).join("\n"),
                },
            });
        } catch (err) {
            // P2002: the other confirmation saved it first, and will send the email.
            const saved = (err as { code?: string })?.code === "P2002" ? await findExisting() : null;
            if (!saved) throw err;
            if (saved.ticketNumber) ticketNumbers.push(saved.ticketNumber);
            continue;
        }
        ticketNumbers.push(ticketNumber);
        receipts.push({
            orderId: id,
            body: {
                ticketNumber, ticketPdfUrl, buyerName, buyerEmail,
                organization: customer.organization, designation: customer.designation,
                passType: `${pass.name} (Awardee)`, amount, currency: "USD",
                paymentId, orderDate: new Date().toISOString(),
                awardeeEventSlug: event.slug,
            },
        });

        // Bookkeeping only: the order is already safe.
        await Promise.allSettled([
            prisma.ticketType.update({ where: { id: ticketType.id }, data: { soldCount: { increment: quantity } } }),
            prisma.notification.create({
                data: {
                    type: "TICKET_PURCHASE",
                    message: `Awardee pass paid: ${buyerName} (${customer.organization || "N/A"}) — ${pass.name} · $${amount.toLocaleString("en-US")} · ${event.label}`,
                    referenceId: id,
                    link: "/admin/awardee-orders",
                },
            }),
            prisma.checkoutLead.updateMany({
                where: { email: buyerEmail, conferenceSlug: event.slug, status: "initiated" },
                data: { status: "paid" },
            }),
        ]);
    }

    const sendReceipts = async () => {
        for (const { orderId: referenceId, body } of receipts) {
            const res = await fetch(`${base}/api/tickets/email-receipt`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            }).catch(err => { console.error("[awardee-confirm] receipt email error:", err); return null; });
            if (res?.ok) continue;
            await prisma.notification.create({
                data: {
                    type: "TICKET_PURCHASE",
                    message: `Confirmation email NOT sent to ${buyerName} (${buyerEmail || "no email"}), ticket ${body.ticketNumber}. Please send the pass by hand.`,
                    referenceId,
                    link: "/admin/awardee-orders",
                },
            }).catch(() => {});
        }
    };

    return { kind: "ok", ticketNumbers, sendReceipts };
}
