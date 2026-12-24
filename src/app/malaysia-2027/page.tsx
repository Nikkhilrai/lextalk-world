"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight, Building2, CalendarDays, Crown, Download, Coins, FileWarning, Gavel, Landmark, Mail, MapPin,
    Mic, MonitorPlay, Scale, ScanSearch, Store, Ticket, Trophy, Users, UtensilsCrossed,
} from "lucide-react";
import { MALAYSIA_2027 } from "@/lib/malaysia-2027";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SponsorshipModal } from "@/components/SponsorshipModal";
import { RegisterModal } from "@/components/RegisterModal";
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

// "Why Malaysia, why now?" — regulatory and market shifts from the brochure (page 2).
const marketShifts = [
    { title: "Third-party funding", text: "The 2026 Code of Practice and what it means for funding arbitration claims." },
    { title: "AIAC Suite of Rules 2026", text: "Institutional reforms, the AIAC Court of Arbitration and Arb-Med-Arb." },
    { title: "Court enforcement", text: "Foreign awards, procedural challenges and the limits of judicial review." },
    { title: "Corporate governance", text: "The Malaysian Code on Corporate Governance 2026, effective 1 January 2027." },
    { title: "A wider regulatory perimeter", text: "PDPA amendments and developments in ASEAN digital economy regulation." },
    { title: "Commercial exposure", text: "MRT3, ECRL, the Johor–Singapore SEZ and data centres: risk across major investments." },
];

// Partnership options, from the Malaysia 2027 brochure (page 6). Benefits are as the
// brochure states them; no prices or availability are promised on the page.
const PARTNER_INTERESTS = {
    conference: "Conference sponsorship",
    sessions: "Session or luncheon partnership",
    exhibition: "Exhibition space",
    disputeTech: "DisputeTech Zone partnership",
    association: "Association partnership",
    unsure: "Not sure yet, please advise",
} as const;

