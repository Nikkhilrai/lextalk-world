"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowLeft, ArrowRight, Award, CalendarDays, Clock, Coffee, Download, Info, Landmark, MapPin,
    Mic, MonitorPlay, Ticket, Users, UtensilsCrossed,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RegisterModal } from "@/components/RegisterModal";
import { AgendaModal } from "@/components/AgendaModal";
import { MALAYSIA_2027 } from "@/lib/malaysia-2027";
import { MALAYSIA_AGENDA, ALL_SESSIONS, minutes, type AgendaSession, type SessionKind } from "@/lib/malaysia-2027-agenda";

// Same palette as /malaysia-2027.
const C = {
    night: "#04211e",
    emerald: "#0a3d36",
    jade: "#0f5a50",
    gold: "#d9ad5b",
    goldSoft: "#e8c283",
    ivory: "#f8f4ea",
    hibiscus: "#c2333d",
};
const SONGKET = "url(/malaysia-2027/songket.svg)";
const BAND = "url(/malaysia-2027/songket-band.svg)";

type Filter = "all" | "panel" | "talks" | "networking";
const FILTERS: { id: Filter; label: string; match: (k: SessionKind) => boolean }[] = [
    { id: "all", label: "Full day", match: () => true },
    { id: "panel", label: "Panels", match: (k) => k === "panel" },
    { id: "talks", label: "Keynotes and conversations", match: (k) => k === "keynote" || k === "session" || k === "ceremony" },
    { id: "networking", label: "Networking and exhibition", match: (k) => k === "networking" },
];

const count = (k: SessionKind[]) => ALL_SESSIONS.filter((s) => k.includes(s.kind)).length;
const stats = [
    { value: count(["panel"]), label: "Panel discussions" },
    { value: count(["keynote"]), label: "Keynotes and addresses" },
    { value: count(["session"]), label: "Dialogues and case studies" },
    { value: 10, label: "Hours of programme" },
];

function networkingIcon(s: AgendaSession) {
    if (s.format.includes("lunch")) return UtensilsCrossed;
    if (s.format.includes("demo")) return MonitorPlay;
    if (s.format === "Registration") return Users;
    return Coffee;
}

function SessionRow({ s }: { s: AgendaSession }) {
    const mins = minutes(s);
    const time = (
        <div className="sm:pt-5 sm:text-right">
            <p className="font-serif text-lg sm:text-xl leading-none tabular-nums text-slate-900">
                <time>{s.start}</time>
                <span className="sm:hidden text-slate-400"> – <time>{s.end}</time></span>
            </p>
            <p className="mt-1.5 hidden text-xs tabular-nums text-slate-400 sm:block">to <time>{s.end}</time> · {mins} min</p>
        </div>
    );

    if (s.kind === "networking") {
        const Icon = networkingIcon(s);
        return (
            <li className="grid grid-cols-1 gap-2 py-2 sm:grid-cols-[110px_1fr] sm:gap-10">
                {time}
                <div className="flex items-start gap-4 rounded-2xl border border-dashed px-5 py-4 sm:mt-2" style={{ borderColor: `${C.jade}40` }}>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full" style={{ background: `${C.jade}12`, color: C.jade }}>
                        <Icon className="h-4 w-4" />
                    </span>
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: C.jade }}>{s.format} <span className="font-medium text-slate-400 sm:hidden">· {mins} min</span></p>
                        <p className="mt-1 text-[15px] font-medium text-slate-700">{s.title}</p>
                        {s.detail && <p className="mt-0.5 text-sm text-slate-500">{s.detail}</p>}
                    </div>
                </div>
            </li>
        );
    }

    if (s.kind === "ceremony") {
        return (
            <li className="grid grid-cols-1 gap-2 py-2 sm:grid-cols-[110px_1fr] sm:gap-10">
                {time}
                <div className="relative isolate overflow-hidden rounded-2xl p-6 text-white sm:p-7" style={{ background: `linear-gradient(125deg, ${C.night}, ${C.emerald} 60%, ${C.jade})` }}>
                    <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.08]" style={{ backgroundImage: SONGKET, backgroundSize: "72px 72px" }} />
                    <div className="flex items-start gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full" style={{ background: `${C.gold}2e`, color: C.goldSoft }}>
                            <Award className="h-5 w-5" />
                        </span>
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: C.goldSoft }}>{s.format} · {mins} min</p>
                            <h3 className="mt-1.5 font-serif text-xl sm:text-[1.4rem] leading-snug">{s.title}</h3>
                        </div>
                    </div>
                </div>
            </li>
        );
    }

    const isPanel = s.kind === "panel";
    return (
        <li className="grid grid-cols-1 gap-2 py-2 sm:grid-cols-[110px_1fr] sm:gap-10">
            {time}
            <div className={`group relative overflow-hidden rounded-2xl bg-white p-6 ring-1 transition-all duration-300 hover:-translate-y-0.5 sm:p-7 ${
                isPanel
                    ? "ring-[#d9ad5b]/50 shadow-[0_22px_50px_-34px_rgba(4,33,30,0.55)] hover:shadow-[0_30px_60px_-34px_rgba(4,33,30,0.6)]"
                    : "ring-slate-200/80 shadow-[0_14px_40px_-36px_rgba(4,33,30,0.5)]"
            }`}>
                {isPanel && <span aria-hidden className="absolute inset-y-0 left-0 w-1" style={{ background: `linear-gradient(${C.gold}, ${C.goldSoft})` }} />}
                <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em]"
                        style={isPanel ? { background: `${C.gold}26`, color: "#7a5a17" } : { background: `${C.jade}12`, color: C.jade }}>
                        {s.format}
                    </span>
                    <span className="text-xs font-medium text-slate-400">{mins} min</span>
                </div>
                <h3 className={`mt-3 font-serif leading-snug text-slate-900 ${isPanel ? "text-xl sm:text-[1.5rem]" : "text-lg sm:text-[1.25rem]"}`}>{s.title}</h3>
                {s.detail && <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.detail}</p>}
            </div>
        </li>
    );
}

