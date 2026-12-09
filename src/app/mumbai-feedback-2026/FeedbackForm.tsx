"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Check, Loader2 } from "lucide-react";
import {
    ASPECTS, CONSENT_NO, CONSENT_YES, EMPTY_ANSWERS, EXPERIENCE, FUTURE_ENGAGEMENT, FUTURE_EXCLUSIVE,
    MAX_TEXT, PARTICIPATION, RATING_COLUMNS, VALUE_DERIVED, VALUE_EXCLUSIVE,
    toggleExclusive, validateFeedback, type FeedbackAnswers,
} from "@/lib/feedback/mumbai-2026";

/** Order the error summary scrolls through. */
const FIELD_ORDER = [
    "fullName", "designation", "organisation", "email", "participation", "overallExperience",
    "aspectRatings", "valueDerived", "futureEngagement", "nps", "testimonial", "testimonialConsent", "improvements",
];

const COLUMN_LABEL: Record<string, string> = { "1": "1 (Poor)", "5": "5 (Excellent)" };

export default function FeedbackForm() {
    const [a, setA] = useState<FeedbackAnswers>(EMPTY_ANSWERS);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [honeypot, setHoneypot] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [serverError, setServerError] = useState("");
    const [done, setDone] = useState(false);

    const set = <K extends keyof FeedbackAnswers>(key: K, value: FeedbackAnswers[K]) => {
        setA(prev => {
            const next = { ...prev, [key]: value };
            // Consent is only asked while there is a testimonial; clear it if the text is removed.
            if (key === "testimonial" && !String(value).trim()) next.testimonialConsent = "";
            return next;
        });
        if (errors[key]) setErrors(prev => { const n = { ...prev }; delete n[key]; return n; });
    };

    const showConsent = a.testimonial.trim().length > 0;

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setServerError("");
        const found = validateFeedback(a);
        setErrors(found);
        const first = FIELD_ORDER.find(k => found[k]);
        if (first) {
            document.getElementById(`fb-${first}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
            return;
        }
        setSubmitting(true);
        try {
            const res = await fetch("/api/event-feedback", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...a, website: honeypot }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
                if (data.errors) setErrors(data.errors);
                setServerError(data.error || "Something went wrong. Please try again.");
                return;
            }
            setDone(true);
            window.scrollTo({ top: 0 });
        } catch {
            setServerError("We couldn't reach the server. Please check your connection and try again.");
        } finally {
            setSubmitting(false);
        }
    };

    const errorCount = Object.keys(errors).length;

    return (
        <main className="min-h-screen bg-[#f4f2ec] py-6 sm:py-12 px-3 sm:px-6">
            <div className="mx-auto max-w-3xl">
                <Header />

                {done ? (
                    <div className="bg-white border border-t-0 border-slate-200 rounded-b-2xl shadow-sm px-6 sm:px-12 py-14 text-center">
                        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#0b1f3a] text-[#f5c400]">
                            <Check className="h-7 w-7" strokeWidth={2.5} />
                        </div>
                        <h2 className="font-serif text-2xl sm:text-3xl text-[#0b1f3a]">Feedback received</h2>
                        <p className="mt-4 text-slate-600 leading-relaxed max-w-md mx-auto">
                            Thank you for your time and valuable feedback.
                        </p>
                        <p className="mt-6 font-semibold text-[#0b1f3a]">Team LexTalk World</p>
                    </div>
                ) : (
                    <form onSubmit={submit} noValidate className="bg-white border border-t-0 border-slate-200 rounded-b-2xl shadow-sm">
                        <div className="px-5 sm:px-10 pt-8 pb-2">
                            <p className="text-slate-600 leading-relaxed">
                                Thank you for being a part of our first Mumbai edition. Please spare a few minutes to share your experience and help us improve future editions.
                            </p>
                            <p className="mt-3 text-sm text-slate-500">
                                Fields marked <span className="text-red-600 font-semibold">*</span> are required.
                            </p>
                        </div>

                        {/* Hidden from people; bots fill it in. */}
                        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                            <label>Website<input tabIndex={-1} autoComplete="off" value={honeypot} onChange={e => setHoneypot(e.target.value)} /></label>
                        </div>

                        {/* Participant details */}
                        <Block title="Participant Details">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <TextField id="fullName" label="Full Name" value={a.fullName} error={errors.fullName} onChange={v => set("fullName", v)} autoComplete="name" />
                                <TextField id="designation" label="Designation" value={a.designation} error={errors.designation} onChange={v => set("designation", v)} autoComplete="organization-title" />
                                <TextField id="organisation" label="Organisation" value={a.organisation} error={errors.organisation} onChange={v => set("organisation", v)} autoComplete="organization" />
                                <TextField id="email" label="Email Address" type="email" value={a.email} error={errors.email} onChange={v => set("email", v)} autoComplete="email" />
                            </div>
                        </Block>

                        <Question n={1} id="participation" title="How did you participate in LexTalk World Mumbai?" required error={errors.participation}>
                            <OptionGrid>
                                {PARTICIPATION.map(o => (
                                    <Choice key={o} type="radio" name="participation" label={o} checked={a.participation === o} onChange={() => set("participation", o)} />
                                ))}
                            </OptionGrid>
                        </Question>

                        <Question n={2} id="overallExperience" title="How would you rate your overall experience?" required error={errors.overallExperience}>
                            <OptionGrid>
                                {EXPERIENCE.map(o => (
                                    <Choice key={o} type="radio" name="overallExperience" label={o} checked={a.overallExperience === o} onChange={() => set("overallExperience", o)} />
                                ))}
                            </OptionGrid>
                        </Question>

                        <Question n={3} id="aspectRatings" title="How would you rate the following aspects?" required error={errors.aspectRatings}>
                            <RatingMatrix value={a.aspectRatings} onChange={(row, col) => set("aspectRatings", { ...a.aspectRatings, [row]: col })} />
                        </Question>

                        <Question n={4} id="valueDerived" title="What value did you derive from your participation?" required error={errors.valueDerived}
                            description="Select all that apply.">
                            <OptionGrid>
                                {VALUE_DERIVED.map(o => (
                                    <Choice key={o} type="checkbox" name="valueDerived" label={o} checked={a.valueDerived.includes(o)}
                                        onChange={() => set("valueDerived", toggleExclusive(a.valueDerived, o, VALUE_EXCLUSIVE))} />
                                ))}
                            </OptionGrid>
                        </Question>

                        <Question n={5} id="futureEngagement" title="How would you like to engage with LexTalk World in the future?" required error={errors.futureEngagement}
                            description="Select all that apply.">
                            <OptionGrid>
                                {FUTURE_ENGAGEMENT.map(o => (
                                    <Choice key={o} type="checkbox" name="futureEngagement" label={o} checked={a.futureEngagement.includes(o)}
                                        onChange={() => set("futureEngagement", toggleExclusive(a.futureEngagement, o, FUTURE_EXCLUSIVE))} />
                                ))}
                            </OptionGrid>
                        </Question>

                        <Question n={6} id="nps" title="How likely are you to recommend LexTalk World to your professional network?" required error={errors.nps}>
                            <NpsScale value={a.nps} onChange={v => set("nps", v)} />
                        </Question>

                        <Question n={7} id="testimonial" title="Share your experience with LexTalk World Mumbai." error={errors.testimonial}
                            description="We welcome a brief testimonial about your experience. If you were not satisfied or prefer not to provide a testimonial, please share your candid feedback instead.">
                            <TextArea id="testimonial" value={a.testimonial} onChange={v => set("testimonial", v)} />
                        </Question>

                        {showConsent && (
                            <div id="fb-testimonialConsent" className="px-5 sm:px-10 pb-8 -mt-2">
                                <fieldset className={`rounded-xl border p-4 sm:p-5 ${errors.testimonialConsent ? "border-red-300 bg-red-50/40" : "border-[#e9dfb8] bg-[#fbf8ee]"}`}>
                                    <legend className="sr-only">Testimonial consent</legend>
                                    <p className="font-medium text-[#0b1f3a] leading-snug">
                                        May we publish your testimonial with your name, designation and organisation on our website, social media and promotional materials? <span className="text-red-600">*</span>
                                    </p>
                                    <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                                        {[CONSENT_YES, CONSENT_NO].map(o => (
                                            <Choice key={o} type="radio" name="testimonialConsent" label={o} checked={a.testimonialConsent === o}
                                                onChange={() => set("testimonialConsent", o as typeof CONSENT_YES | typeof CONSENT_NO)} />
                                        ))}
                                    </div>
                                    {errors.testimonialConsent && <ErrorText>{errors.testimonialConsent}</ErrorText>}
                                </fieldset>
                            </div>
                        )}

                        <Question n={8} id="improvements" title="What could we do better in future editions?" error={errors.improvements}
                            description="Please share your suggestions for improvement.">
                            <TextArea id="improvements" value={a.improvements} onChange={v => set("improvements", v)} />
                        </Question>

                        <div className="border-t border-slate-100 px-5 sm:px-10 py-8">
                            {errorCount > 0 && (
                                <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                                    {serverError || `Please complete the ${errorCount === 1 ? "highlighted field" : `${errorCount} highlighted fields`} above.`}
                                </p>
                            )}
                            {serverError && errorCount === 0 && (
                                <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{serverError}</p>
                            )}
                            <p className="text-center text-slate-600">Thank you for your time and valuable feedback.</p>
                            <p className="mt-1 text-center font-semibold text-[#0b1f3a]">Team LexTalk World</p>
                            <button type="submit" disabled={submitting}
                                className="mt-6 w-full sm:w-auto sm:mx-auto sm:flex inline-flex items-center justify-center gap-2 rounded-lg bg-[#0b1f3a] px-10 py-3.5 font-semibold text-white hover:bg-[#13305a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c400] focus-visible:ring-offset-2 disabled:opacity-60">
                                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                                {submitting ? "Submitting…" : "Submit Feedback"}
                            </button>
                        </div>
                    </form>
                )}

                <p className="mt-6 text-center text-xs text-slate-500">© LexTalk World. Your responses are used only to improve our events.</p>
            </div>
        </main>
    );
}

function Header() {
    return (
        <header className="overflow-hidden rounded-t-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-center bg-white px-6 py-5">
                <Image src="/logo/lextalkworld-logo.png" alt="LexTalk World" width={494} height={150} priority className="h-11 sm:h-14 w-auto" />
            </div>
            <div className="h-1 bg-[#f5c400]" />
            {/* Participants of LexTalk World Mumbai, 8 December 2026. */}
            <div className="relative aspect-[16/7] bg-[#0b1f3a]">
                <Image src="/mumbai-2026/feedback/group-photo.jpg" alt="Participants of LexTalk World Mumbai 2026" fill priority
                    sizes="(max-width: 768px) 100vw, 768px" className="object-cover object-[50%_60%]" />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-[#0b1f3a]" />
            </div>
            <div className="relative bg-[#0b1f3a] px-5 sm:px-10 pt-4 pb-9 sm:pb-11 text-center">
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#f5c400]">Participant Feedback &amp; Testimonial Form</p>
                <h1 className="mt-3 font-serif text-3xl sm:text-4xl text-white">LexTalk World Mumbai 2026</h1>
                <div className="mx-auto mt-5 h-px w-16 bg-[#f5c400]/60" />
                <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-slate-300">
                    17th Global Edition <span className="mx-1.5 text-[#f5c400]">|</span> 8 December 2026 <span className="mx-1.5 text-[#f5c400]">|</span>{" "}
                    <span className="whitespace-nowrap sm:whitespace-normal">Radisson Blu Mumbai International Airport</span>
                </p>
            </div>
        </header>
    );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="px-5 sm:px-10 py-8 border-b border-slate-100">
            <h2 className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#9a7b00]">{title}</h2>
            {children}
        </section>
    );
}

function Question({ n, id, title, description, required, error, children }: {
    n: number; id: string; title: string; description?: string; required?: boolean; error?: string; children: ReactNode;
}) {
    return (
        <section id={`fb-${id}`} className="px-5 sm:px-10 py-8 border-b border-slate-100 scroll-mt-6">
            <fieldset>
                <legend className="flex gap-3 text-[#0b1f3a]">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0b1f3a] text-xs font-semibold text-[#f5c400]">{n}</span>
                    <span className="font-semibold text-base sm:text-[17px] leading-snug">
                        {title}{required && <span className="ml-1 text-red-600" aria-label="required">*</span>}
                    </span>
                </legend>
                {description && <p className="mt-2 sm:pl-10 text-sm text-slate-500 leading-relaxed">{description}</p>}
                <div className="mt-5 sm:pl-10">{children}</div>
                {error && <div className="sm:pl-10"><ErrorText>{error}</ErrorText></div>}
            </fieldset>
        </section>
    );
}

function ErrorText({ children }: { children: ReactNode }) {
    return <p className="mt-3 text-sm font-medium text-red-600">{children}</p>;
}

function OptionGrid({ children }: { children: ReactNode }) {
    return <div className="grid gap-2.5 sm:grid-cols-2">{children}</div>;
}

function Choice({ type, name, label, checked, onChange }: {
    type: "radio" | "checkbox"; name: string; label: string; checked: boolean; onChange: () => void;
}) {
    return (
        <label className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-[15px] transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#f5c400] ${checked ? "border-[#0b1f3a] bg-[#0b1f3a]/[0.04] text-[#0b1f3a] font-medium" : "border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50"}`}>
            <input type={type} name={name} checked={checked} onChange={onChange} className="sr-only" />
            <span aria-hidden className={`flex h-5 w-5 shrink-0 items-center justify-center border-2 ${type === "radio" ? "rounded-full" : "rounded"} ${checked ? "border-[#0b1f3a] bg-[#0b1f3a]" : "border-slate-300 bg-white"}`}>
                {checked && (type === "radio"
                    ? <span className="h-2 w-2 rounded-full bg-[#f5c400]" />
                    : <Check className="h-3.5 w-3.5 text-[#f5c400]" strokeWidth={3} />)}
            </span>
            {label}
        </label>
    );
}

