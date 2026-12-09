"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, CalendarDays, CheckCircle2, MapPin } from "lucide-react";

/**
 * Shown in place of every Mumbai 2026 form and pass page now that the event
 * (8 December 2026) has concluded. Registration, payments and nominations for
 * Mumbai are also closed server-side — see OPEN_CONFERENCES in lib/delegate-pricing.
 */

const STATS = [
    { value: "250+", label: "Legal Professionals" },
    { value: "50+", label: "Speakers" },
    { value: "10+", label: "Awardees" },
    { value: "10+", label: "Exhibitors" },
];

export function MumbaiConcluded({
    eyebrow = "LexTalk World Mumbai 2026",
    title = "Thank you, Mumbai.",
    message = "LexTalk World Mumbai 2026 has concluded. To every delegate, speaker, sponsor and awardee who joined us on 8 December — thank you for making it a day to remember. Registrations and payments for Mumbai are now closed.",
    compact = false,
}: {
    eyebrow?: string;
    title?: string;
    message?: string;
    /** Less vertical padding, for pages that already have their own hero. */
    compact?: boolean;
}) {
    return (
        <section className={`relative overflow-hidden bg-[#0a0e12] ${compact ? "py-16 md:py-20" : "min-h-[80vh] flex items-center pt-32 pb-20 md:pt-40 md:pb-28"}`}>
            {/* Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 opacity-[0.04]"
                    style={{ backgroundImage: "radial-gradient(circle, #f59e0b 0.6px, transparent 0.6px)", backgroundSize: "28px 28px" }} />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[760px] h-[380px] bg-amber-500/10 rounded-full blur-[140px]" />
                <div className="absolute bottom-0 right-0 w-[420px] h-[420px] bg-amber-400/5 rounded-full blur-[120px]" />
            </div>

            <div className="container mx-auto px-5 max-w-3xl relative z-10 text-center w-full">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                >
                    {/* Seal */}
                    <div className="relative mx-auto mb-8 w-20 h-20">
                        <div className="absolute inset-0 rounded-full bg-amber-500/20 blur-xl" />
                        <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-xl shadow-amber-500/30 ring-4 ring-amber-500/15">
                            <CheckCircle2 size={36} strokeWidth={2} className="text-slate-950" />
                        </div>
                    </div>

                    <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-400 text-[10px] font-bold uppercase tracking-[0.25em] mb-6">
                        {eyebrow} · Event Concluded
                    </span>

                    <h1 className="font-serif text-4xl md:text-6xl font-bold text-white leading-[1.1] mb-6">
                        {title}
                    </h1>

                    <p className="text-slate-400 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
                        {message}
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-slate-500 text-sm mb-10">
                        <span className="inline-flex items-center gap-2"><CalendarDays size={15} className="text-amber-500" /> 8 December 2026</span>
                        <span className="inline-flex items-center gap-2"><MapPin size={15} className="text-amber-500" /> Radisson Blu Mumbai International Airport</span>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-12">
                        {STATS.map((s, i) => (
                            <motion.div
                                key={s.label}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.25 + i * 0.08 }}
                                className="rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-5"
                            >
                                <div className="font-serif text-2xl md:text-3xl font-bold text-amber-400">{s.value}</div>
                                <div className="text-slate-500 text-[10px] uppercase tracking-widest mt-1">{s.label}</div>
                            </motion.div>
                        ))}
                    </div>

                    {/* What's next */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                        <Link
                            href="/singapore-2027"
                            className="group inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs uppercase tracking-widest rounded-xl shadow-lg shadow-amber-500/20 transition-all"
                        >
                            Next: Singapore · 4 Feb 2027
                            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            href="/show-guides"
                            className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/15 hover:border-amber-500/40 hover:bg-white/[0.04] text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all"
                        >
                            <BookOpen size={15} className="text-amber-400" />
                            Mumbai Show Guide
                        </Link>
                    </div>

                    <p className="text-slate-600 text-xs mt-8">
                        Already registered or have a question about your pass? Write to{" "}
                        <a href="mailto:info@lextalkworld.in" className="text-slate-400 hover:text-amber-400 underline underline-offset-2">info@lextalkworld.in</a>.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
