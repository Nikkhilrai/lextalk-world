"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight, Building2, CalendarDays, Download, Coins, FileWarning, Gavel, Landmark, MapPin,
    Mic, Scale, ScanSearch, Ticket, Trophy, Users,
} from "lucide-react";
import { MALAYSIA_2027 } from "@/lib/malaysia-2027";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RegisterModal } from "@/components/RegisterModal";
import { SponsorshipModal } from "@/components/SponsorshipModal";
import { SpeakerApplyModal } from "@/components/SpeakerApplyModal";
import { AgendaModal } from "@/components/AgendaModal";
import { FloatingAgendaButton } from "@/components/FloatingAgendaButton";

// Malaysia palette: deep emerald, songket gold, warm ivory and a touch of hibiscus red.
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

const facts = [
    { icon: CalendarDays, label: "Date", value: MALAYSIA_2027.dateLabel },
    { icon: MapPin, label: "Location", value: "Kuala Lumpur, Malaysia" },
    { icon: Users, label: "Expected attendance", value: "200 senior delegates, one in three at GC, C-suite or managing partner level" },
    { icon: Mic, label: "Speaker faculty", value: "50+ leaders from corporate legal, government, academia and private practice" },
];

const themes = [
    {
        icon: Scale, title: "The Seat and Dispute Economics",
        text: "Speakers will compare Kuala Lumpur and Singapore as arbitral seats and examine the real financial drivers behind commercial arbitration costs across the region.",
    },
    {
        icon: Coins, title: "Third-Party Funding and Capital Strategy",
        text: "Sessions will assess how Malaysia’s funding regime and the Code of Practice will operate in practice, alongside how general counsel and chief financial officers will align on dispute budgets.",
    },
    {
        icon: Building2, title: "Megaprojects and Complex Claims",
        text: "Practitioners will unpack high-value construction, infrastructure, and energy disputes where multi-party contracts and technical delays test commercial resilience.",
    },
    {
        icon: ScanSearch, title: "Digital Era and Evidence Risks",
        text: "Discussions will address how artificial intelligence, electronic evidence, and procedural vulnerabilities will challenge the integrity and enforceability of arbitral awards.",
    },
    {
        icon: FileWarning, title: "Disputes as Enterprise Risk",
        text: "Panels will examine how pending claims affect financial provisioning, corporate disclosure obligations, and the overall cost of capital.",
    },
    {
        icon: Gavel, title: "Award Enforcement and Specialist Forums",
        text: "Sessions will track where arbitral awards actually get paid across Malaysia, Singapore, India, and the Gulf, while also exploring specialized dispute resolution across Shariah, sports, domain names, and adjudication.",
    },
];

// Content is always visible: no scroll-triggered hiding, which can leave sections blank.
const fadeUp = {
    initial: false as const,
    transition: { duration: 0.6 },
};

/** A thin woven border, used between sections. */
const SongketBand = ({ className = "" }: { className?: string }) => (
    <div aria-hidden className={`h-4 w-full opacity-70 ${className}`} style={{ backgroundImage: BAND, backgroundRepeat: "repeat-x", backgroundSize: "48px 16px" }} />
);