function RatingMatrix({ value, onChange }: { value: Record<string, string>; onChange: (row: string, col: string) => void }) {
    return (
        <>
            {/* Desktop / tablet: a classic matrix. */}
            <div className="hidden md:block overflow-hidden rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-slate-50 text-slate-600">
                            <th className="px-4 py-3 text-left font-medium">Aspect</th>
                            {RATING_COLUMNS.map(c => (
                                <th key={c} className="px-1 py-3 text-center font-medium w-[62px]">
                                    {c === "1" ? <>1<br /><span className="text-[11px] font-normal text-slate-500">Poor</span></>
                                        : c === "5" ? <>5<br /><span className="text-[11px] font-normal text-slate-500">Excellent</span></> : c}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {ASPECTS.map((row, i) => (
                            <tr key={row} className={`border-t border-slate-100 ${i % 2 ? "bg-slate-50/40" : ""}`}>
                                <td className="px-4 py-3 text-slate-700">{row}</td>
                                {RATING_COLUMNS.map(c => {
                                    const on = value[row] === c;
                                    return (
                                        <td key={c} className="text-center py-2">
                                            <label className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#f5c400]">
                                                <input type="radio" name={`m-${row}`} checked={on} onChange={() => onChange(row, c)} className="sr-only" aria-label={`${row}: ${COLUMN_LABEL[c] ?? c}`} />
                                                <span aria-hidden className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${on ? "border-[#0b1f3a] bg-[#0b1f3a]" : "border-slate-300 bg-white hover:border-slate-400"}`}>
                                                    {on && <span className="h-2 w-2 rounded-full bg-[#f5c400]" />}
                                                </span>
                                            </label>
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Phones: one card per aspect with a row of tap targets. */}
            <div className="md:hidden space-y-3">
                {ASPECTS.map(row => (
                    <div key={row} className="rounded-xl border border-slate-200 p-3.5">
                        <p className="text-[15px] font-medium text-slate-800">{row}</p>
                        <div className="mt-3 grid grid-cols-6 gap-1.5" role="radiogroup" aria-label={row}>
                            {RATING_COLUMNS.map(c => {
                                const on = value[row] === c;
                                return (
                                    <label key={c} className={`flex h-11 cursor-pointer items-center justify-center rounded-lg border text-sm font-semibold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#f5c400] ${on ? "border-[#0b1f3a] bg-[#0b1f3a] text-white" : "border-slate-200 text-slate-600"}`}>
                                        <input type="radio" name={`mm-${row}`} checked={on} onChange={() => onChange(row, c)} className="sr-only" aria-label={COLUMN_LABEL[c] ?? c} />
                                        {c}
                                    </label>
                                );
                            })}
                        </div>
                        <div className="mt-1.5 flex justify-between px-1 text-[11px] text-slate-400">
                            <span>Poor</span><span className="mr-[18%]">Excellent</span>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}

function NpsScale({ value, onChange }: { value: number | null; onChange: (v: number) => void }) {
    return (
        <div>
            <div className="grid grid-cols-6 sm:grid-cols-11 gap-1.5 sm:gap-2" role="radiogroup" aria-label="Likelihood to recommend, 0 to 10">
                {Array.from({ length: 11 }, (_, n) => {
                    const on = value === n;
                    return (
                        <label key={n} className={`flex h-11 cursor-pointer items-center justify-center rounded-lg border text-sm font-semibold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#f5c400] ${on ? "border-[#0b1f3a] bg-[#0b1f3a] text-[#f5c400]" : "border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"}`}>
                            <input type="radio" name="nps" checked={on} onChange={() => onChange(n)} className="sr-only" aria-label={`${n}`} />
                            {n}
                        </label>
                    );
                })}
            </div>
            <div className="mt-2.5 flex justify-between text-xs text-slate-500">
                <span>0 — Not at all likely</span><span>10 — Extremely likely</span>
            </div>
        </div>
    );
}

function TextField({ id, label, value, onChange, error, type = "text", autoComplete }: {
    id: string; label: string; value: string; onChange: (v: string) => void; error?: string; type?: string; autoComplete?: string;
}) {
    return (
        <div id={`fb-${id}`} className="scroll-mt-6">
            <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
                {label} <span className="text-red-600">*</span>
            </label>
            <input id={id} type={type} value={value} autoComplete={autoComplete} maxLength={200}
                onChange={e => onChange(e.target.value)} aria-invalid={!!error}
                className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-[15px] text-slate-900 outline-none focus:border-[#0b1f3a] focus:ring-2 focus:ring-[#0b1f3a]/10 ${error ? "border-red-400" : "border-slate-300"}`} />
            {error && <p className="mt-1.5 text-sm text-red-600">{error}</p>}
        </div>
    );
}

function TextArea({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
    return (
        <div>
            <textarea id={id} rows={5} value={value} maxLength={MAX_TEXT} onChange={e => onChange(e.target.value)}
                className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-[15px] leading-relaxed text-slate-900 outline-none focus:border-[#0b1f3a] focus:ring-2 focus:ring-[#0b1f3a]/10" />
            <p className="mt-1 text-right text-xs text-slate-400">{value.length} / {MAX_TEXT}</p>
        </div>
    );
}
