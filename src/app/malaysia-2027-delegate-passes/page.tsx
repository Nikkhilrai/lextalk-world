"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PhoneInput } from "@/components/PhoneInput";
import { InterestPicker } from "@/components/InterestPicker";
import { CountrySelect } from "@/components/CountrySelect";
import { MIN_INTERESTS } from "@/lib/delegate-interests";
import Link from "next/link";
import { MALAYSIA_PASS_PRICES, MALAYSIA_CURRENCY } from "@/lib/malaysia-pass-prices";
import { MALAYSIA_2027 } from "@/lib/malaysia-2027";
import {
    Briefcase, Scale, Cpu, Check, Calendar, MapPin, ArrowRight,
    X, Loader2, AlertCircle, Lock, ShieldCheck, Mail, Users, Download,
} from "lucide-react";

declare global {
    interface Window { Razorpay: any; }
}

const CONFERENCE_SLUG = "malaysia-2027";

// Malaysia palette, shared with /malaysia-2027.
const C = {
    night: "#04211e",
    emerald: "#0a3d36",
    jade: "#0f5a50",
    gold: "#d9ad5b",
    goldSoft: "#e8c283",
    ivory: "#f8f4ea",
};
const SONGKET = "url(/malaysia-2027/songket.svg)";
const BAND = "url(/malaysia-2027/songket-band.svg)";

interface PassConfig {
    id: string;
    name: string;
    subtitle: string;
    usdPrice: number;
    icon: React.ElementType;
    isPopular?: boolean;
    features: string[];
}

const PASSES: PassConfig[] = [
    {
        id: "corporate-counsel",
        name: "Corporate Counsel",
        subtitle: "General Counsel, in-house legal, compliance and risk leaders",
        usdPrice: MALAYSIA_PASS_PRICES["corporate-counsel"],
        icon: Briefcase,
        features: [
            "Full Day Conference Access",
            "Structured Business Networking Sessions",
            "Curated One-to-One Introductions",
            "Delegate Kit + Digital Certificate",
            "Networking Luncheon Access",
            "Access to Knowledge Sessions",
        ],
    },
    {
        id: "law-firm-partner",
        name: "Law Firm Partner",
        subtitle: "Law firm partners, arbitration practitioners and independent counsel",
        usdPrice: MALAYSIA_PASS_PRICES["law-firm-partner"],
        icon: Scale,
        isPopular: true,
        features: [
            "Full Day Conference Access",
            "Curated Networking with GCs & Senior Leaders",
            "Structured Networking Sessions",
            "Delegate Kit + Digital Certificate",
            "Networking Luncheon Access",
            "Opportunity to explore collaborations & referrals",
        ],
    },
    {
        id: "vendor",
        name: "Vendor",
        subtitle: "Funders, LegalTech, e-discovery, expert and advisory organisations",
        usdPrice: MALAYSIA_PASS_PRICES["vendor"],
        icon: Cpu,
        features: [
            "Full Conference Access",
            "Structured Business Networking",
            "Logo Placement on Event Website",
            "Featured Solution Provider Listing",
            "Delegate Kit + Digital Certificate",
            "Access to GCs & Senior Legal Leaders",
        ],
    },
];

interface FormData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    organization: string;
    designation: string;
    country: string;
}

