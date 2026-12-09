"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, CalendarDays, Camera, MapPin, X } from "lucide-react";
import { CelebrationFireworks } from "@/components/CelebrationFireworks";

/**
 * Shown in place of every Mumbai 2026 form and pass page now that the event
 * (8 December 2026) has concluded. Registration, payments and nominations for
 * Mumbai are also closed server-side — see OPEN_CONFERENCES in lib/delegate-pricing.
 */

const STATS = [
    { value: "170+", label: "Legal Professionals" },
    { value: "50+", label: "Speakers" },
    { value: "10+", label: "Awardees" },
    { value: "10+", label: "Exhibitors" },
];

const DEFAULT_MESSAGE =
    "LexTalk World Mumbai 2026 has concluded. To every delegate, speaker, sponsor and awardee who joined us on 8 December — thank you for making it a day to remember. Registrations and payments for Mumbai are now closed.";

/** Thin gold rule with a diamond in the middle. */
function Ornament() {
    return (
        <div className="flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-12 md:w-20 bg-gradient-to-r from-transparent to-amber-500/70" />
            <span className="w-1.5 h-1.5 rotate-45 bg-amber-400" />
            <span className="h-px w-12 md:w-20 bg-gradient-to-l from-transparent to-amber-500/70" />
        </div>
    );
}

/** Gold L-shaped accent for each corner of the frame. */
function Corner({ className }: { className: string }) {
    return <span aria-hidden="true" className={`absolute w-6 h-6 border-amber-500/60 ${className}`} />;
}

type ConcludedText = {
    eyebrow?: string;
    /** Headline; defaults to "Thank you, Mumbai." with Mumbai in gold. */
    title?: string;
    message?: string;
};

