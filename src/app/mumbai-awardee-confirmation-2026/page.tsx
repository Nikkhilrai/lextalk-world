import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MumbaiConcluded } from "@/components/MumbaiConcluded";

// LexTalk World Mumbai 2026 concluded on 8 December 2026 — this page is closed.

export default function MumbaiAwardeeConfirmation2026Closed() {
    return (
        <main className="min-h-screen bg-[#0a0e12]">
            <Navbar />
            <MumbaiConcluded
                title="Awardee confirmations are closed."
                message="LexTalk World Mumbai 2026 concluded on 8 December 2026, and awardee confirmations and payments are now closed. Congratulations to every awardee recognised in Mumbai."
            />
            <Footer />
        </main>
    );
}
