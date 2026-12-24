import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const {
            fullName,
            email,
            contactNumber,
            country,
            organization,
            designation,
            additionalInfo,
            event,
            interest,
        } = body;

        // Event and chosen option are saved at the top of the notes, so the team can
        // see at a glance which proposal to send. No schema change needed.
        const clean = (v: unknown) => (typeof v === "string" ? v.trim().slice(0, 120) : "");
        const tag = [clean(event), clean(interest)].filter(Boolean).join(" · ");
        const notes = [tag && `[${tag}]`, typeof additionalInfo === "string" ? additionalInfo.trim() : ""]
            .filter(Boolean)
            .join("\n");

        // Validate required fields
        // Phone is optional.
        if (!fullName || !email || !country || !organization || !designation) {
            return NextResponse.json(
                { success: false, error: "Missing required fields" },
                { status: 400 }
            );
        }

        // Create sponsorship inquiry in database
        const inquiry = await prisma.sponsorshipInquiry.create({
            data: {
                fullName,
                email,
                contactNumber: typeof contactNumber === "string" ? contactNumber : "",
                country,
                organization,
                designation,
                additionalInfo: notes || null,
                status: "New",
            },
        });

        // Create notification
        await prisma.notification.create({
            data: {
                type: "SPONSORSHIP",
                message: `New sponsorship inquiry from ${fullName} - ${organization}${tag ? ` (${tag})` : ""}`,
                referenceId: inquiry.id,
                link: `/admin/sponsorship-inquiries`,
            }
        }).catch(err => console.error("Notification error:", err));

        return NextResponse.json({
            success: true,
            data: inquiry,
        });
    } catch (error) {
        console.error("Error creating sponsorship inquiry:", error);
        return NextResponse.json(
            { success: false, error: "Internal server error" },
            { status: 500 }
        );
    }
}

export async function GET(request: NextRequest) {
    try {
        const inquiries = await prisma.sponsorshipInquiry.findMany({
            orderBy: {
                createdAt: "desc",
            },
        });

        return NextResponse.json({
            success: true,
            data: inquiries,
        });
    } catch (error) {
        console.error("Error fetching sponsorship inquiries:", error);
        return NextResponse.json(
            { success: false, error: "Internal server error" },
            { status: 500 }
        );
    }
}
