/**
 * LexTalk World Mumbai 2026 — Participant Feedback & Testimonial Form.
 *
 * Shared by the public page (/mumbai-feedback-2026), the API that saves a
 * response, and the admin Feedback tab, so the questions, options and rules
 * can never drift apart.
 */

export const FEEDBACK_EVENT = "mumbai-2026";

export const PARTICIPATION = [
    "Speaker",
    "Delegate",
    "Sponsor",
    "Exhibitor",
    "Awardee",
    "Partner or Special Invitee",
] as const;

export const EXPERIENCE = ["Excellent", "Very Good", "Good", "Satisfactory", "Needs Improvement"] as const;

export const ASPECTS = [
    "Conference content",
    "Speakers and panel discussions",
    "Audience profile",
    "Networking and business opportunities",
    "Event management",
    "Venue and hospitality",
    "Overall value of participation",
] as const;

/** Matrix columns. 1 = Poor, 5 = Excellent. */
export const RATING_COLUMNS = ["1", "2", "3", "4", "5", "N/A"] as const;

export const VALUE_DERIVED = [
    "Industry insights",
    "Professional connections",
    "Business opportunities",
    "Brand visibility or recognition",
    "Legal technology exposure",
    "Potential collaborations",
    "Limited or no value",
] as const;
export const VALUE_EXCLUSIVE = "Limited or no value";

export const FUTURE_ENGAGEMENT = [
    "Speaker",
    "Delegate",
    "Sponsor or Exhibitor",
    "Knowledge or Strategic Partner",
    "Leadership Roundtables",
    "Global Legal Community and Membership",
    "Not at present",
] as const;
export const FUTURE_EXCLUSIVE = "Not at present";

export const CONSENT_YES = "Yes, I authorise";
export const CONSENT_NO = "No, I do not authorise";

export type FeedbackAnswers = {
    fullName: string;
    designation: string;
    organisation: string;
    email: string;
    participation: string;
    overallExperience: string;
    aspectRatings: Record<string, string>;
    valueDerived: string[];
    futureEngagement: string[];
    nps: number | null;
    testimonial: string;
    improvements: string;
    /** Only asked when a testimonial is written. */
    testimonialConsent: "" | typeof CONSENT_YES | typeof CONSENT_NO;
};

export const EMPTY_ANSWERS: FeedbackAnswers = {
    fullName: "", designation: "", organisation: "", email: "",
    participation: "", overallExperience: "", aspectRatings: {},
    valueDerived: [], futureEngagement: [], nps: null,
    testimonial: "", improvements: "", testimonialConsent: "",
};

export const MAX_TEXT = 3000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Toggle an option in a multi-select that has one exclusive option: choosing
 * the exclusive one clears the rest, choosing any other clears the exclusive one.
 */
export function toggleExclusive(list: string[], option: string, exclusive: string): string[] {
    if (list.includes(option)) return list.filter(x => x !== option);
    if (option === exclusive) return [exclusive];
    return [...list.filter(x => x !== exclusive), option];
}

/** Field key → message, for every rule that fails. Empty when the response is valid. */
export function validateFeedback(a: FeedbackAnswers): Record<string, string> {
    const e: Record<string, string> = {};
    if (!a.fullName.trim()) e.fullName = "Please enter your full name.";
    if (!a.designation.trim()) e.designation = "Please enter your designation.";
    if (!a.organisation.trim()) e.organisation = "Please enter your organisation.";
    if (!EMAIL_RE.test(a.email.trim())) e.email = "Please enter a valid email address.";

    if (!(PARTICIPATION as readonly string[]).includes(a.participation)) e.participation = "Please select how you participated.";
    if (!(EXPERIENCE as readonly string[]).includes(a.overallExperience)) e.overallExperience = "Please rate your overall experience.";
    if (ASPECTS.some(r => !(RATING_COLUMNS as readonly string[]).includes(a.aspectRatings?.[r]))) e.aspectRatings = "Please rate every aspect (choose N/A where it does not apply).";

    const vd = a.valueDerived ?? [];
    if (vd.length === 0 || vd.some(v => !(VALUE_DERIVED as readonly string[]).includes(v))) e.valueDerived = "Please select at least one option.";
    else if (vd.includes(VALUE_EXCLUSIVE) && vd.length > 1) e.valueDerived = `"${VALUE_EXCLUSIVE}" can't be combined with other options.`;

    const fe = a.futureEngagement ?? [];
    if (fe.length === 0 || fe.some(v => !(FUTURE_ENGAGEMENT as readonly string[]).includes(v))) e.futureEngagement = "Please select at least one option.";
    else if (fe.includes(FUTURE_EXCLUSIVE) && fe.length > 1) e.futureEngagement = `"${FUTURE_EXCLUSIVE}" can't be combined with other options.`;

    if (typeof a.nps !== "number" || !Number.isInteger(a.nps) || a.nps < 0 || a.nps > 10) e.nps = "Please choose a score from 0 to 10.";

    if ((a.testimonial ?? "").length > MAX_TEXT) e.testimonial = `Please keep this under ${MAX_TEXT} characters.`;
    if ((a.improvements ?? "").length > MAX_TEXT) e.improvements = `Please keep this under ${MAX_TEXT} characters.`;
    if ((a.testimonial ?? "").trim() && a.testimonialConsent !== CONSENT_YES && a.testimonialConsent !== CONSENT_NO) {
        e.testimonialConsent = "Please let us know whether we may publish your testimonial.";
    }
    return e;
}
