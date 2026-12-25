import fs from 'fs';
import path from 'path';
import { prisma } from './prisma';
import { geminiProfile } from './gemini';
import { searchWeb } from './web-search';
import { quarterScore, GENERAL_Q } from './quarters';
import { businessFor } from './sector-overviews';
import { numbersIn } from './quote-check';

// -----------------------------------------------------------------------------
// Company profile upkeep.
//
// DELIBERATELY MANUAL. Nothing here is called by smart-sync — profiles are
// refreshed only when you ask for it, per company or per batch:
//
//   npx tsx scripts/generate-penetrating-profile.ts --ticker="Aarti Drugs"
//   npx tsx scripts/batch-profile-generator.ts --stale [--dry-run]
//
// `Company.businessProfile` is treated as a living document, not a one-off
// write: a refresh REVISES the existing profile against the newest quarter's
// transcript + analysis rather than regenerating from scratch, since a rewrite
// churns wording, re-argues settled points and loses whatever was sharp about
// the previous version.
//
// A full rewrite is used only when there's nothing to revise (no profile yet) or
// when the existing one is too far behind to be worth patching.
// -----------------------------------------------------------------------------

/**
 * From this quarter's calls on, a profile opens with a new first paragraph (owner, 24 Dec 2026). The old
 * one answered "why does this company exist?" and "Category Leader, Challenger or Commodity player?".
 * Profiles written before it get it with their first call from this quarter; no profile is redone for it.
 */
const NEW_OPENING_FROM = 'Q3 FY27';

/** What the first paragraph must be, for both the revise and the create prompt. */
const OPENING_RULES = `It is an introduction to the company for someone who has never heard of it: 4 or 5 plain sentences, 75 to 110 words, as one paragraph. It tells them:
  - What the company does and who it sells to, in everyday words; explain any product a newcomer would not know.
  - Where it is based (city, and state if the city is not well known), and where it makes things or operates if that says something. The city is usually in the letterhead below: take the company's own office, never the address of a stock exchange, a registrar or an investor-relations agency. If no source gives it, leave it out.
  - Its size: yearly sales with the year, and one physical measure if there is a telling one (plants, branches, beds, stores, tonnes).
  - Its market position: its rank or share, and who it is up against.
  - What is really behind that position, or why it has none: the one insight that makes the business make sense, such as why customers stay, what is hard to copy, or why anyone can undercut it. Be concrete and honest; an ordinary business is described as one.
  Work in the one thing that stands out most, with its number, near the start. Let the sentences run on from each other; it must not read like a form being filled in.
  Nothing about growth, margins, profits, the latest quarter, plans or what to watch: the rest of the profile covers those. No view on whether to buy.
  Use only facts from the sources; where they differ, the newest call wins. Copy each figure as a source gives it; do not work one out. Put what management said no more strongly than it did.
  Never write that the company "exists to" do something, never say what "problem it solves", and never label it a category leader, challenger or commodity player anywhere in the Executive Summary. No "definitive", "entrenched", "structural", "robust" or similar filler in this paragraph, and no bold.`;

const TEMP_DATA_DIR = path.join(process.cwd(), 'temp', 'investor-data');

/** Beyond this many quarters behind, patching is pointless — rewrite instead. */
const REWRITE_IF_BEHIND_BY = 4;

export type ProfileMode = 'revise' | 'create';

export interface ProfileUpdateResult {
    updated: boolean;
    mode?: ProfileMode;
    /** Why nothing happened, when updated === false. */
    reason?: string;
    chars?: number;
}

function safeKey(ticker: string) {
    return ticker.replace(/[^a-z0-9]/gi, '_').toLowerCase();
}

/**
 * Web context (investor presentation + news hits) for a company, cached on disk.
 * Re-searched when the cache predates the quarter being written, so the context
 * ages along with the profile instead of being frozen at first run.
 */
async function loadInvestorData(ticker: string, name: string, quarterName: string): Promise<any> {
    const jsonPath = path.join(TEMP_DATA_DIR, `${safeKey(ticker)}.json`);

    let cached: any = null;
    try {
        if (fs.existsSync(jsonPath)) cached = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
    } catch {
        cached = null;
    }

    if (cached && cached.quarter === quarterName) return cached;

    try {
        const [presResults, newsResults] = [
            await searchWeb(`${name} investor presentation`, 5),
            await searchWeb(`${name} business news`, 3)
        ];

        const investorData = {
            companyName: name,
            ticker,
            quarter: quarterName,
            scrapedAt: new Date().toISOString(),
            investorPresentations: presResults.map(r => ({ title: r.title, link: r.link, snippet: r.snippet })),
            recentNews: newsResults.map(r => ({ title: r.title, link: r.link, snippet: r.snippet }))
        };

        try {
            if (!fs.existsSync(TEMP_DATA_DIR)) fs.mkdirSync(TEMP_DATA_DIR, { recursive: true });
            fs.writeFileSync(jsonPath, JSON.stringify(investorData, null, 2));
        } catch (e: any) {
            console.warn(`[Profile] Could not cache investor data: ${e.message}`);
        }

        return investorData;
    } catch (e: any) {
        console.warn(`[Profile] Web search failed for ${name}: ${e.message}. Using cache/transcripts only.`);
        return cached || {};
    }
}

