"use client";

import { MALAYSIA_2027 } from "@/lib/malaysia-2027";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
    Calendar, MapPin, Users, Clock, ArrowRight, ExternalLink,
    Globe, Award, Mic
} from "lucide-react";
import { PastConferencesSection } from "@/components/PastConferencesSection";
import { SINGAPORE_2027_VENUE } from "@/lib/singapore-2027";

const upcomingConferences = [
    {
        id: "singapore-2027",
        name: "LexTalk World APAC",
        city: "Singapore",
        country: "Singapore",
        region: "Asia Pacific",
        date: "4 February 2027",
        venue: SINGAPORE_2027_VENUE,
        tagline: "AI, Law, Risk & Digital Trust Conference & Exhibition 2027",
        duration: "1 Day",
        image: "https://images.unsplash.com/photo-1774075884764-be7319c06e08?q=80&w=1200&auto=format&fit=crop",
        status: "Details Live",
        featured: false,
        description: "A senior executive conference on AI governance, legal exposure, cybersecurity, privacy and digital trust — 4 February 2027, Singapore.",
        stats: {
            "Senior Professionals": "200+",
            organisations: "150+",
            speakers: "30–35",
            duration: "1 Day",
        },
        highlights: [
            "200+ Senior Professionals",
            "150+ Organisations Represented",
            "30–35 Senior Speakers",
            "One-Day Conference & Exhibition",
        ],
        link: "/singapore-2027",
        earlyBird: false,
        earlyBirdDiscount: "",
    },
    {
        id: "malaysia-2027",
        name: "LexTalk World Malaysia 2027",
        city: "Malaysia",
        country: "Malaysia",
        region: "Asia Pacific",
        date: MALAYSIA_2027.dateLabel,
        venue: "Kuala Lumpur, Malaysia",
        tagline: "The Boardroom and the Courtroom",
        duration: "1 Day",
        image: "/malaysia-2027/kuala-lumpur.jpg",
        status: "Details Live",
        featured: false,
        description: "The Boardroom and the Courtroom: corporate law, commercial litigation, international arbitration and enterprise risk — 29 April 2027, Kuala Lumpur.",
        highlights: [
            "200 Senior Delegates",
            "Corporate Law & Commercial Litigation",
            "International Arbitration & Enterprise Risk",
            "One-Day Conference, Exhibition & Awards",
        ],
        link: "/malaysia-2027",
        earlyBird: false,
        earlyBirdDiscount: "",
    },
    {
        id: "delhi-2027",
        name: "LexTalk World APAC",
        city: "Delhi",
        country: "India",
        region: "South Asia",
        date: "July 2027",
        venue: "New Delhi",
        duration: "2 Days",
        image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop",
        status: "Coming Soon",
        featured: false,
        description: "LexTalk World returns to India's capital in 2027. Full details, dates, and registration will be announced soon.",
        highlights: [
            "Full Conference Access",
            "Curated Networking",
            "Legal Honor Global Awards",
            "Exhibitor Showcase",
        ],
        link: "/delhi-2027",
        earlyBird: false,
        earlyBirdDiscount: "",
    },
];

