/* ══════════════════════════════════════════════════════════════
   Press release — LexTalk World Conference & Exhibition APAC,
   Mumbai 2026 (held 8 December 2026). Issued 10 December 2026.
   Copy is the release verbatim; only split into fields for layout.
   ══════════════════════════════════════════════════════════════ */

export const MUMBAI_CONCLUDES_HREF = "/press-release/mumbai-2026-conference-concludes";

export const RELEASE = {
    kicker: "Press Release",
    label: "For Immediate Release",
    issued: "December 10, 2026",
    dateline: "Mumbai, India — December 10, 2026",
    title: "LexTalk World Conference & Exhibition APAC Convenes Legal and Regulatory Leaders in Mumbai Around Technology, Regulation, and Resilient Enterprise Value",
    summary:
        "The LexTalk World Conference & Exhibition APAC (Mumbai 2026) brought together General Counsel, in-house legal leaders, law firm partners, compliance officers, and legal technology professionals on December 8, 2026, at the Radisson Blu Mumbai International Airport.",
    facts: [
        { label: "Date", value: "Tuesday, 8 December 2026" },
        { label: "Venue", value: "Radisson Blu Mumbai International Airport" },
        { label: "Programme", value: "2 GC power panels · 4 panel discussions · 2 roundtables" },
        { label: "Awards", value: "Medal of Excellence – Legal Honor Global Awards" },
    ],
    lead:
        "The LexTalk World Conference & Exhibition APAC (Mumbai 2026) brought together General Counsel, in-house legal leaders, law firm partners, compliance officers, and legal technology professionals on Tuesday, December 8, 2026, at the Radisson Blu Mumbai International Airport. Centred on the theme \"Reimagining Legal Systems Through Technology, Regulation, and Resilient Enterprise Value,\" the single-day forum examined how India's financial and commercial capital is navigating evolving regulatory regimes, digital justice, data privacy, and cross-border legal complexity.",
    quote: {
        text: "Mumbai sits at the centre of India's capital markets, regulatory enforcement, and enterprise transformation. Through the Mumbai 2026 edition, our objective was to move legal leadership beyond reactive compliance toward strategic resilience—equipping legal leaders, practitioners, and innovators with practical frameworks for AI governance, data protection, and modern dispute resolution.",
        by: "LexTalk World Organizing Committee",
    },
    highlightsIntro:
        "The programme opened with a One-to-One Introduction and Lamp Lighting Ceremony, followed by an Opening Address by the Co-Founder & Director, Mr Abhishek Gourav, MantraNex Vista Pvt Ltd, the organization which manages the LexTalk World Conferences & Exhibitions APAC & ME, on India's Legal & Tech Convergence: Setting the Vision and a Keynote Speech on India's Digital Justice Stack: Courts, Codes & AI. Across two GC power panels, four panel discussions, and two roundtables, delegates addressed core priorities across corporate and regulatory practice:",
    sessions: [
        { title: "Regulatory Readiness for India Inc.", format: "GC Power Panel 1", text: "Navigating SEBI, RBI, MCA, and ESG enforcement, treating compliance as a strategic business function, and building resilient governance frameworks." },
        { title: "DPDP Act, Data Localisation & Cross-Border Transactions", format: "Panel Discussion 1", text: "Addressing data sovereignty, privacy-led deal structuring, cross-border compliance, and global legal operations." },
        { title: "Future of In-House Legal Teams in India", format: "Roundtable 1", text: "Shifting legal teams from cost centers to strategic business partners through talent, technology, and agile leadership." },
        { title: "Digital Evidence, Forensics & Indian Courts", format: "Panel Discussion 2", text: "Strengthening litigation readiness, electronic evidence admissibility, forensics, and dispute outcomes." },
        { title: "AI Governance & Board Accountability in India", format: "Panel Discussion 3", text: "Establishing board oversight, ethical and reputational risk management, and enterprise AI governance models." },
        { title: "IP Strategy & Enforcement in the Age of Generative AI", format: "Panel Discussion 4", text: "Protecting innovation, addressing AI-created works and authorship, and enforcing IP rights." },
        { title: "Legal Compliance Frontiers", format: "GC Power Panel 2", text: "Advancing holistic compliance, cybersecurity and privacy enforcement, ESG reporting, and regulator engagement." },
        { title: "Dispute Resolution Evolution & Criminal Law/White-Collar Crimes", format: "Roundtable 2", text: "Examining arbitration reform, institutional and hybrid dispute resolution, AML/KYC, anti-corruption, and corporate investigations." },
    ],
    speakers:
        "The conference brought together an accomplished and highly respected lineup of speakers spanning senior corporate counsel, compliance leaders, and legal practitioners across major industries and jurisdictions. Their diverse expertise from these industry leaders across regulatory enforcement, data privacy, artificial intelligence, intellectual property, and dispute resolution anchored practical, forward-looking discussions.",
    awards:
        "The conference concluded with the Medal of Excellence – Legal Honor Global Awards, LexTalk World's flagship recognition program presented at global editions to honour outstanding practitioners, firms, and legal innovators. Designed as a peer-nominated and practitioner-evaluated distinction, the awards celebrate leaders across corporate law, compliance, dispute resolution, intellectual property, and legal innovation who demonstrate visionary leadership and cross-border impact. In Mumbai, the ceremony recognized awardees across leadership categories spanning corporate/commercial law, litigation, arbitration, matrimonial/family law, IP, media and entertainment, and regulatory compliance.",
    awardees:
        "The awardees represented a distinguished cohort of legal professionals and leaders recognized for their expertise, advocacy, and contributions across varied practice areas. Their honours underscored strong leadership across corporate counsel, independent practice, law firm management, and specialized legal advisory roles.",
    sponsors:
        "LexTalk World Mumbai 2026 was supported by Diamond Sponsors Case Docker and Lex Corp; Knowledge Partners Fairaigle Legal & Consultancy LLP and Prism Legal Associates; Official Media Sponsor - The Patent; Exhibitors – Melento and LawQube and Wellness & Consciousness Partner MysticVerse Global.",
    about:
        "LexTalk World is a global legal conference and exhibition platform connecting corporate counsel, law firms, regulators, and legal technology providers across APAC and international legal hubs.",
    emails: ["info@lextalkworld.in", "partnerships@lextalkworld.in"],
} as const;

export const PARTNER_TIERS: { tier: string; logos: { name: string; src: string }[] }[] = [
    { tier: "Diamond Sponsors", logos: [
        { name: "Case Docker", src: "/dubai-event/sponsors/CasedockerLogo.avif" },
        { name: "Lex Corp", src: "/dubai-event/sponsors/lex-corp-logo.avif" },
    ] },
    { tier: "Knowledge Partners", logos: [
        { name: "Fairaigle Legal & Consultancy LLP", src: "/dubai-event/sponsors/fairaigle-legal-consultancy-llp.jpg" },
        { name: "Prism Legal Associates", src: "/mumbai-2026/sponsor/prism-legal-associates.jpg" },
    ] },
    { tier: "Official Media Sponsor", logos: [{ name: "The Patent", src: "/mumbai-2026/sponsor/the-patent-invention-magazine.png" }] },
    { tier: "Exhibitors", logos: [
        { name: "Melento", src: "/dubai-event/sponsors/Melento.png" },
        { name: "LawQube", src: "/bangalore-2026/Sponsor/lawqube-logo.png" },
    ] },
    { tier: "Wellness & Consciousness Partner", logos: [{ name: "MysticVerse Global", src: "/images/footer/mysticverseglobal.png" }] },
];
