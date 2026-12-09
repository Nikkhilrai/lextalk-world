import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MumbaiConcluded } from "@/components/MumbaiConcluded";

// LexTalk World Mumbai 2026 concluded on 8 December 2026 — this page is closed.

export const metadata = {
    title: "Delegate Registration & Consent | LexTalk World Mumbai 2026",
    description: "Private delegate registration and consent form for LexTalk World Mumbai 2026.",
    robots: { index: false, follow: false },
};

export default function MumbaiDelegateConsent2026Closed() {
    return (
        <main className="min-h-screen bg-[#0a0e12]">
            <Navbar />
            <MumbaiConcluded
                title="Delegate registration is closed."
                message="LexTalk World Mumbai 2026 took place on 8 December 2026, and delegate registration has now closed. Thank you to everyone who joined us — we hope to see you at our next conference."
            />
            <Footer />
        </main>
    );
}
