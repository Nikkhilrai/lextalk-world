import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Newspaper } from "lucide-react";
import type { PressReleaseEntry } from "./releases";

/** One press release as a card: photo (or branded panel), date, title, summary. */
export function ReleaseCard({ r, latest = false, compact = false, featured = false }: { r: PressReleaseEntry; latest?: boolean; compact?: boolean; featured?: boolean }) {
    return (
        <Link href={r.href}
            className={`group flex h-full flex-col ${featured ? "md:flex-row" : ""} overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-[0_24px_50px_-24px_rgba(5,10,21,0.35)]`}>
            <div className={`relative aspect-[16/9] overflow-hidden bg-[#050a15] ${featured ? "md:aspect-auto md:w-[55%] md:min-h-[360px] shrink-0" : ""}`}>
                {r.image ? (
                    <Image src={r.image} alt={r.imageAlt ?? r.title} fill sizes={featured ? "(max-width: 768px) 100vw, 640px" : "(max-width: 768px) 100vw, 560px"}
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(70%_70%_at_50%_0%,rgba(245,158,11,0.22),transparent_70%)]">
                        <Newspaper className="h-9 w-9 text-amber-400" strokeWidth={1.5} />
                        <span className="font-serif text-lg font-semibold text-white">LexTalk World {r.event}</span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-amber-400/80">Official Announcement</span>
                    </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-900 shadow-sm">{r.event}</span>
                {latest && <span className="absolute right-4 top-4 rounded-full bg-amber-500 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-950 shadow-sm">Latest</span>}
            </div>
            <div className={`flex flex-1 flex-col p-6 ${featured ? "md:p-10 md:justify-center" : "md:p-7"}`}>
                <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5 text-amber-600" />{r.date}</span>
                    <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-amber-600" />{r.location}</span>
                </div>
                <h3 className={`font-serif font-semibold leading-snug text-slate-900 group-hover:text-amber-800 ${compact ? "text-lg line-clamp-3" : featured ? "text-xl md:text-[1.7rem]" : "text-xl"}`}>{r.title}</h3>
                {!compact && <p className="mt-3 text-[0.95rem] leading-relaxed text-slate-600 line-clamp-3">{r.summary}</p>}
                <span className={`${featured ? "md:mt-6" : "mt-auto"} pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700`}>
                    Read press release <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
            </div>
        </Link>
    );
}
