/** Colours and imagery for each event's awardee pages (pass page and checkout). */
export type AwardeeTheme = {
    /** Hero and featured-card background. */
    deep: string;
    /** Slightly lighter shade for gradients. */
    mid: string;
    /** Accent on dark backgrounds (headline highlight, icons). */
    accent: string;
    /** Accent on light backgrounds (labels, checks, buttons). */
    ink: string;
    /** Page background. */
    paper: string;
    /** Optional photo on the right of the hero. */
    heroImage?: string;
    /** Optional pattern tile laid over the hero. */
    pattern?: string;
};

export const AWARDEE_THEMES: Record<"singapore-2027" | "malaysia-2027", AwardeeTheme> = {
    "singapore-2027": {
        deep: "#0b1630", mid: "#16264a", accent: "#f5c451", ink: "#a16207", paper: "#f7f6f3",
        // Same Singapore skyline as the event card on the home page.
        heroImage: "https://images.unsplash.com/photo-1774075884764-be7319c06e08?q=80&w=2000&auto=format&fit=crop",
        pattern: "/Singapore-2027/peranakan.svg",
    },
    "malaysia-2027": {
        deep: "#033a39", mid: "#0a4f4b", accent: "#f3cf90", ink: "#09554f", paper: "#f5f6f1",
        heroImage: "/malaysia-2027/awards.webp",
        pattern: "/malaysia-2027/songket.svg",
    },
};