function analysisContext(a: any): string {
    if (!a) return 'No analyst write-up stored for this quarter.';
    const highlights = (() => {
        try {
            const parsed = JSON.parse(a.keyHighlights || '[]');
            return Array.isArray(parsed) ? parsed.join('\n- ') : '';
        } catch {
            return '';
        }
    })();

    return [
        a.investorBrief ? `INVESTOR BRIEF:\n${a.investorBrief}` : '',
        a.summary ? `SUMMARY:\n${a.summary}` : '',
        highlights ? `KEY HIGHLIGHTS:\n- ${highlights}` : '',
        a.guidanceText ? `GUIDANCE (${a.guidanceSentiment || 'neutral'}):\n${a.guidanceText}` : '',
        a.capexText ? `CAPEX:\n${a.capexText}` : '',
        a.deltaAnalysis ? `CHANGE VS PRIOR QUARTER:\n${a.deltaAnalysis}` : ''
    ].filter(Boolean).join('\n\n');
}

/** The business card's facts that the first paragraph needs. The card's own verdict is left out. */
function cardFactsFor(name: string): string | undefined {
    const p = businessFor(name)?.profile;
    if (!p) return undefined;
    return [
        `What it does: ${p.tagline}`,
        p.inShort?.[0],
        `Yearly sales: ${p.revenue}`,
        p.products?.length && `Products: ${p.products.map(x => `${x.name}: ${x.text}`).join(' ')}`,
        p.customers?.length && `Customers: ${p.customers.join(' ')}`,
        p.position && `Position: ${p.position}`,
        p.competitors?.length && `Rivals: ${p.competitors.map(c => `${c.name}: ${c.note}`).join(' ')}`,
        p.difficulty && `How hard it is to make (${p.difficulty.level}): ${p.difficulty.text}`,
        p.moat && `Strengths and weaknesses: ${p.moat}`,
    ].filter(Boolean).join('\n');
}

function buildRevisePrompt(opts: {
    name: string;
    quarterName: string;
    fromQuarter: string | null;
    existingProfile: string;
    analysisText: string;
    // Only when the quarter has no write-up. The write-up comes from this same call, so also
    // sending the transcript paid for a second full read of it (dropped Nov 2026 to save cost).
    transcriptText?: string;
    /** The whole call instead of the write-up (25 Dec 2026: far fewer mistakes than from the write-up). */
    fullCall?: string;
    /** 'write': replace the old-style first paragraph; 'keep': it is already the new kind; none: before NEW_OPENING_FROM. */
    opening?: 'write' | 'keep';
    cardFacts?: string;
}) {
    // Without a number Helium ran about 20% over each time, so profiles would have grown every quarter.
    const words = opts.existingProfile.split(/\s+/).length;
    const ceiling = words > 1300 ? words : Math.round(words * 1.05);
    return `
Role: You are a Senior Equity Research Analyst maintaining a living company profile for your Investment Committee.

Task: Update the existing Company Profile for **${opts.name}** to reflect the newly reported quarter **${opts.quarterName}**.
This is a REVISION of a document you already trust, not a rewrite.

RULES:
- Preserve the existing structure, section order, and headings EXACTLY as they are.
- Change only what this quarter genuinely changes: segment and geographic mix, capex, order book, guidance, execution track record, competitive position, risks, and the bull/bear thesis.
- Leave untouched any statement this quarter neither confirms nor contradicts. Do not re-word for the sake of re-wording.
- Where the quarter CONTRADICTS the existing profile, correct it and let the narrative carry the change (e.g. "after exiting the low-margin trading business in ${opts.quarterName}").
- Where the quarter CONFIRMS a thesis already stated, strengthen the evidence rather than repeating the claim.
- Update any stale figures (revenue mix, capacity, order book, guidance) to this quarter's numbers.
- No direct quotes — weave management commentary in naturally.
- Do NOT add a changelog, a "what changed" section, revision notes, or any meta commentary. Return the profile itself.
- LENGTH: the existing profile has ${words} words; yours must be about the same and never over ${ceiling}. For every new detail, cut or shorten one from last quarter that it supersedes.${opts.fullCall ? '' : ' Do not add a detail just because the write-up has it.'}
${opts.opening === 'write' ? `
THE FIRST PARAGRAPH (the one exception to the rules above):
- Throw away the first paragraph of the Executive Summary and write a new one. ${OPENING_RULES}
- The rest of the Executive Summary stays, as its second paragraph, updated for the quarter as usual. Take out of it only what the new first paragraph already says, and any category leader / challenger / commodity player label. If the summary was a single paragraph, put what is still worth keeping from it, and is not in the new paragraph, into a short second one.
` : opts.opening === 'keep' ? `
THE FIRST PARAGRAPH of the Executive Summary: change it only where a fact in it is out of date. ${OPENING_RULES}
` : ''}
EXISTING PROFILE${opts.fromQuarter ? ` (last updated for ${opts.fromQuarter})` : ''}:
${opts.existingProfile}

--- NEW QUARTER: ${opts.quarterName} ---

${opts.fullCall ? `FULL TRANSCRIPT OF THE RESULTS CALL (the only source for the new quarter):
${opts.fullCall}

END OF TRANSCRIPT` : `ANALYST WRITE-UP FOR THIS QUARTER:
${opts.analysisText}`}

${opts.transcriptText ? `EARNINGS CALL TRANSCRIPT FOR THIS QUARTER:\n${opts.transcriptText.slice(0, 25000)}\n` : ''}${opts.cardFacts ? `\nCHECKED FACTS ABOUT THE BUSINESS (for the first paragraph only):\n${opts.cardFacts}\n` : ''}
OUTPUT FORMAT (Markdown):
Return ONLY the complete updated Markdown profile. Start with: # ${opts.name}
`;
}

