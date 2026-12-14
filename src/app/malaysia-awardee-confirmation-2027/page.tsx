import type { Metadata } from "next";
import { AwardeePassPage } from "@/components/awardee/AwardeePassPage";
import { AWARDEE_THEMES } from "@/lib/awardee-themes";
import { MALAYSIA_AWARDEE as event } from "@/lib/awardee-passes";

const title = "Awardee Confirmation | LexTalk World Malaysia 2027";
const description = `Confirm your attendance as an awardee at ${event.conferenceName} in Kuala Lumpur. Choose the Standard, Premium or Exclusive awardee pass.`;

export const metadata: Metadata = {
    title: { absolute: title },
    description,
    alternates: { canonical: event.confirmationHref },
    robots: { index: false, follow: true },
    openGraph: { type: "website", title, description, url: event.confirmationHref, images: [{ url: "/malaysia-2027/awards.webp", width: 1536, height: 1024 }] },
};

export default function MalaysiaAwardeeConfirmationPage() {
    return (
        <AwardeePassPage event={event} theme={AWARDEE_THEMES["malaysia-2027"]} />
    );
}
