import { MALAYSIA_2027 } from "@/lib/malaysia-2027";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: `LexTalk World Malaysia 2027 — The Boardroom and the Courtroom | ${MALAYSIA_2027.dateLabel}, Kuala Lumpur`,
    description: `Where corporate strategy meets the courtroom. On ${MALAYSIA_2027.dateLabel}, 200 senior legal and commercial leaders meet in Kuala Lumpur for LexTalk World on International Arbitration and Enterprise Risk.`,
    alternates: { canonical: "/malaysia-2027" },
    openGraph: { title: "LexTalk World Malaysia 2027", description: `The Boardroom and the Courtroom · ${MALAYSIA_2027.dateLabel} · Kuala Lumpur`, images: [{ url: "/malaysia-2027/kuala-lumpur.jpg", width: 1200, height: 900, alt: "Kuala Lumpur skyline" }] },
};

export default function Malaysia2027Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
