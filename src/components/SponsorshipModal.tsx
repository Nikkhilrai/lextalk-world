"use client";

import { AlertCircle, ArrowRight, Check, Handshake, Loader2, Mail, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CountrySelect } from "@/components/CountrySelect";
import { PhoneInput } from "@/components/PhoneInput";

interface SponsorshipModalProps {
    isOpen: boolean;
    onClose: () => void;
    /** Event the enquiry is for, saved with it, e.g. "Malaysia 2027". */
    event?: string;
    /** Partnership options to choose from. Shows a required "What are you interested in?" step when set. */
    interestOptions?: string[];
    /** Option selected when the form opens. */
    defaultInterest?: string;
}

const PARTNERSHIPS_EMAIL = "partnerships@lextalkworld.in";

const inputCls =
    "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-300 transition-colors focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50";
const labelCls = "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500";

export function SponsorshipModal({ isOpen, onClose, event, interestOptions, defaultInterest }: SponsorshipModalProps) {
    const [mounted, setMounted] = useState(false);
    const [interest, setInterest] = useState(defaultInterest ?? "");
    const [fields, setFields] = useState({ fullName: "", email: "", organization: "", designation: "", additionalInfo: "" });
    const [contactNumber, setContactNumber] = useState("");
    const [country, setCountry] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const firstFieldRef = useRef<HTMLInputElement>(null);
    const returnFocusRef = useRef<HTMLElement | null>(null);

    const hasOptions = !!interestOptions?.length;
    // Keep the latest onClose without re-running the open/close effect on every parent render.
    const onCloseRef = useRef(onClose);
    useEffect(() => { onCloseRef.current = onClose; }, [onClose]);

    useEffect(() => setMounted(true), []);

    // Each "Request partnership proposal" button opens the form with its own option selected.
    useEffect(() => {
        if (isOpen) setInterest(defaultInterest ?? "");
    }, [isOpen, defaultInterest]);

    // Lock page scroll, close on Escape, and put focus back where it was when the form closes.
    useEffect(() => {
        if (!isOpen) return;
        returnFocusRef.current = document.activeElement as HTMLElement | null;
        document.body.style.overflow = "hidden";
        const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onCloseRef.current(); };
        window.addEventListener("keydown", onKey);
        const t = setTimeout(() => firstFieldRef.current?.focus({ preventScroll: true }), 50);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
            clearTimeout(t);
            returnFocusRef.current?.focus?.({ preventScroll: true });
        };
    }, [isOpen]);

    // Clear the form only after a successful submission, once it has closed.
    useEffect(() => {
        if (isOpen || !isSubmitted) return;
        const t = setTimeout(() => {
            setIsSubmitted(false);
            setFields({ fullName: "", email: "", organization: "", designation: "", additionalInfo: "" });
            setContactNumber("");
            setCountry("");
            setError(null);
        }, 300);
        return () => clearTimeout(t);
    }, [isOpen, isSubmitted]);

    const onField = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFields((f) => ({ ...f, [e.target.name]: e.target.value }));
        if (error) setError(null);
    };

    const handlePhone = useCallback((v: string) => setContactNumber(v), []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isLoading) return;
        if (hasOptions && !interest) return setError("Please choose what you're interested in.");
        if (!country) return setError("Please select your country.");

        setIsLoading(true);
        setError(null);
        try {
            const response = await fetch("/api/sponsorship-inquiry", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...fields,
                    contactNumber,
                    country,
                    ...(event ? { event } : {}),
                    ...(hasOptions ? { interest } : {}),
                }),
            });
            const data = await response.json().catch(() => ({}));
            if (!response.ok || !data.success) throw new Error(data.error || "We couldn't send your request.");
            setIsSubmitted(true);
        } catch {
            // Keep everything the person typed so they can simply try again.
            setError(`We couldn't send your request. Please try again, or email ${PARTNERSHIPS_EMAIL}.`);
        } finally {
            setIsLoading(false);
        }
    };

    if (!mounted || !isOpen) return null;

    const title = hasOptions ? "Request a Partnership Proposal" : "Sponsorship Inquiry";

    return createPortal(
        <div className="fixed inset-0 z-[100000] flex items-end justify-center sm:items-center sm:p-4">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="sponsorship-title"
                className="relative max-h-[94dvh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-2xl bg-white shadow-2xl sm:max-h-[92vh] sm:rounded-2xl"
            >
                <div className="h-1 w-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400" />

                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close"
                    className="absolute right-4 top-4 rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 sm:right-5 sm:top-5"
                >
                    <X size={20} />
                </button>

                <div className="p-6 md:p-10">
                    {isSubmitted ? (
                        <div className="flex flex-col items-center py-14 text-center" role="status">
                            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                                <Check className="h-10 w-10 text-green-600" />
                            </div>
                            <h3 className="mb-3 font-serif text-2xl font-bold text-slate-900">Thank you</h3>
                            <p className="max-w-sm text-sm leading-relaxed text-slate-500">
                                {hasOptions && interest
                                    ? <>We&apos;ve received your request for <span className="font-semibold text-slate-700">{interest.toLowerCase()}</span>{event ? <> at LexTalk World {event}</> : null}. Our partnerships team will be in touch shortly.</>
                                    : "Thank you for your interest in sponsoring LexTalk World. Our partnerships team will be in touch shortly."}
                            </p>
                            <button
                                type="button"
                                onClick={onClose}
                                className="mt-8 rounded-lg bg-slate-900 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-600"
                            >
                                Close
                            </button>
                        </div>
                    ) : (
                        <>
                            {/* Header */}
                            <div className="mb-8 pr-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-200 bg-amber-50">
                                        <Handshake className="h-4 w-4 text-amber-600" />
                                    </div>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-600">
                                        {event ? `Partnerships · ${event}` : "Partnerships"}
                                    </p>
                                </div>
                                <h2 id="sponsorship-title" className="font-serif text-2xl font-bold leading-tight text-slate-900 md:text-3xl">
                                    {title}
                                </h2>
                                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                                    {hasOptions
                                        ? "Tell us how you'd like to take part and we'll send you the proposal."
                                        : "Tell us about your organisation and we'll find the right sponsorship package for you."}
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {hasOptions && (
                                    <fieldset>
                                        <legend className={labelCls}>
                                            What are you interested in? <span className="text-red-500">*</span>
                                        </legend>
                                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                            {interestOptions!.map((o) => {
                                                const active = interest === o;
                                                return (
                                                    <label
                                                        key={o}
                                                        className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-all focus-within:ring-2 focus-within:ring-amber-400/50 ${
                                                            active
                                                                ? "border-amber-400 bg-amber-50/70 font-semibold text-slate-900 shadow-sm"
                                                                : "border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                                                        }`}
                                                    >
                                                        <input
                                                            type="radio"
                                                            name="interest"
                                                            value={o}
                                                            checked={active}
                                                            onChange={() => { setInterest(o); setError(null); }}
                                                            className="sr-only"
                                                        />
                                                        <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${active ? "border-amber-500 bg-amber-500" : "border-slate-300 bg-white"}`}>
                                                            {active && <Check className="h-3 w-3 text-white" strokeWidth={3} />}
                                                        </span>
                                                        {o}
                                                    </label>
                                                );
                                            })}
                                        </div>
                                    </fieldset>
                                )}

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="sp-fullName" className={labelCls}>Full Name <span className="text-red-500">*</span></label>
                                        <input ref={firstFieldRef} id="sp-fullName" name="fullName" type="text" required autoComplete="name"
                                            value={fields.fullName} onChange={onField} placeholder="Jane Smith" className={inputCls} />
                                    </div>
                                    <div>
                                        <label htmlFor="sp-email" className={labelCls}>Work Email <span className="text-red-500">*</span></label>
                                        <input id="sp-email" name="email" type="email" required autoComplete="email"
                                            value={fields.email} onChange={onField} placeholder="jane@company.com" className={inputCls} />
                                    </div>
                                    <div>
                                        <label htmlFor="sp-organization" className={labelCls}>Organisation <span className="text-red-500">*</span></label>
                                        <input id="sp-organization" name="organization" type="text" required autoComplete="organization"
                                            value={fields.organization} onChange={onField} placeholder="Company or firm" className={inputCls} />
                                    </div>
                                    <div>
                                        <label htmlFor="sp-designation" className={labelCls}>Designation <span className="text-red-500">*</span></label>
                                        <input id="sp-designation" name="designation" type="text" required autoComplete="organization-title"
                                            value={fields.designation} onChange={onField} placeholder="Head of Marketing" className={inputCls} />
                                    </div>
                                    <div>
                                        <label htmlFor="sp-country" className={labelCls}>Country <span className="text-red-500">*</span></label>
                                        <div className="rounded-lg border border-slate-200 transition-colors focus-within:border-amber-400 focus-within:ring-2 focus-within:ring-amber-400/50">
                                            <CountrySelect id="sp-country" value={country} onChange={(v) => { setCountry(v); setError(null); }} variant="boxed" />
                                        </div>
                                    </div>
                                    <div>
                                        <label htmlFor="sp-phone" className={labelCls}>
                                            Phone <span className="font-normal normal-case tracking-normal text-slate-400">(optional)</span>
                                        </label>
                                        <div className="rounded-lg border border-slate-200 transition-colors focus-within:border-amber-400 focus-within:ring-2 focus-within:ring-amber-400/50">
                                            <PhoneInput id="sp-phone" name="contactNumber" value={contactNumber} onChange={handlePhone} variant="boxed" />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="sp-info" className={labelCls}>
                                        Anything we should know? <span className="font-normal normal-case tracking-normal text-slate-400">(optional)</span>
                                    </label>
                                    <textarea id="sp-info" name="additionalInfo" rows={3}
                                        value={fields.additionalInfo} onChange={onField}
                                        placeholder="Goals, budget range, the audience you want to reach…"
                                        className={`${inputCls} resize-none`} />
                                </div>

                                {error && (
                                    <div role="alert" className="flex items-start gap-2 rounded-lg border border-red-100 bg-red-50 p-3 text-sm text-red-600">
                                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
                                    </div>
                                )}

                                <div className="space-y-4 pt-1">
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400/40 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {isLoading
                                            ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>
                                            : <>{hasOptions ? "Request Proposal" : "Send Enquiry"} <ArrowRight className="h-4 w-4" /></>}
                                    </button>
                                    <p className="text-center text-xs leading-relaxed text-slate-400">
                                        We use these details only to respond to your enquiry, in line with our{" "}
                                        <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-amber-600 underline hover:text-amber-700">Privacy Policy</a>.
                                    </p>
                                    <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
                                        <Mail className="h-3.5 w-3.5" /> Prefer email?{" "}
                                        <a href={`mailto:${PARTNERSHIPS_EMAIL}`} className="font-semibold text-slate-700 hover:text-amber-600">{PARTNERSHIPS_EMAIL}</a>
                                    </p>
                                </div>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>,
        document.body
    );
}
