"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CelebrationFireworks } from "@/components/CelebrationFireworks";
import { MumbaiConcludedCard } from "@/components/MumbaiConcluded";

const SEEN_KEY = "mumbai2026ConcludedSeen";

/**
 * "Thank you, Mumbai" message shown over /mumbai-2026 — the same card as the
 * closed Mumbai pages. Opens once per browser session on its own, and again
 * whenever `open` is set (e.g. from the "Event Concluded" buttons on the page).
 */
export function MumbaiConcludedPopup({ open, onClose }: { open: boolean; onClose: () => void }) {
    const [auto, setAuto] = useState(false);

    useEffect(() => {
        try {
            if (sessionStorage.getItem(SEEN_KEY)) return;
        } catch { /* sessionStorage unavailable — show every time */ }
        const timer = setTimeout(() => {
            if (window.location.hash !== "#awardees") setAuto(true);
        }, 600);
        return () => clearTimeout(timer);
    }, []);

    const visible = open || auto;
    const dismiss = () => {
        setAuto(false);
        onClose();
        try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* ignore */ }
    };

    // Close on Escape, and stop the page behind from scrolling while open.
    useEffect(() => {
        if (!visible) return;
        const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") dismiss(); };
        window.addEventListener("keydown", onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [visible]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    key="mumbai-concluded"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    role="dialog"
                    aria-modal="true"
                    aria-label="LexTalk World Mumbai 2026 has concluded"
                    // Above the site header, which sits at z-index 99999.
                    className="fixed inset-0 z-[100000] overflow-y-auto"
                >
                    {/* Backdrop */}
                    <div className="fixed inset-0 bg-[#070b10]/92 backdrop-blur-md" onClick={dismiss} />
                    <div className="fixed inset-0 pointer-events-none">
                        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[460px] bg-amber-500/[0.09] rounded-full blur-[150px]" />
                        <CelebrationFireworks sides />
                    </div>

                    <div className="relative min-h-full flex items-center justify-center px-5 py-8 pointer-events-none">
                        <div className="w-full max-w-3xl pointer-events-auto">
                            <MumbaiConcludedCard onClose={dismiss} />
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
