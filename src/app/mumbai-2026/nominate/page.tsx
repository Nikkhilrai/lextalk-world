import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MumbaiConcluded } from "@/components/MumbaiConcluded";

// LexTalk World Mumbai 2026 concluded on 8 December 2026 — this page is closed.

export const metadata: Metadata = {
    title: { absolute: "Nominate — Legal Honor Global Awards 2026 Mumbai | LexTalk World" },
    description: "Submit your nomination for the Legal Honor Global Awards at LexTalk World Mumbai 2026, 8 December 2026.",
    alternates: { canonical: "/mumbai-2026/nominate" },
    openGraph: {
        type: "website",
        url: "https://lextalkworld.in/mumbai-2026/nominate",
        title: "Nominate — Legal Honor Global Awards 2026 Mumbai",
        description: "Submit your nomination for the Legal Honor Global Awards at LexTalk World Mumbai 2026, 8 December 2026.",
        images: [{ url: "/og/mumbai-2026.jpg", width: 1200, height: 630, alt: "LexTalk World Mumbai 2026" }],
    },
};

export default function Mumbai2026NominateClosed() {
    return (
        <main className="min-h-screen bg-[#0a0e12]">
            <Navbar />
            <MumbaiConcluded
                title="Nominations are closed."
                message="Nominations for the Legal Honor Global Awards at LexTalk World Mumbai 2026 are now closed — the event concluded on 8 December 2026. Congratulations to every awardee, and thank you to everyone who took part."
            />
            <Footer />
        </main>
    );
}
