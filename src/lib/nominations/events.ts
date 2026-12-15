/**
 * Every event that takes award nominations on the website. Safe to import from
 * client components: no secrets, just the wording, categories and rules that
 * differ per event. The shared rules (show/hide, validation) live in ./mumbai-2026.
 */
import {
    CATEGORY_GROUPS, FIELD_LABELS, FIRM_TYPES, FieldKey, INDIVIDUAL_ROLES, MUMBAI_2026_NOMINATION,
    NominationRules, categoryValuesOf,
} from "@/lib/nominations/mumbai-2026";
import { MALAYSIA_2027 } from "@/lib/malaysia-2027";
import { SINGAPORE_2027_VENUE } from "@/lib/singapore-2027";

export type CategoryGroup = { group: string; options: string[] };

export type NominationEvent = {
    /** Key stored on each nomination (formResponse.event). */
    event: string;
    eventName: string;
    conferenceName: string;
    /** One line for emails, e.g. "8 December 2026 · Radisson Blu …" */
    details: string;
    feeUsd: number;
    /** Name of the reviewing panel, used in emails. */
    jury: string;
    categoryGroups: CategoryGroup[];
    individualRoles: string[];
    firmTypes: string[];
    rules: NominationRules;
    labels: Record<FieldKey, string>;
    ui: {
        badge: string;
        heroHighlight: string;
        heroBlurb: string;
        dateChip: string;
        venueChip: string;
        defaultCountry: string;
        checkoutColor?: string;
        finalStep?: { title: string; hint: string };
        juryNote: string;
        essayHints: Record<"essayReach" | "essayAchievements" | "essayInnovation" | "essayFuture", string>;
        paidMessage: string;
        exploreHref: string;
        exploreLabel: string;
    };
    /** Wording for the nominee's confirmation emails. */
    email: {
        /** e.g. "The Medal of Excellence" — used in subject lines and headings. */
        award: string;
        /** "What happens next" after submitting (numbered list). */
        nextSteps: string[];
        /** "What happens next" once the fee is paid. */
        afterPayment: string[];
        /** Address nominees' replies go to. */
        replyTo: string;
        /** Public page the email links to for programme details. */
        detailsHref: string;
    };
};

function build(e: Omit<NominationEvent, "rules">): NominationEvent {
    return { ...e, rules: { categoryValues: categoryValuesOf(e.categoryGroups), individualRoles: e.individualRoles, firmTypes: e.firmTypes } };
}

// Essay questions and hints are the same on every form (from the Mumbai Zoho form).
const MUMBAI_ESSAY_HINTS = {
    essayReach: "Include details about your education, experience, key practice areas and examples of important cases or disputes.",
    essayAchievements: "Include details and examples of your achievements and their impact.",
    essayInnovation: "Share examples of your innovative approach that benefited your clients or company.",
    essayFuture: "Describe your continuous professional development and how you adapt to new technologies.",
};

/* ------------------------------------------------------------------ */
/* Mumbai 2026 — unchanged from the original form                      */
/* ------------------------------------------------------------------ */

export const MUMBAI_EVENT = build({
    ...MUMBAI_2026_NOMINATION,
    jury: "Legal Honor Global Awards Jury Panel",
    categoryGroups: CATEGORY_GROUPS,
    individualRoles: INDIVIDUAL_ROLES,
    firmTypes: FIRM_TYPES,
    labels: FIELD_LABELS,
    ui: {
        badge: "Legal Honor Global Awards",
        heroHighlight: "Mumbai 2026",
        heroBlurb: "Recognising excellence across law firms, in-house teams and independent practice at LexTalk World Mumbai.",
        dateChip: "8 December 2026",
        venueChip: "Radisson Blu, Mumbai International Airport",
        defaultCountry: "India",
        juryNote: "Every nomination is screened by the Legal Honor Global Awards Jury Panel. Qualifying score: 80/100.",
        essayHints: MUMBAI_ESSAY_HINTS,
        paidMessage: "Thank you. We've received your nomination fee and emailed you a confirmation. The Awards Committee will send you a detailed scorecard once the evaluation is complete.",
        exploreHref: "/mumbai-2026",
        exploreLabel: "Explore LexTalk World Mumbai",
    },
    email: {
        award: "Legal Honor Global Awards 2026",
        nextSteps: [
            "Complete the USD 50 nomination fee, if you haven't already — your nomination is considered once it is paid.",
            "The Legal Honor Global Awards Jury Panel independently screens and evaluates every nomination.",
            "The Awards Committee emails you a detailed scorecard. The qualifying score is 80 out of 100.",
            "If you make the cut, we confirm you as a winner at LexTalk World Mumbai (8 December 2026). If not, the nomination fee is refunded in full.",
        ],
        afterPayment: [
            "The Legal Honor Global Awards Jury Panel will evaluate your nomination.",
            "Once the evaluation is complete, the Awards Committee will email you a detailed scorecard.",
            "Winners are confirmed for the ceremony at LexTalk World Mumbai on 8 December 2026. If you do not make the cut, the fee is refunded in full.",
        ],
        replyTo: "info@lextalkworld.in",
        detailsHref: "/mumbai-2026",
    },
});

