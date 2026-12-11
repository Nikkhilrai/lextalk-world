import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

const identity = { id: true, createdAt: true } as const;
const splitName = { firstName: true, lastName: true, email: true } as const;
const contact = { name: true, email: true, phone: true } as const;
const organisation = { organization: true, designation: true } as const;

type Page = {
    where: {
        createdAt: { gte: Date; lt: Date };
        OR?: ({ createdAt: { gt: Date } } | { createdAt: Date; id: { gt: string } })[];
    };
    take: number;
    orderBy: [{ createdAt: "asc" }, { id: "asc" }];
};

type Submission = {
    id: string;
    createdAt: Date;
    name: string;
    email: string;
    phone?: string | null;
    company?: string | null;
    designation?: string | null;
    country?: string | null;
    linkedin?: string | null;
    event?: string | null;
    interest?: string | null;
    message?: string | null;
};

const fullName = (row: { firstName: string; lastName: string }) =>
    `${row.firstName} ${row.lastName}`.trim();

function object(value: Prisma.JsonValue | undefined): Prisma.JsonObject {
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}

function string(value: Prisma.JsonValue | undefined): string | undefined {
    return typeof value === "string" ? value : undefined;
}

export const crmLeadSources = {
    interest: async (page) => {
        const rows = await prisma.lead.findMany({
            ...page,
            where: {
                ...page.where,
                // The support-agent writes a dedicated ChatbotLead and mirrors
                // that form into Lead with this marker. Export the original.
                NOT: {
                    AND: [
                        { country: "Not provided", joinAs: "Register as Delegate" },
                        { query: { startsWith: "Registration interest via Lex chat" } },
                        { query: { not: null } },
                    ],
                },
            },
            select: {
                ...identity, ...splitName, ...organisation, contact: true, country: true,
                conference: true, joinAs: true, query: true,
            },
        });
        return rows.map(row => ({
            ...row, name: fullName(row), phone: row.contact, company: row.organization,
            event: row.conference, interest: row.joinAs, message: row.query,
        }));
    },
    agenda: async (page) => (await prisma.agendaDownload.findMany({
        ...page,
        select: { ...identity, ...organisation, fullName: true, email: true, phone: true, eventSlug: true },
    })).map(row => ({ ...row, name: row.fullName, company: row.organization, event: row.eventSlug })),
    contact: async (page) => (await prisma.contactMessage.findMany({
        ...page, select: { ...identity, ...contact, company: true, subject: true, message: true },
    })).map(row => ({ ...row, interest: row.subject })),
    sponsor: async (page) => (await prisma.sponsorshipInquiry.findMany({
        ...page, select: {
            ...identity, ...organisation, fullName: true, email: true, contactNumber: true,
            country: true, additionalInfo: true,
        },
    })).map(row => ({
        ...row, name: row.fullName, phone: row.contactNumber, company: row.organization,
        message: row.additionalInfo,
    })),
    speaker: async (page) => (await prisma.speakerApplication.findMany({
        ...page,
        select: {
            ...identity, ...contact, company: true, designation: true, country: true,
            linkedin: true, conference: true, topic: true, expertise: true, consent: true,
        },
    })).map(row => ({
        ...row, event: row.conference, interest: row.topic,
        message: [row.expertise, row.consent ? "" : "Website contact consent was not recorded."]
            .filter(Boolean).join("\n"),
    })),
    nomination: async (page) => (await prisma.nomination.findMany({
        ...page,
        select: {
            ...identity, nomineeName: true, nomineeEmail: true, nominatorEmail: true,
            nominatorPhone: true, category: true, formResponse: true,
        },
    })).map(row => {
        const response = object(row.formResponse);
        const answers = object(response.answers);
        return {
            ...identityOf(row), name: row.nomineeName, email: row.nomineeEmail || row.nominatorEmail,
            phone: !row.nomineeEmail || row.nomineeEmail === row.nominatorEmail ? row.nominatorPhone : null,
            event: string(response.event) || string(response.eventName), interest: row.category,
            country: string(answers.country),
        };
    }),
    eligibility: async (page) => (await prisma.awardsEligibilityRequest.findMany({
        ...page,
        select: {
            ...identity, name: true, email: true, role: true, organization: true, country: true,
            linkedin: true, program: true, category: true, summary: true,
        },
    })).map(row => ({
        ...row, designation: row.role, company: row.organization, event: row.program,
        interest: row.category, message: row.summary,
    })),
    delegate: async (page) => (await prisma.delegateRegistration.findMany({
        ...page,
        select: {
            ...identity, ...splitName, ...organisation, phone: true, country: true,
            conferenceSlug: true, passType: true, interests: true,
        },
    })).map(row => ({
        ...row, name: fullName(row), company: row.organization, event: row.conferenceSlug,
        interest: row.passType, message: row.interests.join(", "),
    })),
    consent: async (page) => (await prisma.delegateConsentRegistration.findMany({
        ...page,
        select: {
            ...identity, ...contact, ...organisation, country: true, linkedin: true,
            conference: true, interests: true, dataConsent: true,
        },
    })).map(row => ({
        ...row, company: row.organization, event: row.conference,
        message: [row.interests.join(", "), row.dataConsent ? "" : "Website data consent was not recorded."]
            .filter(Boolean).join("\n"),
    })),
    seat: async (page) => (await prisma.seatReservation.findMany({
        ...page,
        select: { ...identity, fullName: true, workEmail: true, organization: true, role: true, passType: true },
    })).map(row => ({
        ...row, name: row.fullName, email: row.workEmail, company: row.organization,
        designation: row.role, event: "dubai-2026", interest: row.passType,
    })),
    checkout: async (page) => (await prisma.checkoutLead.findMany({
        ...page, select: { ...identity, ...splitName, ...organisation, phone: true, conferenceSlug: true },
    })).map(row => ({
        ...row, name: fullName(row), company: row.organization, event: row.conferenceSlug,
    })),
    chatbot: async (page) => (await prisma.chatbotLead.findMany({
        ...page,
        select: { ...identity, fullName: true, email: true, mobile: true, designation: true, eventSlug: true, passType: true },
    })).map(row => ({
        ...row, name: row.fullName, phone: row.mobile, event: row.eventSlug, interest: row.passType,
    })),
    counsel: async (page) => (await prisma.counselExchangeRequest.findMany({
        ...page, select: { ...identity, ...contact, ...organisation, country: true, message: true },
    })).map(row => ({ ...row, company: row.organization })),
} satisfies Record<string, (page: Page) => Promise<Submission[]>>;

