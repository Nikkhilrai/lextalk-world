/** Every press release on the site, newest first. Add new releases at the top. */
export type PressReleaseEntry = {
    href: string;
    date: string;
    event: string;
    location: string;
    title: string;
    summary: string;
    /** Photo for the card; null shows a branded panel instead. */
    image: string | null;
    imageAlt?: string;
};

export const PRESS_RELEASES: PressReleaseEntry[] = [
    {
        href: "/press-release/mumbai-2026-conference-concludes",
        date: "December 10, 2026",
        event: "Mumbai 2026",
        location: "Mumbai, India",
        title: "LexTalk World Conference & Exhibition APAC Convenes Legal and Regulatory Leaders in Mumbai Around Technology, Regulation, and Resilient Enterprise Value",
        summary: "General Counsel, in-house legal leaders, law firm partners, compliance officers and legal technology professionals gathered on December 8, 2026, at the Radisson Blu Mumbai International Airport.",
        image: "/mumbai-2026/feedback/og-feedback.jpg",
        imageAlt: "Participants of LexTalk World Mumbai 2026",
    },
    {
        href: "/press-release/mumbai-2026-schedule-update",
        date: "November 25, 2026",
        event: "Mumbai 2026",
        location: "Mumbai, India",
        title: "LexTalk World Conference and Exhibition APAC Mumbai Consolidates Programme into a Single Focused Day on December 8, 2026",
        summary: "The conference, exhibition and awards ceremony, originally scheduled across December 7 and 8, will now take place as a single-day gathering on Tuesday, December 8, 2026.",
        image: null,
    },
    {
        href: "/press-release/dubai-2026",
        date: "September 2026",
        event: "Dubai 2026",
        location: "Dubai, UAE",
        title: "LexTalk World Conference and Exhibition Concludes in Dubai by Uniting Global Legal Leaders on Cross-Border Governance",
        summary: "The 5th Middle East edition and 15th global edition gathered enterprise legal counsels, law firm leaders, compliance executives, arbitration specialists and legal technology innovators at the Crowne Plaza, Deira, Dubai.",
        image: "https://res.cloudinary.com/djagw0s4d/image/upload/c_fill,w_1000,h_600,g_auto,f_auto,q_auto/v1792062904/lextalk/press/dubai-2026-podium.jpg",
        imageAlt: "A speaker at the LexTalk World Conference & Exhibition Middle East podium, Dubai 2026",
    },
];
