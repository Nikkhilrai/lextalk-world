"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";

interface EventSelectionModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function EventSelectionModal({ isOpen, onClose }: EventSelectionModalProps) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        document.body.style.overflow = isOpen ? "hidden" : "unset";
        return () => { document.body.style.overflow = "unset"; };
    }, [isOpen]);

    if (!mounted) return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
                        onClick={onClose}
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="relative z-10 w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden"
                    >
                        {/* Close */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
                        >
                            <X size={16} className="text-slate-600" />
                        </button>

                        {/* Header */}
                        <div className="px-7 pt-8 pb-5 border-b border-slate-100">
                            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-amber-600 mb-1">LexTalk World · 2026–27</p>
                            <h2 className="text-2xl font-serif font-bold text-slate-900">Choose Your Event</h2>
                            <p className="text-slate-400 text-sm mt-1">Select the conference you&apos;d like to attend and secure your delegate pass.</p>
                        </div>

                        {/* Cards */}
                        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto w-full">
                            {/* Mumbai Card — concluded */}
                            <div className="group relative rounded-2xl overflow-hidden border border-slate-200 hover:border-amber-300 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/10">
                                {/* Background gradient */}
                                <div className="absolute inset-0 bg-gradient-to-br from-amber-950 via-slate-900 to-slate-950" />
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.2),transparent_60%)]" />

                                <div className="relative p-6">
                                    <div className="flex items-center justify-between mb-5">
                                        <span className="text-[9px] font-black uppercase tracking-[0.3em] text-amber-400 px-2.5 py-1 bg-amber-500/10 rounded-full border border-amber-500/20">
                                            Mumbai, India
                                        </span>
                                        <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 px-2.5 py-1 bg-slate-500/10 rounded-full border border-slate-500/20">
                                            Concluded
                                        </span>
                                    </div>

                                    <h3 className="font-serif text-xl font-bold text-white leading-tight mb-2">
                                        LexTalk World<br />
                                        <span className="text-amber-400">Mumbai 2026</span>
                                    </h3>

                                    <div className="space-y-2 mb-6">
                                        <div className="flex items-center gap-2 text-slate-400">
                                            <Calendar size={12} className="text-amber-500 flex-shrink-0" />
                                            <span className="text-xs">December 8, 2026</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-slate-400">
                                            <MapPin size={12} className="text-amber-500 flex-shrink-0" />
                                            <span className="text-xs">Radisson Blu Mumbai International Airport</span>
                                        </div>
                                    </div>

                                    <div className="w-full flex items-center justify-center gap-2 py-3 bg-slate-800/60 text-slate-500 font-bold text-[11px] uppercase tracking-widest rounded-xl cursor-not-allowed select-none border border-slate-700/40">
                                        Event Concluded
                                    </div>
                                </div>
                            </div>

                            {/* Singapore Card */}
                            <div className="group relative rounded-2xl overflow-hidden border border-slate-200 hover:border-emerald-300 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/10">
                                {/* Background gradient */}
                                <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950" />
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.25),transparent_60%)]" />

                                <div className="relative p-6">
                                    <div className="flex items-center justify-between mb-5">
                                        <span className="text-[9px] font-black uppercase tracking-[0.3em] text-emerald-300 px-2.5 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                                            Singapore
                                        </span>
                                        <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-400 px-2.5 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                                            Open
                                        </span>
                                    </div>

                                    <h3 className="font-serif text-xl font-bold text-white leading-tight mb-2">
                                        LexTalk World<br />
                                        <span className="text-emerald-400">Singapore 2027</span>
                                    </h3>

                                    <div className="space-y-2 mb-6">
                                        <div className="flex items-center gap-2 text-slate-400">
                                            <Calendar size={12} className="text-emerald-400 flex-shrink-0" />
                                            <span className="text-xs">February 4, 2027</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-slate-400">
                                            <MapPin size={12} className="text-emerald-400 flex-shrink-0" />
                                            <span className="text-xs">Singapore</span>
                                        </div>
                                    </div>

                                    <Link
                                        href="/singapore-delegate-registration-2027"
                                        onClick={onClose}
                                        className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold text-[11px] uppercase tracking-widest rounded-xl hover:from-emerald-400 hover:to-emerald-500 transition-all active:scale-[0.98]"
                                    >
                                        Secure Singapore Pass
                                        <ArrowRight size={14} />
                                    </Link>
                                </div>
                            </div>
                        </div>


                        {/* Footer */}
                        <div className="px-7 pb-6 text-center">
                            <p className="text-xs text-slate-400">
                                Part of the LexTalk World Global Legal Roadshow. Bangalore, Dubai and Mumbai 2026 have concluded.
                            </p>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>,
        document.body
    );
}
