"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight, CalendarDays, Clock, Crown, Download, Info, Landmark, Mail, MapPin,
    Mic, MonitorPlay, Store, Ticket, UserRound, Users, UtensilsCrossed,
} from "lucide-react";
import { MALAYSIA_2027 } from "@/lib/malaysia-2027";
import { ALL_SESSIONS } from "@/lib/malaysia-2027-agenda";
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
    { icon: Users, label: "Target attendance", value: "200 senior delegates" },
    { icon: Mic, label: "Speaker faculty", value: "50+ speakers targeted from corporate legal, government, academia and practice" },
];

// Section 2 — projected delegate mix (brochure page 5). Colours pass the
// colour-blind checks; every part is also labelled in text.
const delegateMix = [
    {
        share: 40, color: "#1a8a72", ink: "#ffffff", short: "In-house",
        label: "In-house counsel and legal leaders",
        text: "General Counsel, chief legal officers, heads of legal and corporate counsel responsible for contracts, disputes or compliance.",
    },
    {
        share: 30, color: "#d49a2a", ink: "#1c1917", short: "Law firms",
        label: "Law firm partners and counsel",
        text: "Litigation partners, arbitrators and construction claims specialists.",
    },
    {
        share: 30, color: "#c2333d", ink: "#ffffff", short: "Risk and advisory",
        label: "Risk, advisory and disputes specialists",
        text: "CFOs, risk officers and internal auditors, investigators, forensic advisers and asset recovery professionals.",
    },
];

const industries = [
    "Banking, financial services, insurance and takaful",
    "Construction, infrastructure and energy",
    "Telecoms, media, technology and data centres",
    "Plantations, manufacturing and industrial groups",
    "Government-linked companies and sovereign funds",
    "Healthcare, aviation and logistics",
];

