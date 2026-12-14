import type { Metadata } from "next";
import { AwardeePassPage } from "@/components/awardee/AwardeePassPage";
import { AWARDEE_THEMES } from "@/lib/awardee-themes";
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
        <AwardeePassPage event={event} theme={AWARDEE_THEMES["singapore-2027"]} />
    );
}
