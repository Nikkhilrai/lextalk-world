import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, ChevronDown, MapPin, ScrollText, Ticket, Trophy } from "lucide-react";
import { AwardNominationForm } from "@/components/award-nominations/AwardNominationForm";
import { LegalHonorTerms } from "@/components/award-nominations/LegalHonorTerms";
import { NominationFooter } from "@/components/award-nominations/NominationFooter";
import { MALAYSIA_EVENT as event, MALAYSIA_PASS_USD } from "@/lib/nominations/events";
import styles from "./nominate.module.css";

const title = "Award Nominations | LexTalk World Malaysia 2027";
const description = `Submit a nomination for the Legal Honor Global Awards in Kuala Lumpur on 29 April 2027. ${event.ui.heroBlurb}`;
const skyline = "/malaysia-2027/awards.webp";
const path = "/malaysia-2027/nominate";

export const metadata: Metadata = {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
        type: "website", title, description, url: path, locale: "en_MY",
        images: [{ url: skyline, width: 1536, height: 1024, alt: "Kuala Lumpur at dusk" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [skyline] },
};

function MalaysiaHeader() {
    return (
        <header className={styles.hero}>
            <Image src={skyline} alt="" fill priority className={styles.skyline} />
            <div className="relative max-w-6xl mx-auto px-5 sm:px-6">
                <div className="flex justify-between items-center py-5 border-b border-white/20">
                    <Link href="/" aria-label="LexTalk World home">
                        <Image src="/logo/lextalkworld-logo.png" width={494} height={150} alt="LexTalk World"
                            className="h-8 sm:h-10 w-auto brightness-0 invert" priority />
                    </Link>
                    <Link href={event.ui.exploreHref} className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium hover:underline underline-offset-4">
                        <ArrowLeft size={16} /> Event overview
                    </Link>
                </div>
                <div className={styles.intro}>
                    <p className={styles.kicker}><Trophy size={16} />{event.ui.badge}</p>
                    <h1>Award <em>Nominations</em></h1>
                    <p className={styles.edition}>{event.ui.heroHighlight}</p>
                    <div className={styles.location}>
                        <span><CalendarDays size={16} />{event.ui.dateChip}</span>
                        <span><MapPin size={16} />{event.ui.venueChip}</span>
                    </div>
                </div>
            </div>
        </header>
    );
}

function MalaysiaTerms() {
    return (
        <div className={styles.terms}>
            <dl className={styles.fees}>
                <div>
                    <dt><ScrollText size={17} /> Nomination fee</dt>
                    <dd>USD {event.feeUsd}</dd>
                    <dd>Pay on submission. Fully refunded if you’re not selected.</dd>
                </div>
                <div>
                    <dt><Ticket size={17} /> Registration fee</dt>
                    <dd>USD {MALAYSIA_PASS_USD.toLocaleString("en-US")}</dd>
                    <dd>Only selected awardees pay this fee for their conference pass.</dd>
                </div>
            </dl>
            <details>
                <summary>Review the full terms and awardee benefits <ChevronDown size={18} /></summary>
                <LegalHonorTerms conference="Malaysia Conference" passUsd={MALAYSIA_PASS_USD} />
            </details>
        </div>
    );
}

export default function MalaysiaNominatePage() {
    return (
        <main className={styles.page}>
            <AwardNominationForm eventKey={event.event} header={<MalaysiaHeader />} terms={<MalaysiaTerms />} />
            <NominationFooter />
        </main>
    );
}