export default function Malaysia2027Page() {
    const [registerOpen, setRegisterOpen] = useState(false);
    const [speakerOpen, setSpeakerOpen] = useState(false);
    const [sponsorOpen, setSponsorOpen] = useState(false);
    const [agendaOpen, setAgendaOpen] = useState(false);

    const actions = [
        {
            icon: Ticket, title: "Register as a Delegate",
            text: "Secure your pass to join 200 senior legal and commercial leaders on 29 April 2027.",
            cta: "Register interest", onClick: () => setRegisterOpen(true),
        },
        {
            icon: Mic, title: "Apply to Speak",
            text: "Share practical insights and join 50+ speakers shaping the conversation on international arbitration and enterprise risk.",
            cta: "Apply to speak", onClick: () => setSpeakerOpen(true),
        },
        {
            icon: Landmark, title: "Sponsor or Exhibit",
            text: "Position your firm or organization directly in front of corporate legal heads, managing partners, and regional decision-makers.",
            cta: "Enquire now", onClick: () => setSponsorOpen(true),
        },
        {
            icon: Trophy, title: "Nominate for the Legal Honor Global Awards",
            text: "Put forward deserving individuals, law firms or legal teams for recognition at the closing awards ceremony.",
            cta: "Submit a nomination", href: "/malaysia-2027/nominate",
        },
    ];

    return (
        <main className="min-h-screen overflow-x-clip" style={{ background: C.ivory }}>
            <Navbar lightLogo />

            {/* ===================== HERO ===================== */}
            <section className="relative isolate overflow-hidden text-white" style={{ background: C.night }}>
                <Image
                    src="/malaysia-2027/kuala-lumpur.jpg" alt="Kuala Lumpur skyline with the Petronas Twin Towers at sunset"
                    fill priority sizes="100vw"
                    className="-z-30 object-cover object-[60%_30%] md:object-[center_35%]"
                />
                {/* Emerald wash: solid behind the text, opening up over the towers */}
                <div aria-hidden className="absolute inset-0 -z-20" style={{
                    background: `linear-gradient(90deg, ${C.night} 0%, ${C.night}f2 30%, ${C.emerald}b3 58%, ${C.emerald}26 100%), linear-gradient(0deg, ${C.night} 0%, transparent 40%)`,
                }} />
                {/* Phones: the text sits over the towers, so darken the photo more */}
                <div aria-hidden className="absolute inset-0 -z-20 md:hidden" style={{ background: `${C.night}99` }} />
                <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.10] [mask-image:linear-gradient(100deg,black_10%,transparent_55%)]"
                    style={{ backgroundImage: SONGKET, backgroundSize: "88px 88px" }} />
                <div aria-hidden className="absolute -bottom-40 -left-40 -z-10 h-[480px] w-[480px] rounded-full blur-[150px] opacity-30" style={{ background: C.gold }} />

                <div className="mx-auto max-w-6xl px-5 sm:px-6 pt-32 pb-40 sm:pt-40 sm:pb-48 lg:pt-44 lg:pb-52">
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-4xl">
                        <p className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.26em]" style={{ color: C.goldSoft }}>
                            <span className="h-px w-8" style={{ background: C.gold }} />
                            LexTalk World Conference APAC · Kuala Lumpur 2027
                        </p>
                        <h1 className="mt-6 font-serif text-[2.35rem] leading-[1.08] sm:text-5xl lg:text-[3.6rem] tracking-tight">
                            The Boardroom{" "}
                            <span className="italic" style={{ color: C.goldSoft }}>and the Courtroom</span>
                        </h1>
                        <p className="mt-4 font-serif text-xl sm:text-2xl text-white/90">Where corporate strategy meets the courtroom.</p>
                        <p className="mt-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Corporate Law · Commercial Litigation · International Arbitration · Enterprise Risk &amp; Governance</p>
                        <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/80">
                            On 29 April 2027, senior legal leaders, corporate counsel, policymakers, scholars, and practitioners will gather in Kuala Lumpur, Malaysia for the LexTalk World Conference APAC, centered on <span className="font-semibold text-white">International Arbitration and Enterprise Risk</span>.
                        </p>
                        <div className="mt-9 flex flex-col sm:flex-row gap-3 sm:gap-4">
                            <button type="button" onClick={() => setRegisterOpen(true)}
                                className="group inline-flex h-13 items-center justify-center gap-2 rounded-full px-8 py-3.5 text-[15px] font-semibold text-slate-950 transition-all hover:brightness-105 hover:shadow-[0_12px_40px_-10px_rgba(217,173,91,0.7)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30"
                                style={{ background: C.gold }}>
                                Register as a Delegate <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                            </button>
                            <Link href="/malaysia-2027/nominate"
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-8 py-3.5 text-[15px] font-semibold text-white backdrop-blur transition-colors hover:bg-white hover:text-slate-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30">
                                <Trophy className="h-4 w-4" /> Nominate for the Awards
                            </Link>
                        </div>
                        <button type="button" onClick={() => setAgendaOpen(true)}
                            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:underline"
                            style={{ color: C.goldSoft }}>
                            <Download className="h-4 w-4" /> Download the full agenda
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* ===================== KEY FACTS ===================== */}
            <section aria-label="Key event details" className="relative z-10 -mt-24 sm:-mt-28 px-5 sm:px-6">
                <motion.div {...fadeUp} className="mx-auto max-w-6xl overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_70px_-35px_rgba(4,33,30,0.45)] ring-1 ring-black/5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-slate-100">
                        {facts.map(({ icon: Icon, label, value }, i) => (
                            <div key={label} className={`flex gap-4 p-6 lg:p-7 ${i % 2 === 1 ? "sm:border-l" : ""} ${i > 1 ? "sm:border-t lg:border-t-0" : ""} ${i > 0 ? "lg:border-l" : ""} border-slate-100`}>
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: `${C.jade}14`, color: C.jade }}>
                                    <Icon className="h-5 w-5" />
                                </span>
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: C.jade }}>{label}</p>
                                    <p className="mt-1.5 text-[15px] leading-snug font-medium text-slate-800">{value}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-6 py-3.5 text-center text-[13px] text-white/85" style={{ background: C.emerald }}>
                        <span className="font-semibold" style={{ color: C.goldSoft }}>Format</span>
                        One-day in-person conference · exhibition · curated one-to-one meetings · awards ceremony
                    </div>
                </motion.div>
            </section>

            {/* ===================== WHAT WE'LL EXAMINE ===================== */}
            <section aria-labelledby="themes-title" className="relative pt-20 pb-20 sm:pt-28 sm:pb-28">
                <div aria-hidden className="pointer-events-none absolute right-0 top-10 hidden h-[420px] w-[420px] opacity-[0.07] lg:block [mask-image:radial-gradient(circle,black,transparent_70%)]"
                    style={{ backgroundImage: SONGKET, backgroundSize: "88px 88px", filter: "brightness(0.4)" }} />
                <div className="mx-auto max-w-6xl px-5 sm:px-6">
                    <motion.div {...fadeUp} className="max-w-3xl">
                        <p className="text-xs font-bold uppercase tracking-[0.26em]" style={{ color: C.hibiscus }}>The programme</p>
                        <h2 id="themes-title" className="mt-3 font-serif text-3xl sm:text-[2.6rem] leading-tight text-slate-900">
                            What the conference will examine
                        </h2>
                        <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-slate-600">
                            Commercial disputes in Asia have grown larger in value, wider in cross-border reach, and harder to separate from corporate governance and capital planning. LexTalk World Kuala Lumpur 2027 will move beyond doctrinal theory to examine how organizations will manage dispute risk before, during, and after proceedings.
                        </p>
                    </motion.div>

                    <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                        {themes.map(({ icon: Icon, title, text }, i) => (
                            <motion.article key={title} {...fadeUp} transition={{ ...fadeUp.transition, delay: (i % 3) * 0.08 }}
                                className="group relative flex flex-col overflow-hidden rounded-3xl bg-white p-7 ring-1 ring-slate-200/80 shadow-[0_18px_45px_-35px_rgba(4,33,30,0.4)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-34px_rgba(4,33,30,0.5)]">
                                <div aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-[0.18] transition-transform duration-500 group-hover:scale-x-100" style={{ background: `linear-gradient(90deg, ${C.gold}, ${C.jade})` }} />
                                <div className="flex items-start justify-between">
                                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl text-white" style={{ background: `linear-gradient(150deg, ${C.jade}, ${C.emerald})` }}>
                                        <Icon className="h-5 w-5" />
                                    </span>
                                    <span className="font-serif text-4xl leading-none tabular-nums" style={{ color: `${C.gold}99` }}>{String(i + 1).padStart(2, "0")}</span>
                                </div>
                                <h3 className="mt-6 font-serif text-[1.35rem] leading-snug text-slate-900">{title}</h3>
                                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{text}</p>
                            </motion.article>
                        ))}
                    </div>

                    <motion.div {...fadeUp} id="agenda" className="mt-10 scroll-mt-28 flex flex-col items-start gap-5 rounded-3xl p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8 text-white" style={{ background: `linear-gradient(120deg, ${C.emerald}, ${C.jade})` }}>
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: C.goldSoft }}>One day · One track · 08:00 – 18:00 MYT</p>
                            <p className="mt-2 font-serif text-xl sm:text-2xl leading-snug">See the full programme: keynotes, six panels, live demos and the awards ceremony.</p>
                        </div>
                        <button type="button" onClick={() => setAgendaOpen(true)}
                            className="inline-flex shrink-0 items-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-semibold text-slate-950 transition-all hover:brightness-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30"
                            style={{ background: C.gold }}>
                            <Download className="h-4 w-4" /> Download the agenda
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* ===================== JOIN US ===================== */}
            <section aria-labelledby="join-title" className="relative isolate overflow-hidden py-20 sm:py-28 text-white" style={{ background: `linear-gradient(160deg, ${C.emerald}, ${C.night})` }}>
                <SongketBand className="absolute inset-x-0 top-0" />
                <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.07]" style={{ backgroundImage: SONGKET, backgroundSize: "88px 88px" }} />
                <div aria-hidden className="absolute -top-32 left-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full blur-[150px] opacity-20" style={{ background: C.gold }} />

                <div className="mx-auto max-w-6xl px-5 sm:px-6">
                    <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
                        <p className="text-xs font-bold uppercase tracking-[0.26em]" style={{ color: C.goldSoft }}>29 April 2027 · Kuala Lumpur</p>
                        <h2 id="join-title" className="mt-3 font-serif text-3xl sm:text-[2.6rem] leading-tight">Join us in Kuala Lumpur</h2>
                        <p className="mt-4 text-white/70 text-base sm:text-[17px]">Be part of the conversation on international arbitration and enterprise risk in Asia.</p>
                    </motion.div>

                    <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {actions.map(({ icon: Icon, title, text, cta, onClick, href }, i) => {
                            const inner = (
                                <>
                                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: `${C.gold}26`, color: C.goldSoft }}>
                                        <Icon className="h-5 w-5" />
                                    </span>
                                    <h3 className="mt-6 font-serif text-xl leading-snug">{title}</h3>
                                    <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-white/70">{text}</p>
                                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: C.goldSoft }}>
                                        {cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                    </span>
                                </>
                            );
                            const cls = "group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-7 text-left backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-[#d9ad5b]/50 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#d9ad5b]/40";
                            return (
                                <motion.div key={title} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.07 }}>
                                    {href
                                        ? <Link href={href} className={cls}>{inner}</Link>
                                        : <button type="button" onClick={onClick} className={`${cls} w-full`}>{inner}</button>}
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <Footer />

            <RegisterModal isOpen={registerOpen} onClose={() => setRegisterOpen(false)} defaultConference={MALAYSIA_2027.leadLabel} />
            <SpeakerApplyModal isOpen={speakerOpen} onClose={() => setSpeakerOpen(false)} defaultConference="LexTalk World Malaysia 2027" />
            <SponsorshipModal isOpen={sponsorOpen} onClose={() => setSponsorOpen(false)} />
            <AgendaModal isOpen={agendaOpen} onClose={() => setAgendaOpen(false)} eventSlug="malaysia-2027" fileName="LexTalk-World-Malaysia-2027-Agenda.pdf" />
            <FloatingAgendaButton eventSlug="malaysia-2027" />
        </main>
    );
}
