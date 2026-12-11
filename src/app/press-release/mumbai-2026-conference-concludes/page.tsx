import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Camera, Globe, Mail } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MumbaiAttendeeProfile } from "@/app/mumbai-2026/components/mumbai/MumbaiAttendeeProfile";
import { OtherReleases } from "../OtherReleases";
import { MUMBAI_CONCLUDES_HREF, PARTNER_TIERS, RELEASE as R } from "./release-data";
import attendeeGroupPhoto from "../../../../public/mumbai-2026/press/attendee-group.jpg";
import registrationPhoto from "../../../../public/mumbai-2026/press/registration-desk.jpg";

const OG_IMAGE = { url: "/mumbai-2026/feedback/og-feedback.jpg", width: 1200, height: 630, alt: "Participants of LexTalk World Mumbai 2026" };

export const metadata: Metadata = {
    title: { absolute: "Press Release: LexTalk World APAC Convenes Legal and Regulatory Leaders in Mumbai | 10 December 2026" },
    description: R.summary,
    alternates: { canonical: MUMBAI_CONCLUDES_HREF },
    openGraph: {
        type: "article",
        url: `https://lextalkworld.in${MUMBAI_CONCLUDES_HREF}`,
        title: R.title,
        description: R.summary,
        publishedTime: "2026-12-10",
        images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: R.title, description: R.summary, images: [OG_IMAGE.url] },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: R.title,
    datePublished: "2026-12-10",
    description: R.summary,
    image: `https://lextalkworld.in${OG_IMAGE.url}`,
    publisher: { "@type": "Organization", name: "LexTalk World", url: "https://lextalkworld.in" },
    mainEntityOfPage: `https://lextalkworld.in${MUMBAI_CONCLUDES_HREF}`,
};

const body = "text-[1.0625rem] leading-[1.85] text-slate-600 mb-6";
const h2 = "font-serif text-2xl md:text-[1.75rem] font-bold text-slate-900 mt-14 mb-5";

function EventPhoto({ photo, alt, caption }: { photo: StaticImageData; alt: string; caption: string }) {
    return (
        <figure className="my-10 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <Image src={photo} alt={alt} sizes="(max-width: 768px) 94vw, 704px" className="h-auto w-full" />
            <figcaption className="px-4 py-3 text-sm leading-relaxed text-slate-600 sm:px-5">{caption}</figcaption>
        </figure>
    );
}

