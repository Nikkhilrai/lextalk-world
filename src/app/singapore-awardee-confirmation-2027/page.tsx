import type { Metadata } from "next";
import { AwardeePassPage } from "@/components/awardee/AwardeePassPage";
import { SINGAPORE_AWARDEE as event } from "@/lib/awardee-passes";

const title = "Awardee Confirmation | LexTalk World Singapore 2027";
const description = `Confirm your attendance as an awardee at ${event.conferenceName} (${event.dateLabel}). Choose the Standard, Premium or Exclusive awardee pass.`;

export const metadata: Metadata = {
    title: { absolute: title },
    description,
    alternates: { canonical: event.confirmationHref },
    robots: { index: false, follow: true },
    openGraph: { type: "website", title, description, url: event.confirmationHref, images: [{ url: "/og/singapore-2027.jpg", width: 1200, height: 630 }] },
};

export default function SingaporeAwardeeConfirmationPage() {
    return (
        <AwardeePassPage
            event={event}
            theme={{
                deep: "#0b1630", mid: "#16264a", accent: "#f5c451", ink: "#a16207", paper: "#f7f6f3",
                // Same Singapore skyline as the event card on the home page.
                heroImage: "https://images.unsplash.com/photo-1774075884764-be7319c06e08?q=80&w=2000&auto=format&fit=crop",
            }}
        />
    );
}
