// -----------------------------------------------------------------------------
// Call-brief templates by kind of business.
//
// The stored brief prompt (SystemConfig PROMPT_CONFIG) was written for makers and
// contractors: its "Order Book & Revenue Visibility" section comes back "N/A" for
// a delivery app, a bank or a hospital. For those sectors that section is swapped
// for one that asks for the business's own operating figures. Factory, project and
// commodity sectors keep the prompt exactly as stored.
// -----------------------------------------------------------------------------

export type BriefKind = 'platform' | 'lender' | 'consumer' | 'services' | 'realty';

const SECTOR_KIND: Record<string, BriefKind> = {
    'Platform Cos': 'platform',
    'Finance': 'lender',
    'Consumer Durables': 'consumer',
    'Food Products': 'consumer',
    'Retail': 'consumer',
    'Health Products': 'consumer',
    'Software': 'services',
    'Hospitals': 'services',
    'Healthcare Diagnostic': 'services',
    'Hotels and Travels': 'services',
    'Travel Services': 'services',
    'Logistics': 'services',
    'Commercial Services': 'services',
    'Media and Entertainment': 'services',
    'Realty': 'realty',
};

/** Companies whose business differs from their sector's (exact database names). null = keep the stored prompt. */
const COMPANY_KIND: Record<string, BriefKind | null> = {
    'Le Travenues Techno': 'platform', // ixigo: online travel bookings
    'Yatra Online': 'platform',
};

export function briefKind(company?: string | null, sector?: string | null): BriefKind | null {
    if (company && company in COMPANY_KIND) return COMPANY_KIND[company];
    return (sector && SECTOR_KIND[sector]) || null;
}

const LABEL: Record<BriefKind, string> = {
    platform: 'an internet platform or marketplace (orders, users and transaction value drive revenue; profit depends on unit economics and cash burn)',
    lender: 'a bank or lender (EBITDA, order book and capex do not apply; loan growth, margins, asset quality and capital do)',
    consumer: 'a consumer brand or retailer (volumes, pricing, distribution, ad spend and gross margin drive results)',
    services: 'a services business (demand, utilisation, pricing and people drive results, not an order book of goods)',
    realty: 'a real-estate developer (pre-sales, collections and launches matter more than reported revenue, which lags)',
};

const SECTION: Record<BriefKind, string> = {
    platform: `## Operating Metrics & Unit Economics
- **Scale**: Orders or transactions, transacting users, and gross order / transaction value (GOV, GMV or TPV) by business line, each with YoY and QoQ growth (bullets).
- **Monetisation**: Take rate (revenue as % of GOV), average order value, advertising and other income.
- **Unit Economics**: Contribution margin (per order or as % of GOV) and adjusted EBITDA by business line; management's path and date to break-even.
- **Cash Burn & Runway**: Cash used in the quarter, cash in hand, and how long it lasts at this burn.
- **Competition**: Market share, discounting, store or dark-store additions, and rivals' moves management named, with figures.
- **Revenue Visibility**: Retention, order frequency and cohort data; how much of next year's growth is already in hand.`,
    lender: `## Loan Book, Margins & Asset Quality
- **Loan Book**: Loans / AUM and disbursements, YoY and QoQ, and the mix by product (bullets).
- **Funding & Margins**: Deposit or borrowing growth and cost, net interest margin or spread, cost-to-income.
- **Asset Quality**: Gross and net NPA (or Stage 2 and 3), slippages, write-offs, collection efficiency and credit cost, with the trend.
- **Capital**: Capital adequacy and Tier 1; whether new equity will be needed.
- **Returns**: RoA and RoE against management's targets.
(For this lender, read "margins" in the other sections as net interest margin, and leave order book and EBITDA out.)`,
    consumer: `## Demand, Volumes & Brand Health
- **Volume vs Price**: Volume growth against price and mix growth, by category (bullets).
- **Channels & Reach**: Distribution points or stores added; same-store sales for retailers; the share of general trade, modern trade, e-commerce and quick commerce.
- **Gross Margin & Ad Spend**: Gross margin trend, advertising and promotion as % of sales, input-cost inflation and price increases taken.
- **Market Share & Competition**: Share gained or lost, pressure from new brands, discounting.
- **Demand Outlook**: Urban vs rural, the season or festive read, channel inventory, and inventory and receivable days.`,
    services: `## Demand, Utilisation & Pricing
- **Demand & Wins**: Use whichever applies: deal wins, contract value, new clients and pipeline (IT, staffing, outsourcing); patient volumes or tests (hospitals, diagnostics); occupancy and room nights (hotels); volumes carried (logistics); bookings (travel); content or advertising revenue (media).
- **Utilisation & Capacity**: Utilisation or occupancy, and new capacity (beds, rooms, centres, seats, fleet) added and how fast it fills.
- **Pricing**: Billing rates, average revenue per occupied bed, room rate and RevPAR, realisation per unit, price increases.
- **People**: Headcount, attrition, wage increases and their effect on margin, where relevant.
- **Client Concentration & Visibility**: Top-client share, renewals, recurring vs one-off revenue.`,
    realty: `## Pre-sales, Collections & Pipeline
- **Pre-sales (Bookings)**: Value and area booked, YoY, price per sq ft, against the year's guidance.
- **Collections & Cash**: Collections, operating cash flow and net debt.
- **Launches & Pipeline**: Launches done against plan, the coming launch pipeline (value, area, timing), and land or joint-development deals added.
- **Revenue Recognition**: Projects handed over or due, and why reported revenue differs from pre-sales.
- **Rental Assets**: Rental income and occupancy, where relevant.`,
};

/** The stored brief prompt fitted to this kind of business (unchanged for factory, project and commodity sectors). */
export function fitBriefPrompt(basePrompt: string, kind: BriefKind | null): string {
    if (!kind) return basePrompt;
    const head = `**BUSINESS TYPE**: This company is ${LABEL[kind]}. Where a section or field of the template below does not apply to this kind of business, do not write "N/A"; spend that space on this business's own operating figures. Set "order_book" to null unless the company reports one.\n\n`;
    const section = SECTION[kind];
    const re = /## Order Book & Revenue Visibility[\s\S]*?(?=\n## )/;
    let body = re.test(basePrompt)
        ? basePrompt.replace(re, section + '\n')
        : basePrompt.replace(/## Capital Allocation/, section + '\n\n## Capital Allocation');
    if (!body.includes(section)) body += '\n\n' + section + '\n';
    return head + body;
}
