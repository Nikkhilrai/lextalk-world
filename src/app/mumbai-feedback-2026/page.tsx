import type { Metadata } from "next";
import FeedbackForm from "./FeedbackForm";

export const metadata: Metadata = {
    title: "Participant Feedback | LexTalk World Mumbai 2026",
    description: "Share your experience of LexTalk World Mumbai 2026.",
    robots: { index: false, follow: false },
};

/** Standalone page (no site header or footer), meant to be shared by link with participants. */
export default function MumbaiFeedbackPage() {
    return <FeedbackForm />;
}
