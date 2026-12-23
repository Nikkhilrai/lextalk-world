// Single source of truth for Malaysia 2027 delegate pass prices (USD, per attendee).
// Used by the passes page for display and by the API routes so the amount charged is
// never taken from the browser.
export const MALAYSIA_CURRENCY = "USD";

export const MALAYSIA_PASS_PRICES: Record<string, number> = {
    "corporate-counsel": 149,
    "law-firm-partner": 299,
    "vendor": 549,
};

export function malaysiaPassPrice(passType: unknown): number | null {
    return typeof passType === "string" && Object.hasOwn(MALAYSIA_PASS_PRICES, passType)
        ? MALAYSIA_PASS_PRICES[passType]
        : null;
}
