"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { CelebrationFireworks } from "@/components/CelebrationFireworks";

const STATS = [
    { number: "250+", label: "Legal Professionals" },
    { number: "50+", label: "Speakers" },
    { number: "10+", label: "Awardees" },
    { number: "10+", label: "Exhibitors" },
];

const SEEN_KEY = "mumbai2026ConcludedSeen";

/**
 * Thank-you popup announcing that Mumbai 2026 has concluded. Opens once per
 * browser session on its own, and again whenever `open` is set (e.g. from the
 * "Event Concluded" buttons on the page).
 */
export function MumbaiConcludedPopup({ open, onClose }: { open: boolean; onClose: () => void }) {
    const [auto, setAuto] = useState(false);

    useEffect(() => {
        try {
            if (sessionStorage.getItem(SEEN_KEY)) return;
        } catch { /* sessionStorage unavailable — show every time */ }
        const timer = setTimeout(() => setAuto(true), 700);
        return () => clearTimeout(timer);
    }, []);

    const visible = open || auto;
    const dismiss = () => {
        setAuto(false);
        onClose();
        try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* ignore */ }
    };

    return (
        <AnimatePresence>
            {visible && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
                        onClick={dismiss}
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="mumbai-concluded-title"
                        className="relative z-10 w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden text-center"
                    >
                        <button
                            onClick={dismiss}
                            aria-label="Close"
                            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                        >
                            <X size={16} className="text-white" />
                        </button>

                        <div className="relative bg-slate-900 px-8 pt-10 pb-8 overflow-hidden">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-40 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
                            <CelebrationFireworks duration={6000} salvo={3} intensity={0.6} />
                            <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-amber-500/30">
                                <CheckCircle2 className="w-8 h-8 text-slate-950" />
                            </div>
                            <p className="relative text-amber-400 text-[10px] font-bold uppercase tracking-[0.25em] mb-2">Mumbai · 8 December 2026</p>
                            <h2 id="mumbai-concluded-title" className="relative text-white font-serif text-2xl md:text-3xl font-bold leading-tight">
                                Thank You for Making<br />Mumbai 2026 a Success
                            </h2>
                        </div>

                        <div className="px-8 py-7">
                            <p className="text-slate-500 text-sm leading-relaxed mb-6">
                                LexTalk World Mumbai 2026 has concluded. To every delegate, speaker,
                                sponsor and awardee who joined us at the Radisson Blu — thank you for a
                                day of insight, networking and recognition.
                            </p>

                            <div className="grid grid-cols-4 gap-2 mb-7">
                                {STATS.map((s) => (
                                    <div key={s.label} className="text-center">
                                        <p className="text-lg font-black text-slate-900">{s.number}</p>
                                        <p className="text-[9px] uppercase tracking-wide text-slate-400 font-bold leading-tight mt-0.5">{s.label}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3">
                                <Link
                                    href="/singapore-2027"
                                    onClick={dismiss}
                                    className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 bg-slate-900 hover:bg-amber-500 text-white hover:text-slate-950 font-bold text-xs uppercase tracking-widest rounded-xl transition-all"
                                >
                                    Next: Singapore 2027
                                    <ArrowRight size={14} />
                                </Link>
                                <Link
                                    href="/show-guides"
                                    onClick={dismiss}
                                    className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 border border-slate-200 hover:border-slate-300 text-slate-700 font-bold text-xs uppercase tracking-widest rounded-xl transition-all"
                                >
                                    Show Guide
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
