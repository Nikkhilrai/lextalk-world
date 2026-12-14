import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { awardeeCartTotalUsd, awardeePassById, cartTouchesAwardeeEvents } from "@/lib/awardee-passes";

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || "rzp_test_placeholder",
    key_secret: process.env.RAZORPAY_KEY_SECRET || "placeholder_secret",
});

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            customerDetails,
            cartItems,
        } = body;

        // Verify payment signature
        const generatedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "placeholder_secret")
            .update(`${razorpay_order_id}|${razorpay_payment_id}`)
            .digest("hex");

        if (generatedSignature !== razorpay_signature) {
            return NextResponse.json(
                { error: "Invalid payment signature" },
                { status: 400 }
            );
        }

        // Singapore and Malaysia 2027 awardee passes: rebuild the purchase from the
        // Razorpay order itself, so the pass and amount can't be changed in the browser.
        if (cartTouchesAwardeeEvents(cartItems)) {
            return await confirmAwardeePasses(razorpay_order_id, razorpay_payment_id, customerDetails);
        }

        // Payment verified successfully
        // Map cart item IDs to ticket type mapping
        const ticketTypeMap: Record<string, string> = {
            "standard-pass-dubai-2026": "standard",
            "premium-pass-dubai-2026": "premium",
            "exclusive-pass-dubai-2026": "exclusive",
            // Mumbai passes
            "standard-pass-mumbai-2026": "standard",
            "premium-pass-mumbai-2026": "premium",
            "exclusive-pass-mumbai-2026": "exclusive",
            // Bangalore passes
            "standard-physical-pass-bangalore-2026": "standard-physical",
            "premium-physical-pass-bangalore-2026": "premium-physical",
            "exclusive-physical-pass-bangalore-2026": "exclusive-physical",
            "virtual-pass-bangalore-2026": "virtual",
        };

        const ticketNumbers: string[] = [];

        // Save each ticket order to database and generate tickets
        try {
            for (const item of cartItems) {
                const ticketTypeSlug = ticketTypeMap[item.id];
                if (!ticketTypeSlug) continue;

                const isBangalore = item.id.includes("bangalore");
                const isMumbai = item.id.includes("mumbai");
                const conferenceSlug = isBangalore ? "bangalore-2026" : isMumbai ? "mumbai-2026" : "dubai-2026";

                // Fetch ticket type ID from database
                const ticketTypeRes = await fetch(
                    `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/tickets/get-type?slug=${conferenceSlug}&type=${ticketTypeSlug}`
                );
                if (!ticketTypeRes.ok) {
                    console.error("Failed to fetch ticket type ID");
                    continue;
                }
                const { ticketTypeId } = await ticketTypeRes.json();

                // Create ticket order
                const orderRes = await fetch(
                    `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/tickets/create-order`,
                    {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            ticketTypeId,
                            buyerName: `${customerDetails.firstName} ${customerDetails.lastName}`,
                            buyerEmail: customerDetails.email,
                            buyerPhone: customerDetails.phone,
                            buyerOrganization: customerDetails.organization,
                            buyerDesignation: customerDetails.designation,
                            quantity: item.quantity,
                            totalAmount: item.price * item.quantity,
                            currency: isBangalore ? "INR" : "USD",
                            paymentId: razorpay_payment_id,
                        }),
                    }
                );

                if (!orderRes.ok) {
                    console.error("Failed to create order");
                    continue;
                }

                const { order: createdOrder } = await orderRes.json();
                const eventPrefix = isBangalore ? "BNG" : isMumbai ? "MUM" : "DXB";
                const ticketNumber = createdOrder.ticketNumber || `${eventPrefix}-${createdOrder.orderNumber || createdOrder.id}`;
                ticketNumbers.push(ticketNumber);

                let ticketUrl = null;

                // Generate PDF ticket only for non-Bangalore orders
                if (!isBangalore) {
                    const conferenceDetails = isMumbai
                        ? { name: "Mumbai 2026", location: "Radisson Blu Mumbai International Airport", year: 2026 }
                        : { name: "Dubai 2026", location: "Dubai, UAE", year: 2026 };

                    const ticketRes = await fetch(
                        `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/tickets/generate-ticket`,
                        {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                                orderId: createdOrder.id,
                                buyerName: `${customerDetails.firstName} ${customerDetails.lastName}`,
                                buyerEmail: customerDetails.email,
                                organization: customerDetails.organization,
                                designation: customerDetails.designation,
                                passType: item.name,
                                amount: item.price * item.quantity,
                                conferenceDetails,
                            }),
                        }
                    );

                    if (ticketRes.ok) {
                        const result = await ticketRes.json();
                        ticketUrl = result.ticketUrl;
                    }
                }

                // Send email receipt
                try {
                    await fetch(
                        `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/tickets/email-receipt`,
                        {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                                ticketNumber,
                                ticketPdfUrl: ticketUrl,
                                buyerName: `${customerDetails.firstName} ${customerDetails.lastName}`,
                                buyerEmail: customerDetails.email,
                                organization: customerDetails.organization,
                                designation: customerDetails.designation,
                                passType: item.name,
                                amount: item.price * item.quantity,
                                currency: isBangalore ? "INR" : "USD",
                                paymentId: razorpay_payment_id,
                                orderDate: new Date().toISOString(),
                                isBangalore,
                                isMumbai,
                            }),
                        }
                    );
                } catch (emailErr) {
                    console.error("Email send error:", emailErr);
                }
            }
        } catch (err) {
            console.error("Error saving ticket orders:", err);
        }

        return NextResponse.json({
            success: true,
            ticketNumbers,
        });
    } catch (error) {
        console.error("Error verifying payment:", error);
        return NextResponse.json(
            { error: "Failed to verify payment" },
            { status: 500 }
        );
    }
}

