import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import { awardeeCartTotalUsd, awardeeEventForCart, cartTouchesAwardeeEvents } from "@/lib/awardee-passes";

/** USD → INR rate for re-pricing awardee passes; same source as /api/currency/convert. */
async function usdToInr(): Promise<number> {
    try {
        const res = await fetch("https://open.er-api.com/v6/latest/USD", { next: { revalidate: 3600 } });
        const rate = (await res.json())?.rates?.INR;
        if (typeof rate === "number" && rate > 0) return rate;
    } catch { /* fall through */ }
    return 83.5;
}

export async function POST(request: NextRequest) {
    try {
        // Validate API keys are configured
        if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
            console.error("Razorpay API keys not configured");
            return NextResponse.json(
                { error: "Payment gateway not configured. Please contact support." },
                { status: 500 }
            );
        }

        const razorpay = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET,
        });

        const body = await request.json();
        const { currency = "USD", cartItems } = body;
        let { amount } = body;

        // Mumbai 2026 concluded on 8 December 2026: its awardee packages are no longer sold.
        if (JSON.stringify(cartItems ?? "").toLowerCase().includes("mumbai")) {
            return NextResponse.json({ error: "Registration for this event is closed." }, { status: 403 });
        }

        // Singapore and Malaysia 2027 awardee passes are priced here, never from the browser.
        if (cartTouchesAwardeeEvents(cartItems)) {
            const ev = awardeeEventForCart(cartItems);
            if (!ev || (currency !== "USD" && currency !== "INR")) {
                return NextResponse.json({ error: "This pass could not be found. Please choose it again." }, { status: 400 });
            }
            const usd = awardeeCartTotalUsd(cartItems);
            amount = currency === "USD" ? usd : Math.round(usd * await usdToInr());
        }

        if (!amount || amount <= 0) {
            return NextResponse.json(
                { error: "Invalid amount" },
                { status: 400 }
            );
        }

        // Create Razorpay order
        const options = {
            amount: Math.round(amount * 100), // Razorpay expects amount in smallest currency unit (cents for USD)
            currency,
            receipt: `receipt_${Date.now()}`,
            notes: (cartTouchesAwardeeEvents(cartItems)
                // Compact and authoritative: verify-payment rebuilds the order from this.
                ? { awardeePasses: (cartItems as { id: string; quantity?: number }[]).map(i => `${i.id}:${Math.min(Math.max(1, Math.floor(Number(i.quantity) || 1)), 10)}`).join(",") }
                : { cartItems: JSON.stringify(cartItems) }) as Record<string, string>,
        };

        console.log("Creating Razorpay order with options:", { ...options, notes: "..." });

        const order = await razorpay.orders.create(options);

        console.log("Razorpay order created successfully:", order.id);

        return NextResponse.json({
            orderId: order.id,
            amount: order.amount,
            currency: order.currency,
        });
    } catch (error: any) {
        console.error("Error creating Razorpay order:", error);
        console.error("Error details:", error.error || error.message || error);

        return NextResponse.json(
            {
                error: "Failed to create order",
                details: process.env.NODE_ENV === "development" ? error.message : undefined
            },
            { status: 500 }
        );
    }
}
