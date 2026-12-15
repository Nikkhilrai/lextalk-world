
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { AWARDEE_EVENTS } from "@/lib/awardee-passes";
import { PDFDocument, rgb, StandardFonts, type PDFFont, type RGB } from "pdf-lib";
import QRCode from "qrcode";
import path from "path";
import fs from "fs/promises";

/** "Organization: X / Designation: Y" notes, or the older "Role at Org" form, as one line. */
function roleFromNotes(notes: string | null): string {
    if (!notes) return "Attendee";
    const pick = (label: string) => {
        const v = notes.match(new RegExp(`^${label}: (.*)$`, "m"))?.[1].trim();
        return v && v !== "N/A" ? v : null;
    };
    const structured = [pick("Designation"), pick("Organization")].filter(Boolean);
    if (structured.length) return structured.join(" | ");
    if (/^(Organization|Designation): /m.test(notes)) return "Attendee";
    const [role, ...org] = notes.split(" at ");
    return org.length ? `${role} | ${org.join(" at ")}` : notes;
}

export async function GET(
    request: NextRequest,
    props: { params: Promise<{ ticketNumber: string }> }
) {
    try {
        const params = await props.params;
        const ticketNumber = params.ticketNumber;

        // 1. Fetch Order
        const order = await prisma.ticketOrder.findFirst({
            where: { ticketNumber },
            include: { ticketType: { include: { conference: true } } }
        });

        if (!order) {
            return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
        }

        // 2. Generate PDF
        const pdfDoc = await PDFDocument.create();
        const page = pdfDoc.addPage([595, 842]); // A4
        const { width, height } = page.getSize();

        // Load fonts
        const fontTitle = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
        const fontBody = await pdfDoc.embedFont(StandardFonts.Helvetica);
        const fontBodyBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

        // The built-in PDF fonts only cover Western characters and throw on anything else
        // (line breaks, Chinese names), so drop what they can't draw.
        const supported = new Set(fontBody.getCharacterSet());
        const safe = (text: string, fallback = "") => {
            const keep = (t: string) => Array.from(t).filter(c => supported.has(c.codePointAt(0)!)).join("");
            const out = Array.from(text.replace(/\s+/g, " "))
                .map(c => keep(c) || keep(c.normalize("NFKD")))
                .join("").replace(/ +/g, " ").trim();
            return out || fallback;
        };
        const awardeeEvent = AWARDEE_EVENTS.find(e => e.slug === order.ticketType.conference?.slug);

        // Load logo
        let logoImage;
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://lextalkworld.in";

        try {
            const logoRes = await fetch(`${baseUrl}/logo/lextalkworld-logo.png`);
            if (logoRes.ok) {
                const logoArrayBuffer = await logoRes.arrayBuffer();
                logoImage = await pdfDoc.embedPng(logoArrayBuffer);
            }
        } catch { /* ignore */ }
        let headerLogo = logoImage;
        try {
            const lightRes = await fetch(`${baseUrl}/logo/lextalkworld-logo-light.png`);
            if (lightRes.ok) headerLogo = await pdfDoc.embedPng(await lightRes.arrayBuffer());
        } catch { /* keep the standard logo */ }

        // --- PDF DRAWING LOGIC (Professional Layout v3) ---

        // Config
        const margin = 40;
        const contentWidth = width - (margin * 2);

        // Colors
        const brandNavy = rgb(0.05, 0.1, 0.25);
        const brandGold = rgb(0.80, 0.60, 0.10); // Richer Gold
        const white = rgb(1, 1, 1);
        const textDark = rgb(0.1, 0.1, 0.15);
        const textGrey = rgb(0.4, 0.4, 0.45);
        const labelColor = brandNavy;

        // -- Background --
        page.drawRectangle({ x: 0, y: 0, width, height, color: white });

        // -- Ticket Container (Card) --
        const cardHeight = 720; // Increased height to prevent overlap
        const cardY = (height - cardHeight) / 2;

        // Drop Shadow
        page.drawRectangle({
            x: margin + 6, y: cardY - 6,
            width: contentWidth, height: cardHeight,
            color: rgb(0.92, 0.92, 0.92)
        });

        // Main Card Body
        page.drawRectangle({
            x: margin, y: cardY,
            width: contentWidth, height: cardHeight,
            color: white,
            borderColor: brandNavy,
            borderWidth: 1.5,
        });

        // -- Header Section --
        const headerHeight = 150;
        page.drawRectangle({
            x: margin, y: cardY + cardHeight - headerHeight,
            width: contentWidth, height: headerHeight,
            color: brandNavy
        });

        // Logo Centered
        if (headerLogo) {
            const logoH = 55;
            const logoW = headerLogo.width * (logoH / headerLogo.height);
            page.drawImage(headerLogo, {
                x: (width - logoW) / 2,
                y: cardY + cardHeight - 75,
                width: logoW, height: logoH
            });
        }

        // Gold Line Separator
        page.drawLine({
            start: { x: margin, y: cardY + cardHeight - headerHeight },
            end: { x: width - margin, y: cardY + cardHeight - headerHeight },
            color: brandGold, thickness: 5
        });

        // Conference Title Helper
        const fit = (text: string, size: number, font: PDFFont, maxWidth: number) =>
            Math.min(size, (size * maxWidth) / Math.max(1, font.widthOfTextAtSize(text, size)));
        const drawCenteredText = (raw: string, y: number, maxSize: number, font: PDFFont, color: RGB) => {
            const text = safe(raw);
            const size = fit(text, maxSize, font, contentWidth - 40);
            const textWidth = font.widthOfTextAtSize(text, size);
            page.drawText(text, { x: (width - textWidth) / 2, y, size, font, color });
        };

        drawCenteredText(awardeeEvent ? awardeeEvent.label.toUpperCase() : "DUBAI 2026", cardY + cardHeight - 110, 20, fontTitle, brandGold);
        drawCenteredText(awardeeEvent ? awardeeEvent.awardName.toUpperCase() : "GLOBAL LEGAL CONFERENCE", cardY + cardHeight - 128, 9, fontBody, rgb(0.8, 0.8, 0.9));

        // -- Pass Type Badge (Split Line) --
        const passType = order.ticketType.name.replace(" Pass", "").toUpperCase();

        // Badge Dimensions
        const badgeW = 220;
        const badgeH = 36;
        const badgeX = (width - badgeW) / 2;
        const badgeY = cardY + cardHeight - headerHeight - (badgeH / 2); // Split the line

        // Draw Badge Background
        page.drawRectangle({
            x: badgeX, y: badgeY,
            width: badgeW, height: badgeH,
            color: brandGold,
            borderColor: white, borderWidth: 2
        });

        drawCenteredText(`${passType} PASS`, badgeY + 11, 14, fontBodyBold, brandNavy);

        // -- Watermark --
        if (logoImage) {
            const wmSize = 350;
            page.drawImage(logoImage, {
                x: (width - wmSize) / 2,
                y: cardY + 200,
                width: wmSize,
                height: wmSize * (logoImage.height / logoImage.width),
                opacity: 0.03 // Very subtle
            });
        }

        // -- Main Content Area --
        const contentStartY = badgeY - 70; // Push content down a bit

        // Name
        drawCenteredText(safe(order.buyerName.toUpperCase(), "ATTENDEE"), contentStartY, 26, fontTitle, textDark);

        // Role & Org
        let roleLine = safe(roleFromNotes(order.notes), "Attendee");
        if (roleLine.length > 90) roleLine = roleLine.substring(0, 88) + "...";
        drawCenteredText(roleLine, contentStartY - 30, 13, fontBody, textGrey);

        // Divider
        page.drawLine({
            start: { x: margin + 70, y: contentStartY - 60 },
            end: { x: width - margin - 70, y: contentStartY - 60 },
            color: rgb(0.9, 0.9, 0.9), thickness: 1
        });

        // -- Details Grid --
        const gridY = contentStartY - 110;
        const col1X = margin + 50;
        const col2X = width / 2 + 30;
        const rowSpacing = 55; // Reduced from 60

        const drawLabelValue = (label: string, raw: string, x: number, y: number) => {
            const value = safe(raw);
            const size = fit(value, 12, fontBody, x === col1X ? col2X - col1X - 15 : width - margin - 20 - col2X);
            page.drawText(label, { x, y, size: 8, font: fontBodyBold, color: labelColor });
            page.drawText(value, { x, y: y - 18, size, font: fontBody, color: textDark });
        };

        // Row 1
        drawLabelValue("TICKET ID", ticketNumber, col1X, gridY);
        // Singapore and Malaysia 2027 awardee passes carry their own event details.
        drawLabelValue("DATE", awardeeEvent ? awardeeEvent.dateLabel : "Sep 9-10, 2026", col2X, gridY);

        // Row 2
        drawLabelValue("VENUE", awardeeEvent ? awardeeEvent.ticketVenue : "Dubai, UAE", col1X, gridY - rowSpacing);
        drawLabelValue("PRICE", `$${order.totalAmount.toLocaleString()}`, col2X, gridY - rowSpacing);

        // Row 3
        drawLabelValue("EMAIL", order.buyerEmail, col1X, gridY - (rowSpacing * 2));

        // Status Row (Grid Row 3 right side)
        const statusY = gridY - (rowSpacing * 2);
        page.drawText("STATUS", { x: col2X, y: statusY, size: 8, font: fontBodyBold, color: labelColor });

        const badgeWidth = 90;
        const badgeRecH = 24;
        const badgeRecY = statusY - 26;

        // Draw Status Badge
        page.drawRectangle({
            x: col2X, y: badgeRecY, width: badgeWidth, height: badgeRecH,
            color: rgb(0.85, 1, 0.85),
        });

        const statusText = "CONFIRMED";
        const txtW = fontBodyBold.widthOfTextAtSize(statusText, 10);
        page.drawText(statusText, {
            x: col2X + (badgeWidth - txtW) / 2,
            y: badgeRecY + 7,
            size: 10, font: fontBodyBold, color: rgb(0, 0.5, 0.2)
        });

        // -- QR Code Area --
        const qrSize = 100;
        const qrY = cardY + 40;

        const qrUrl = `https://lextalkworld.in/verify/${ticketNumber}`;
        const qrCodeDataUrl = await QRCode.toDataURL(qrUrl, { width: 300, margin: 1 });
        const qrImageBytes = Buffer.from(qrCodeDataUrl.split(",")[1], "base64");
        const qrImage = await pdfDoc.embedPng(qrImageBytes);

        page.drawImage(qrImage, {
            x: (width - qrSize) / 2,
            y: qrY,
            width: qrSize, height: qrSize
        });

        drawCenteredText("Scan to verify details", qrY - 15, 9, fontBody, textGrey);

        // Bottom Bar
        page.drawRectangle({
            x: margin, y: cardY, width: contentWidth, height: 10, color: brandNavy
        });

        // Return Buffer
        const pdfBytes = await pdfDoc.save();
        return new NextResponse(Buffer.from(pdfBytes), {
            headers: {
                "Content-Type": "application/pdf",
                "Content-Disposition": `attachment; filename="${ticketNumber}.pdf"`
            }
        });

    } catch (error) {
        console.error("Error generating PDF:", error);
        return NextResponse.json({ error: "Failed to generate PDF", details: String(error) }, { status: 500 });
    }
}
