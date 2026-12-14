import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AwardeeCheckout } from "@/components/awardee/AwardeeCheckout";
import { awardeePassById } from "@/lib/awardee-passes";
import { AWARDEE_THEMES } from "@/lib/awardee-themes";

export const metadata: Metadata = {
    title: { absolute: "Awardee Checkout | LexTalk World" },
    robots: { index: false, follow: false },
};

/** Checkout for Singapore and Malaysia 2027 awardee passes: /awardee-checkout?pass=<pass id>. */
export default async function AwardeeCheckoutPage({ searchParams }: { searchParams: Promise<{ pass?: string }> }) {
    const hit = awardeePassById((await searchParams).pass);
    if (!hit) redirect("/singapore-awardee-confirmation-2027");
    return <AwardeeCheckout event={hit.event} pass={hit.pass} theme={AWARDEE_THEMES[hit.event.slug]} />;
}
