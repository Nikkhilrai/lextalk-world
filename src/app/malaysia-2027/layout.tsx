import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "LexTalk World Malaysia 2027 — International Arbitration and Enterprise Risk | 29 April 2027, Kuala Lumpur",
    description: "LexTalk World Malaysia 2027 — International Arbitration and Enterprise Risk. 29 April 2027, Kuala Lumpur. Submit a nomination for the Legal Honor Global Awards.",
    alternates: { canonical: "/malaysia-2027" },
    openGraph: { title: "LexTalk World Malaysia 2027", description: "International Arbitration and Enterprise Risk · 29 April 2027 · Kuala Lumpur", images: [{ url: "/malaysia-2027/kuala-lumpur.jpg", width: 1200, height: 900, alt: "Kuala Lumpur skyline" }] },
};

export default function Malaysia2027Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
