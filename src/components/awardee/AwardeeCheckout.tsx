"use client";

import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Award, CalendarDays, Check, CreditCard, Globe2, Loader2, Lock, Mail, MapPin, Pencil, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PhoneInput } from "@/components/PhoneInput";
import type { AwardeeEvent, AwardeePass } from "@/lib/awardee-passes";
import type { AwardeeTheme } from "@/lib/awardee-themes";

type Details = { firstName: string; lastName: string; email: string; phone: string; organization: string; designation: string };
type Currency = "USD" | "INR";
type RazorpayResponse = { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string };
type RazorpayInstance = { open: () => void; on: (e: string, cb: (r: { error?: { description?: string } }) => void) => void };
type RazorpayCtor = new (o: Record<string, unknown>) => RazorpayInstance;

const EMPTY: Details = { firstName: "", lastName: "", email: "", phone: "", organization: "", designation: "" };
const LABELS: Record<keyof Details, string> = {
    firstName: "First name", lastName: "Last name", email: "Email address", phone: "Mobile number",
    organization: "Organisation", designation: "Designation",
};

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

function validate(d: Details) {
    const e: Partial<Record<keyof Details, string>> = {};
    for (const k of Object.keys(LABELS) as (keyof Details)[]) if (!d[k].trim()) e[k] = `Please enter your ${LABELS[k].toLowerCase()}`;
    if (d.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = "Please enter a valid email address";
    if (d.phone.trim() && d.phone.replace(/\D/g, "").length < 7) e.phone = "Please enter a valid mobile number";
    return e;
}

export function AwardeeCheckout({ event, pass, theme }: { event: AwardeeEvent; pass: AwardeePass; theme: AwardeeTheme }) {
    const router = useRouter();
    const [step, setStep] = useState<1 | 2>(1);
    const [d, setD] = useState<Details>(EMPTY);
    const [errors, setErrors] = useState<Partial<Record<keyof Details, string>>>({});
    const [currency, setCurrency] = useState<Currency>("USD");
    const [inrRate, setInrRate] = useState<number | null>(null);
    const [sdkReady, setSdkReady] = useState(false);
    const [paying, setPaying] = useState(false);
    const [payError, setPayError] = useState<string | null>(null);

    useEffect(() => {
        fetch("/api/currency/convert").then(r => r.json()).then(j => setInrRate(typeof j.rate === "number" ? j.rate : null)).catch(() => {});
    }, []);

    const inr = inrRate ? Math.round(pass.priceUsd * inrRate) : null;
    const cartItems = [{ id: pass.id, name: `${pass.name} · ${event.label}`, price: pass.priceUsd, quantity: 1 }];

    const set = (k: keyof Details, v: string) => {
        setD(p => ({ ...p, [k]: v }));
        setErrors(p => (p[k] ? { ...p, [k]: undefined } : p));
    };

    const toPayment = () => {
        const e = validate(d);
        setErrors(e);
        if (Object.keys(e).length) {
            document.getElementById(Object.keys(e)[0])?.focus();
            return;
        }
        // Lets the team follow up if the payment isn't finished.
        fetch("/api/checkout/capture-lead", {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...d, cartItems }),
        }).catch(() => {});
        setStep(2);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const pay = async () => {
        const Razorpay = (window as unknown as { Razorpay?: RazorpayCtor }).Razorpay;
        if (!Razorpay) { setPayError("The secure payment window is still loading. Please try again in a moment."); return; }
        setPaying(true);
        setPayError(null);
        try {
            const res = await fetch("/api/razorpay/create-order", {
                method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ currency, cartItems }),
            });
            const order = await res.json();
            if (!res.ok) throw new Error(order.error || "We couldn't start the payment.");

            const rzp = new Razorpay({
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
                amount: order.amount,
                currency: order.currency,
                order_id: order.orderId,
                name: "LexTalk World",
                description: `${pass.name} · ${event.conferenceName}`,
                prefill: { name: `${d.firstName} ${d.lastName}`.trim(), email: d.email, contact: d.phone.replace(/[^\d+]/g, "") },
                theme: { color: theme.deep },
                handler: async (r: RazorpayResponse) => {
                    try {
                        const v = await fetch("/api/razorpay/verify-payment", {
                            method: "POST", headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ ...r, customerDetails: d, cartItems }),
                        });
                        const out = await v.json();
                        if (!v.ok) throw new Error(out.error);
                        router.push(`/payment-success?tickets=${(out.ticketNumbers ?? []).join(",")}`);
                    } catch (err) {
                        setPayError(`${err instanceof Error && err.message ? err.message : "We couldn't confirm the payment"}. If money was deducted, our team will contact you; there is no need to pay again.`);
                        setPaying(false);
                    }
                },
                modal: { ondismiss: () => setPaying(false) },
            });
            rzp.on("payment.failed", r => { setPayError(r?.error?.description || "The payment didn't go through. Please try again."); setPaying(false); });
            rzp.open();
        } catch (err) {
            setPayError(err instanceof Error ? err.message : "We couldn't start the payment.");
            setPaying(false);
        }
    };

    const input = (k: Exclude<keyof Details, "phone">, opts: { type?: string; autoComplete?: string; placeholder?: string } = {}) => (
        <div>
            <label htmlFor={k} className="mb-2 block text-[13px] font-semibold text-slate-700">{LABELS[k]}</label>
            <input
                id={k} type={opts.type ?? "text"} autoComplete={opts.autoComplete} placeholder={opts.placeholder}
                value={d[k]} onChange={e => set(k, e.target.value)} maxLength={150}
                aria-invalid={!!errors[k]}
                className={`h-12 w-full rounded-xl border bg-white px-4 text-[15px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4 ${errors[k] ? "border-red-300 focus:ring-red-100" : "border-slate-200 hover:border-slate-300 focus:border-[color:var(--ink)] focus:ring-[color:var(--ink-soft)]"}`}
            />
            {errors[k] && <p className="mt-1.5 text-xs text-red-600">{errors[k]}</p>}
        </div>
    );

    const stepDot = (n: 1 | 2, label: string) => {
        const done = step > n, on = step === n;
        return (
            <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-colors"
                    style={on || done ? { background: theme.accent, color: "#0f172a" } : { background: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.7)" }}>
                    {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : n}
                </span>
                <span className={`text-sm font-medium ${on || done ? "text-white" : "text-white/60"}`}>{label}</span>
            </div>
        );
    };

    return (
        <main className="min-h-screen overflow-x-clip" style={{ background: theme.paper, ["--ink" as string]: theme.ink, ["--ink-soft" as string]: `${theme.ink}22` } as React.CSSProperties}>
            <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" onReady={() => setSdkReady(true)} />
            <Navbar lightLogo minimal />

            {/* Header band */}
            <section className="relative isolate overflow-hidden pt-28 pb-32 sm:pt-32 sm:pb-36 text-white" style={{ background: theme.deep }}>
                {theme.heroImage && (
                    <Image src={theme.heroImage} alt="" fill priority sizes="100vw"
                        className="-z-20 object-cover object-[70%_30%] opacity-35 [mask-image:linear-gradient(to_right,transparent_20%,black_75%)]" />
                )}
                <div aria-hidden className="absolute inset-0 -z-10" style={{ background: `linear-gradient(90deg, ${theme.deep} 15%, ${theme.deep}e6 50%, transparent 95%), linear-gradient(0deg, ${theme.deep}, transparent 60%)` }} />
                {theme.pattern && (
                    <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.12] [mask-image:linear-gradient(100deg,black,transparent_45%)]" style={{ backgroundImage: `url(${theme.pattern})` }} />
                )}
                <div className="mx-auto max-w-6xl px-5 sm:px-6">
                    <Link href={event.confirmationHref} className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
                        <ArrowLeft className="h-4 w-4" /> Change pass
                    </Link>
                    <h1 className="mt-4 font-serif text-[2.1rem] leading-tight sm:text-5xl">
                        Confirm your <span className="italic" style={{ color: theme.accent }}>{pass.name}</span>
                    </h1>
                    <p className="mt-3 text-white/70">{event.conferenceName} · <span className="font-semibold text-white">{usd(pass.priceUsd)} USD</span></p>
                    <div className="mt-7 flex items-center gap-4">
                        {stepDot(1, "Your details")}
                        <span className="h-px w-10 bg-white/25" />
                        {stepDot(2, "Payment")}
                    </div>
                </div>
            </section>

            <section className="relative -mt-20 pb-20">
                <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">

                    {/* Form */}
                    <div className="min-w-0 rounded-[1.75rem] border border-slate-200/80 bg-white p-6 sm:p-10 shadow-[0_24px_60px_-35px_rgba(15,23,42,0.35)]">
                        {step === 1 ? (
                            <>
                                <p className="text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: theme.ink }}>Step 1 of 2</p>
                                <h2 className="mt-2 font-serif text-3xl text-slate-900">Your details</h2>
                                <p className="mt-2 text-sm text-slate-500">We’ll use these for your award, e-ticket and payment receipt.</p>

                                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                                    {input("firstName", { autoComplete: "given-name" })}
                                    {input("lastName", { autoComplete: "family-name" })}
                                    <div className="sm:col-span-2">{input("email", { type: "email", autoComplete: "email", placeholder: "name@organisation.com" })}</div>
                                    <div className="sm:col-span-2">
                                        <label htmlFor="phone" className="mb-2 block text-[13px] font-semibold text-slate-700">{LABELS.phone}</label>
                                        <PhoneInput id="phone" name="phone" variant="pill" defaultCountry={event.country} value={d.phone} onChange={v => set("phone", v)} required />
                                        {errors.phone && <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>}
                                    </div>
                                    {input("organization", { autoComplete: "organization", placeholder: "Company or law firm" })}
                                    {input("designation", { autoComplete: "organization-title", placeholder: "e.g. General Counsel" })}
                                </div>

                                <div className="mt-10 flex flex-col-reverse gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
                                    <p className="flex items-center gap-2 text-xs text-slate-500"><Lock className="h-3.5 w-3.5" /> Your details are only used for this registration.</p>
                                    <button type="button" onClick={toPayment}
                                        className="group inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-[15px] font-semibold text-white transition hover:brightness-110"
                                        style={{ background: theme.deep }}>
                                        Continue to payment <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <p className="text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: theme.ink }}>Step 2 of 2</p>
                                <h2 className="mt-2 font-serif text-3xl text-slate-900">Payment</h2>

                                <div className="mt-6 flex items-start justify-between gap-4 rounded-2xl bg-slate-50 p-5 text-sm">
                                    <div className="min-w-0">
                                        <p className="font-semibold text-slate-900">{d.firstName} {d.lastName}</p>
                                        <p className="mt-0.5 truncate text-slate-600">{d.designation}, {d.organization}</p>
                                        <p className="mt-0.5 truncate text-slate-500">{d.email} · {d.phone}</p>
                                    </div>
                                    <button type="button" onClick={() => setStep(1)} className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium" style={{ color: theme.ink }}>
                                        <Pencil className="h-3.5 w-3.5" /> Edit
                                    </button>
                                </div>

                                <fieldset className="mt-8 min-w-0">
                                    <legend className="mb-3 text-[13px] font-semibold text-slate-700">How would you like to pay?</legend>
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        {([
                                            { c: "USD" as const, icon: Globe2, title: "US dollars", sub: "International credit and debit cards", amount: `${usd(pass.priceUsd)} USD` },
                                            { c: "INR" as const, icon: CreditCard, title: "Indian rupees", sub: "UPI, Indian cards and net banking", amount: inr ? `₹${inr.toLocaleString("en-IN")}` : "Loading rate…" },
                                        ]).map(o => {
                                            const on = currency === o.c;
                                            return (
                                                <label key={o.c} className="relative flex cursor-pointer flex-col gap-3 rounded-2xl border-2 p-5 transition"
                                                    style={{ borderColor: on ? theme.ink : "#e2e8f0", background: on ? `${theme.ink}0d` : "white" }}>
                                                    <input type="radio" name="currency" value={o.c} checked={on} onChange={() => setCurrency(o.c)} className="sr-only" />
                                                    <span className="flex items-center justify-between">
                                                        <o.icon className="h-5 w-5" style={{ color: theme.ink }} />
                                                        <span className="flex h-5 w-5 items-center justify-center rounded-full border-2" style={{ borderColor: on ? theme.ink : "#cbd5e1", background: on ? theme.ink : "transparent" }}>
                                                            {on && <Check className="h-3 w-3 text-white" strokeWidth={3} />}
                                                        </span>
                                                    </span>
                                                    <span>
                                                        <span className="block font-semibold text-slate-900">{o.title}</span>
                                                        <span className="block text-xs text-slate-500">{o.sub}</span>
                                                    </span>
                                                    <span className="font-serif text-2xl text-slate-900">{o.amount}</span>
                                                </label>
                                            );
                                        })}
                                    </div>
                                    {currency === "INR" && <p className="mt-3 text-xs text-slate-500">Converted at today’s exchange rate. The exact amount is shown in the payment window.</p>}
                                </fieldset>

                                {payError && <div role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{payError}</div>}

                                <div className="mt-8 flex flex-col-reverse gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
                                    <button type="button" onClick={() => setStep(1)} className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900">
                                        <ArrowLeft className="h-4 w-4" /> Back to details
                                    </button>
                                    <button type="button" onClick={pay} disabled={paying || !sdkReady || (currency === "INR" && !inr)}
                                        className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-[15px] font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
                                        style={{ background: theme.deep }}>
                                        {paying ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
                                        {paying ? "Opening secure payment…" : `Pay ${currency === "USD" ? `${usd(pass.priceUsd)} USD` : inr ? `₹${inr.toLocaleString("en-IN")}` : ""}`}
                                    </button>
                                </div>
                                <p className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500 sm:justify-end">
                                    <ShieldCheck className="h-3.5 w-3.5" /> Secured by Razorpay. Your receipt and e-ticket arrive by email.
                                </p>
                            </>
                        )}
                    </div>

                    {/* Summary */}
                    <aside className="lg:sticky lg:top-24 relative overflow-hidden rounded-[1.75rem] p-7 text-white shadow-[0_30px_70px_-35px_rgba(0,0,0,0.6)]"
                        style={{ background: `linear-gradient(160deg, ${theme.mid}, ${theme.deep})` }}>
                        {theme.pattern && <div aria-hidden className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: `url(${theme.pattern})` }} />}
                        <div aria-hidden className="absolute inset-x-8 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${theme.accent}, transparent)` }} />
                        <div className="relative">
                            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: theme.accent }}>
                                <Award className="h-4 w-4" /> Your awardee pass
                            </p>
                            <h2 className="mt-3 font-serif text-2xl">{pass.name}</h2>
                            <div className="mt-4 space-y-1.5 text-sm text-white/75">
                                <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 shrink-0" style={{ color: theme.accent }} />{event.dateLabel}</p>
                                <p className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: theme.accent }} />{event.venue}</p>
                            </div>

                            <div className="my-6 h-px bg-white/15" />
                            <p className="mb-3 text-sm font-semibold">{pass.includes ? `Everything in the ${pass.includes}, plus:` : "What’s included:"}</p>
                            <ul className="space-y-2.5">
                                {pass.benefits.map(b => (
                                    <li key={b} className="flex gap-2.5 text-[13.5px] leading-snug text-white/80">
                                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={3} style={{ color: theme.accent }} />{b}
                                    </li>
                                ))}
                            </ul>

                            <div className="my-6 h-px bg-white/15" />
                            <div className="flex items-end justify-between">
                                <span className="text-sm text-white/70">Total</span>
                                <span className="text-right">
                                    <span className="block font-serif text-4xl">{usd(pass.priceUsd)}</span>
                                    <span className="text-xs text-white/60">USD{inr ? ` · about ₹${inr.toLocaleString("en-IN")}` : ""}</span>
                                </span>
                            </div>
                            <a href="mailto:info@lextalkworld.in" className="mt-6 flex items-center gap-2 text-xs text-white/60 hover:text-white">
                                <Mail className="h-3.5 w-3.5" /> Questions? info@lextalkworld.in
                            </a>
                        </div>
                    </aside>
                </div>
            </section>

            <Footer />
        </main>
    );
}
