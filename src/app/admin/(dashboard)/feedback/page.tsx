import { prisma } from "@/lib/prisma";
import { ASPECTS, EXPERIENCE, FEEDBACK_EVENT } from "@/lib/feedback/mumbai-2026";
import FeedbackResponses, { type FeedbackRow } from "./FeedbackResponses";

export const dynamic = "force-dynamic";
export const metadata = { title: "Feedback | Admin" };

/**
 * Mumbai 2026 participant feedback. Read on the server (this route is behind the
 * admin middleware), so there is no public API exposing the responses.
 */
export default async function FeedbackAdminPage() {
    const rows = await prisma.eventFeedback.findMany({
        where: { event: FEEDBACK_EVENT },
        orderBy: { createdAt: "desc" },
    });

    const total = rows.length;
    const promoters = rows.filter(r => r.nps >= 9).length;
    const detractors = rows.filter(r => r.nps <= 6).length;
    const npsScore = total ? Math.round(((promoters - detractors) / total) * 100) : null;
    const avgNps = total ? rows.reduce((s, r) => s + r.nps, 0) / total : null;
    const publishable = rows.filter(r => r.testimonial && r.testimonialConsent === true).length;

    const experience = EXPERIENCE.map(label => ({ label, count: rows.filter(r => r.overallExperience === label).length }));
    const aspects = ASPECTS.map(label => {
        const scores = rows
            .map(r => Number((r.aspectRatings as Record<string, string>)?.[label]))
            .filter(n => Number.isFinite(n) && n >= 1 && n <= 5);
        return { label, avg: scores.length ? scores.reduce((s, n) => s + n, 0) / scores.length : null, n: scores.length };
    });

    const data: FeedbackRow[] = rows.map(r => ({
        id: r.id,
        createdAt: r.createdAt.toISOString(),
        fullName: r.fullName,
        designation: r.designation,
        organisation: r.organisation,
        email: r.email,
        participation: r.participation,
        overallExperience: r.overallExperience,
        aspectRatings: (r.aspectRatings ?? {}) as Record<string, string>,
        valueDerived: r.valueDerived,
        futureEngagement: r.futureEngagement,
        nps: r.nps,
        testimonial: r.testimonial,
        improvements: r.improvements,
        testimonialConsent: r.testimonialConsent,
    }));

    const card = "bg-slate-800/50 rounded-xl border border-slate-700 p-5";

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Participant Feedback</h1>
                    <p className="text-slate-400">LexTalk World Mumbai 2026 · responses from the shareable form</p>
                </div>
                <a href="/mumbai-feedback-2026" target="_blank" rel="noreferrer"
                    className="rounded-lg border border-amber-500/40 px-4 py-2 text-sm font-medium text-amber-400 hover:bg-amber-500/10">
                    Open form ↗
                </a>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <Stat label="Responses" value={String(total)} />
                <Stat label="NPS score" value={npsScore === null ? "—" : (npsScore > 0 ? `+${npsScore}` : String(npsScore))}
                    sub={total ? `${promoters} promoters · ${detractors} detractors` : undefined} />
                <Stat label="Average recommend (0–10)" value={avgNps === null ? "—" : avgNps.toFixed(1)} />
                <Stat label="Publishable testimonials" value={String(publishable)} sub="Consent given" />
            </div>

            <div className="grid lg:grid-cols-2 gap-4 mb-8">
                <div className={card}>
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">Overall experience</h2>
                    <div className="space-y-3">
                        {experience.map(e => (
                            <Bar key={e.label} label={e.label} right={String(e.count)} pct={total ? e.count / total : 0} />
                        ))}
                    </div>
                </div>
                <div className={card}>
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">Average rating by aspect (out of 5)</h2>
                    <div className="space-y-3">
                        {aspects.map(a => (
                            <Bar key={a.label} label={a.label} right={a.avg === null ? "—" : a.avg.toFixed(1)} pct={a.avg ? a.avg / 5 : 0} />
                        ))}
                    </div>
                </div>
            </div>

            <FeedbackResponses rows={data} />
        </div>
    );
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
    return (
        <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-5">
            <p className="text-slate-400 text-sm font-medium">{label}</p>
            <p className="text-3xl font-bold text-white mt-1">{value}</p>
            {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
        </div>
    );
}

function Bar({ label, right, pct }: { label: string; right: string; pct: number }) {
    return (
        <div>
            <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-300">{label}</span>
                <span className="text-white font-medium tabular-nums">{right}</span>
            </div>
            <div className="h-2 rounded-full bg-slate-700/60 overflow-hidden">
                <div className="h-full rounded-full bg-amber-500" style={{ width: `${Math.round(pct * 100)}%` }} />
            </div>
        </div>
    );
}
