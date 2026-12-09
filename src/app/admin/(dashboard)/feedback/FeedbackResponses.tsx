"use client";

import { useMemo, useState } from "react";
import { Eye, FileDown, Search, X } from "lucide-react";
import { ASPECTS } from "@/lib/feedback/mumbai-2026";

export type FeedbackRow = {
    id: string;
    createdAt: string;
    fullName: string;
    designation: string;
    organisation: string;
    email: string;
    participation: string;
    overallExperience: string;
    aspectRatings: Record<string, string>;
    valueDerived: string[];
    futureEngagement: string[];
    nps: number;
    testimonial: string | null;
    improvements: string | null;
    testimonialConsent: boolean | null;
};

const fmtDate = (iso: string) =>
    new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

const consentLabel = (r: FeedbackRow) =>
    !r.testimonial ? "" : r.testimonialConsent ? "Yes, I authorise" : "No, I do not authorise";

function npsClass(n: number) {
    if (n >= 9) return "bg-emerald-500/15 text-emerald-400";
    if (n >= 7) return "bg-amber-500/15 text-amber-400";
    return "bg-red-500/15 text-red-400";
}

function exportCsv(rows: FeedbackRow[]) {
    const header = [
        "Submitted", "Full Name", "Designation", "Organisation", "Email", "Participation", "Overall Experience",
        ...ASPECTS, "Value Derived", "Future Engagement", "Recommend (0-10)", "Testimonial", "Testimonial Consent", "Improvements",
    ];
    const esc = (v: unknown) => {
        let s = String(v ?? "");
        if (/^[=+\-@]/.test(s)) s = "'" + s; // stop spreadsheet formula injection
        return `"${s.replace(/"/g, '""')}"`;
    };
    const lines = rows.map(r => [
        fmtDate(r.createdAt), r.fullName, r.designation, r.organisation, r.email, r.participation, r.overallExperience,
        ...ASPECTS.map(a => r.aspectRatings[a] ?? ""), r.valueDerived.join("; "), r.futureEngagement.join("; "), r.nps,
        r.testimonial ?? "", consentLabel(r), r.improvements ?? "",
    ].map(esc).join(","));
    const blob = new Blob(["﻿" + [header.map(esc).join(","), ...lines].join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `mumbai-2026-feedback-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
}

export default function FeedbackResponses({ rows }: { rows: FeedbackRow[] }) {
    const [q, setQ] = useState("");
    const [tab, setTab] = useState<"all" | "testimonials">("all");
    const [open, setOpen] = useState<FeedbackRow | null>(null);

    const filtered = useMemo(() => {
        const needle = q.trim().toLowerCase();
        return rows.filter(r =>
            (tab === "all" || r.testimonial) &&
            (!needle || [r.fullName, r.organisation, r.email, r.designation, r.participation].some(v => v.toLowerCase().includes(needle))));
    }, [rows, q, tab]);

    return (
        <div className="bg-slate-800/50 rounded-xl border border-slate-700">
            <div className="flex flex-wrap items-center gap-3 border-b border-slate-700 p-4">
                <div className="flex rounded-lg bg-slate-900 p-1 text-sm">
                    {(["all", "testimonials"] as const).map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            className={`rounded-md px-3 py-1.5 font-medium ${tab === t ? "bg-amber-500 text-slate-900" : "text-slate-400 hover:text-white"}`}>
                            {t === "all" ? `All responses (${rows.length})` : `Testimonials (${rows.filter(r => r.testimonial).length})`}
                        </button>
                    ))}
                </div>
                <div className="relative flex-1 min-w-[200px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                    <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search name, organisation, email…"
                        className="w-full rounded-lg border border-slate-600 bg-slate-900 py-2 pl-9 pr-3 text-sm text-white outline-none focus:ring-2 focus:ring-amber-500" />
                </div>
                <button onClick={() => exportCsv(filtered)} disabled={filtered.length === 0}
                    className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50">
                    <FileDown size={16} /> Export CSV
                </button>
            </div>

            {filtered.length === 0 ? (
                <p className="p-10 text-center text-slate-400">
                    {rows.length === 0 ? "No feedback yet. Share the form link with participants: /mumbai-feedback-2026" : "No responses match."}
                </p>
            ) : tab === "testimonials" ? (
                <div className="grid gap-4 p-4 md:grid-cols-2">
                    {filtered.map(r => (
                        <div key={r.id} className="rounded-xl border border-slate-700 bg-slate-900/50 p-5">
                            <div className="mb-3 flex items-center justify-between gap-2">
                                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${r.testimonialConsent ? "bg-emerald-500/15 text-emerald-400" : "bg-slate-600/40 text-slate-400"}`}>
                                    {r.testimonialConsent ? "Can publish" : "Do not publish"}
                                </span>
                                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${npsClass(r.nps)}`}>NPS {r.nps}</span>
                            </div>
                            <p className="whitespace-pre-line text-slate-200 leading-relaxed">“{r.testimonial}”</p>
                            <p className="mt-4 text-sm font-semibold text-white">{r.fullName}</p>
                            <p className="text-xs text-slate-400">{r.designation}, {r.organisation}</p>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-900/60 text-left text-slate-400">
                            <tr>
                                <th className="px-4 py-3 font-medium">Participant</th>
                                <th className="px-4 py-3 font-medium">Role</th>
                                <th className="px-4 py-3 font-medium">Experience</th>
                                <th className="px-4 py-3 font-medium">NPS</th>
                                <th className="px-4 py-3 font-medium">Testimonial</th>
                                <th className="px-4 py-3 font-medium">Submitted</th>
                                <th className="px-4 py-3" />
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700/60">
                            {filtered.map(r => (
                                <tr key={r.id} className="hover:bg-slate-700/20">
                                    <td className="px-4 py-3">
                                        <p className="font-medium text-white">{r.fullName}</p>
                                        <p className="text-xs text-slate-400">{r.designation}, {r.organisation}</p>
                                    </td>
                                    <td className="px-4 py-3 text-slate-300">{r.participation}</td>
                                    <td className="px-4 py-3 text-slate-300">{r.overallExperience}</td>
                                    <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${npsClass(r.nps)}`}>{r.nps}</span></td>
                                    <td className="px-4 py-3 text-xs">
                                        {!r.testimonial ? <span className="text-slate-500">—</span>
                                            : r.testimonialConsent ? <span className="text-emerald-400">Yes · can publish</span>
                                                : <span className="text-slate-400">Yes · private</span>}
                                    </td>
                                    <td className="px-4 py-3 text-xs text-slate-400 whitespace-nowrap">{fmtDate(r.createdAt)}</td>
                                    <td className="px-4 py-3 text-right">
                                        <button onClick={() => setOpen(r)} className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-amber-400 hover:bg-amber-500/10">
                                            <Eye size={15} /> View
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {open && <Detail row={open} onClose={() => setOpen(null)} />}
        </div>
    );
}

