import type { Metadata } from "next";
import { MALAYSIA_2027 } from "@/lib/malaysia-2027";

const TITLE = "Conference Agenda | LexTalk World APAC Malaysia 2027";
const DESCRIPTION = `The provisional programme for LexTalk World Malaysia 2027, The Boardroom and the Courtroom: six panels, keynotes and live DisputeTech demos on ${MALAYSIA_2027.dateLabel} in Kuala Lumpur, 08:00 to 18:00 MYT.`;

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: "/malaysia-2027/agenda" },
    openGraph: {
        type: "website",
        url: "/malaysia-2027/agenda",
        siteName: "LexTalk World",
        title: TITLE,
        description: DESCRIPTION,
        images: [{ url: "/malaysia-2027/kuala-lumpur.jpg", width: 1200, height: 900, alt: "Kuala Lumpur skyline" }],
    },
};

export default function MalaysiaAgendaLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