/* ------------------------------------------------------------------ */
/* Singapore 2027 — The Medal of Excellence                            */
/* Categories from /singapore-2027/awards; questions as on Mumbai     */
/* ------------------------------------------------------------------ */

/**
 * In-House Counsel awards — six groups, shared by the nomination form and the
 * /singapore-2027/awards page so the two always list the same categories.
 */
export const SG_IN_HOUSE_GROUPS: (CategoryGroup & { intro: string })[] = [
    {
        group: "In-House Counsel – Career & Leadership",
        intro: "Recognition levels across an in-house career, from rising talent to lifetime achievement.",
        options: [
            "Rising In-House Counsel of the Year", "Emerging In-House Counsel of the Year",
            "Inspiring In-House Counsel of the Year", "Leading In-House Counsel of the Year",
            "Next Generation In-House Legal Leader", "Outstanding In-House Counsel of the Year",
            "Strategic In-House Counsel of the Year", "Visionary General Counsel of the Year",
            "Transformational Legal Leader of the Year", "Lifetime Achievement in In-House Legal Leadership",
        ],
    },
    {
        group: "In-House Counsel – Key Functional",
        intro: "For professionals working across the core legal functions of an in-house team.",
        options: [
            "Excellence in Legal Strategy & Business Partnership", "Excellence in Corporate Governance",
            "Excellence in Commercial & Corporate Legal Advisory", "Excellence in Contract Lifecycle Management",
            "Excellence in Regulatory Affairs & Legal Compliance", "Excellence in Dispute Resolution Management",
            "Excellence in Mergers & Acquisitions Legal Advisory", "Excellence in Employment & Labour Law",
            "Excellence in Competition & Antitrust Law", "Excellence in Corporate Litigation Management",
            "Excellence in In-House Legal Operations", "Excellence in Legal Risk Management",
        ],
    },
    {
        group: "In-House Counsel – Technology, AI & Innovation",
        intro: "For in-house lawyers and teams leading AI adoption, LegalTech and digital transformation.",
        options: [
            "AI Innovation in In-House Legal Practice Award", "Legal Technology Leadership Award",
            "Digital Transformation in Legal Departments Award", "Excellence in AI Governance & Responsible Adoption",
            "Excellence in Legal Process Automation", "Innovation in Contract Technology Award",
            "Excellence in Legal Analytics & Intelligence", "Innovative In-House Legal Team Award",
            "Digital Legal Strategy Leadership Award",
        ],
    },
    {
        group: "In-House Counsel – Privacy, Data & Cybersecurity",
        intro: "For General Counsel, Chief Privacy Officers, DPOs and legal professionals handling technology-related regulatory matters.",
        options: [
            "Privacy Leadership in In-House Legal Practice Award", "Excellence in Data Protection & Privacy Compliance",
            "Excellence in Cyber Law & Digital Risk Advisory", "Excellence in Data Governance & Regulatory Strategy",
            "Excellence in Cross-Border Data Protection", "Excellence in Digital Trust & Compliance",
            "Excellence in Cybersecurity Legal Advisory", "Excellence in Technology Contracts & Data Protection",
        ],
    },
    {
        group: "In-House Counsel – Business & Strategic Impact",
        intro: "For lawyers who contribute beyond traditional legal advisory responsibilities.",
        options: [
            "Business Partner of the Year – In-House Legal", "Excellence in Strategic Business Advisory",
            "Excellence in Legal Cost Optimisation", "Excellence in Enterprise Risk & Legal Strategy",
            "Excellence in Cross-Border Legal Advisory", "Excellence in Corporate Restructuring & Transactions",
            "Excellence in Business-Aligned Legal Strategy", "Excellence in Legal Department Transformation",
            "Outstanding Contribution to Business Growth", "Excellence in Legal & Commercial Negotiations",
        ],
    },
    {
        group: "In-House Counsel – Special Recognition",
        intro: "Recognition for in-house professionals across industries and experience levels.",
        options: [
            "Women in In-House Legal Leadership Award", "Young In-House Legal Professional of the Year",
            "In-House Legal Mentor of the Year", "General Counsel of the Year", "Deputy General Counsel of the Year",
            "Head of Legal Department of the Year", "Corporate Counsel of the Year", "In-House Legal Team of the Year",
            "Regional General Counsel of the Year", "Global General Counsel of the Year",
            "Outstanding Contribution to the Legal Profession", "Excellence in Legal Team Development",
        ],
    },
];

