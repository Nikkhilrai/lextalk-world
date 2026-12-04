import type { Metadata } from "next";
import { NominationFooter } from "@/components/award-nominations/NominationFooter";
import { AwardNominationForm } from "@/components/award-nominations/AwardNominationForm";
import { LegalHonorTerms } from "@/components/award-nominations/LegalHonorTerms";
import { SINGAPORE_2027_VENUE } from "@/lib/singapore-2027";

const TITLE = "Nominate — The Medal of Excellence 2027 | LexTalk World Singapore";
const DESCRIPTION = `Submit a nomination for The Medal of Excellence, presented at LexTalk World on 4 February 2027 at ${SINGAPORE_2027_VENUE}.`;

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: "/singapore-2027/nominate" },
    openGraph: {
        type: "website",
        url: "https://lextalkworld.in/singapore-2027/nominate",
        title: TITLE,
        description: DESCRIPTION,
        locale: "en_SG",
        images: [{ url: "/og/singapore-2027.jpg", width: 1200, height: 630, alt: "LexTalk World Singapore 2027" }],
    },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og/singapore-2027.jpg"] },
};

// Standalone form page: no site navigation — just the LexTalk World logo at the top.
export default function SingaporeNominatePage() {
    return (
        <main className="min-h-screen">
            <AwardNominationForm eventKey="singapore-2027" terms={<LegalHonorTerms conference="Singapore Conference" passUsd={1200} />} />
            <NominationFooter />
        </main>
    );
}
