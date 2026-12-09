import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ASPECTS, CONSENT_YES, FEEDBACK_EVENT, FeedbackAnswers, validateFeedback } from "@/lib/feedback/mumbai-2026";

/**
 * Saves a Mumbai 2026 Participant Feedback response. There is deliberately no
 * GET here: responses are read only by the admin Feedback page, on the server.
 */
export async function POST(request: NextRequest) {
    try {
        const body = await request.json().catch(() => null);
        if (!body || typeof body !== "object") {
            return NextResponse.json({ error: "Invalid request" }, { status: 400 });
        }

        // Honeypot — hidden from people, filled in by bots.
        if (typeof body.website === "string" && body.website.trim() !== "") {
            return NextResponse.json({ success: true });
        }

        const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
        const list = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
        const ratings: Record<string, string> = {};
        for (const row of ASPECTS) {
            const v = body.aspectRatings?.[row];
            if (typeof v === "string") ratings[row] = v;
        }

        const a: FeedbackAnswers = {
            fullName: str(body.fullName),
            designation: str(body.designation),
            organisation: str(body.organisation),
            email: str(body.email).toLowerCase(),
            participation: str(body.participation),
            overallExperience: str(body.overallExperience),
            aspectRatings: ratings,
            valueDerived: list(body.valueDerived),
            futureEngagement: list(body.futureEngagement),
            nps: typeof body.nps === "number" ? body.nps : null,
            testimonial: typeof body.testimonial === "string" ? body.testimonial.trim() : "",
            improvements: typeof body.improvements === "string" ? body.improvements.trim() : "",
            testimonialConsent: body.testimonialConsent === "" || typeof body.testimonialConsent !== "string" ? "" : body.testimonialConsent,
        };

        const errors = validateFeedback(a);
        if (Object.keys(errors).length > 0) {
            return NextResponse.json({ error: "Please complete the required fields.", errors }, { status: 400 });
        }

        const hasTestimonial = a.testimonial.length > 0;
        const saved = await prisma.eventFeedback.create({
            data: {
                event: FEEDBACK_EVENT,
                fullName: a.fullName,
                designation: a.designation,
                organisation: a.organisation,
                email: a.email,
                participation: a.participation,
                overallExperience: a.overallExperience,
                aspectRatings: a.aspectRatings,
                valueDerived: a.valueDerived,
                futureEngagement: a.futureEngagement,
                nps: a.nps!,
                testimonial: hasTestimonial ? a.testimonial : null,
                improvements: a.improvements || null,
                testimonialConsent: hasTestimonial ? a.testimonialConsent === CONSENT_YES : null,
            },
        });

        await prisma.notification.create({
            data: {
                type: "FEEDBACK",
                message: `New Mumbai 2026 feedback from ${a.fullName} (${a.organisation}) — NPS ${a.nps}`,
                referenceId: saved.id,
                link: "/admin/feedback",
            },
        }).catch(err => console.error("Notification error:", err));

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Event feedback error:", error);
        return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
    }
}
