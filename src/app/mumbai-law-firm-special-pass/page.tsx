import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MumbaiConcluded } from "@/components/MumbaiConcluded";

// LexTalk World Mumbai 2026 concluded on 8 December 2026 — this page is closed.

export const metadata: Metadata = {
    title: "Law Firm Pass — LexTalk World Mumbai 2026",
    description: "Law Firm Pass for LexTalk World Mumbai 2026, 8 December 2026: INR 12,500 all inclusive.",
    robots: { index: false, follow: false },
};

export default function MumbaiLawFirmSpecialPassClosed() {
    return (
        <main className="min-h-screen bg-[#0a0e12]">
            <Navbar />
            <MumbaiConcluded/>
            <Footer />
        </main>
    );
}
