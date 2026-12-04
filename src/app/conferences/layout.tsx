import type { Metadata } from "next";
import { SINGAPORE_2027_VENUE } from "@/lib/singapore-2027";

const TITLE = "Upcoming Legal Conferences & Summits | LexTalk World";
const DESCRIPTION = `Explore LexTalk World's upcoming legal conferences, including APAC Singapore on 4 February 2027 at ${SINGAPORE_2027_VENUE}.`;

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    keywords: [
        "Upcoming Legal Conferences",
        "Legal Tech Events 2026",
        "Global Law Summit",
        "Dubai Legal Networking",
        "Asia Legal Technology Forum",
        "LexTalk World Conferences",
    ],
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: "https://lextalkworld.in/conferences",
    },
    twitter: {
        card: "summary_large_image",
        title: TITLE,
        description: DESCRIPTION,
        images: ["/og/default.jpg"],
    },
};

export default function ConferencesLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
