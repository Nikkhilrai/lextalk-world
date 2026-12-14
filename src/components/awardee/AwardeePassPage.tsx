"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Award, CalendarDays, Check, CreditCard, Loader2, Mail, MapPin, Minus, ShieldCheck, Ticket } from "lucide-react";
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

/** Short labels for the comparison table, in the order the benefits build up. */
const COMPARE: { label: string; from: PassTier }[] = [
    { label: "Full conference access, sessions and networking", from: "standard" },
    { label: "On-stage award presentation, plaque and mic time", from: "standard" },
    { label: "Official awardee announcement and complimentary Delegate Pass", from: "standard" },
    { label: "Feature in the Show Guide, on social media and our website", from: "standard" },
    { label: "Published article, E-Certificate and E-Badge of Honor", from: "standard" },
    { label: "Food, beverages and the cocktail reception", from: "standard" },
    { label: "Personal video podcast, promoted on YouTube and social media", from: "premium" },
    { label: "Speaking slot on a panel or session", from: "exclusive" },
    { label: "Logo branding as sponsored by the Knowledge Partner", from: "exclusive" },
];
const RANK: Record<PassTier, number> = { standard: 0, premium: 1, exclusive: 2 };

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

export type AwardeeOption = { event: AwardeeEvent; theme: AwardeeTheme };

