import type { Metadata } from "next";
import { AwardeePassPage } from "@/components/awardee/AwardeePassPage";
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
        <AwardeePassPage
            event={event}
            theme={{
                deep: "#033a39", mid: "#0a4f4b", accent: "#f3cf90", ink: "#09554f", paper: "#f5f6f1",
                heroImage: "/malaysia-2027/awards.webp", pattern: "/malaysia-2027/songket.svg",
            }}
        />
    );
}