const partnerOptions = [
    {
        key: "conference" as const, icon: Crown, eyebrow: "Headline visibility",
        title: "Conference sponsorship",
        text: "Put your firm at the front of the conference, from naming rights to a seat on a panel.",
        tiers: [
            "Title Sponsor",
            "Powered By",
            "Diamond Sponsor",
            "Platinum Sponsor",
            "Gold Sponsor",
        ],
    },
    {
        key: "sessions" as const, icon: UtensilsCrossed, eyebrow: "Own a moment of the day",
        title: "Session and luncheon partnerships",
        text: "Attach your name to a session, the delegate luncheon or the lanyard every guest wears.",
        tiers: [
            "Session Sponsor",
            "Exclusive Luncheon Partner",
            "Lanyard Sponsor",
        ],
    },
    {
        key: "exhibition" as const, icon: Store, eyebrow: "Meet delegates all day",
        title: "Exhibition space",
        text: "Delegates visit the exhibition at breakfast, both coffee breaks and lunch.",
        tiers: [
            "Exhibitor",
            "Association Partner",
        ],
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
    const [speakerOpen, setSpeakerOpen] = useState(false);
    const [registerOpen, setRegisterOpen] = useState(false);
    const [brochureOpen, setBrochureOpen] = useState(false);
    const [sponsorOpen, setSponsorOpen] = useState(false);
    const [sponsorInterest, setSponsorInterest] = useState<string | undefined>(undefined);
    const openProposal = (interest?: string) => { setSponsorInterest(interest); setSponsorOpen(true); };
    const [agendaOpen, setAgendaOpen] = useState(false);

    const actions = [
        {
            icon: Ticket, title: "Register Interest",
            text: "Leave your details and we’ll let you know when registration opens.",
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
            cta: "See partnership options", href: "#sponsor",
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
                            LexTalk World APAC Malaysia 2027
                        </p>
                        <p className="mt-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                            International Legal Conference &amp; Exhibition
                        </p>
                        <h1 className="mt-6 font-serif text-[2.35rem] leading-[1.08] sm:text-5xl lg:text-[3.6rem] tracking-tight">
                            The Boardroom{" "}
                            <span className="italic" style={{ color: C.goldSoft }}>and the Courtroom</span>
                        </h1>
                        <p className="mt-4 font-serif text-xl sm:text-2xl text-white/90">Where corporate strategy meets the courtroom.</p>
                        <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm sm:text-[15px] font-semibold text-white">
                            <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" style={{ color: C.gold }} /> Thursday, 29 April 2027</span>
                            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" style={{ color: C.gold }} /> Kuala Lumpur, Malaysia</span>
                        </p>
                        <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-white/80">
                            Join corporate counsel, disputes lawyers, arbitrators and finance leaders for a day on construction claims, cross-border arbitration and the financial impact of commercial disputes.
                        </p>
                        <div className="mt-8 grid grid-cols-1 gap-3 sm:inline-grid sm:grid-cols-2 sm:gap-4">
                            <button type="button" onClick={() => setRegisterOpen(true)}
                                className="group inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-[15px] font-semibold text-slate-950 transition-all hover:brightness-105 hover:shadow-[0_12px_40px_-10px_rgba(217,173,91,0.7)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30"
                                style={{ background: C.gold }}>
                                <Ticket className="h-4 w-4" /> Register Interest
                            </button>
                            <a href="#sponsor"
                                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-semibold text-slate-900 transition-all hover:bg-[#f8f4ea] hover:shadow-[0_12px_40px_-12px_rgba(255,255,255,0.5)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30">
                                <Landmark className="h-4 w-4" /> Explore Sponsorship
                            </a>
                        </div>
                        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold">
                            <button type="button" onClick={() => setBrochureOpen(true)}
                                className="inline-flex items-center gap-2 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:underline"
                                style={{ color: C.goldSoft }}>
                                <Download className="h-4 w-4" /> Download Conference Brochure
                            </button>
                            <button type="button" onClick={() => setSpeakerOpen(true)}
                                className="inline-flex items-center gap-2 text-white/80 underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:underline">
                                <Mic className="h-4 w-4" /> Apply to Speak
                            </button>
                            <Link href="/malaysia-2027/nominate"
                                className="inline-flex items-center gap-2 text-white/80 underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:underline">
                                <Trophy className="h-4 w-4" /> Submit a Nomination
                            </Link>
                        </div>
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

            {/* ===================== WHY MALAYSIA, WHY NOW ===================== */}
            <section aria-labelledby="why-title" className="relative pt-20 pb-16 sm:pt-28 sm:pb-20">
                <div className="mx-auto max-w-6xl px-5 sm:px-6">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
                        <motion.div {...fadeUp} className="lg:sticky lg:top-28 lg:self-start">
                            <p className="text-xs font-bold uppercase tracking-[0.26em]" style={{ color: C.hibiscus }}>Regulatory and market shifts</p>
                            <h2 id="why-title" className="mt-3 font-serif text-3xl sm:text-[2.6rem] leading-tight text-slate-900">
                                Why Malaysia, <span className="italic" style={{ color: C.jade }}>why now?</span>
                            </h2>
                            <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-slate-600">
                                A construction claim can change a project budget long before it reaches a hearing. In Kuala Lumpur, we&rsquo;ll examine how companies choose an arbitration seat, fund a claim and recover assets across borders. The programme also looks at joint ventures and commercial disputes between Southeast Asia and the Gulf.
                            </p>
                            <div className="mt-8 rounded-2xl border-l-4 bg-white p-5 shadow-[0_18px_45px_-38px_rgba(4,33,30,0.5)]" style={{ borderColor: C.gold }}>
                                <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: C.jade }}>Regional relevance</p>
                                <p className="mt-2 text-[15px] leading-relaxed text-slate-700">
                                    Shariah-compliant dispute resolution and growing commercial links between ASEAN and the Gulf bring distinct perspectives to the Malaysian market.
                                </p>
                            </div>
                        </motion.div>

                        <div>
                            <ol className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-8">
                                {marketShifts.map(({ title, text }, i) => (
                                    <motion.li key={title} {...fadeUp} transition={{ ...fadeUp.transition, delay: (i % 2) * 0.06 }}
                                        className="flex gap-4 border-t py-6" style={{ borderColor: `${C.jade}26` }}>
                                        <span className="w-8 shrink-0 font-serif text-2xl leading-none tabular-nums" style={{ color: C.gold }}>{String(i + 1).padStart(2, "0")}</span>
                                        <div>
                                            <h3 className="text-[17px] font-semibold text-slate-900">{title}</h3>
                                            <p className="mt-1.5 text-[14.5px] leading-relaxed text-slate-600">{text}</p>
                                        </div>
                                    </motion.li>
                                ))}
                            </ol>
                            <p className="mt-2 border-t pt-4 text-xs text-slate-400" style={{ borderColor: `${C.jade}26` }}>
                                Sources: BHEUU Code of Practice 2026; Securities Commission Malaysia, MCCG 2026.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <SongketBand className="opacity-40" />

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

            {/* ===================== SPONSOR OR EXHIBIT ===================== */}
            <section id="sponsor" aria-labelledby="sponsor-title" className="relative scroll-mt-24 bg-white py-16 sm:py-24">
                <SongketBand className="absolute inset-x-0 top-0 opacity-40" />
                <div className="mx-auto max-w-6xl px-5 sm:px-6">
                    <motion.div {...fadeUp} className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-3xl">
                            <p className="text-xs font-bold uppercase tracking-[0.26em]" style={{ color: C.hibiscus }}>Sponsor or exhibit</p>
                            <h2 id="sponsor-title" className="mt-3 font-serif text-3xl sm:text-[2.6rem] leading-tight text-slate-900">
                                Partner with us in Kuala Lumpur
                            </h2>
                            <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-slate-600">
                                Choose the role that fits your priorities, from contributing to a panel to hosting the conference luncheon. Pick an option and we&rsquo;ll send you the partnership proposal.
                            </p>
                        </div>
                        <a href="mailto:partnerships@lextalkworld.in?subject=Malaysia%202027%20partnership%20proposal"
                            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full px-5 py-2.5 text-sm font-semibold text-[#0a3d36] ring-1 ring-[#0a3d36]/20 transition-colors hover:bg-[#0a3d36] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0a3d36]/30 lg:self-auto">
                            <Mail className="h-4 w-4" /> partnerships@lextalkworld.in
                        </a>
                    </motion.div>

                    <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                        {partnerOptions.map(({ key, icon: Icon, eyebrow, title, text, tiers }, i) => (
                            <motion.article key={key} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }}
                                className={`group relative flex flex-col overflow-hidden rounded-3xl p-6 sm:p-7 ring-1 ring-slate-200/80 shadow-[0_18px_45px_-35px_rgba(4,33,30,0.4)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-34px_rgba(4,33,30,0.5)] ${i === 2 ? "md:col-span-2 lg:col-span-1" : ""}`}
                                style={{ background: C.ivory }}>
                                <div aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${C.gold}, ${C.jade})` }} />
                                <div className="flex items-center gap-3">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white" style={{ background: `linear-gradient(150deg, ${C.jade}, ${C.emerald})` }}>
                                        <Icon className="h-5 w-5" />
                                    </span>
                                    <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: C.jade }}>{eyebrow}</p>
                                </div>
                                <h3 className="mt-5 font-serif text-[1.4rem] leading-snug text-slate-900">{title}</h3>
                                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{text}</p>

                                <ul className="mt-5 flex flex-1 flex-wrap content-start gap-2" aria-label={`${title} options`}>
                                    {tiers.map((t) => (
                                        <li key={t} className="rounded-full bg-white px-3 py-1.5 text-[12.5px] font-medium text-slate-700 ring-1 ring-slate-200">
                                            {t}
                                        </li>
                                    ))}
                                </ul>

                                <button type="button" onClick={() => openProposal(PARTNER_INTERESTS[key])}
                                    className="mt-6 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-3.5 text-[13px] sm:px-6 sm:text-sm font-semibold text-white transition-colors hover:bg-[#04211e] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0a3d36]/30"
                                    style={{ background: C.emerald }}>
                                    Request partnership proposal <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                                </button>
                            </motion.article>
                        ))}
                    </div>

                    {/* DisputeTech Zone */}
                    <motion.div {...fadeUp}
                        className="relative isolate mt-5 flex flex-col gap-5 overflow-hidden rounded-3xl px-6 py-6 text-white sm:px-8 lg:mt-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10"
                        style={{ background: `linear-gradient(125deg, ${C.night} 0%, ${C.emerald} 60%, ${C.jade} 100%)` }}>
                        <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.08]" style={{ backgroundImage: SONGKET, backgroundSize: "72px 72px" }} />
                        <div className="flex items-start gap-4">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl" style={{ background: `${C.gold}26`, color: C.goldSoft }}>
                                <MonitorPlay className="h-5 w-5" />
                            </span>
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: C.goldSoft }}>
                                    DisputeTech Zone · <span className="whitespace-nowrap">15:20 – 15:40 MYT</span>
                                </p>
                                <p className="mt-1.5 text-[15px] leading-relaxed text-white/85">
                                    Live demos of digital evidence, document review and investigations tools. The zone partner gets showcase branding and a demo slot.
                                </p>
                            </div>
                        </div>
                        <button type="button" onClick={() => openProposal(PARTNER_INTERESTS.disputeTech)}
                            className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-[13px] sm:text-sm font-semibold text-slate-950 transition-all hover:brightness-105 hover:shadow-[0_12px_36px_-10px_rgba(217,173,91,0.8)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30"
                            style={{ background: C.gold }}>
                            Request partnership proposal <ArrowRight className="h-4 w-4" />
                        </button>
                    </motion.div>

                    <p className="mt-6 text-center text-xs leading-relaxed text-slate-400">
                        Benefits and speaking roles are subject to availability and final programme approval.
                    </p>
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

                    <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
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

            <RegisterModal
                isOpen={registerOpen}
                onClose={() => setRegisterOpen(false)}
                defaultConference={MALAYSIA_2027.leadLabel}
                defaultJoinAs="Register as Delegate"
                successTitle="Thank you"
                successMessage="We’ll email you when registration opens."
            />
            <AgendaModal isOpen={brochureOpen} onClose={() => setBrochureOpen(false)} eventSlug="malaysia-2027"
                title="Conference Brochure" subtitle="Programme, audience and partnership options for Kuala Lumpur 2027"
                downloadLabel="Download Brochure" fileName="LexTalk-World-Malaysia-2027-Brochure.pdf" />
            <SpeakerApplyModal isOpen={speakerOpen} onClose={() => setSpeakerOpen(false)} defaultConference="LexTalk World Malaysia 2027" />
            <SponsorshipModal
                isOpen={sponsorOpen}
                onClose={() => setSponsorOpen(false)}
                event="Malaysia 2027"
                interestOptions={Object.values(PARTNER_INTERESTS)}
                defaultInterest={sponsorInterest}
            />
            <AgendaModal isOpen={agendaOpen} onClose={() => setAgendaOpen(false)} eventSlug="malaysia-2027" fileName="LexTalk-World-Malaysia-2027-Agenda.pdf" />
            <FloatingAgendaButton eventSlug="malaysia-2027" />
        </main>
    );
}