function Detail({ row: r, onClose }: { row: FeedbackRow; onClose: () => void }) {
    return (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-4 sm:p-8" onClick={onClose}>
            <div className="w-full max-w-2xl rounded-xl border border-slate-700 bg-slate-900 shadow-2xl" onClick={e => e.stopPropagation()}>
                <div className="flex items-start justify-between border-b border-slate-700 p-5">
                    <div>
                        <h3 className="text-lg font-semibold text-white">{r.fullName}</h3>
                        <p className="text-sm text-slate-400">{r.designation}, {r.organisation}</p>
                        <a href={`mailto:${r.email}`} className="text-sm text-amber-400 hover:underline">{r.email}</a>
                    </div>
                    <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white" aria-label="Close"><X size={18} /></button>
                </div>
                <div className="space-y-5 p-5 text-sm">
                    <Item q="1. How did you participate?" a={r.participation} />
                    <Item q="2. Overall experience" a={r.overallExperience} />
                    <div>
                        <p className="mb-2 text-slate-400">3. Ratings</p>
                        <div className="divide-y divide-slate-800 rounded-lg border border-slate-800">
                            {ASPECTS.map(a => (
                                <div key={a} className="flex justify-between px-3 py-2">
                                    <span className="text-slate-300">{a}</span>
                                    <span className="font-semibold text-white">{r.aspectRatings[a] ?? "—"}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <Item q="4. Value derived" a={r.valueDerived.join(", ")} />
                    <Item q="5. Future engagement" a={r.futureEngagement.join(", ")} />
                    <Item q="6. Likelihood to recommend (0–10)" a={String(r.nps)} />
                    <Item q="7. Experience / testimonial" a={r.testimonial || "—"} />
                    {r.testimonial && <Item q="Testimonial consent" a={consentLabel(r)} />}
                    <Item q="8. Suggestions for improvement" a={r.improvements || "—"} />
                    <p className="text-xs text-slate-500">Submitted {fmtDate(r.createdAt)}</p>
                </div>
            </div>
        </div>
    );
}

function Item({ q, a }: { q: string; a: string }) {
    return (
        <div>
            <p className="text-slate-400">{q}</p>
            <p className="mt-1 whitespace-pre-line text-white">{a}</p>
        </div>
    );
}