const wordCount = (s: string) => s.trim().split(/\s+/).length;
const headings = (s: string) => (s.match(/^#+ .*$/gm) || []).map(h => h.replace(/[\dQHFY]*\d[\dFY]*/g, '').replace(/\s+/g, ' ').trim()).join('|'); // a quarter or year in a heading may change

/** Added to the revise prompt for Claude, which in the 24 Dec 2026 test ran 10–18% over and cut paragraphs into bullets. */
export function claudeProfileNote(existing: string, newOpening = false): string {
    const words = wordCount(existing), bullets = (existing.match(/^\s*[-*] /gm) || []).length;
    // Asked for a little less, as answers come out longer than asked.
    return `
BEFORE YOU ANSWER, these two rules matter most:
- Length: aim for ${Math.round(Math.min(words, 1300) * 0.92)} words. Each paragraph, bullet and table cell stays about as long as it is now. When you add a figure, take out the one it replaces. Leave out details that a reader deciding on the company would not miss.
- Form: keep paragraphs as paragraphs, and bullets as bullets (about ${bullets} in all). Do not split a paragraph into bullets, add bold labels or start new sub-lists. Copy sentences the quarter does not change word for word.${newOpening ? '\n- The first paragraph of the Executive Summary is the exception to both: write it new, as set out above.' : ''}
`;
}

/** The first paragraph of the Executive Summary. */
export const openingOf = (profile: string) => (profile.split(/^## .*$/m)[1] || '').trim().split(/\n\s*\n/)[0].trim();

/** What is wrong with a revised profile, in words, or '' when it can be saved. `prompt` is given when the first paragraph is the new kind: its figures must be there. */
export function profileProblem(existing: string, revised: string, prompt?: string): string {
    if (prompt) {
        const opening = openingOf(revised), n = wordCount(opening);
        if (/\bexists to\b|category (leader|creator)|commodity player/i.test(opening)) return 'kept the old kind of first paragraph';
        if (n < 45 || n > 145) return `had a first paragraph of ${n} words`;
        const given = numbersIn(prompt); // a source's figure may be rounded
        const stray = numbersIn(opening).filter(x => !given.some(g => g === x || Number(g.toFixed(String(x).split('.')[1]?.length || 0)) === x));
        if (stray.length) return `had figures in its first paragraph that no source gives (${stray.join(', ')})`;
    }
    const was = wordCount(existing), now = wordCount(revised);
    if (headings(existing) !== headings(revised)) return 'changed the headings';
    if (now > Math.max(1200, was * 1.2)) return `was too long (${now} words against ${was})`;
    if (now < was * 0.7) return `was too short (${now} words against ${was})`;
    return '';
}

function buildCreatePrompt(opts: {
    name: string;
    quarterName: string;
    investorContext: string;
    transcriptContext: string;
    cardFacts?: string;
}) {
    const today = new Date().toLocaleDateString();
    return `
    Role: You are a Senior Equity Research Analyst at a top-tier hedge fund presenting a company overview to the Investment Committee.

    Task: Write a penetrating, board-ready "Company Profile" for **${opts.name}**.

    CONTEXT:
    - TODAY'S DATE: ${today}
    - LATEST TRANSCRIPT: ${opts.quarterName}

    CRITICAL INSTRUCTIONS:
    - Trust the chronology of the **Transcripts** (${opts.quarterName}) over the Investor Presentation if they conflict.
    - If the Presentation data is from an earlier year, treat it as **Historical Context**, not current strategy.
    - **SEAMLESSLY INTEGRATE transcript insights**: Do NOT use direct quotes. Weave management commentary naturally into the narrative.

    SOURCES:
    1. **Investor Data** (from PDF, News Articles, and Company Website):
    ${opts.investorContext}

    2. **Conference Call Transcripts** (Tone, Strategy, Management Commentary):
    ${opts.transcriptContext}
${opts.cardFacts ? `\n    3. **Checked facts about the business** (for the first paragraph):\n    ${opts.cardFacts}\n` : ''}
    STRUCTURE (Follow this exactly):

    ## Executive Summary
    Two paragraphs.
    - The first: ${OPENING_RULES}
    - The second, 60 to 100 words: how the business is changing and what is behind it (new products or markets, capacity, costs, management's plans), without repeating the first.

    ## The Business Model

    ### Revenue Drivers
    - **What do they sell?** Be specific (e.g., "Complex injectable vials" not "pharmaceuticals").
    - **Who pays them?** (e.g., "US Hospital GPOs", "Indian Distributors", "Direct-to-Consumer via Amazon").
    - **How do they make money?** Is it long-term contracts, spot sales, subscription, or project-based?

    ### Segment & Geographic Mix
    - Include a table breaking down revenue by segment and geography.
    - Commentary on which segments are growing vs declining.

    ### Competitive Moat (or Lack Thereof)
    - **Is the moat Durable or Fleeting?**
    - **Evidence:** High switching costs? Network effects? Regulatory capture? Low-cost scale?
    - **The Bear Case:** Why might the moat crumble? (e.g., "Dependency on one client", "China dumping pricing").

    ## Growth Vectors
    - **Where is the next $100M coming from?** (e.g., "Expansion into CDMO", "New capex coming online in Q4").
    - **Management Execution:** Are they walking the talk? (Cite transcript tone vs. actions).

    ## Key Risks & Governance
    - **Forensic Red Flags:** High related party transactions? Auditor resignations? Frequent CFO changes?
    - **Business Risks:** Client concentration? Single-product dependency? Currency risk?
    - **What could derail the thesis?** (Regulatory, Raw Material prices, Geopolitics).

    ## Investment Thesis
    - **The Bull Case:** Why own this now? (Valuation gap, cyclical upturn, structural shift).
    - **The Bear Case:** Why stay away?

    OUTPUT FORMAT (Markdown):
    Return ONLY the Markdown content. Start with: # ${opts.name}
    `;
}

/**
 * Brings a company's profile up to date with `quarterName`.
 *
 * Idempotent: a company already stamped with this quarter is skipped unless
 * `force` is set, so an interrupted batch can simply be re-run.
 */
export async function updateCompanyProfile(
    companyId: string,
    quarterName: string,
    opts: { force?: boolean } = {}
): Promise<ProfileUpdateResult> {
    const built = await buildProfilePrompt(companyId, quarterName, opts);
    if ('reason' in built) return { updated: false, reason: built.reason };

    const result = await geminiProfile.generateContent(built.prompt);
    const markdown = (result.response.text() || '').trim();
    const chars = await saveProfile(companyId, quarterName, markdown);
    return { updated: true, mode: built.mode, chars };
}

/**
 * The prompt a profile refresh would send (revise or create), or why there is nothing to do.
 * Shared with scripts/claude-analysis.ts, which has Claude write the profile instead of Gemini.
 */
export async function buildProfilePrompt(
    companyId: string,
    quarterName: string,
    opts: { force?: boolean; newOpening?: boolean; fullCall?: boolean } = {} // newOpening: try the new first paragraph on an earlier quarter; fullCall: from the whole transcript, not the write-up
): Promise<{ prompt: string; mode: ProfileMode; newOpening: boolean } | { reason: string }> {
    const company = await prisma.company.findUnique({
        where: { id: companyId },
        select: { id: true, name: true, ticker: true, businessProfile: true, profileQuarter: true }
    });

    if (!company) return { reason: 'company not found' };

    if (!opts.force && company.profileQuarter === quarterName) {
        return { reason: `already current for ${quarterName}` };
    }

    // Newest-first, by quarter — NOT by createdAt, which reorders whenever an
    // older PDF happens to be downloaded later.
    // General slots (investor meets, analyst days) are excluded: a profile is
    // stamped with a quarter and written from that quarter's earnings call, and
    // letting a General row into this window would push a real quarter out of it.
    const transcripts = await prisma.transcript.findMany({
        where: { companyId, quarter: { q: { not: GENERAL_Q } } },
        include: { quarter: true },
        orderBy: [{ quarter: { year: 'desc' } }, { quarter: { q: 'desc' } }],
        take: 2
    });

    const target = transcripts.find(t => t.quarter.name === quarterName);
    if (!target?.rawText) {
        return { reason: `no transcript text for ${quarterName}` };
    }

    const existing = (company.businessProfile || '').trim();
    const hasUsableProfile = existing.length > 200;

    // How far behind the existing profile is. Unknown (null profileQuarter) is
    // NOT treated as hopelessly stale — every profile written before this field
    // existed is unstamped, and those are good documents worth revising rather
    // than rebuilding from scratch.
    const behindBy = company.profileQuarter
        ? quarterScore(quarterName) - quarterScore(company.profileQuarter)
        : 0;

    const mode: ProfileMode =
        hasUsableProfile && behindBy <= REWRITE_IF_BEHIND_BY ? 'revise' : 'create';

    const from = quarterScore(NEW_OPENING_FROM);
    const opening = opts.newOpening ? 'write' as const
        : quarterScore(quarterName) < from ? undefined
            : company.profileQuarter && quarterScore(company.profileQuarter) >= from ? 'keep' as const : 'write' as const;
    const cardFacts = cardFactsFor(company.name.trim());
    // The top of the filed call: its letterhead has the company's address.
    const letterhead = `Top of the filed call, for the company's address only: ${target.rawText.slice(0, 2500).replace(/\s+/g, ' ')}`;

    let prompt: string;
    if (mode === 'revise') {
        const analysis = await prisma.analysis.findFirst({
            where: { companyId, quarter: { name: quarterName } }
        });
        prompt = buildRevisePrompt({
            name: company.name.trim(),
            quarterName,
            fromQuarter: company.profileQuarter,
            existingProfile: existing,
            analysisText: analysisContext(analysis),
            opening,
            cardFacts: opening && [cardFacts, letterhead].filter(Boolean).join('\n'),
            transcriptText: opts.fullCall || analysis?.investorBrief ? undefined : target.rawText,
            fullCall: opts.fullCall ? target.rawText.slice(0, 170000) : undefined
        });
    } else {
        const investorData = await loadInvestorData(company.ticker, company.name.trim(), quarterName);
        const transcriptContext = transcripts
            .map(t => `--- TRANSCRIPT (${t.quarter.name}) ---\n${t.rawText?.slice(0, opts.fullCall && t === target ? 170000 : 20000)}...`)
            .join('\n\n');
        prompt = buildCreatePrompt({
            name: company.name.trim(),
            quarterName,
            investorContext: JSON.stringify(investorData, null, 2),
            transcriptContext,
            cardFacts: [cardFacts, letterhead].filter(Boolean).join('\n')
        });
    }

    return { prompt, mode, newOpening: mode === 'create' || !!opening };
}

/** Stores a written profile, stamped with its quarter. Returns its length. */
export async function saveProfile(companyId: string, quarterName: string, markdown: string): Promise<number> {
    markdown = markdown.trim();
    // A truncated or empty response must never replace a good profile.
    if (markdown.length < 500) {
        throw new Error(`profile response too short (${markdown.length} chars) — keeping existing profile`);
    }

    // Once in the Dec 2026 tests Helium wrote its workings into the answer, at three times the length.
    const old = (await prisma.company.findUnique({ where: { id: companyId }, select: { businessProfile: true } }))?.businessProfile?.trim() || '';
    const count = (s: string) => s.split(/\s+/).length;
    if (old.length > 200 && count(markdown) > Math.max(1500, count(old) * 1.5)) {
        throw new Error(`profile response too long (${count(markdown)} words against ${count(old)}) — keeping existing profile`);
    }

    await prisma.company.update({
        where: { id: companyId },
        data: {
            businessProfile: markdown,
            profileQuarter: quarterName,
            profileUpdatedAt: new Date()
        }
    });

    return markdown.length;
}
