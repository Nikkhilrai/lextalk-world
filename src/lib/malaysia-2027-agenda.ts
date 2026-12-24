// LexTalk World Malaysia 2027 — provisional programme, from the agenda PDF
// (public/agendas/malaysia-2027-agenda.pdf, page 4). Local time (MYT).
// Used by /malaysia-2027/agenda and the programme teaser on /malaysia-2027.

export type SessionKind = "panel" | "keynote" | "session" | "networking" | "ceremony";

export interface AgendaSession {
    start: string;
    end: string;
    format: string;
    kind: SessionKind;
    title: string;
    detail?: string;
}

export const MALAYSIA_AGENDA: { id: "morning" | "afternoon"; label: string; sessions: AgendaSession[] }[] = [
    {
        id: "morning",
        label: "Morning programme",
        sessions: [
            { start: "08:00", end: "09:00", format: "Registration", kind: "networking", title: "Networking breakfast and exhibition" },
            { start: "09:00", end: "09:10", format: "Welcome address", kind: "keynote", title: "Opening remarks from LexTalk World" },
            { start: "09:10", end: "09:25", format: "Judicial address", kind: "keynote", title: "The role of the courts in commercial disputes" },
            { start: "09:25", end: "09:45", format: "Opening keynote", kind: "keynote", title: "Malaysia\u2019s place in international arbitration" },
            { start: "09:45", end: "10:30", format: "Panel 1", kind: "panel", title: "Choosing an Arbitration Seat for a Global Contract", detail: "Kuala Lumpur, Singapore, Hong Kong, Dubai and London." },
            { start: "10:30", end: "10:50", format: "Paired case study", kind: "session", title: "The economics of commercial disputes", detail: "A disputes partner and a damages expert value one claim." },
            { start: "10:50", end: "11:20", format: "Networking break", kind: "networking", title: "Morning coffee and exhibition" },
            { start: "11:20", end: "12:00", format: "Keynote and Q&A", kind: "keynote", title: "Third-party funding under Malaysia\u2019s new rules", detail: "A keynote followed by a review of a funding offer." },
            { start: "12:00", end: "12:25", format: "Fireside chat", kind: "session", title: "The General Counsel and the CFO" },
            { start: "12:25", end: "13:10", format: "Panel 2", kind: "panel", title: "Megaprojects and Construction Adjudication", detail: "Construction, infrastructure, energy and complex commercial claims." },
            { start: "13:10", end: "14:00", format: "Networking lunch", kind: "networking", title: "Delegate luncheon and exhibition" },
        ],
    },
    {
        id: "afternoon",
        label: "Afternoon programme",
        sessions: [
            { start: "14:00", end: "14:40", format: "Panel 3", kind: "panel", title: "Enforcement, Fraud and Asset Recovery", detail: "Enforcing awards in Malaysia, Singapore and the Gulf." },
            { start: "14:40", end: "15:20", format: "Panel 4", kind: "panel", title: "Disputes as Enterprise Risk", detail: "Provisioning, disclosure and the cost of capital." },
            { start: "15:20", end: "15:40", format: "Live demos", kind: "networking", title: "Afternoon coffee and exhibition", detail: "Three five-minute demos in the DisputeTech Zone." },
            { start: "15:40", end: "16:25", format: "Panel 5", kind: "panel", title: "The ASEAN\u2013Gulf Corridor", detail: "Islamic finance, joint ventures and cross-border default." },
            { start: "16:25", end: "17:10", format: "Panel 6", kind: "panel", title: "Building a Disputes Function the Board Trusts", detail: "Four in-house leaders and a moderator." },
            { start: "17:10", end: "17:30", format: "Closing dialogue", kind: "session", title: "Asia\u2019s disputes economy to 2030" },
            { start: "17:30", end: "18:00", format: "Awards ceremony", kind: "ceremony", title: "Closing remarks and Legal Honor Global Awards" },
        ],
    },
];

export const ALL_SESSIONS = MALAYSIA_AGENDA.flatMap((p) => p.sessions);

/** Length of a session in minutes, from its HH:MM start and end. */
export function minutes(s: AgendaSession): number {
    const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
    return toMin(s.end) - toMin(s.start);
}