export default function ConferencesPage() {
    return (
        <main className="min-h-screen bg-slate-50">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 bg-gradient-to-br from-slate-900 via-[#1a1a2e] to-slate-900 overflow-hidden">
                {/* Animated Background Elements */}
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-20 w-80 h-80 bg-amber-500/15 rounded-full blur-[120px] animate-pulse" />
                    <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: "1s" }} />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[200px]" />
                </div>

                {/* Grid Pattern */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
                        backgroundSize: '60px 60px'
                    }}
                />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full mb-8">
                            <Globe size={16} className="text-amber-400" />
                            <span className="text-sm font-medium text-white">
                                Global Legal Events
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight">
                            Upcoming{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">
                                Conferences
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto mb-10">
                            Join the world's leading legal professionals at our flagship conferences.
                            Connect, learn, and shape the future of law.
                        </p>

                        {/* Stats Bar */}
                        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
                            {[
                                { icon: Users, label: "Delegates", value: "1,500+" },
                                { icon: Mic, label: "Speakers", value: "150+" },
                                { icon: Globe, label: "Countries", value: "50+" },
                                { icon: Award, label: "Years", value: "5+" },
                            ].map((stat, idx) => (
                                <div key={idx} className="flex items-center gap-3 group">
                                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-amber-500/20 transition-colors duration-300">
                                        <stat.icon size={18} className="text-amber-400" />
                                    </div>
                                    <div className="text-left">
                                        <div className="text-white font-bold">{stat.value}</div>
                                        <div className="text-slate-400 text-xs">{stat.label}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Wave Divider */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 80" fill="none" className="w-full">
                        <path d="M0 80V40C360 0 720 60 1080 40C1260 30 1380 50 1440 40V80H0Z" fill="#f8fafc" />
                    </svg>
                </div>
            </section>

            {/* Conferences Section — compact vertical cards, side by side */}
            <section className="py-16 md:py-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-6 lg:gap-8">
                        {upcomingConferences.map((event) => {
                            const isLive = event.status !== "Coming Soon";
                            const tagline = (event as { tagline?: string }).tagline;
                            return (
                                <article
                                    key={event.id}
                                    className="group relative flex flex-col w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-22px)] max-w-sm bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl hover:shadow-amber-500/10 hover:border-amber-300 hover:-translate-y-1 transition-all duration-300"
                                >
                                    {/* Image */}
                                    <Link
                                        href={event.link}
                                        target={isLive ? "_blank" : undefined}
                                        rel={isLive ? "noopener noreferrer" : undefined}
                                        aria-label={`${event.city} — ${isLive ? "View conference details" : "Coming soon"}`}
                                        className="relative block h-48 overflow-hidden"
                                    >
                                        {/* next/image throws on an empty src, so a conference without a photo gets a plain panel. */}
                                        {event.image ? (
                                            <Image
                                                src={event.image}
                                                alt={event.city}
                                                fill
                                                sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
                                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-[#050a15]" />
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/20 to-transparent" />

                                        {/* Status */}
                                        <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${event.status === "Open"
                                            ? "bg-emerald-500/90 text-white"
                                            : isLive
                                                ? "bg-amber-500/90 text-slate-950"
                                                : "bg-white/15 text-white border border-white/20"
                                            }`}>
                                            {event.status}
                                        </span>

                                        {/* City */}
                                        <div className="absolute bottom-4 left-5 right-5">
                                            <div className="flex items-center gap-1.5 text-amber-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">
                                                <MapPin size={11} />
                                                {event.region}
                                            </div>
                                            <h2 className="text-3xl font-serif font-bold text-white leading-none">{event.city}</h2>
                                        </div>
                                    </Link>

                                    {/* Body */}
                                    <div className="flex flex-col flex-1 p-5">
                                        <h3 className="font-serif text-lg font-bold text-slate-900 leading-snug">{event.name}</h3>
                                        {tagline && <p className="text-slate-500 text-xs font-medium mt-0.5 line-clamp-2">{tagline}</p>}

                                        <div className="mt-4 space-y-2 text-sm text-slate-600">
                                            <div className="flex items-center gap-2.5">
                                                <Calendar size={14} className="text-amber-500 shrink-0" />
                                                <span className="font-medium">{event.date}</span>
                                                <span className="text-slate-300">·</span>
                                                <Clock size={14} className="text-amber-500 shrink-0" />
                                                <span>{event.duration}</span>
                                            </div>
                                            <div className="flex items-start gap-2.5">
                                                <MapPin size={14} className="text-amber-500 shrink-0 mt-0.5" />
                                                <span className="line-clamp-1">{event.venue}</span>
                                            </div>
                                        </div>

                                        <p className="text-slate-500 text-sm leading-relaxed mt-4 line-clamp-3">{event.description}</p>

                                        {/* Key figures if confirmed, otherwise the highlights */}
                                        {event.stats ? (
                                            <div className="grid grid-cols-2 gap-px mt-5 rounded-xl overflow-hidden bg-slate-100 border border-slate-100">
                                                {Object.entries(event.stats).map(([key, value]) => (
                                                    <div key={key} className="bg-slate-50/80 px-3 py-2.5">
                                                        <div className="text-base font-bold text-slate-900 leading-tight">{value}</div>
                                                        <div className="text-[9px] text-slate-500 uppercase tracking-wider mt-0.5">{key}</div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="flex flex-wrap gap-1.5 mt-5">
                                                {event.highlights.map((h) => (
                                                    <span key={h} className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-100 text-amber-800 text-[11px] font-medium">{h}</span>
                                                ))}
                                            </div>
                                        )}

                                        {/* CTA */}
                                        <div className="mt-auto pt-6">
                                            {isLive ? (
                                                <Link
                                                    href={event.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="w-full py-3 bg-slate-900 group-hover:bg-gradient-to-r group-hover:from-amber-500 group-hover:to-amber-600 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
                                                >
                                                    {event.status === "Open" ? "Visit Event Website" : "View Conference Details"}
                                                    {event.status === "Open" ? <ExternalLink size={14} /> : <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />}
                                                </Link>
                                            ) : (
                                                <div className="w-full py-3 bg-slate-100 text-slate-400 font-bold text-xs uppercase tracking-widest rounded-xl text-center select-none">
                                                    Coming Soon — Stay Tuned
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <PastConferencesSection />

            {/* CTA Section */}
            <section className="py-16 md:py-20 bg-gradient-to-r from-slate-900 to-slate-800">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
                            Want to Host an Event With Us?
                        </h2>
                        <p className="text-slate-300 mb-8">
                            Partner with LexTalk World to bring a premier legal conference to your region.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-amber-500 text-white font-bold rounded-full hover:bg-amber-400 transition-all duration-300 hover:scale-105 shadow-lg shadow-amber-500/30"
                        >
                            Contact Our Team
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
