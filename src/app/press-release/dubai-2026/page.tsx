import type { Metadata } from "next";
import PressRelease from "../PressRelease";
import { RELEASE } from "../press-release-data";

export const metadata: Metadata = {
    title: "Press Release | LexTalk World Dubai 2026",
    description: RELEASE.standfirst,
    alternates: { canonical: "/press-release/dubai-2026" },
    openGraph: {
        title: RELEASE.title,
        description: RELEASE.standfirst,
        type: "article",
        url: "https://lextalkworld.in/press-release/dubai-2026",
        images: [{ url: RELEASE.hero.src, width: 1620, height: 1080, alt: RELEASE.hero.alt }],
    },
};

export default function DubaiPressReleasePage() {
    return <PressRelease />;
}
