import type { Metadata } from "next";
import { MALAYSIA_2027 } from "@/lib/malaysia-2027";

const TITLE = "Delegate Passes | LexTalk World APAC Malaysia 2027";
const DESCRIPTION = `Book your delegate pass for LexTalk World APAC Malaysia, The Boardroom and the Courtroom, on ${MALAYSIA_2027.dateLabel} in Kuala Lumpur. Passes from USD 149.`;
const PATH = "/malaysia-2027-delegate-passes";
const IMAGE = { url: "/malaysia-2027/kuala-lumpur.jpg", width: 1200, height: 900, alt: "Kuala Lumpur skyline" };

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: PATH },
    openGraph: {
        type: "website",
        url: PATH,
        siteName: "LexTalk World",
        title: TITLE,
        description: DESCRIPTION,
        images: [IMAGE],
    },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [IMAGE.url] },
};

export default function MalaysiaDelegatePassesLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