export default function MumbaiConcludesReleasePage() {
    return (
        <main className="min-h-screen bg-[#fcfbf9] text-slate-900 overflow-hidden">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <Navbar />

            {/* Masthead */}
            <header className="relative isolate px-5 sm:px-8 pt-36 md:pt-44 pb-32 md:pb-40 bg-[#050a15]">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(245,158,11,0.18),transparent_70%)]" />
                <div
                    className="absolute inset-0 -z-10 opacity-40"
                    style={{
                        backgroundImage: "radial-gradient(rgba(245,158,11,0.22) 1px, transparent 1px)",
                        backgroundSize: "26px 26px",
                        maskImage: "radial-gradient(ellipse at 50% 20%, black 15%, transparent 70%)",
                        WebkitMaskImage: "radial-gradient(ellipse at 50% 20%, black 15%, transparent 70%)",
                    }}
                />
                <div className="relative max-w-4xl mx-auto text-center">
                    <p className="flex items-center justify-center gap-4 text-[11px] font-bold uppercase tracking-[0.28em] text-amber-400 mb-6">
                        <span className="hidden sm:block w-12 h-px bg-gradient-to-r from-transparent to-amber-400" />
                        {R.label} · {R.issued}
                        <span className="hidden sm:block w-12 h-px bg-gradient-to-l from-transparent to-amber-400" />
                    </p>
                    <h1 className="font-serif text-[1.9rem] sm:text-[2.6rem] lg:text-[3rem] font-bold text-white leading-[1.12] tracking-tight [text-wrap:balance]">
                        {R.title}
                    </h1>
                </div>
            </header>

            {/* Fact card */}
            <dl className="relative z-10 grid grid-cols-2 md:grid-cols-4 max-w-5xl mx-5 lg:mx-auto -mt-16 md:-mt-20 rounded-2xl bg-white border border-slate-200/80 shadow-[0_30px_60px_-30px_rgba(5,10,21,0.4)] overflow-hidden">
                {R.facts.map((f, i) => (
                    <div
                        key={f.label}
                        className={`px-5 py-5 md:px-7 md:py-6 ${i > 0 ? "md:border-l" : ""} ${i % 2 === 1 ? "border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} border-slate-200/80`}
                    >
                        <dt className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-600 mb-2">{f.label}</dt>
                        <dd className="font-serif text-base md:text-lg font-semibold text-slate-900 leading-snug">{f.value}</dd>
                    </div>
                ))}
            </dl>

            {/* Body */}
            <article className="max-w-3xl mx-auto px-5 sm:px-8 pt-14 md:pt-20 pb-8">
                <p className="mb-8 font-serif text-xl md:text-[1.4rem] leading-[1.7] text-slate-700">
                    <strong className="text-[0.78em] font-sans font-bold uppercase tracking-[0.14em] text-amber-700">{R.dateline} —</strong>{" "}
                    {R.lead}
                </p>

                <EventPhoto
                    photo={attendeeGroupPhoto}
                    alt="LexTalk World Mumbai 2026 attendees gathered in front of the conference stage"
                    caption="Attendees at LexTalk World Mumbai 2026 at the Radisson Blu Mumbai International Airport."
                />

                <figure className="my-12 border-l-[3px] border-amber-500 pl-6 md:pl-8">
                    <blockquote className="font-serif text-xl md:text-2xl leading-[1.55] text-slate-800 italic">
                        &ldquo;{R.quote.text}&rdquo;
                    </blockquote>
                    <figcaption className="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-amber-700">— {R.quote.by}</figcaption>
                </figure>

                <div className="mx-auto max-w-sm">
                    <EventPhoto
                        photo={registrationPhoto}
                        alt="A LexTalk World Mumbai 2026 team member beside the conference registration desk"
                        caption="The Mumbai 2026 registration desk on December 8."
                    />
                </div>

                <h2 className={h2}>Conference Highlights &amp; Strategic Agenda</h2>
                <p className={body}>{R.highlightsIntro}</p>
                <ol className="mb-6 divide-y divide-slate-200/80 rounded-2xl border border-slate-200/80 bg-white">
                    {R.sessions.map(s => (
                        <li key={s.title} className="px-5 py-5 md:px-7">
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-600 mb-1.5">{s.format}</p>
                            <p className="font-serif text-lg font-semibold text-slate-900 leading-snug">{s.title}</p>
                            <p className="mt-1.5 text-[0.98rem] leading-relaxed text-slate-600">{s.text}</p>
                        </li>
                    ))}
                </ol>

                <h2 className={h2}>About the Speakers</h2>
                <p className={body}>{R.speakers}</p>

                <div className="mt-14">
                    <MumbaiAttendeeProfile />
                </div>

                <h2 className={h2}>Medal of Excellence – Legal Honor Global Awards</h2>
                <p className={body}>{R.awards}</p>
                <p className={body}><strong className="font-semibold text-slate-800">Awardee Profiles:</strong> {R.awardees}</p>
                <p className={body}>
                    <Link href="/mumbai-2026#awardees" className="font-semibold text-amber-700 underline underline-offset-2 hover:text-amber-800">
                        View the Mumbai 2026 awardees
                    </Link>
                </p>

                <h2 className={h2}>Sponsors &amp; Partners</h2>
                <p className={body}>{R.sponsors}</p>
                <div className="mb-6 space-y-6 rounded-2xl border border-slate-200/80 bg-white p-6 md:p-8">
                    {PARTNER_TIERS.map(t => (
                        <div key={t.tier}>
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-600 mb-3">{t.tier}</p>
                            <div className="flex flex-wrap gap-4">
                                {t.logos.map(l => (
                                    <div key={l.name} className="relative h-20 w-44 rounded-xl border border-slate-100 bg-white">
                                        <Image src={l.src} alt={`${l.name} — ${t.tier}`} fill sizes="176px" className="object-contain p-2 mix-blend-multiply" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <h2 className={h2}>About LexTalk World</h2>
                <p className={body}>
                    {R.about} For event details and upcoming editions, visit{" "}
                    <Link href="/mumbai-2026" className="text-amber-700 font-semibold underline underline-offset-2 hover:text-amber-800">lextalkworld.in/mumbai-2026</Link>{" "}
                    or contact{" "}
                    <a href={`mailto:${R.emails[0]}`} className="text-amber-700 font-semibold underline underline-offset-2 hover:text-amber-800">{R.emails[0]}</a> /{" "}
                    <a href={`mailto:${R.emails[1]}`} className="text-amber-700 font-semibold underline underline-offset-2 hover:text-amber-800">{R.emails[1]}</a>.
                </p>
                <p aria-hidden="true" className="mt-10 text-center text-sm font-bold tracking-[0.5em] text-amber-600">###</p>
            </article>

            {/* Contact + photos */}
            <section className="max-w-5xl mx-auto px-5 sm:px-8 pb-12 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white border border-slate-200/80 p-7 md:p-9 flex flex-col gap-3">
                    <h2 className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-600">Media contact</h2>
                    {R.emails.map(e => (
                        <a key={e} href={`mailto:${e}`} className="flex items-center gap-2.5 font-serif text-lg font-semibold text-slate-900 hover:text-amber-700 break-all">
                            <Mail className="w-4 h-4 text-amber-600 shrink-0" />{e}
                        </a>
                    ))}
                    <a href="https://lextalkworld.in/mumbai-2026" className="flex items-center gap-2.5 text-sm text-slate-500 hover:text-amber-700">
                        <Globe className="w-4 h-4 text-amber-600 shrink-0" />lextalkworld.in/mumbai-2026
                    </a>
                </div>
                <Link href="/mumbai-2026/gallery" className="group rounded-2xl bg-[#050a15] border border-amber-500/30 p-7 md:p-9 flex flex-col gap-3 text-white hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(5,10,21,0.6)] transition-all duration-500">
                    <h2 className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-400">From the day</h2>
                    <span className="flex items-center gap-2.5 font-serif text-xl font-semibold">
                        <Camera className="w-5 h-5 text-amber-400" />View the Mumbai 2026 photo gallery
                    </span>
                    <p className="mt-auto text-sm text-slate-400">Tuesday, 8 December 2026 · Radisson Blu Mumbai International Airport</p>
                </Link>
            </section>

            <OtherReleases current={MUMBAI_CONCLUDES_HREF} />
            <Footer />
        </main>
    );
}