/** The framed message card, shared by the closed pages and the /mumbai-2026 popup. */
export function MumbaiConcludedCard({
    eyebrow = "LexTalk World Mumbai 2026",
    title,
    message = DEFAULT_MESSAGE,
    onClose,
}: ConcludedText & { onClose?: () => void }) {
    const fade = (delay: number) => ({
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, delay, ease: "easeOut" as const },
    });

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative rounded-[28px] border border-amber-500/15 bg-gradient-to-b from-white/[0.05] to-white/[0.015] backdrop-blur-sm px-5 py-9 md:px-12 md:py-10 [@media(max-height:720px)]:py-6 text-center shadow-[0_40px_120px_-40px_rgba(245,158,11,0.25)]"
        >
            {onClose && (
                <button
                    onClick={onClose}
                    aria-label="Close"
                    className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                >
                    <X size={16} />
                </button>
            )}
            <Corner className="top-3 left-3 border-t border-l rounded-tl-xl" />
            <Corner className="top-3 right-3 border-t border-r rounded-tr-xl" />
            <Corner className="bottom-3 left-3 border-b border-l rounded-bl-xl" />
            <Corner className="bottom-3 right-3 border-b border-r rounded-br-xl" />

            <motion.p {...fade(0.15)} className={`text-amber-400/90 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.35em] mb-4 ${onClose ? "px-8" : ""}`}>
                {eyebrow} · Event Concluded
            </motion.p>

            <motion.h1 {...fade(0.3)} className="font-serif text-[2.1rem] md:text-5xl font-bold text-white leading-[1.08] mb-4 [@media(max-height:720px)]:mb-3">
                {title ?? (
                    <>
                        Thank you,{" "}
                        <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">
                            Mumbai.
                        </span>
                    </>
                )}
            </motion.h1>

            <motion.div {...fade(0.4)} className="mb-4 md:mb-5"><Ornament /></motion.div>

            <motion.p {...fade(0.5)} className="text-slate-300/80 text-[15px] md:text-base leading-relaxed [@media(max-height:720px)]:text-sm [@media(max-height:720px)]:leading-snug max-w-xl mx-auto mb-4 md:mb-5">
                {message}
            </motion.p>

            <motion.div {...fade(0.6)} className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-slate-400 text-xs md:text-sm mb-6 [@media(max-height:720px)]:hidden">
                <span className="inline-flex items-center gap-2"><CalendarDays size={15} className="text-amber-500" /> 8 December 2026</span>
                <span className="inline-flex items-center gap-2"><MapPin size={15} className="text-amber-500" /> Radisson Blu Mumbai International Airport</span>
            </motion.div>

            {/* Stats */}
            <motion.div {...fade(0.7)} className="grid grid-cols-4 border-y border-white/[0.08] mb-6 [@media(max-height:720px)]:mb-4">
                {STATS.map((s, i) => (
                    <div key={s.label} className={`py-3 md:py-4 ${i > 0 ? "border-l border-white/[0.08]" : ""}`}>
                        <div className="font-serif text-xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-amber-200 to-amber-500">{s.value}</div>
                        <div className="text-slate-500 text-[8px] md:text-[10px] uppercase tracking-[0.12em] md:tracking-[0.2em] mt-1 leading-tight px-1">{s.label}</div>
                    </div>
                ))}
            </motion.div>

            {/* What's next */}
            <motion.div {...fade(0.8)} className="grid grid-cols-2 sm:flex sm:flex-row sm:flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                <Link
                    href="/singapore-2027"
                    onClick={onClose}
                    className="group col-span-2 inline-flex items-center justify-center gap-2 px-5 sm:px-4 py-3 whitespace-nowrap bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs uppercase tracking-widest sm:tracking-wider rounded-xl shadow-lg shadow-amber-500/20 transition-all"
                >
                    Next: Singapore · 4 Feb 2027
                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/show-guides" onClick={onClose} className="inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-3 whitespace-nowrap border border-white/15 hover:border-amber-500/40 hover:bg-white/[0.04] text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider rounded-xl transition-all">
                    <BookOpen size={15} className="text-amber-400 shrink-0" />
                    <span><span className="hidden sm:inline">Mumbai </span>Show Guide</span>
                </Link>
                <Link href="/mumbai-2026/gallery" onClick={onClose} className="inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-3 whitespace-nowrap border border-white/15 hover:border-amber-500/40 hover:bg-white/[0.04] text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider rounded-xl transition-all">
                    <Camera size={15} className="text-amber-400 shrink-0" />
                    Event Photos
                </Link>
            </motion.div>

            <motion.p {...fade(0.9)} className="text-slate-500 text-[11px] md:text-xs mt-5 [@media(max-height:720px)]:hidden">
                Already registered or have a question about your pass? Write to{" "}
                <a href="mailto:info@lextalkworld.in" className="text-slate-300 hover:text-amber-400 underline underline-offset-2">info@lextalkworld.in</a>.
            </motion.p>
        </motion.div>
    );
}

export function MumbaiConcluded({
    eyebrow = "LexTalk World Mumbai 2026",
    title,
    message = DEFAULT_MESSAGE,
}: ConcludedText) {
    return (
        <section className="relative overflow-hidden bg-[#070b10] min-h-[100svh] flex items-center pt-24 pb-10 md:pt-28 md:pb-10 [@media(max-height:720px)]:pt-[5.75rem] [@media(max-height:720px)]:pb-4">
            {/* Ambient light */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 opacity-[0.035]"
                    style={{ backgroundImage: "radial-gradient(circle, #f59e0b 0.6px, transparent 0.6px)", backgroundSize: "28px 28px" }} />
                <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[460px] bg-amber-500/[0.09] rounded-full blur-[150px]" />
                <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#070b10] to-transparent" />
            </div>

            <CelebrationFireworks sides />

            <div className="container mx-auto px-5 max-w-3xl relative z-10 w-full">
                <MumbaiConcludedCard eyebrow={eyebrow} title={title} message={message} />
            </div>
        </section>
    );
}