// Section 3 teaser — counts come from the shared agenda so they never drift.
const programmeStats = [
    { value: ALL_SESSIONS.filter((x) => x.kind === "panel").length, label: "Panel discussions" },
    { value: ALL_SESSIONS.filter((x) => x.kind === "keynote").length, label: "Keynotes and addresses" },
    { value: ALL_SESSIONS.filter((x) => x.kind === "session").length, label: "Dialogues and case studies" },
    { value: "08–18", label: "Hours, MYT" },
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
    const [mixActive, setMixActive] = useState(0);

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
                        One-day in-person conference · exhibition · business networking · awards ceremony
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

            {/* ===================== 2. WHO YOU'LL MEET ===================== */}
            <section aria-labelledby="meet-title" className="relative isolate overflow-hidden py-20 sm:py-28">
                <div aria-hidden className="absolute -left-40 top-24 -z-10 h-[420px] w-[420px] rounded-full blur-[140px] opacity-[0.18]" style={{ background: C.gold }} />
                <div className="mx-auto max-w-6xl px-5 sm:px-6">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-0">
                        {/* Heading: first on phones, top-right on desktop */}
                        <motion.div {...fadeUp} className="lg:col-start-2 lg:row-start-1">
                                <p className="text-xs font-bold uppercase tracking-[0.26em]" style={{ color: C.hibiscus }}>Delegate profile</p>
                                <h2 id="meet-title" className="mt-3 font-serif text-3xl sm:text-[2.6rem] leading-tight text-slate-900">
                                    Who you&rsquo;ll meet <span className="italic" style={{ color: C.jade }}>in Kuala Lumpur</span>
                                </h2>
                                <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-slate-600">
                                    The people who carry legal exposure, and those who resolve it, in one room for a day.
                                </p>
                            </motion.div>

                        {/* Photo with headline figures */}
                        <motion.div {...fadeUp} className="relative lg:col-start-1 lg:row-span-2 lg:row-start-1 min-h-[420px] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-45px_rgba(4,33,30,0.7)] sm:min-h-[520px]">
                            <Image src="/malaysia-2027/delegates.jpg" alt="Two senior executives in conversation in a Kuala Lumpur office lobby"
                                fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover object-[42%_center]" />
                            <div aria-hidden className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 35%, ${C.night}cc 72%, ${C.night} 100%)` }} />

                            <div className="absolute right-4 top-4 max-w-[220px] rounded-2xl bg-white/90 p-4 shadow-lg backdrop-blur sm:right-5 sm:top-5">
                                <div className="flex items-center gap-1.5" aria-hidden>
                                    {[0, 1, 2].map((i) => (
                                        <UserRound key={i} className="h-5 w-5" strokeWidth={2.2} style={{ color: i === 0 ? C.gold : "#cbd5e1" }} />
                                    ))}
                                    <span className="ml-1 font-serif text-xl leading-none" style={{ color: C.emerald }}>1 in 3</span>
                                </div>
                                <p className="mt-2 text-[12.5px] leading-snug text-slate-600">
                                    We aim for one in three delegates to be a <span className="font-semibold text-slate-900">GC, C-suite executive or managing partner</span>.
                                </p>
                            </div>

                            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                                <p className="text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: C.goldSoft }}>Target attendance</p>
                                <p className="mt-1 flex items-baseline gap-3">
                                    <span className="font-serif text-7xl sm:text-8xl leading-none tabular-nums">200</span>
                                    <span className="text-[15px] font-medium leading-snug text-white/80">senior delegates<br />in one room</span>
                                </p>
                            </div>
                        </motion.div>

                        {/* Interactive mix and tiles */}
                        <div className="flex flex-col lg:col-start-2 lg:row-start-2">

                            <motion.div {...fadeUp} className="rounded-3xl bg-white p-5 lg:mt-8 ring-1 ring-slate-200/80 shadow-[0_24px_60px_-42px_rgba(4,33,30,0.5)] sm:p-7">
                                <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: C.jade }}>Projected delegate mix</p>
                                <div className="mt-5 grid grid-cols-1 items-center gap-6 sm:grid-cols-[176px_1fr] sm:gap-8">
                                    {/* Donut: 40 / 30 / 30, with a small gap between parts */}
                                    <div className="relative mx-auto h-44 w-44">
                                        <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90" role="img"
                                            aria-label={`Projected delegate mix: ${delegateMix.map((d) => `${d.share}% ${d.label}`).join(", ")}`}>
                                            {(() => {
                                                const r = 80, circ = 2 * Math.PI * r, gap = 3;
                                                let offset = 0;
                                                return delegateMix.map((d, i) => {
                                                    const len = (d.share / 100) * circ;
                                                    const el = (
                                                        <circle key={d.label} cx="100" cy="100" r={r} fill="none"
                                                            stroke={d.color} strokeWidth={mixActive === i ? 30 : 24}
                                                            strokeDasharray={`${len - gap} ${circ - len + gap}`} strokeDashoffset={-offset}
                                                            className="cursor-pointer transition-[stroke-width,opacity] duration-300"
                                                            style={{ opacity: mixActive === i ? 1 : 0.55 }}
                                                            onMouseEnter={() => setMixActive(i)} onClick={() => setMixActive(i)}>
                                                            <title>{`${d.label}: ${d.share}%`}</title>
                                                        </circle>
                                                    );
                                                    offset += len;
                                                    return el;
                                                });
                                            })()}
                                        </svg>
                                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                                            <span className="font-serif text-4xl leading-none tabular-nums text-slate-900">{delegateMix[mixActive].share}%</span>
                                            <span className="mt-1.5 max-w-[100px] text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">{delegateMix[mixActive].short}</span>
                                        </div>
                                    </div>

                                    <ul className="space-y-2">
                                        {delegateMix.map((d, i) => {
                                            const active = mixActive === i;
                                            return (
                                                <li key={d.label}>
                                                    <button type="button" aria-pressed={active}
                                                        onMouseEnter={() => setMixActive(i)} onFocus={() => setMixActive(i)} onClick={() => setMixActive(i)}
                                                        className={`w-full rounded-2xl px-4 py-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f5a50]/40 ${active ? "bg-[#f8f4ea]" : "hover:bg-slate-50"}`}>
                                                        <span className="flex items-center gap-3">
                                                            <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: d.color }} />
                                                            <span className="w-11 shrink-0 font-serif text-xl tabular-nums text-slate-900">{d.share}%</span>
                                                            <span className={`text-[15px] leading-snug ${active ? "font-semibold text-slate-900" : "text-slate-600"}`}>{d.label}</span>
                                                        </span>
                                                        <span className={`grid transition-all duration-300 ${active ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                                                            <span className="overflow-hidden pl-[68px] text-[13.5px] leading-relaxed text-slate-500">{d.text}</span>
                                                        </span>
                                                    </button>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </div>
                            </motion.div>

                            <motion.div {...fadeUp} className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="rounded-2xl p-5 text-white" style={{ background: `linear-gradient(140deg, ${C.jade}, ${C.emerald})` }}>
                                    <p className="flex items-baseline gap-2">
                                        <span className="font-serif text-4xl leading-none" style={{ color: C.goldSoft }}>50+</span>
                                        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/80">Target</span>
                                    </p>
                                    <p className="mt-2 text-[13.5px] leading-relaxed text-white/75">Speakers from corporate legal, government, academia and private practice, announced as they&rsquo;re confirmed.</p>
                                </div>
                                <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/80">
                                    <Landmark className="h-5 w-5" style={{ color: C.jade }} />
                                    <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
                                        <span className="font-semibold text-slate-900">Also joining:</span> regulators, arbitration institutions and LegalTech providers.
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Industries ribbon */}
                    <motion.div {...fadeUp} className="relative isolate mt-12 overflow-hidden rounded-3xl py-6 text-white sm:flex sm:items-center" style={{ background: `linear-gradient(110deg, ${C.night}, ${C.emerald})` }}>
                        <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.07]" style={{ backgroundImage: SONGKET, backgroundSize: "64px 64px" }} />
                        <p className="shrink-0 px-6 pb-4 text-[11px] font-bold uppercase tracking-[0.22em] sm:pb-0 sm:pr-2 sm:pl-8" style={{ color: C.goldSoft }}>
                            Industries<br className="hidden sm:block" /> in focus
                        </p>
                        <div className="group relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
                            <ul className="flex w-max animate-marquee gap-3 pr-3 group-hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:px-6">
                                {[...industries, ...industries].map((i, n) => (
                                    <li key={n} aria-hidden={n >= industries.length}
                                        className={`shrink-0 whitespace-nowrap rounded-full bg-white/[0.08] px-4 py-2 text-[13.5px] font-medium text-white/90 ring-1 ring-white/15 ${n >= industries.length ? "motion-reduce:hidden" : ""}`}>
                                        {i}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ===================== 3. CONFERENCE PROGRAMME (teaser) ===================== */}
            <section id="agenda" aria-labelledby="programme-title" className="relative isolate scroll-mt-24 overflow-hidden py-16 sm:py-20 text-white" style={{ background: `linear-gradient(160deg, ${C.night} 0%, ${C.emerald} 100%)` }}>
                <SongketBand className="absolute inset-x-0 top-0" />
                <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.06]" style={{ backgroundImage: SONGKET, backgroundSize: "88px 88px" }} />
                <div aria-hidden className="absolute -right-32 -top-20 -z-10 h-[380px] w-[380px] rounded-full blur-[150px] opacity-20" style={{ background: C.gold }} />

                <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
                    <motion.div {...fadeUp}>
                        <p className="text-xs font-bold uppercase tracking-[0.26em]" style={{ color: C.goldSoft }}>Conference programme</p>
                        <h2 id="programme-title" className="mt-3 font-serif text-3xl sm:text-[2.6rem] leading-tight">
                            One day. <span className="italic" style={{ color: C.goldSoft }}>One track.</span>
                        </h2>
                        <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm sm:text-[15px] font-semibold text-white/85">
                            <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" style={{ color: C.gold }} /> Thursday, 29 April 2027</span>
                            <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4" style={{ color: C.gold }} /> 08:00 – 18:00 MYT</span>
                        </p>
                        <p className="mt-5 max-w-xl text-base sm:text-[17px] leading-relaxed text-white/75">
                            Six panels, keynotes from the bench and the funding market, a General Counsel and CFO fireside chat, and live DisputeTech demos.
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                            <Link href="/malaysia-2027/agenda"
                                className="group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-semibold text-slate-950 transition-all hover:brightness-105 hover:shadow-[0_12px_36px_-10px_rgba(217,173,91,0.8)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30"
                                style={{ background: C.gold }}>
                                View the full agenda <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                            <button type="button" onClick={() => setAgendaOpen(true)}
                                className="inline-flex items-center justify-center gap-2 text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:underline"
                                style={{ color: C.goldSoft }}>
                                <Download className="h-4 w-4" /> Download Agenda (PDF)
                            </button>
                        </div>
                        <p className="mt-5 inline-flex items-start gap-2 text-[13px] text-white/55">
                            <Info className="mt-0.5 h-4 w-4 shrink-0" /> Provisional programme. Sessions and speakers are subject to confirmation.
                        </p>
                    </motion.div>

                    <motion.dl {...fadeUp} className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10">
                        {programmeStats.map((st) => (
                            <div key={st.label} className="flex flex-col-reverse p-6 sm:p-7" style={{ background: `${C.night}d9` }}>
                                <dt className="mt-3 text-[13.5px] leading-snug text-white/65">{st.label}</dt>
                                <dd className="font-serif text-4xl sm:text-5xl leading-none tabular-nums" style={{ color: C.goldSoft }}>{st.value}</dd>
                            </div>
                        ))}
                    </motion.dl>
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