export default function MalaysiaAgendaPage() {
    const [filter, setFilter] = useState<Filter>("all");
    const [registerOpen, setRegisterOpen] = useState(false);
    const [pdfOpen, setPdfOpen] = useState(false);

    const match = FILTERS.find((f) => f.id === filter)!.match;
    const periods = useMemo(
        () => MALAYSIA_AGENDA.map((p) => ({ ...p, shown: p.sessions.filter((s) => match(s.kind)) })).filter((p) => p.shown.length),
        [match],
    );

    return (
        <main className="min-h-screen overflow-x-clip" style={{ background: C.ivory }}>
            <Navbar lightLogo />

            {/* Hero */}
            <section className="relative isolate overflow-hidden text-white" style={{ background: C.night }}>
                <Image src="/malaysia-2027/kuala-lumpur.jpg" alt="" fill priority sizes="100vw" className="-z-30 object-cover object-[60%_35%] opacity-40" />
                <div aria-hidden className="absolute inset-0 -z-20" style={{ background: `linear-gradient(90deg, ${C.night} 0%, ${C.night}eb 45%, ${C.emerald}99 100%), linear-gradient(0deg, ${C.night} 0%, transparent 50%)` }} />
                <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.08] [mask-image:linear-gradient(100deg,black_10%,transparent_60%)]" style={{ backgroundImage: SONGKET, backgroundSize: "88px 88px" }} />

                <div className="mx-auto max-w-6xl px-5 sm:px-6 pt-28 pb-14 sm:pt-36 sm:pb-16">
                    <Link href="/malaysia-2027" className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:underline">
                        <ArrowLeft className="h-4 w-4" /> Malaysia 2027
                    </Link>
                    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mt-8 max-w-3xl">
                        <p className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.26em]" style={{ color: C.goldSoft }}>
                            <span className="h-px w-8" style={{ background: C.gold }} /> Conference agenda
                        </p>
                        <h1 className="mt-5 font-serif text-[2.4rem] leading-[1.06] sm:text-6xl tracking-tight">
                            One day. <span className="italic" style={{ color: C.goldSoft }}>One track.</span>
                        </h1>
                        <p className="mt-4 font-serif text-xl sm:text-2xl text-white/85">The Boardroom and the Courtroom</p>
                        <div className="mt-7 flex flex-wrap gap-2.5 text-[13px] sm:text-sm font-semibold">
                            {[
                                { icon: CalendarDays, text: "Thursday, 29 April 2027" },
                                { icon: Clock, text: "08:00 – 18:00 MYT" },
                                { icon: MapPin, text: MALAYSIA_2027.venue },
                            ].map(({ icon: Icon, text }) => (
                                <span key={text} className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-4 py-2 ring-1 ring-white/15 backdrop-blur">
                                    <Icon className="h-4 w-4" style={{ color: C.gold }} /> {text}
                                </span>
                            ))}
                        </div>
                        <div className="mt-8 grid grid-cols-1 gap-3 sm:inline-grid sm:grid-cols-2">
                            <button type="button" onClick={() => setPdfOpen(true)}
                                className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-semibold text-slate-950 transition-all hover:brightness-105 hover:shadow-[0_12px_40px_-10px_rgba(217,173,91,0.7)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30"
                                style={{ background: C.gold }}>
                                <Download className="h-4 w-4" /> Download Agenda (PDF)
                            </button>
                            <button type="button" onClick={() => setRegisterOpen(true)}
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-7 py-3.5 text-[15px] font-semibold text-white backdrop-blur transition-colors hover:bg-white hover:text-slate-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30">
                                <Ticket className="h-4 w-4" /> Register Interest
                            </button>
                        </div>
                    </motion.div>

                    <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-4">
                        {stats.map((s) => (
                            <div key={s.label} className="px-5 py-5" style={{ background: `${C.night}e6` }}>
                                <dt className="text-xs font-medium text-white/60">{s.label}</dt>
                                <dd className="mt-1 font-serif text-3xl tabular-nums" style={{ color: C.goldSoft }}>{s.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-3 opacity-70" style={{ backgroundImage: BAND, backgroundSize: "auto 100%", backgroundRepeat: "repeat-x" }} />
            </section>

            {/* Programme */}
            <section aria-label="Programme" className="mx-auto max-w-6xl px-5 sm:px-6 py-12 sm:py-16">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_300px] lg:gap-12">
                    <div>
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div role="group" aria-label="Filter sessions" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
                                {FILTERS.map((f) => {
                                    const active = f.id === filter;
                                    return (
                                        <button key={f.id} type="button" aria-pressed={active} onClick={() => setFilter(f.id)}
                                            className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f5a50]/40 ${
                                                active ? "text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-slate-900"
                                            }`}
                                            style={active ? { background: C.emerald } : undefined}>
                                            {f.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <p className="mt-5 flex items-start gap-2 text-[13px] text-slate-500">
                            <Info className="mt-0.5 h-4 w-4 shrink-0" style={{ color: C.jade }} />
                            Provisional programme. Sessions, timings and speakers are subject to confirmation. All times are Malaysia time (MYT).
                        </p>

                        {periods.map((p) => (
                            <div key={p.id} className="mt-10 first-of-type:mt-8">
                                <div className="mb-3 flex items-center gap-4">
                                    <h2 className="font-serif text-2xl sm:text-[1.75rem] text-slate-900">{p.label}</h2>
                                    <span className="h-px flex-1" style={{ background: `${C.jade}26` }} />
                                    <span className="text-xs font-semibold tabular-nums text-slate-400">
                                        {p.sessions[0].start} – {p.sessions[p.sessions.length - 1].end}
                                    </span>
                                </div>
                                <ol className="space-y-2">
                                    {p.shown.map((s) => <SessionRow key={s.start} s={s} />)}
                                </ol>
                            </div>
                        ))}
                    </div>

                    {/* Sidebar */}
                    <aside className="lg:sticky lg:top-28 lg:self-start space-y-5">
                        <div className="rounded-3xl bg-white p-6 ring-1 ring-slate-200/80 shadow-[0_20px_50px_-38px_rgba(4,33,30,0.5)]">
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: C.jade }}>Event details</p>
                            <dl className="mt-4 space-y-4 text-sm">
                                {[
                                    { icon: CalendarDays, k: "Date", v: "Thursday, 29 April 2027" },
                                    { icon: Clock, k: "Time", v: "08:00 – 18:00 MYT" },
                                    { icon: MapPin, k: "City", v: `${MALAYSIA_2027.venue}. Venue to be announced.` },
                                    { icon: Users, k: "Audience", v: "200 senior delegates (target)" },
                                ].map(({ icon: Icon, k, v }) => (
                                    <div key={k} className="flex gap-3">
                                        <Icon className="mt-0.5 h-4 w-4 shrink-0" style={{ color: C.gold }} />
                                        <div>
                                            <dt className="text-xs text-slate-400">{k}</dt>
                                            <dd className="font-medium text-slate-800">{v}</dd>
                                        </div>
                                    </div>
                                ))}
                            </dl>
                            <div className="mt-6 space-y-2.5">
                                <button type="button" onClick={() => setRegisterOpen(true)}
                                    className="flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#04211e] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0a3d36]/30"
                                    style={{ background: C.emerald }}>
                                    <Ticket className="h-4 w-4" /> Register Interest
                                </button>
                                <button type="button" onClick={() => setPdfOpen(true)}
                                    className="flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-slate-800 ring-1 ring-slate-200 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0a3d36]/20">
                                    <Download className="h-4 w-4" /> Download Agenda (PDF)
                                </button>
                            </div>
                        </div>

                        <div className="relative isolate overflow-hidden rounded-3xl p-6 text-white" style={{ background: `linear-gradient(150deg, ${C.jade}, ${C.night})` }}>
                            <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.08]" style={{ backgroundImage: SONGKET, backgroundSize: "64px 64px" }} />
                            <Landmark className="h-5 w-5" style={{ color: C.goldSoft }} />
                            <p className="mt-3 font-serif text-xl leading-snug">Put your name on a session</p>
                            <p className="mt-2 text-sm leading-relaxed text-white/70">Session, luncheon and DisputeTech Zone partnerships are available.</p>
                            <Link href="/malaysia-2027#sponsor"
                                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold hover:underline focus-visible:outline-none focus-visible:underline" style={{ color: C.goldSoft }}>
                                Explore sponsorship <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>

                        <div className="rounded-3xl bg-white/70 p-6 ring-1 ring-slate-200/80">
                            <Mic className="h-5 w-5" style={{ color: C.jade }} />
                            <p className="mt-3 font-semibold text-slate-900">Speakers to be announced</p>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-500">We&rsquo;re confirming a faculty of 50+ speakers. Names will appear here once confirmed.</p>
                        </div>
                    </aside>
                </div>
            </section>

            {/* Closing CTA */}
            <section className="relative isolate overflow-hidden py-16 sm:py-20 text-white" style={{ background: `linear-gradient(160deg, ${C.emerald}, ${C.night})` }}>
                <div aria-hidden className="absolute inset-x-0 top-0 h-3 opacity-70" style={{ backgroundImage: BAND, backgroundSize: "auto 100%", backgroundRepeat: "repeat-x" }} />
                <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.06]" style={{ backgroundImage: SONGKET, backgroundSize: "88px 88px" }} />
                <div className="mx-auto max-w-3xl px-5 sm:px-6 text-center">
                    <h2 className="font-serif text-3xl sm:text-[2.4rem] leading-tight">See you in Kuala Lumpur</h2>
                    <p className="mt-4 text-white/70 text-base sm:text-[17px]">Leave your details and we&rsquo;ll let you know when registration opens.</p>
                    <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                        <button type="button" onClick={() => setRegisterOpen(true)}
                            className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-[15px] font-semibold text-slate-950 transition-all hover:brightness-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30"
                            style={{ background: C.gold }}>
                            <Ticket className="h-4 w-4" /> Register Interest
                        </button>
                        <Link href="/malaysia-2027"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-slate-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30">
                            Back to Malaysia 2027
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />

            <RegisterModal
                isOpen={registerOpen}
                onClose={() => setRegisterOpen(false)}
                defaultConference={MALAYSIA_2027.leadLabel}
                defaultJoinAs="Register as Delegate"
                successTitle="Thank you"
                successMessage={"We\u2019ll email you when registration opens."}
            />
            <AgendaModal isOpen={pdfOpen} onClose={() => setPdfOpen(false)} eventSlug="malaysia-2027" fileName="LexTalk-World-Malaysia-2027-Agenda.pdf" />
        </main>
    );
}
