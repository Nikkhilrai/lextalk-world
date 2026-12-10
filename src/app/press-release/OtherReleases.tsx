import { PRESS_RELEASES } from "./releases";
import { ReleaseCard } from "./ReleaseCard";
import Link from "next/link";

/** "More press releases" cards shown at the foot of each release. */
export function OtherReleases({ current }: { current: string }) {
    const others = PRESS_RELEASES.filter(r => r.href !== current);
    if (!others.length) return null;
    return (
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-24">
            <div className="mb-6 flex items-end justify-between gap-4">
                <h2 className="font-serif text-2xl font-bold text-slate-900">More press releases</h2>
                <Link href="/press-release" className="text-sm font-semibold text-amber-700 hover:text-amber-800">View all →</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {others.map(r => <ReleaseCard key={r.href} r={r} latest={r.href === PRESS_RELEASES[0].href} compact />)}
            </div>
        </section>
    );
}