export type CrmLeadSource = keyof typeof crmLeadSources;

function identityOf(row: Pick<Submission, "id" | "createdAt">) {
    return { id: row.id, createdAt: row.createdAt };
}

export async function readCrmLeadPage(
    source: CrmLeadSource, since: Date, until: Date, after: { at: Date; id: string } | null,
) {
    const pageSize = 100;
    const rows: Submission[] = await crmLeadSources[source]({
        where: {
            createdAt: { gte: since, lt: until },
            OR: after ? [{ createdAt: { gt: after.at } }, { createdAt: after.at, id: { gt: after.id } }] : undefined,
        },
        orderBy: [{ createdAt: "asc" }, { id: "asc" }],
        take: pageSize + 1,
    });

    // Return the CRM fields only. In particular, omit payment data, signatures,
    // uploaded files and chat transcripts.
    return {
        records: rows.slice(0, pageSize).map(row => ({
            id: row.id, created_at: row.createdAt,
            full_name: row.name.slice(0, 200), email: row.email.slice(0, 254),
            phone: row.phone?.slice(0, 100), company: row.company?.slice(0, 200),
            designation: row.designation?.slice(0, 200), country: row.country?.slice(0, 100),
            linkedin_url: row.linkedin?.slice(0, 200), event: row.event?.slice(0, 300),
            interest: row.interest?.slice(0, 200), message: row.message?.slice(0, 3000),
        })),
        has_more: rows.length > pageSize,
    };
}