const SG_CATEGORY_GROUPS: CategoryGroup[] = [
    {
        group: "Individual Categories",
        options: ["Lawyer in a Law Firm"],
    },
    {
        group: "AI & Responsible Innovation",
        options: [
            "AI Leadership Award", "Enterprise AI Transformation Award", "Applied AI Innovation Award",
            "Responsible AI Excellence Award", "AI Governance Excellence Award", "Agentic AI Implementation Award",
            "AI Business Impact Award",
        ],
    },
    {
        group: "Legal Innovation",
        options: [
            "Legal Technology Innovation Award", "AI, Technology & Legal Leadership Award",
            "AI Regulation & Compliance Excellence Award", "Legal Operations Excellence Award",
            "AI Contracting & Legal Risk Excellence Award", "Technology, Privacy & Cyber Law Excellence Award",
        ],
    },
    {
        group: "Privacy, Data & Trust",
        options: [
            "Privacy Leadership Award", "AI Privacy Excellence Award", "Data Governance Excellence Award",
            "Privacy-by-Design Excellence Award", "Digital Trust Excellence Award",
        ],
    },
    {
        group: "Cyber, Risk & Compliance",
        options: [
            "Cybersecurity Leadership Award", "AI Security Excellence Award", "Cyber Risk Management Excellence Award",
            "Enterprise Risk Management Excellence Award", "GRC Transformation Award",
            "Third-Party Risk Management Excellence Award", "AI Compliance & Controls Excellence Award",
        ],
    },
    {
        group: "Leadership & Cross-Functional Impact",
        options: [
            "Digital Transformation Leadership Award", "Chief Data & AI Leadership Award", "AI Risk Leadership Award",
            "Emerging AI & Digital Trust Leader Award", "Enterprise Digital Trust Initiative Award",
        ],
    },
    // New In-House Counsel awards, listed after the original categories.
    ...SG_IN_HOUSE_GROUPS,
];

// Mumbai's roles plus the leaders the Singapore programme is aimed at, kept
// before "None of the above" (which hides the category question).
const withBeforeNone = (list: string[], extra: string[]) => [...list.filter(x => x !== "None of the above"), ...extra, "None of the above"];

export const SINGAPORE_EVENT = build({
    event: "singapore-2027",
    eventName: "The Medal of Excellence 2027 - Singapore",
    conferenceName: "LexTalk World Singapore 2027",
    details: `4 February 2027 · ${SINGAPORE_2027_VENUE}`,
    feeUsd: 50,
    jury: "Legal Honor Global Awards Jury Panel",
    categoryGroups: SG_CATEGORY_GROUPS,
    individualRoles: withBeforeNone(INDIVIDUAL_ROLES, [
        "Risk / Compliance Leader",
        "AI / Data Governance Leader",
        "CISO / Cybersecurity Leader",
        "Technology / Digital Transformation Leader",
    ]),
    firmTypes: withBeforeNone(FIRM_TYPES, [
        "Enterprise / Regulated Institution",
        "Technology Provider",
        "Public-Sector Body",
        "Cross-Functional Team",
    ]),
    labels: FIELD_LABELS,
    ui: {
        badge: "The Medal of Excellence",
        heroHighlight: "Singapore 2027",
        heroBlurb: "Recognising leaders and organisations advancing responsible AI, legal innovation, governance, cybersecurity and digital trust across Singapore and APAC.",
        dateChip: "4 February 2027",
        venueChip: SINGAPORE_2027_VENUE,
        defaultCountry: "Singapore",
        juryNote: "Every nomination is screened by the Legal Honor Global Awards Jury Panel. Qualifying score: 80/100.",
        essayHints: MUMBAI_ESSAY_HINTS,
        paidMessage: "Thank you. We've received your nomination fee and emailed you a confirmation. The Awards Committee will send you a detailed scorecard once the evaluation is complete.",
        exploreHref: "/singapore-2027",
        exploreLabel: "Explore LexTalk World Singapore",
    },
    email: {
        award: "The Medal of Excellence 2027",
        // Process wording follows the Singapore terms (same as the Legal Honor Global Awards form).
        nextSteps: [
            "Complete the USD 50 nomination fee, if you haven't already — your nomination is considered once it is paid.",
            "The Legal Honor Global Awards Jury Panel independently screens and evaluates every nomination.",
            "The Awards Committee emails you a detailed scorecard. The qualifying score is 80 out of 100.",
            "If you make the cut, we confirm you as a winner at LexTalk World Singapore (4 February 2027). If not, the nomination fee is refunded in full.",
        ],
        afterPayment: [
            "The Legal Honor Global Awards Jury Panel will evaluate your nomination.",
            "Once the evaluation is complete, the Awards Committee will email you a detailed scorecard.",
            "Winners are confirmed for the ceremony at LexTalk World Singapore on 4 February 2027. If you do not make the cut, the fee is refunded in full.",
        ],
        replyTo: "info@lextalkworld.in",
        detailsHref: "/singapore-2027/awards",
    },
});

