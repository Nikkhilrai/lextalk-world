import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Mail } from "lucide-react";
import { PRESS_RELEASES } from "./releases";
import { ReleaseCard } from "./ReleaseCard";

export const metadata: Metadata = {
    title: "Press Releases | LexTalk World",
    description: "Official press releases and announcements from LexTalk World Conferences & Exhibitions across APAC and the Middle East.",
    alternates: { canonical: "/press-release" },
    openGraph: {
        title: "Press Releases | LexTalk World",
        description: "Official press releases and announcements from LexTalk World Conferences & Exhibitions.",
        type: "website",
        url: "https://lextalkworld.in/press-release",
        images: PRESS_RELEASES[0].image ? [{ url: PRESS_RELEASES[0].image, alt: PRESS_RELEASES[0].imageAlt }] : undefined,
    },
};

export default function PressReleasesPage() {
    const [latest, ...rest] = PRESS_RELEASES;
    return (
        <main className="min-h-screen bg-[#fcfbf9] text-slate-900 overflow-hidden">
            <Navbar />

            <header className="relative isolate px-5 sm:px-8 pt-36 md:pt-44 pb-28 md:pb-32 bg-[#050a15]">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(245,158,11,0.18),transparent_70%)]" />
                <div className="relative max-w-3xl mx-auto text-center">
                    <p className="flex items-center justify-center gap-4 text-[11px] font-bold uppercase tracking-[0.28em] text-amber-400 mb-5">
                        <span className="hidden sm:block w-12 h-px bg-gradient-to-r from-transparent to-amber-400" />
                        Newsroom
                        <span className="hidden sm:block w-12 h-px bg-gradient-to-l from-transparent to-amber-400" />
                    </p>
                    <h1 className="font-serif text-4xl md:text-5xl font-bold text-white tracking-tight">Press Releases</h1>
                    <p className="mt-4 text-slate-400 leading-relaxed">Official announcements from LexTalk World Conferences &amp; Exhibitions across APAC and the Middle East.</p>
                </div>
            </header>

            <section className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 -mt-16 md:-mt-20 pb-20">
                {/* Latest release, featured */}
                <div className="mb-8">
                    <ReleaseCard r={latest} latest featured />
                </div>
                <h2 className="mb-6 font-serif text-2xl font-bold text-slate-900">Earlier releases</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {rest.map(r => <ReleaseCard key={r.href} r={r} />)}
                </div>
            </section>

            <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-24">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-7 md:p-9 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-amber-600 mb-2">Media enquiries</h2>
                        <p className="text-slate-600">For interviews, press passes or further information, contact the LexTalk World team.</p>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        {["info@lextalkworld.in", "partnerships@lextalkworld.in"].map(e => (
                            <a key={e} href={`mailto:${e}`} className="inline-flex items-center gap-2 font-semibold text-slate-900 hover:text-amber-700">
                                <Mail className="h-4 w-4 text-amber-600" />{e}
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
