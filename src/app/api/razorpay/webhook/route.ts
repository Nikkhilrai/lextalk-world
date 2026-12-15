import { NextRequest, NextResponse, after } from "next/server";
import crypto from "crypto";
import { confirmAwardeePasses } from "@/lib/awardee-confirm";

export const maxDuration = 60;

/**
 * Razorpay calls this when an order is paid, so a purchase is saved and emailed even if
 * the buyer closes the browser. Dashboard event: order.paid. Any non-2xx reply is retried
 * by Razorpay for 24 hours.
 */
export async function POST(request: NextRequest) {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
    if (!secret) {
        console.error("[razorpay-webhook] RAZORPAY_WEBHOOK_SECRET not configured");
        return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });
    }

    const raw = await request.text();
    const expected = Buffer.from(crypto.createHmac("sha256", secret).update(raw).digest("hex"));
    const given = Buffer.from(request.headers.get("x-razorpay-signature") ?? "");
    if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) {
        return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    try {
        const event = JSON.parse(raw);
        const payment = event?.payload?.payment?.entity;
        if (event?.event !== "order.paid" || !payment?.id || !payment?.order_id) {
            return NextResponse.json({ received: true, ignored: true });
        }

        const result = await confirmAwardeePasses(payment.order_id, payment.id, {
            email: payment.email ?? undefined,
            phone: payment.contact ?? undefined,
        });
        // Razorpay waits only 5 seconds, so the emails go out after the reply.
        if (result.kind === "ok") after(result.sendReceipts);
        // Other events' payments, and mismatches (logged), can't be fixed by retrying.
        return NextResponse.json({ received: true, result: result.kind });
    } catch (err) {
        console.error("[razorpay-webhook] could not confirm payment:", err);
        return NextResponse.json({ error: "Could not confirm payment" }, { status: 500 });
    }
}
