"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Award, CalendarDays, Check, Loader2, Mail, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useCart } from "@/contexts/CartContext";
import type { AwardeeEvent, AwardeePass, PassTier } from "@/lib/awardee-passes";

export type AwardeeTheme = {
    /** Hero and featured-card background. */
    deep: string;
    /** Slightly lighter shade for gradients. */
    mid: string;
    /** Accent on dark backgrounds (headline highlight, icons). */
    accent: string;
    /** Accent on light backgrounds (labels, checks, buttons). */
    ink: string;
    /** Page background. */
    paper: string;
    /** Optional photo on the right of the hero. */
    heroImage?: string;
    /** Optional pattern tile laid over the hero. */
    pattern?: string;
};

const TIER_LABEL: Record<PassTier, string> = { standard: "Essential", premium: "Enhanced", exclusive: "Signature" };

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

function PassCard({ pass, theme, featured, onSelect, busy }: {
    pass: AwardeePass; theme: AwardeeTheme; featured: boolean;
    onSelect: (p: AwardeePass) => void; busy: string | null;
}) {
    const dark = featured;
    const loading = busy === pass.id;
    return (
        <article
            className={`relative flex flex-col rounded-[1.75rem] p-7 sm:p-8 transition-all duration-300 ${dark
                ? "text-white shadow-[0_30px_70px_-30px_rgba(0,0,0,0.55)] lg:-translate-y-4"
                : "bg-white text-slate-900 border border-slate-200/80 shadow-[0_20px_50px_-35px_rgba(15,23,42,0.35)] hover:-translate-y-1 hover:shadow-[0_28px_60px_-34px_rgba(15,23,42,0.45)]"}`}
            style={dark ? { background: `linear-gradient(160deg, ${theme.mid}, ${theme.deep})` } : undefined}
        >
            {dark && <div aria-hidden className="absolute inset-x-8 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${theme.accent}, transparent)` }} />}

            <p className="text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: dark ? theme.accent : theme.ink }}>
                {TIER_LABEL[pass.tier]}
            </p>
            <h3 className="mt-2 font-serif text-[1.65rem] leading-tight">{pass.name}</h3>
            <p className={`mt-2 text-sm leading-relaxed min-h-[2.75rem] ${dark ? "text-white/70" : "text-slate-500"}`}>{pass.tagline}</p>

            <div className="mt-6 flex items-end gap-2">
                <span className="font-serif text-5xl tracking-tight">{usd(pass.priceUsd)}</span>
                <span className={`pb-1.5 text-sm ${dark ? "text-white/60" : "text-slate-500"}`}>USD</span>
            </div>
            <p className={`mt-1 text-xs ${dark ? "text-white/50" : "text-slate-400"}`}>Per awardee · one-time payment</p>

            <button
                type="button"
                onClick={() => onSelect(pass)}
                disabled={!!busy}
                className={`group mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-[15px] font-semibold transition-all disabled:opacity-60 focus-visible:outline-none focus-visible:ring-4 ${dark
                    ? "text-slate-950 hover:brightness-105 focus-visible:ring-white/30"
                    : "text-white hover:brightness-110 focus-visible:ring-slate-900/15"}`}
                style={{ background: dark ? theme.accent : theme.deep }}
            >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Confirm with {pass.name.replace(" Pass", "")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></>}
            </button>

            <div className={`my-7 h-px ${dark ? "bg-white/15" : "bg-slate-100"}`} />

            {pass.includes && (
                <p className={`mb-4 text-sm font-semibold ${dark ? "text-white" : "text-slate-900"}`}>Everything in the {pass.includes}, plus:</p>
            )}
            {!pass.includes && <p className="mb-4 text-sm font-semibold">What’s included:</p>}
            <ul className="space-y-3.5">
                {pass.benefits.map(b => (
                    <li key={b} className={`flex gap-3 text-[14.5px] leading-snug ${dark ? "text-white/85" : "text-slate-600"}`}>
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                            style={{ background: dark ? `${theme.accent}26` : `${theme.ink}14`, color: dark ? theme.accent : theme.ink }}>
                            <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {b}
                    </li>
                ))}
            </ul>
        </article>
    );
}

export function AwardeePassPage({ event, theme }: { event: AwardeeEvent; theme: AwardeeTheme }) {
    const { addItem, clearCart } = useCart();
    const router = useRouter();
    const [busy, setBusy] = useState<string | null>(null);

    const select = (pass: AwardeePass) => {
        setBusy(pass.id);
        clearCart();
        addItem({ id: pass.id, name: `${pass.name} · ${event.label}`, price: pass.priceUsd, image: "" });
        router.push("/checkout");
    };

    return (
        <main className="min-h-screen" style={{ background: theme.paper }}>
            <Navbar lightLogo />

            {/* Hero */}
            <section className="relative isolate overflow-hidden pt-28 pb-36 sm:pt-32 sm:pb-40 text-white" style={{ background: theme.deep }}>
                {theme.heroImage && (
                    <Image src={theme.heroImage} alt="" fill priority sizes="100vw"
                        className="-z-20 object-cover object-[70%_20%] opacity-60 [mask-image:linear-gradient(to_right,transparent_15%,black_70%)]" />
                )}
                <div aria-hidden className="absolute inset-0 -z-10" style={{ background: `linear-gradient(90deg, ${theme.deep} 10%, ${theme.deep}d9 45%, transparent 85%), linear-gradient(0deg, ${theme.deep} 0%, transparent 45%)` }} />
                {theme.pattern ? (
                    <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.14] [mask-image:linear-gradient(100deg,black,transparent_45%)]" style={{ backgroundImage: `url(${theme.pattern})` }} />
                ) : (
                    <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
                )}
                <div aria-hidden className="absolute -top-40 -right-32 -z-10 h-[520px] w-[520px] rounded-full blur-[140px] opacity-25" style={{ background: theme.accent }} />

                <div className="mx-auto max-w-6xl px-5 sm:px-6">
                    <p className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.24em]" style={{ color: theme.accent }}>
                        <Award className="h-4 w-4" /> {event.awardName} · Awardee Confirmation
                    </p>
                    <h1 className="mt-4 max-w-3xl font-serif text-[2.3rem] leading-[1.08] sm:text-5xl tracking-tight">
                        Congratulations. <span className="italic" style={{ color: theme.accent }}>Confirm your place on stage.</span>
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75">
                        Choose your awardee pass for {event.conferenceName}. Your pass confirms your attendance, your award presentation and the benefits listed for it below.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3 text-sm">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 backdrop-blur">
                            <CalendarDays className="h-4 w-4" style={{ color: theme.accent }} /> {event.dateLabel}
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 backdrop-blur">
                            <MapPin className="h-4 w-4" style={{ color: theme.accent }} /> {event.venue}
                        </span>
                    </div>
                </div>
            </section>

            {/* Passes */}
            <section aria-labelledby="passes" className="relative -mt-24 sm:-mt-28 pb-16">
                <h2 id="passes" className="sr-only">Awardee passes</h2>
                <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-5 sm:px-6 lg:grid-cols-3 lg:items-stretch">
                    {event.passes.map(p => (
                        <PassCard key={p.id} pass={p} theme={theme} featured={p.tier === "premium"} onSelect={select} busy={busy} />
                    ))}
                </div>
                <p className="mt-8 px-5 text-center text-sm text-slate-500">
                    Prices are per awardee in US dollars; you can also pay the equivalent in Indian rupees at checkout.{" "}
                    Questions? <a href="mailto:info@lextalkworld.in" className="inline-flex items-center gap-1 font-medium underline underline-offset-4" style={{ color: theme.ink }}><Mail className="h-3.5 w-3.5" />info@lextalkworld.in</a>
                </p>
            </section>

            <Footer />
        </main>
    );
}