export const MALAYSIA_PASS_USD = 1200;
const malaysiaReview = [
    "The Legal Honor Global Awards Jury Panel will evaluate your nomination. The Awards Committee will email your scorecard. The qualifying score is 80 out of 100.",
    `If selected, you will need to register for the USD ${MALAYSIA_PASS_USD.toLocaleString("en-US")} Awardee Pass for LexTalk World Malaysia. Otherwise, we will refund your nomination fee in full.`,
];

export const MALAYSIA_EVENT = build({
    event: "malaysia-2027",
    eventName: "Legal Honor Global Awards 2027 - Malaysia",
    conferenceName: "LexTalk World Malaysia 2027",
    details: `${MALAYSIA_2027.dateLabel} · ${MALAYSIA_2027.venue}`,
    feeUsd: 50,
    jury: "Legal Honor Global Awards Jury Panel",
    categoryGroups: CATEGORY_GROUPS,
    individualRoles: INDIVIDUAL_ROLES,
    firmTypes: FIRM_TYPES,
    labels: {
        ...FIELD_LABELS,
        individualRole: "Professional role",
        firmType: "Organisation type",
        roleOther: "Other role or organisation type",
        highestEducation: "Highest qualification",
        educationInstitute: "University or institution",
        dualQualified: "Are you a dual-qualified lawyer?",
        barYear: "Year first admitted to the bar",
        barName: "Bar or jurisdiction",
        awardsReceived: "Previous award nominations or honours",
        orgName: "Organisation, firm or department",
        currentPosition: "Current position",
        positionTenure: "Time in your current position",
        website: "Website or LinkedIn profile",
        totalYearsPractice: "Years in practice or business",
        category: "Award category",
        addressPostal: "Postcode",
        essayReach: "Describe your professional experience and the scope of your work.",
        essayAchievements: "What have you achieved and how has it influenced your industry?",
        essayInnovation: "How have you introduced new ideas into your practice?",
        essayFuture: "How are you preparing for changes in your profession?",
    },
    ui: {
        badge: "Legal Honor Global Awards",
        heroHighlight: "Malaysia 2027",
        heroBlurb: "Recognising excellence in international arbitration, enterprise risk and legal practice.",
        dateChip: MALAYSIA_2027.dateLabel,
        venueChip: MALAYSIA_2027.venue,
        defaultCountry: "Malaysia",
        checkoutColor: "#09554f",
        finalStep: { title: "Confirmation", hint: "Complete your nomination" },
        juryNote: "The Legal Honor Global Awards Jury Panel reviews each nomination. The qualifying score is 80 out of 100.",
        essayHints: MUMBAI_ESSAY_HINTS,
        paidMessage: "We’ve received your nomination fee and emailed your confirmation. The Awards Committee will email your scorecard after the review.",
        exploreHref: "/malaysia-2027",
        exploreLabel: "Explore LexTalk World Malaysia",
    },
    email: {
        award: "Legal Honor Global Awards Malaysia 2027",
        nextSteps: ["If you haven’t paid the nomination fee yet, please complete payment to begin the review.", ...malaysiaReview],
        afterPayment: malaysiaReview,
        replyTo: "info@lextalkworld.in",
        detailsHref: "/malaysia-2027",
    },
});

export const NOMINATION_EVENTS: Record<string, NominationEvent> = {
    [MUMBAI_EVENT.event]: MUMBAI_EVENT,
    [SINGAPORE_EVENT.event]: SINGAPORE_EVENT,
    [MALAYSIA_EVENT.event]: MALAYSIA_EVENT,
};

/** Events whose awards have been presented: no new nominations or nomination payments. */
const CLOSED_NOMINATION_EVENTS = new Set(["mumbai-2026"]);
export const nominationsOpen = (ev: NominationEvent) => !CLOSED_NOMINATION_EVENTS.has(ev.event);

export function nominationEvent(key: unknown): NominationEvent | null {
    return typeof key === "string" && Object.prototype.hasOwnProperty.call(NOMINATION_EVENTS, key) ? NOMINATION_EVENTS[key] : null;
}
