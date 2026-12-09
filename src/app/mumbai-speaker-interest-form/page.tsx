import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MumbaiConcluded } from "@/components/MumbaiConcluded";

// LexTalk World Mumbai 2026 concluded on 8 December 2026 — this page is closed.

export default function MumbaiSpeakerInterestFormClosed() {
    return (
        <main className="min-h-screen bg-[#0a0e12]">
            <Navbar />
            <MumbaiConcluded
                title="Speaker applications are closed."
                message="LexTalk World Mumbai 2026 concluded on 8 December 2026, so we are no longer taking speaker applications for it. Thank you for your interest — you can apply to speak at an upcoming LexTalk World conference instead."
            />
            <Footer />
        </main>
    );
}
