import type { Metadata } from "next";
import FeedbackForm from "./FeedbackForm";

const TITLE = "LexTalk World Mumbai 2026 | Participant Feedback";
const DESCRIPTION = "Thank you for being a part of our first Mumbai edition. Please spare a few minutes to share your experience.";
const IMAGE = { url: "/mumbai-2026/feedback/og-feedback.jpg", width: 1200, height: 630, alt: "Participants of LexTalk World Mumbai 2026" };

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    robots: { index: false, follow: false },
    alternates: { canonical: "/mumbai-feedback-2026" },
    // The preview shown when the link is shared on WhatsApp, LinkedIn, email etc.
    openGraph: {
        type: "website",
        url: "/mumbai-feedback-2026",
        siteName: "LexTalk World",
        title: TITLE,
        description: DESCRIPTION,
        images: [IMAGE],
    },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [IMAGE.url] },
};

/** Standalone page (no site header or footer), meant to be shared by link with participants. */
export default function MumbaiFeedbackPage() {
    return <FeedbackForm />;
}