type Customer = { firstName?: string; lastName?: string; email?: string; phone?: string; organization?: string; designation?: string };

async function confirmAwardeePasses(orderId: string, paymentId: string, customer: Customer) {
    const order = await razorpay.orders.fetch(orderId);
    const items = String(order.notes?.awardeePasses ?? "")
        .split(",").filter(Boolean)
        .map(spec => {
            const [id, q] = spec.split(":");
            const hit = awardeePassById(id);
            return hit ? { ...hit, quantity: Math.min(Math.max(1, Number(q) || 1), 10) } : null;
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

    const paid = Number(order.amount_paid || order.amount);
    const usdTotal = awardeeCartTotalUsd(items.map(i => ({ id: i.pass.id, quantity: i.quantity })));
    if (!items.length || (order.currency === "USD" && paid !== usdTotal * 100)) {
        console.error("[verify-payment] awardee order mismatch", { orderId, paid, usdTotal });
        return NextResponse.json({ error: "We couldn't match this payment to a pass. Our team will contact you; there is no need to pay again." }, { status: 400 });
    }

    // The same payment can be confirmed twice (double click, retry): reuse its tickets.
    const existing = await prisma.ticketOrder.findMany({ where: { paymentId }, select: { ticketNumber: true } });
    if (existing.length) {
        return NextResponse.json({ success: true, ticketNumbers: existing.map(o => o.ticketNumber).filter(Boolean) });
    }

    const base = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const buyerName = `${customer?.firstName ?? ""} ${customer?.lastName ?? ""}`.trim() || "Awardee";
    const buyerEmail = String(customer?.email ?? "");
    const ticketNumbers: string[] = [];

    for (const { event, pass, quantity } of items) {
        try {
            const ticketType = await prisma.ticketType.findFirst({
                where: { type: pass.tier, conference: { slug: event.slug } },
            });
            if (!ticketType) {
                console.error(`[verify-payment] no ticket type ${pass.tier} for ${event.slug}`);
                continue;
            }
            const amount = pass.priceUsd * quantity;
            const created = await prisma.ticketOrder.create({
                data: {
                    ticketTypeId: ticketType.id,
                    buyerName,
                    buyerEmail,
                    buyerPhone: customer?.phone || null,
                    quantity,
                    totalAmount: amount,
                    currency: "USD",
                    status: "paid",
                    paymentId,
                    notes: [
                        `Organization: ${customer?.organization || "N/A"}`,
                        `Designation: ${customer?.designation || "N/A"}`,
                        order.currency === "INR" ? `Paid in INR: ₹${(paid / 100).toLocaleString("en-IN")}` : null,
                    ].filter(Boolean).join("\n"),
                },
            });
            await prisma.ticketType.update({ where: { id: ticketType.id }, data: { soldCount: { increment: quantity } } });
            await prisma.notification.create({
                data: {
                    type: "TICKET_PURCHASE",
                    message: `Awardee pass paid: ${buyerName} (${customer?.organization || "N/A"}) — ${pass.name} · $${amount.toLocaleString("en-US")} · ${event.label}`,
                    referenceId: created.id,
                    link: "/admin/awardee-orders",
                },
            }).catch(() => {});
            await prisma.checkoutLead.updateMany({
                where: { email: buyerEmail, conferenceSlug: event.slug, status: "initiated" },
                data: { status: "paid" },
            }).catch(() => {});

            // The PDF ticket: generate-ticket stores a ticket number and QR data on the order.
            let ticketNumber = `${event.ticketPrefix}-${created.id.slice(0, 8).toUpperCase()}`;
            let ticketUrl: string | null = null;
            const ticketRes = await fetch(`${base}/api/tickets/generate-ticket`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    orderId: created.id, buyerName, buyerEmail,
                    organization: customer?.organization, designation: customer?.designation,
                    passType: pass.name, amount,
                    conferenceDetails: { name: event.label, location: event.venue, year: 2027 },
                }),
            }).catch(() => null);
            if (ticketRes?.ok) {
                const t = await ticketRes.json();
                // Keep the event prefix so the success page knows which event this was.
                ticketNumber = `${event.ticketPrefix}-${t.ticketNumber}`;
                ticketUrl = `/api/tickets/${ticketNumber}/download`;
                await prisma.ticketOrder.update({
                    where: { id: created.id },
                    data: { ticketNumber, ticketPdfUrl: ticketUrl },
                });
            } else {
                await prisma.ticketOrder.update({ where: { id: created.id }, data: { ticketNumber } });
            }
            ticketNumbers.push(ticketNumber);

            await fetch(`${base}/api/tickets/email-receipt`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ticketNumber, ticketPdfUrl: ticketUrl, buyerName, buyerEmail,
                    organization: customer?.organization, designation: customer?.designation,
                    passType: `${pass.name} (Awardee)`, amount, currency: "USD",
                    paymentId, orderDate: new Date().toISOString(),
                    awardeeEventSlug: event.slug,
                }),
            }).catch(err => console.error("[verify-payment] receipt email error:", err));
        } catch (err) {
            console.error("[verify-payment] awardee order error:", err);
        }
    }

    return NextResponse.json({ success: true, ticketNumbers });
}