function RegistrationModal({ isOpen, onClose, pass }: { isOpen: boolean; onClose: () => void; pass: PassConfig }) {
    const router = useRouter();
    const [step, setStep] = useState<1 | 2>(1);
    const [registrationId, setRegistrationId] = useState<string | null>(null);
    const [formData, setFormData] = useState<FormData>({
        firstName: "", lastName: "", email: "", phone: "",
        organization: "", designation: "", country: "",
    });
    const [isSaving, setIsSaving] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [interests, setInterests] = useState<string[]>([]);
    const [otherInterest, setOtherInterest] = useState("");

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
            setTimeout(() => {
                setStep(1); setRegistrationId(null); setError(null); setIsProcessing(false);
                setFormData({ firstName: "", lastName: "", email: "", phone: "", organization: "", designation: "", country: "" });
            }, 300);
        }
        return () => { document.body.style.overflow = ""; };
    }, [isOpen]);

    // PhoneInput's internal effect depends on `onChange` by reference, so this must
    // stay stable across renders — an inline arrow function here causes an infinite
    // update loop (the effect fires, calls onChange, parent re-renders, new inline
    // function, effect fires again).
    const handlePhoneChange = useCallback((val: string) => {
        setFormData(prev => ({ ...prev, phone: val }));
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
        if (error) setError(null);
    };

    const handleNextStep = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.country) {
            setError("Please fill in all required fields.");
            return;
        }
        if (interests.length < MIN_INTERESTS) {
            setError(`Please select at least ${MIN_INTERESTS} areas of interest.`);
            return;
        }
        if (interests.includes("Other") && !otherInterest.trim()) {
            setError("Please specify your other area of interest.");
            return;
        }
        setIsSaving(true); setError(null);
        try {
            const res = await fetch("/api/delegate-registration/save-lead", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    customerDetails: formData,
                    passType: pass.id,
                    passCategory: "individual",
                    conferenceSlug: CONFERENCE_SLUG,
                    originalPrice: pass.usdPrice,
                    discountedPrice: pass.usdPrice,
                    interests,
                    otherInterest,
                }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Failed to save information");
            setRegistrationId(data.registrationId);
            setStep(2);
        } catch (err: any) {
            setError(err.message || "Something went wrong.");
        } finally {
            setIsSaving(false);
        }
    };

    const handlePayment = async () => {
        setIsProcessing(true); setError(null);
        try {
            const orderRes = await fetch("/api/delegate-registration/create-order", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    amount: pass.usdPrice, currency: MALAYSIA_CURRENCY,
                    passType: pass.id, passCategory: "individual",
                    paymentType: "international",
                    customerDetails: formData,
                    conferenceSlug: CONFERENCE_SLUG,
                    originalPrice: pass.usdPrice,
                    discountedPrice: pass.usdPrice,
                    registrationId,
                }),
            });
            const orderData = await orderRes.json();
            if (orderData.error) throw new Error(orderData.error);
            if (!orderData.orderId) throw new Error("Failed to create order");

            const options = {
                key: orderData.keyId,
                amount: orderData.amount,
                currency: orderData.currency,
                name: "LexTalk World",
                description: `${pass.name} Pass — Malaysia 2027`,
                order_id: orderData.orderId,
                handler: async (response: any) => {
                    setIsProcessing(true);
                    const verifyRes = await fetch("/api/delegate-registration/verify-payment", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                            registrationId: orderData.registrationId,
                        }),
                    });
                    const verifyData = await verifyRes.json();
                    if (verifyData.success) {
                        setTimeout(() => {
                            onClose();
                            router.push(`/malaysia-delegate-confirmation-2027?regId=${orderData.registrationId}`);
                        }, 1500);
                    } else {
                        setIsProcessing(false);
                        setError("Payment verification failed. Please contact support.");
                    }
                },
                prefill: { name: `${formData.firstName} ${formData.lastName}`, email: formData.email, contact: formData.phone },
                theme: { color: "#0a3d36" },
            };

            const rzp = new window.Razorpay(options);
            rzp.open();
            setIsProcessing(false);
        } catch (err: any) {
            setError(err.message || "Something went wrong");
            setIsProcessing(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100000] flex items-end sm:items-center justify-center p-0 sm:p-6">
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/70 backdrop-blur-md"
                        onClick={onClose}
                    />
                    <motion.div
                        initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }}
                        transition={{ type: "spring", damping: 28, stiffness: 350 }}
                        className="relative z-10 w-full sm:max-w-2xl max-h-[92dvh] sm:max-h-[90dvh] flex flex-col bg-white sm:rounded-3xl rounded-t-3xl shadow-2xl overflow-clip"
                    >
                        <div className="relative shrink-0 flex items-center justify-between px-6 sm:px-8 pt-5 pb-4 border-b border-slate-100 bg-gradient-to-r from-[#f8f4ea] to-emerald-50/40">
                            <div>
                                <p className="text-[9px] font-black uppercase tracking-[0.25em] text-[#0f5a50] mb-0.5">
                                    {pass.name} Pass · Malaysia 2027
                                </p>
                                <h3 className="font-serif text-lg font-bold text-slate-900">
                                    {step === 1 ? "Your Details" : "Review & Pay"}
                                </h3>
                            </div>
                            <button onClick={onClose} className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors">
                                <X size={14} className="text-slate-500" />
                            </button>
                        </div>

                        <div className="h-0.5 w-full shrink-0 bg-slate-100">
                            <motion.div
                                animate={{ width: step === 1 ? "50%" : "100%" }}
                                className="h-full bg-gradient-to-r from-[#0f5a50] to-[#d9ad5b]"
                                transition={{ duration: 0.4 }}
                            />
                        </div>

                        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-6 sm:p-8">
                            <AnimatePresence mode="wait">
                                {step === 1 ? (
                                    <motion.form
                                        key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                                        className="space-y-4" onSubmit={handleNextStep}
                                    >
                                        <div className="grid grid-cols-2 gap-3">
                                            {[
                                                { name: "firstName", label: "First Name", placeholder: "e.g. Aisyah" },
                                                { name: "lastName", label: "Last Name", placeholder: "e.g. Rahman" },
                                            ].map(f => (
                                                <div key={f.name} className="space-y-1.5">
                                                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">{f.label} *</label>
                                                    <input
                                                        type="text" name={f.name} required
                                                        value={formData[f.name as keyof FormData]}
                                                        onChange={handleChange}
                                                        placeholder={f.placeholder}
                                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-emerald-600/15 focus:border-emerald-600/40 transition-all placeholder:text-slate-300 outline-none"
                                                    />
                                                </div>
                                            ))}
                                        </div>

                                        <div className="space-y-1.5">
                                            <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Email *</label>
                                            <input
                                                type="email" name="email" required
                                                value={formData.email} onChange={handleChange}
                                                placeholder="e.g. aisyah@company.com"
                                                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-emerald-600/15 focus:border-emerald-600/40 transition-all placeholder:text-slate-300 outline-none"
                                            />
                                        </div>

                                        <div className="space-y-1.5">
                                            <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Phone *</label>
                                            <PhoneInput
                                                value={formData.phone}
                                                onChange={handlePhoneChange}
                                                id="my-phone" variant="pill"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            {[
                                                { name: "organization", label: "Organisation", placeholder: "Company" },
                                                { name: "designation", label: "Designation", placeholder: "General Counsel" },
                                            ].map(f => (
                                                <div key={f.name} className="space-y-1.5">
                                                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">{f.label}</label>
                                                    <input
                                                        type="text" name={f.name}
                                                        value={formData[f.name as keyof FormData]}
                                                        onChange={handleChange}
                                                        placeholder={f.placeholder}
                                                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-emerald-600/15 focus:border-emerald-600/40 transition-all placeholder:text-slate-300 outline-none"
                                                    />
                                                </div>
                                            ))}
                                        </div>

                                        <div className="space-y-1.5">
                                            <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Country *</label>
                                            <CountrySelect
                                                value={formData.country}
                                                onChange={val => setFormData(p => ({ ...p, country: val }))}
                                                id="my-country" variant="pill"
                                            />
                                        </div>

                                        <InterestPicker
                                            selected={interests}
                                            onChange={(next) => { setInterests(next); setError(null); }}
                                            otherText={otherInterest}
                                            onOtherTextChange={setOtherInterest}
                                        />

                                        {error && (
                                            <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 text-xs rounded-xl border border-red-100">
                                                <AlertCircle size={13} /> {error}
                                            </div>
                                        )}

                                        <button
                                            type="submit" disabled={isSaving}
                                            className="w-full group flex items-center justify-center gap-2 py-3.5 bg-[#0a3d36] hover:bg-[#04211e] text-white font-black text-[11px] uppercase tracking-[0.2em] rounded-2xl transition-all duration-300 disabled:opacity-60 active:scale-[0.98]"
                                        >
                                            {isSaving
                                                ? <><Loader2 size={15} className="animate-spin" /> Saving…</>
                                                : <>Review & Secure Payment <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" /></>
                                            }
                                        </button>
                                        <button type="button" onClick={onClose} className="w-full py-1.5 text-[10px] text-slate-400 hover:text-slate-600 font-bold uppercase tracking-widest transition-colors">
                                            Cancel
                                        </button>
                                    </motion.form>
                                ) : (
                                    <motion.div
                                        key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                                        className="space-y-5"
                                    >
                                        <div className="p-4 bg-gradient-to-br from-[#f8f4ea] to-emerald-50/40 rounded-2xl border border-slate-100">
                                            <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-3">Registration Summary</p>
                                            <div className="space-y-1.5 text-sm">
                                                {[
                                                    { label: "Pass", value: `${pass.name} Pass` },
                                                    { label: "Event", value: "LexTalk World APAC Malaysia 2027" },
                                                    { label: "Date", value: "29 April 2027 · Kuala Lumpur" },
                                                    { label: "Attendee", value: `${formData.firstName} ${formData.lastName}` },
                                                ].map(r => (
                                                    <div key={r.label} className="flex justify-between">
                                                        <span className="text-slate-500">{r.label}</span>
                                                        <span className="font-semibold text-slate-900">{r.value}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <button
                                            onClick={handlePayment}
                                            disabled={isProcessing}
                                            className="group relative w-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#0f5a50] to-[#04211e] text-white rounded-3xl hover:shadow-[0_15px_40px_-10px_rgba(10,61,54,0.6)] transition-all duration-300 active:scale-[0.98] disabled:opacity-50 shadow-lg"
                                        >
                                            <span className="text-[10px] font-black uppercase tracking-widest mb-1 text-[#e8c283]">Total Amount</span>
                                            <span className="text-3xl font-black">USD {pass.usdPrice}</span>
                                            <span className="mt-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest">
                                                {isProcessing ? <Loader2 size={14} className="animate-spin" /> : <Lock size={14} />}
                                                {isProcessing ? "Processing…" : "Pay Securely with Razorpay"}
                                            </span>
                                        </button>

                                        <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
                                            <ShieldCheck size={12} className="text-[#0f5a50]" />
                                            Encrypted checkout by Razorpay. We never see or store your card details.
                                        </p>

                                        {error && (
                                            <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 text-xs rounded-xl border border-red-100">
                                                <AlertCircle size={13} /> {error}
                                            </div>
                                        )}

                                        <button onClick={() => setStep(1)} className="w-full py-1.5 text-[10px] text-slate-400 hover:text-slate-600 font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-1">
                                            <ArrowRight size={12} className="rotate-180" /> Edit details
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}

const ASSURANCES = [
    { icon: Lock, title: "Secure checkout", text: "Card, UPI and international payments through Razorpay's encrypted gateway." },
    { icon: ShieldCheck, title: "Fixed, verified price", text: "The amount is set and checked on our server, so you pay exactly what you see." },
    { icon: Mail, title: "Instant e-ticket", text: "Your ticket number and downloadable pass arrive by email as soon as payment clears." },
];

export default function Malaysia2027DelegatePasses() {
    const [selectedPass, setSelectedPass] = useState<PassConfig | null>(null);

    return (
        <main className="min-h-screen overflow-x-clip" style={{ background: C.ivory }}>
            <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
            <Navbar lightLogo />

            {/* Hero */}
            <section className="relative isolate overflow-hidden text-white" style={{ background: C.night }}>
                <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.09]"
                    style={{ backgroundImage: SONGKET, backgroundSize: "88px 88px" }} />
                <div aria-hidden className="absolute inset-0 -z-10" style={{
                    background: `radial-gradient(ellipse 80% 70% at 50% 0%, ${C.jade}cc 0%, transparent 70%), linear-gradient(0deg, ${C.night} 0%, transparent 60%)`,
                }} />
                <div aria-hidden className="absolute -top-40 left-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full blur-[150px] opacity-25" style={{ background: C.gold }} />

                <div className="mx-auto max-w-4xl px-5 sm:px-6 pt-32 pb-36 sm:pt-40 sm:pb-44 text-center">
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                        <p className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.26em]" style={{ color: C.goldSoft }}>
                            <span className="h-px w-8" style={{ background: C.gold }} />
                            Delegate Passes
                            <span className="h-px w-8" style={{ background: C.gold }} />
                        </p>
                        <h1 className="mt-6 font-serif text-[2.2rem] leading-[1.1] sm:text-5xl lg:text-[3.4rem] tracking-tight">
                            LexTalk World APAC{" "}
                            <span className="italic" style={{ color: C.goldSoft }}>Malaysia 2027</span>
                        </h1>
                        <p className="mt-4 font-serif text-lg sm:text-2xl text-white/85">The Boardroom and the Courtroom</p>
                        <p className="mx-auto mt-5 max-w-2xl text-[15px] sm:text-base leading-relaxed text-white/70">
                            Choose the pass that fits your role and secure your seat among 200 senior legal and commercial leaders for a day on international arbitration and enterprise risk.
                        </p>
                        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-white/75">
                            <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4" style={{ color: C.gold }} /> {MALAYSIA_2027.dateLabel}</span>
                            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" style={{ color: C.gold }} /> {MALAYSIA_2027.venue}</span>
                            <span className="inline-flex items-center gap-2"><Users className="h-4 w-4" style={{ color: C.gold }} /> 200 senior delegates</span>
                        </div>
                    </motion.div>
                </div>
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-3 opacity-80" style={{ backgroundImage: BAND, backgroundSize: "auto 100%", backgroundRepeat: "repeat-x" }} />
            </section>

            {/* Pass Cards */}
            <section className="relative -mt-24 sm:-mt-28 pb-16 md:pb-20">
                <div className="mx-auto max-w-6xl px-5 sm:px-6">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-5 lg:gap-7">
                        {PASSES.map((pass, i) => {
                            const Icon = pass.icon;
                            const featured = pass.isPopular;
                            return (
                                <motion.div
                                    key={pass.id}
                                    initial={false}
                                    transition={{ delay: i * 0.08, duration: 0.5 }}
                                    className={`group relative flex flex-col overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1 ${
                                        featured
                                            ? "border-[#d9ad5b]/60 text-white shadow-[0_30px_70px_-25px_rgba(4,33,30,0.75)] md:-translate-y-3 md:hover:-translate-y-4"
                                            : "border-slate-200/80 bg-white text-slate-900 shadow-[0_20px_50px_-30px_rgba(4,33,30,0.45)] hover:border-[#d9ad5b]/60 hover:shadow-[0_30px_60px_-30px_rgba(4,33,30,0.5)]"
                                    }`}
                                    style={featured ? { background: `linear-gradient(160deg, ${C.jade} 0%, ${C.emerald} 45%, ${C.night} 100%)` } : undefined}
                                >
                                    {featured && (
                                        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07]"
                                            style={{ backgroundImage: SONGKET, backgroundSize: "72px 72px" }} />
                                    )}
                                    <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${C.gold}, ${C.goldSoft}, ${C.gold})` }} />

                                    {featured && (
                                        <div className="absolute top-6 right-5 z-10 rounded-full px-3 py-1 text-[9px] font-black uppercase tracking-widest text-slate-950 shadow-lg"
                                            style={{ background: C.gold }}>
                                            Most Popular
                                        </div>
                                    )}

                                    <div className={`relative p-7 pb-6 border-b ${featured ? "border-white/10" : "border-slate-100"}`}>
                                        <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ${featured ? "bg-white/10" : "bg-[#0a3d36]/[0.06]"}`}>
                                            <Icon className="h-5 w-5" style={{ color: featured ? C.goldSoft : C.jade }} strokeWidth={1.75} />
                                        </div>
                                        <h3 className="font-serif text-2xl font-semibold">{pass.name}</h3>
                                        <p className={`mt-2 min-h-[40px] text-[13px] leading-relaxed ${featured ? "text-white/70" : "text-slate-500"}`}>{pass.subtitle}</p>
                                        <div className="mt-5 flex items-baseline gap-2">
                                            <span className={`text-sm font-bold ${featured ? "text-white/60" : "text-slate-400"}`}>USD</span>
                                            <span className="font-serif text-5xl font-semibold tracking-tight" style={{ color: featured ? C.goldSoft : C.emerald }}>{pass.usdPrice}</span>
                                        </div>
                                        <p className={`mt-1 text-[11px] font-medium ${featured ? "text-white/50" : "text-slate-400"}`}>per attendee</p>
                                    </div>

                                    <div className="relative flex-1 px-7 py-6">
                                        <ul className="space-y-3.5">
                                            {pass.features.map((f) => (
                                                <li key={f} className="flex items-start gap-3">
                                                    <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${featured ? "bg-[#d9ad5b]/20" : "bg-[#0a3d36]/[0.07]"}`}>
                                                        <Check className="h-3 w-3" style={{ color: featured ? C.goldSoft : C.jade }} strokeWidth={3} />
                                                    </span>
                                                    <span className={`text-[13.5px] leading-relaxed ${featured ? "text-white/85" : "text-slate-600"}`}>{f}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="relative px-7 pb-7 pt-1">
                                        <button
                                            onClick={() => setSelectedPass(pass)}
                                            className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-4 text-xs font-bold uppercase tracking-widest transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 ${
                                                featured
                                                    ? "text-slate-950 hover:brightness-105 hover:shadow-[0_12px_36px_-10px_rgba(217,173,91,0.8)] focus-visible:ring-[#d9ad5b]/40"
                                                    : "bg-[#0a3d36] text-white hover:bg-[#04211e] focus-visible:ring-[#0a3d36]/25"
                                            }`}
                                            style={featured ? { background: C.gold } : undefined}
                                        >
                                            Get this pass
                                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                                        </button>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Assurances */}
            <section className="pb-20 md:pb-24">
                <div className="mx-auto max-w-5xl px-5 sm:px-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
                        {ASSURANCES.map(({ icon: Icon, title, text }) => (
                            <div key={title} className="flex gap-4 rounded-2xl border border-[#0a3d36]/10 bg-white/70 p-5">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: `${C.gold}2e`, color: C.emerald }}>
                                    <Icon className="h-[18px] w-[18px]" />
                                </span>
                                <div>
                                    <p className="font-semibold text-slate-900 text-[15px]">{title}</p>
                                    <p className="mt-1 text-[13px] leading-relaxed text-slate-500">{text}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-10 flex flex-col items-center gap-3 text-center">
                        <Link href="/malaysia-2027"
                            className="inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
                            style={{ color: C.jade }}>
                            <Download className="h-4 w-4" /> See the programme and download the agenda
                        </Link>
                        <p className="max-w-lg text-xs leading-relaxed text-slate-400">
                            Need a group booking or an invoice for your company? Write to us at{" "}
                            <a href="mailto:info@lextalkworld.in" className="font-medium hover:underline" style={{ color: C.jade }}>info@lextalkworld.in</a>
                        </p>
                    </div>
                </div>
            </section>

            <Footer />

            {selectedPass && (
                <RegistrationModal
                    isOpen={!!selectedPass}
                    onClose={() => setSelectedPass(null)}
                    pass={selectedPass}
                />
            )}
        </main>
    );
}
