import { nominationEvent } from "@/lib/nominations/events";
import { prisma } from "@/lib/prisma";
import { NominationsTable, type NominationRow } from "./NominationsTable";

// Loaded on the server so the data never goes through a public API —
// /admin/* is behind the admin login (middleware).
export const dynamic = "force-dynamic";

export default async function AdminNominationsPage({ searchParams }: { searchParams: Promise<{ event?: string }> }) {
    const selected = nominationEvent((await searchParams).event);
    const rows = await prisma.nomination.findMany({ orderBy: { createdAt: "desc" } });

    const data: NominationRow[] = rows.map(n => {
        const fr = (n.formResponse ?? {}) as {
            event?: string;
            eventName?: string;
            answers?: NominationRow["answers"];
            files?: NominationRow["files"];
            file?: NominationRow["files"][number];
            payment?: NominationRow["payment"];
        };
        const event = nominationEvent(fr.event);
        return {
            id: n.id,
            type: n.type,
            category: n.category,
            name: n.nomineeName,
            email: n.nomineeEmail,
            phone: n.nominatorPhone ?? "",
            status: n.status,
            createdAt: n.createdAt.toISOString(),
            eventKey: typeof fr.event === "string" ? fr.event : null,
            event: event?.eventName ?? (typeof fr.eventName === "string" ? fr.eventName : "Legal Honor Global 2026 (Dubai form)"),
            // Event nominations keep answers under `answers`; older ones stored the raw form.
            answers: (fr.answers ?? fr) as Record<string, unknown>,
            // Older test records used a single `file`; current ones keep a `files` list.
            files: Array.isArray(fr.files) ? fr.files : fr.file ? [fr.file] : [],
            payment: fr.payment ?? null,
        };
    });

    return <NominationsTable key={selected?.event ?? "all"} rows={data} initialEvent={selected?.eventName} />;
}
