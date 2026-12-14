import type { Metadata } from "next";
import { AwardeePassPage, type AwardeeOption } from "@/components/awardee/AwardeePassPage";
import { MALAYSIA_AWARDEE, SINGAPORE_AWARDEE } from "@/lib/awardee-passes";

const title = "Awardee Confirmation 2027 | LexTalk World Singapore & Malaysia";
const description = "Confirm your attendance as an awardee at LexTalk World Singapore 2027 or Malaysia 2027. Choose the Standard, Premium or Exclusive awardee pass.";
const path = "/awardee-confirmation-2027";

export const metadata: Metadata = {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    robots: { index: false, follow: true },
    openGraph: { type: "website", title, description, url: path, images: [{ url: "/og/singapore-2027.jpg", width: 1200, height: 630 }] },
};

const OPTIONS: AwardeeOption[] = [
    {
        event: SINGAPORE_AWARDEE,
        theme: { deep: "#0b1630", mid: "#16264a", accent: "#f5c451", ink: "#a16207", paper: "#f7f6f3" },
    },
    {
        event: MALAYSIA_AWARDEE,
        theme: {
            deep: "#033a39", mid: "#0a4f4b", accent: "#f3cf90", ink: "#09554f", paper: "#f5f6f1",
            heroImage: "/malaysia-2027/awards.webp", pattern: "/malaysia-2027/songket.svg",
        },
    },
];

export default async function AwardeeConfirmation2027Page({ searchParams }: { searchParams: Promise<{ event?: string }> }) {
    // ?event=malaysia-2027 (or just ?event=malaysia) opens on that event.
    const q = String((await searchParams).event ?? "").toLowerCase();
    const initial = OPTIONS.find(o => o.event.slug === q || o.event.slug.startsWith(`${q}-`))?.event.slug;
    return <AwardeePassPage options={OPTIONS} initial={q ? initial : undefined} />;
}
