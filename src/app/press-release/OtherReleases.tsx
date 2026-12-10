import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRESS_RELEASES } from "./releases";

/** "More press releases" strip shown at the foot of each release. */
export function OtherReleases({ current }: { current: string }) {
    const others = PRESS_RELEASES.filter(r => r.href !== current);
    if (!others.length) return null;
    return (
        <section className="max-w-5xl mx-auto px-5 sm:px-8 pb-24">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-600 mb-4">More press releases</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {others.map(r => (
                    <Link key={r.href} href={r.href}
                        className="group rounded-2xl bg-white border border-slate-200/80 p-6 md:p-7 flex flex-col gap-3 hover:border-amber-300 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">{r.event} · {r.date}</span>
                        <span className="font-serif text-lg font-semibold leading-snug text-slate-900 group-hover:text-amber-800">{r.title}</span>
                        <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700">
                            Read release <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    );
}
