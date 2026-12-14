/**
 * Awardee confirmation passes for the events that sell them through the shared
 * /checkout flow. One source for the public pages, the checkout, the payment
 * routes (which re-price every order from here, never from the browser), the
 * ticket PDF, the receipt email and the admin dashboard.
 *
 * Older events (Dubai, Mumbai, Bangalore 2026) still use their own pages and
 * the original hard-coded mapping in the payment routes.
 */
import { MALAYSIA_2027 } from "@/lib/malaysia-2027";
import { SINGAPORE_2027_VENUE, SINGAPORE_2027_VENUE_NAME } from "@/lib/singapore-2027";

export type PassTier = "standard" | "premium" | "exclusive";

export type AwardeePass = {
    /** Cart item id, e.g. "standard-pass-singapore-2027". */
    id: string;
    tier: PassTier;
    name: string;
    priceUsd: number;
    tagline: string;
    /** Shown as "Everything in X, plus" above the benefits. */
    includes?: string;
    benefits: string[];
};

export type AwardeeEvent = {
    /** Conference slug, as used by the admin dashboard and the Conference table. */
    slug: "singapore-2027" | "malaysia-2027";
    conferenceName: string;
    /** e.g. "Singapore 2027" */
    label: string;
    city: string;
    country: string;
    dateLabel: string;
    venue: string;
    /** Short venue line for the PDF ticket. */
    ticketVenue: string;
    /** Ticket-number prefix, e.g. "SGP" → SGP-1234. */
    ticketPrefix: string;
    confirmationHref: string;
    awardName: string;
    passes: AwardeePass[];
};

const STANDARD_BENEFITS = [
    "Full event access, networking sessions and panel discussions",
    "On-stage award presentation with an Award Plaque and mic time for a short speech",
    "Official awardee announcement and a complimentary Delegate Pass",
    "Featured in the Event Show Guide, on social media and on our website",
    "Opportunity to publish an article, plus an E-Certificate and E-Badge of Honor",
    "Food, beverages and the cocktail reception",
];

function passesFor(slug: string, prices: [number, number, number]): AwardeePass[] {
    return [
        {
            id: `standard-pass-${slug}`, tier: "standard", name: "Standard Pass", priceUsd: prices[0],
            tagline: "Receive your award on stage and join the full conference.",
            benefits: STANDARD_BENEFITS,
        },
        {
            id: `premium-pass-${slug}`, tier: "premium", name: "Premium Pass", priceUsd: prices[1],
            tagline: "Add a personal video podcast to share your story.",
            includes: "Standard Pass",
            benefits: [
                "Exclusive video podcast: a personalised interview featuring you, promoted on YouTube, social media and our website",
            ],
        },
        {
            id: `exclusive-pass-${slug}`, tier: "exclusive", name: "Exclusive Pass", priceUsd: prices[2],
            tagline: "Take the stage as a speaker and feature your brand.",
            includes: "Premium Pass",
            benefits: [
                "Speaking opportunity: join a panel discussion or speaking session during the conference",
                "Logo branding in the titles as sponsored by the Knowledge Partner",
            ],
        },
    ];
}

export const SINGAPORE_AWARDEE: AwardeeEvent = {
    slug: "singapore-2027",
    conferenceName: "LexTalk World Singapore 2027",
    label: "Singapore 2027",
    city: "Singapore",
    country: "Singapore",
    dateLabel: "4 February 2027",
    venue: SINGAPORE_2027_VENUE,
    ticketVenue: SINGAPORE_2027_VENUE_NAME,
    ticketPrefix: "SGP",
    confirmationHref: "/awardee-confirmation-2027?event=singapore-2027",
    awardName: "The Medal of Excellence",
    passes: passesFor("singapore-2027", [1200, 1500, 2500]),
};

export const MALAYSIA_AWARDEE: AwardeeEvent = {
    slug: "malaysia-2027",
    conferenceName: "LexTalk World Malaysia 2027",
    label: "Malaysia 2027",
    city: "Kuala Lumpur",
    country: "Malaysia",
    dateLabel: MALAYSIA_2027.dateLabel,
    venue: MALAYSIA_2027.venue,
    ticketVenue: "Kuala Lumpur, Malaysia",
    ticketPrefix: "KUL",
    confirmationHref: "/awardee-confirmation-2027?event=malaysia-2027",
    awardName: "Legal Honor Global Awards",
    passes: passesFor("malaysia-2027", [1000, 1500, 1800]),
};

export const AWARDEE_EVENTS: AwardeeEvent[] = [SINGAPORE_AWARDEE, MALAYSIA_AWARDEE];

/** Every conference slug whose awardee orders and checkouts the admin shows. */
export const AWARDEE_CONFERENCE_OPTIONS: { slug: string; label: string }[] = [
    { slug: "dubai-2026", label: "Dubai 2026" },
    { slug: "mumbai-2026", label: "Mumbai 2026" },
    ...AWARDEE_EVENTS.map(e => ({ slug: e.slug, label: e.label })),
];

export function awardeePassById(id: unknown): { event: AwardeeEvent; pass: AwardeePass } | null {
    if (typeof id !== "string") return null;
    for (const event of AWARDEE_EVENTS) {
        const pass = event.passes.find(p => p.id === id);
        if (pass) return { event, pass };
    }
    return null;
}

/** The event of a cart, when every item is one of these passes for the same event. */
export function awardeeEventForCart(items: unknown): AwardeeEvent | null {
    if (!Array.isArray(items) || items.length === 0) return null;
    const found = items.map(i => awardeePassById((i as { id?: unknown })?.id));
    const first = found[0]?.event;
    return first && found.every(f => f?.event === first) ? first : null;
}

/** True when any item in the cart claims to be one of these passes (used to refuse mixed or forged carts). */
export const cartTouchesAwardeeEvents = (items: unknown) =>
    Array.isArray(items) && items.some(i => AWARDEE_EVENTS.some(e => String((i as { id?: unknown })?.id ?? "").includes(e.slug)));

export function awardeeEventByTicket(ticket: string): AwardeeEvent | null {
    return AWARDEE_EVENTS.find(e => ticket.startsWith(`${e.ticketPrefix}-`)) ?? null;
}

/** Server-side total in USD for a cart of these passes; quantities are capped at 10. */
export function awardeeCartTotalUsd(items: { id: string; quantity?: number }[]): number {
    return items.reduce((sum, i) => {
        const hit = awardeePassById(i.id);
        const qty = Math.min(Math.max(1, Math.floor(Number(i.quantity) || 1)), 10);
        return sum + (hit ? hit.pass.priceUsd * qty : 0);
    }, 0);
}
