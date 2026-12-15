// Set the confirmed date here in YYYY-MM-DD. Format in UTC to keep the same
// calendar day in the public pages, confirmations and admin dashboard.
const dateISO: string | null = "2027-04-29";
const date = dateISO ? new Date(dateISO) : null;
const month = date?.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" });
const day = date?.getUTCDate().toString();
const dateLabel = date?.toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
}) ?? "Date to be confirmed";

export const MALAYSIA_2027 = {
    dateISO,
    dateLabel,
    month: month?.toUpperCase() ?? "",
    day: day ?? "TBA",
    venue: "Kuala Lumpur, Malaysia",
    leadLabel: date ? `Malaysia, ${month} ${day} 2027` : "Malaysia, 2027",
    description: date ? `LexTalk World comes to Kuala Lumpur on ${dateLabel}.` : "LexTalk World comes to Kuala Lumpur in 2027.",
};
