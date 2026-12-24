"use client";

import { MALAYSIA_2027 } from "@/lib/malaysia-2027";
import { X, ArrowRight, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { CountrySelect } from "@/components/CountrySelect";
import { PhoneInput } from "@/components/PhoneInput";

interface RegisterModalProps {
    isOpen: boolean;
    onClose: () => void;
    defaultConference?: string;
    /** "Join as" option ticked when the form opens, e.g. "Register as Delegate". */
    defaultJoinAs?: string;
    successTitle?: string;
    successMessage?: string;
}

import { createLead } from "@/actions/lead";

export function RegisterModal({ isOpen, onClose, defaultConference, defaultJoinAs, successTitle, successMessage }: RegisterModalProps) {
    const [mounted, setMounted] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [countryError, setCountryError] = useState(false);
    const [designationError, setDesignationError] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        // Custom validation for Designation and Country
        const designation = formData.get("designation") as string;
        let hasError = false;
        if (!designation || designation.trim() === "") {
            setDesignationError(true);
            hasError = true;
        } else {
            setDesignationError(false);
        }
        if (!selectedCountry) {
            setCountryError(true);
            hasError = true;
        } else {
            setCountryError(false);
        }
        if (hasError) return;

        setIsLoading(true);

        const data = {
            firstName: formData.get("firstName"),
            lastName: formData.get("lastName"),
            email: formData.get("email"),
            contact: contactNumber,
            organization: formData.get("organization"),
            designation: formData.get("designation"),
            country: selectedCountry,
            joinAs: formData.get("joinAs"),
            conference: formData.get("conference"),
            query: formData.get("query"),
        };

        try {
            const result = await createLead(data);

            if (result.success) {
                setIsSubmitted(true);
            } else {
                alert("Failed to register. Please try again.");
            }
        } catch (error) {
            console.error("Registration failed", error);
            alert("An error occurred. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    // Reset submission state when modal closes
    useEffect(() => {
        if (!isOpen) {
            setTimeout(() => {
                setIsSubmitted(false);
                setSelectedCountry("");
                setContactNumber("");
                setCountryError(false);
                setDesignationError(false);
            }, 300);
        }
    }, [isOpen]);

    useEffect(() => {
        setMounted(true);
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    const itemVariants: any = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring" as const,
                damping: 25,
                stiffness: 300
            }
        }
    };

    if (!mounted) return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[999999] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                        animate={{ opacity: 1, backdropFilter: "blur(18px)" }}
                        exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
                        transition={{ duration: 0.5, ease: "circOut" }}
                        className="absolute inset-0 bg-slate-950/70"
                        onClick={onClose}
                    />

                    {/* Modal Container */}
                    <motion.div
                        initial={{
                            opacity: 0,
                            scale: 0.8,
                            y: 60,
                            rotateX: 12,
                            perspective: 1000,
                            filter: "blur(15px)"
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                            rotateX: 0,
                            perspective: 1000,
                            filter: "blur(0px)"
                        }}
                        exit={{
                            opacity: 0,
                            scale: 0.9,
                            y: 40,
                            rotateX: -5,
                            filter: "blur(10px)",
                            transition: { duration: 0.3, ease: "anticipate" }
                        }}
                        transition={{
                            type: "spring",
                            damping: 22,
                            stiffness: 280,
                            mass: 1.2
                        }}
                        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-[0_30px_90px_-20px_rgba(0,0,0,0.4),0_0_50px_rgba(245,158,11,0.1)] overflow-y-auto max-h-[90vh] z-10 border border-white/20"
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 transition-colors z-10 group"
                        >
                            <X className="w-5 h-5 text-slate-400 group-hover:text-slate-900 transition-all" />
                        </button>

                        <div className="p-6 sm:p-8 md:p-10">
                            {/* Success State */}
                            {isSubmitted ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-10"
                                >
                                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <Check className="w-8 h-8 text-green-600" />
                                    </div>
                                    <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mb-2">
                                        {successTitle ?? "Registration Successful!"}
                                    </h2>
                                    <p className="text-slate-500 text-sm sm:text-base mb-8 max-w-md mx-auto">
                                        {successMessage ?? "Thank you for your interest. We have received your details and will be in touch shortly."}
                                    </p>
                                    <button
                                        onClick={onClose}
                                        className="px-8 py-3 bg-slate-900 text-white font-semibold rounded-full hover:bg-slate-800 transition-colors"
                                    >
                                        Close
                                    </button>
                                </motion.div>
                            ) : (
                                <>
                                    {/* Header */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 }}
                                        className="text-center mb-8"
                                    >
                                        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mb-2">
                                            Register Your Interest
                                        </h2>
                                        <p className="text-slate-500 text-sm sm:text-base">
                                            Join the global stage for legal innovation and leadership.
                                        </p>
                                    </motion.div>

                                    <motion.form
                                        initial="hidden"
                                        animate="visible"
                                        variants={{
                                            hidden: { opacity: 0 },
                                            visible: {
                                                opacity: 1,
                                                transition: { staggerChildren: 0.1, delayChildren: 0.2 }
                                            }
                                        }}
                                        className="space-y-8"
                                        onSubmit={handleSubmit}
                                    >

                                        {/* Top Inputs Group */}
                                        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                                            <div className="relative group">
                                                <input
                                                    type="text"
                                                    name="firstName"
                                                    id="firstName"
                                                    required
                                                    className="peer w-full py-2 bg-transparent text-slate-900 border-b border-slate-300 focus:border-amber-500 transition-all outline-none placeholder-transparent text-base"
                                                    placeholder="First Name"
                                                />
                                                <label
                                                    htmlFor="firstName"
                                                    className="absolute left-0 top-2 text-slate-400 text-base pointer-events-none transition-all duration-200
                                            peer-placeholder-shown:top-2 peer-placeholder-shown:text-slate-400 peer-placeholder-shown:text-base
                                            peer-focus:-top-4 peer-focus:text-xs peer-focus:text-amber-600 peer-focus:font-semibold
                                            peer-[&:not(:placeholder-shown)]:-top-4 peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:text-amber-600 peer-[&:not(:placeholder-shown)]:font-semibold"
                                                >
                                                    First Name
                                                </label>
                                            </div>

                                            <div className="relative group">
                                                <input
                                                    type="text"
                                                    name="lastName"
                                                    id="lastName"
                                                    required
                                                    className="peer w-full py-2 bg-transparent text-slate-900 border-b border-slate-300 focus:border-amber-500 transition-all outline-none placeholder-transparent text-base"
                                                    placeholder="Last Name"
                                                />
                                                <label
                                                    htmlFor="lastName"
                                                    className="absolute left-0 top-2 text-slate-400 text-base pointer-events-none transition-all duration-200
                                            peer-placeholder-shown:top-2 peer-placeholder-shown:text-slate-400 peer-placeholder-shown:text-base
                                            peer-focus:-top-4 peer-focus:text-xs peer-focus:text-amber-600 peer-focus:font-semibold
                                            peer-[&:not(:placeholder-shown)]:-top-4 peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:text-amber-600 peer-[&:not(:placeholder-shown)]:font-semibold"
                                                >
                                                    Last Name
                                                </label>
                                            </div>

                                            <div className="relative group">
                                                <PhoneInput
                                                    id="contact"
                                                    name="contact"
                                                    required
                                                    value={contactNumber}
                                                    onChange={setContactNumber}
                                                />
                                            </div>

                                            <div className="relative group">
                                                <input
                                                    type="email"
                                                    name="email"
                                                    id="email"
                                                    required
                                                    className="peer w-full py-2 bg-transparent text-slate-900 border-b border-slate-300 focus:border-amber-500 transition-all outline-none placeholder-transparent text-base"
                                                    placeholder="Email Address"
                                                />
                                                <label
                                                    htmlFor="email"
                                                    className="absolute left-0 top-2 text-slate-400 text-base pointer-events-none transition-all duration-200
                                            peer-placeholder-shown:top-2 peer-placeholder-shown:text-slate-400 peer-placeholder-shown:text-base
                                            peer-focus:-top-4 peer-focus:text-xs peer-focus:text-amber-600 peer-focus:font-semibold
                                            peer-[&:not(:placeholder-shown)]:-top-4 peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:text-amber-600 peer-[&:not(:placeholder-shown)]:font-semibold"
                                                >
                                                    Email Address
                                                </label>
                                            </div>
                                        </motion.div>

                                        {/* Middle Group - Radio Sections */}
                                        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2">
                                            {/* Join As */}
                                            <div className="space-y-4">
                                                <h3 className="text-lg font-serif text-slate-900 font-bold border-l-4 border-amber-500 pl-3">Join as</h3>
                                                <div className="space-y-3 pl-4">
                                                    {[
                                                        'Become a Sponsor',
                                                        'Exhibit with Us (Legal Tech & AI)',
                                                        'Register as Delegate',
                                                        'Apply as Speaker',
                                                        'Apply for Legal Honor Global Awards'
                                                    ].map((option) => (
                                                        <label key={option} className="flex items-center gap-3 cursor-pointer group text-left">
                                                            <div className="relative flex items-center justify-center w-4 h-4 shrink-0">
                                                                <input
                                                                    type="radio"
                                                                    name="joinAs"
                                                                    value={option}
                                                                    required
                                                                    defaultChecked={option === defaultJoinAs}
                                                                    className="peer appearance-none w-4 h-4 border border-slate-400 rounded-full checked:border-amber-500 checked:bg-amber-500 transition-all duration-300"
                                                                />
                                                                <div className="absolute w-1.5 h-1.5 bg-white rounded-full opacity-0 peer-checked:opacity-100 transition-opacity" />
                                                            </div>
                                                            <span className="text-slate-600 text-sm sm:text-base font-medium group-hover:text-amber-700 transition-colors leading-tight">
                                                                {option}
                                                            </span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Conferences */}
                                            <div className="space-y-4">
                                                <h3 className="text-lg font-serif text-slate-900 font-bold border-l-4 border-amber-500 pl-3">Conferences</h3>
                                                <div className="space-y-3 pl-4">
                                                    {['Singapore, Feb 4 2027', MALAYSIA_2027.leadLabel, 'Delhi India, July 2027'].map((option) => (
                                                        <label key={option} className="flex items-center gap-3 cursor-pointer group">
                                                            <div className="relative flex items-center justify-center w-4 h-4 shrink-0">
                                                                <input
                                                                    type="radio"
                                                                    name="conference"
                                                                    value={option}
                                                                    required
                                                                    defaultChecked={option === defaultConference}
                                                                    className="peer appearance-none w-4 h-4 border border-slate-400 rounded-full checked:border-amber-500 checked:bg-amber-500 transition-all duration-300"
                                                                />
                                                                <div className="absolute w-1.5 h-1.5 bg-white rounded-full opacity-0 peer-checked:opacity-100 transition-opacity" />
                                                            </div>
                                                            <span className="text-slate-600 text-sm sm:text-base font-medium group-hover:text-amber-700 transition-colors">{option}</span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>
                                        </motion.div>

                                        {/* Bottom Inputs Group */}
                                        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 pt-2">
                                            <div className="relative group">
                                                <input
                                                    type="text"
                                                    name="organization"
                                                    id="organization"
                                                    className="peer w-full py-2 bg-transparent text-slate-900 border-b border-slate-300 focus:border-amber-500 transition-all outline-none placeholder-transparent text-base"
                                                    placeholder="Organization"
                                                />
                                                <label
                                                    htmlFor="organization"
                                                    className="absolute left-0 top-2 text-slate-400 text-base pointer-events-none transition-all duration-200
                                            peer-placeholder-shown:top-2 peer-placeholder-shown:text-slate-400 peer-placeholder-shown:text-base
                                            peer-focus:-top-4 peer-focus:text-xs peer-focus:text-amber-600 peer-focus:font-semibold
                                            peer-[&:not(:placeholder-shown)]:-top-4 peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:text-amber-600 peer-[&:not(:placeholder-shown)]:font-semibold"
                                                >
                                                    Organization
                                                </label>
                                            </div>

                                            <div className="relative group">
                                                <input
                                                    type="text"
                                                    name="designation"
                                                    id="designation"
                                                    onChange={() => setDesignationError(false)}
                                                    className={`peer w-full py-2 bg-transparent text-slate-900 border-b transition-all outline-none placeholder-transparent text-base ${designationError ? 'border-red-500' : 'border-slate-300 focus:border-amber-500'
                                                        }`}
                                                    placeholder="Designation"
                                                />
                                                <label
                                                    htmlFor="designation"
                                                    className="absolute left-0 top-2 text-slate-400 text-base pointer-events-none transition-all duration-200
                                            peer-placeholder-shown:top-2 peer-placeholder-shown:text-slate-400 peer-placeholder-shown:text-base
                                            peer-focus:-top-4 peer-focus:text-xs peer-focus:text-amber-600 peer-focus:font-semibold
                                            peer-[&:not(:placeholder-shown)]:-top-4 peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:text-amber-600 peer-[&:not(:placeholder-shown)]:font-semibold"
                                                >
                                                    Designation*
                                                </label>
                                                {designationError && (
                                                    <p className="mt-1 text-xs text-red-500 font-medium">Designation is required</p>
                                                )}
                                            </div>

                                            <div className="relative group">
                                                <CountrySelect
                                                    id="country"
                                                    value={selectedCountry}
                                                    onChange={(val) => {
                                                        setSelectedCountry(val);
                                                        setCountryError(false);
                                                    }}
                                                />
                                                {countryError && (
                                                    <p className="mt-1 text-xs text-red-500 font-medium">Country is required</p>
                                                )}
                                            </div>

                                            <div className="relative group">
                                                <input
                                                    type="text"
                                                    name="query"
                                                    id="query"
                                                    className="peer w-full py-2 bg-transparent text-slate-900 border-b border-slate-300 focus:border-amber-500 transition-all outline-none placeholder-transparent text-base"
                                                    placeholder="Any Questions?"
                                                />
                                                <label
                                                    htmlFor="query"
                                                    className="absolute left-0 top-2 text-slate-400 text-base pointer-events-none transition-all duration-200
                                            peer-placeholder-shown:top-2 peer-placeholder-shown:text-slate-400 peer-placeholder-shown:text-base
                                            peer-focus:-top-4 peer-focus:text-xs peer-focus:text-amber-600 peer-focus:font-semibold
                                            peer-[&:not(:placeholder-shown)]:-top-4 peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:text-amber-600 peer-[&:not(:placeholder-shown)]:font-semibold"
                                                >
                                                    Any Questions?
                                                </label>
                                            </div>
                                        </motion.div>

                                        {/* Submit Button */}
                                        <motion.div variants={itemVariants} className="flex justify-center pt-6">
                                            <button
                                                type="submit"
                                                disabled={isLoading}
                                                className="group relative px-12 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-base font-bold rounded-full overflow-hidden shadow-lg hover:shadow-amber-500/30 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                                            >
                                                <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                                                <span className="relative flex items-center gap-2">
                                                    {isLoading ? (
                                                        <>
                                                            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                                            </svg>
                                                            Submitting...
                                                        </>
                                                    ) : (
                                                        <>
                                                            Submit Registration
                                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                                        </>
                                                    )}
                                                </span>
                                            </button>
                                        </motion.div>
                                    </motion.form>
                                </>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>,
        document.body
    );
}
