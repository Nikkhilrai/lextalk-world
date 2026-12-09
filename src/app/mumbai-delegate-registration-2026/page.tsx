import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MumbaiConcluded } from "@/components/MumbaiConcluded";

// LexTalk World Mumbai 2026 concluded on 8 December 2026 — this page is closed.

export const metadata = {
    title: "Mumbai Delegate Registration 2026 | LexTalk World",
    description: "Secure your delegate pass for LexTalk World Mumbai 2026 — December 8. The premier global platform for legal professionals.",
};

export default function MumbaiDelegateRegistration2026Closed() {
    return (
        <main className="min-h-screen bg-[#0a0e12]">
            <Navbar />
            <MumbaiConcluded/>
            <Footer />
        </main>
    );
}
