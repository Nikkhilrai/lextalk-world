import { createHash, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { crmLeadSources, readCrmLeadPage, type CrmLeadSource } from "@/lib/crm-lead-feed";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function digest(value: string) {
    return createHash("sha256").update(value).digest();
}

function date(value: string | null) {
    if (!value) return null;
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function reply(data: object, status = 200) {
    return NextResponse.json(data, { status, headers: { "Cache-Control": "private, no-store" } });
}

export async function GET(request: NextRequest) {
    const token = process.env.WEBSITE_LEADS_FEED_TOKEN;
    const auth = request.headers.get("authorization") ?? "";
    if (!token || token.length < 32 || !timingSafeEqual(digest(auth), digest(`Bearer ${token}`))) {
        return reply({ error: "Unauthorized" }, 401);
    }

    const params = request.nextUrl.searchParams;
    const source = params.get("source");
    const since = date(params.get("since"));
    const until = date(params.get("until"));
    const afterAt = date(params.get("after_at"));
    const afterId = params.get("after_id");

    if (!source || !Object.hasOwn(crmLeadSources, source) || !since || !until || since >= until) {
        return reply({ error: "Invalid lead source or date range" }, 400);
    }
    if ((params.has("after_at") || afterId !== null)
        && (!afterAt || !afterId || afterId.length > 150 || afterAt < since || afterAt >= until)) {
        return reply({ error: "Invalid cursor" }, 400);
    }

    try {
        return reply(await readCrmLeadPage(
            source as CrmLeadSource, since, until, afterAt && afterId ? { at: afterAt, id: afterId } : null,
        ));
    } catch {
        console.error(`[crm-lead-feed] Could not read ${source} submissions`);
        return reply({ error: "Could not load lead submissions" }, 500);
    }
}