/** One page for every event's awardee passes, with a switch between events (?event=<slug>). */
export function AwardeePassPage({ options, initial }: { options: AwardeeOption[]; initial?: string }) {
    const [slug, setSlug] = useState(options.some(o => o.event.slug === initial) ? initial! : options[0].event.slug);
    const { event, theme } = options.find(o => o.event.slug === slug) ?? options[0];

    const choose = (next: string) => {
        setSlug(next);
        const url = new URL(window.location.href);
        url.searchParams.set("event", next);
        window.history.replaceState(null, "", url);
    };

    const { addItem, clearCart } = useCart();
    const router = useRouter();
    const [busy, setBusy] = useState<string | null>(null);

    const select = (pass: AwardeePass) => {
        setBusy(pass.id);
        clearCart();
        addItem({ id: pass.id, name: `${pass.name} · ${event.label}`, price: pass.priceUsd, image: "" });
        router.push("/checkout");
    };

    const steps = [
        { icon: Ticket, title: "Choose your pass", text: "Pick the pass that suits how you’d like to take part." },
        { icon: CreditCard, title: "Add your details", text: "Tell us who will receive the award and attend." },
        { icon: ShieldCheck, title: "Pay securely", text: "Pay by card in USD, or in INR by UPI or Indian card." },
    ];

    return (
        <main className="min-h-screen transition-colors duration-500" style={{ background: theme.paper }}>
            <Navbar lightLogo />

            {/* Hero */}
            <section className="relative isolate overflow-hidden pt-32 pb-40 sm:pt-40 sm:pb-48 text-white transition-colors duration-500" style={{ background: theme.deep }}>
                {theme.heroImage && (
                    <Image key={theme.heroImage} src={theme.heroImage} alt="" fill priority sizes="100vw"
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
                    {/* Event switch */}
                    <div className="mb-10">
                    <div role="tablist" aria-label="Choose your event" className="inline-flex w-full sm:w-auto rounded-full border border-white/15 bg-white/[0.06] p-1.5 backdrop-blur">
                        {options.map(o => {
                            const on = o.event.slug === slug;
                            return (
                                <button key={o.event.slug} type="button" role="tab" aria-selected={on} onClick={() => choose(o.event.slug)}
                                    className={`flex-1 sm:flex-none rounded-full px-4 sm:px-6 py-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 ${on ? "text-slate-950 shadow-lg" : "text-white/75 hover:text-white hover:bg-white/[0.06]"}`}
                                    style={on ? { background: theme.accent } : undefined}>
                                    <span className="block text-sm sm:text-[15px] font-semibold leading-tight">{o.event.country}</span>
                                    <span className={`block text-[11px] sm:text-xs leading-tight ${on ? "text-slate-900/70" : "text-white/55"}`}>{o.event.dateLabel}</span>
                                </button>
                            );
                        })}
                    </div>
                    </div>

                    <p className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.24em]" style={{ color: theme.accent }}>
                        <Award className="h-4 w-4" /> {event.awardName} · Awardee Confirmation
                    </p>
                    <h1 className="mt-5 max-w-3xl font-serif text-[2.6rem] leading-[1.08] sm:text-6xl tracking-tight">
                        Congratulations. <span className="italic" style={{ color: theme.accent }}>Confirm your place on stage.</span>
                    </h1>
                    <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/75">
                        Choose your awardee pass for {event.conferenceName}. Your pass confirms your attendance, your award presentation and the benefits listed for it below.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3 text-sm">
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
            <section aria-labelledby="passes" className="relative -mt-28 sm:-mt-32 pb-20">
                <h2 id="passes" className="sr-only">Awardee passes</h2>
                <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-5 sm:px-6 lg:grid-cols-3 lg:items-stretch">
                    {event.passes.map(p => (
                        <PassCard key={p.id} pass={p} theme={theme} featured={p.tier === "premium"} onSelect={select} busy={busy} />
                    ))}
                </div>
                <p className="mt-8 px-5 text-center text-sm text-slate-500">
                    Prices are per awardee in US dollars. You can also pay the equivalent in Indian rupees at checkout.
                </p>
            </section>

            {/* How it works */}
            <section className="pb-20">
                <div className="mx-auto max-w-6xl px-5 sm:px-6">
                    <div className="grid gap-4 sm:grid-cols-3">
                        {steps.map((s, i) => (
                            <div key={s.title} className="flex gap-4 rounded-2xl border border-slate-200/80 bg-white/70 p-5">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: theme.deep }}>{i + 1}</span>
                                <div>
                                    <p className="font-semibold text-slate-900 flex items-center gap-2"><s.icon className="h-4 w-4" style={{ color: theme.ink }} />{s.title}</p>
                                    <p className="mt-1 text-sm leading-relaxed text-slate-500">{s.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Compare */}
            <section aria-labelledby="compare" className="hidden md:block pb-24">
                <div className="mx-auto max-w-6xl px-5 sm:px-6">
                    <div className="mb-8 text-center">
                        <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: theme.ink }}>Side by side</p>
                        <h2 id="compare" className="mt-2 font-serif text-3xl sm:text-4xl text-slate-900">Compare the passes</h2>
                    </div>
                    <div className="overflow-x-auto rounded-3xl border border-slate-200/80 bg-white shadow-[0_20px_50px_-40px_rgba(15,23,42,0.4)]">
                        <table className="w-full min-w-[640px] text-left text-sm">
                            <thead>
                                <tr className="border-b border-slate-100">
                                    <th className="px-6 py-5 font-medium text-slate-500">Benefit</th>
                                    {event.passes.map(p => (
                                        <th key={p.id} className="px-4 py-5 text-center">
                                            <span className="block font-serif text-lg text-slate-900">{p.name.replace(" Pass", "")}</span>
                                            <span className="text-xs font-semibold" style={{ color: theme.ink }}>{usd(p.priceUsd)} USD</span>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {COMPARE.map((row, i) => (
                                    <tr key={row.label} className={i % 2 ? "bg-slate-50/60" : ""}>
                                        <td className="px-6 py-4 text-slate-700">{row.label}</td>
                                        {event.passes.map(p => (
                                            <td key={p.id} className="px-4 py-4 text-center">
                                                {RANK[p.tier] >= RANK[row.from] ? (
                                                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full" style={{ background: `${theme.ink}14`, color: theme.ink }}>
                                                        <Check className="h-3.5 w-3.5" strokeWidth={3} aria-label="Included" />
                                                    </span>
                                                ) : (
                                                    <Minus className="mx-auto h-4 w-4 text-slate-300" aria-label="Not included" />
                                                )}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Help */}
            <section className="pb-24">
                <div className="mx-auto max-w-6xl px-5 sm:px-6">
                    <div className="relative overflow-hidden rounded-3xl px-7 py-10 sm:px-12 text-white flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
                        style={{ background: `linear-gradient(120deg, ${theme.deep}, ${theme.mid})` }}>
                        <div aria-hidden className="absolute -right-20 -bottom-24 h-72 w-72 rounded-full blur-[100px] opacity-30" style={{ background: theme.accent }} />
                        <div className="relative">
                            <h2 className="font-serif text-2xl sm:text-3xl">Questions about your pass?</h2>
                            <p className="mt-2 max-w-xl text-white/70">Our awards team is happy to help you choose a pass, complete your payment or plan your day at the conference.</p>
                        </div>
                        <a href="mailto:info@lextalkworld.in" className="relative inline-flex h-12 shrink-0 items-center gap-2 rounded-full px-6 font-semibold text-slate-950" style={{ background: theme.accent }}>
                            <Mail className="h-4 w-4" /> info@lextalkworld.in
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
