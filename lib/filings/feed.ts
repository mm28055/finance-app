// The cross-company Filings list, as both the Filings page and the slide-in panel show it: every
// material filing, and (in their own tab) the market and policy events and price moves, each with
// whether the company is in the portfolio. Server-only.
import { getAllFilings } from './server';
import { getAllNews } from '../news/server';
import { prisma } from '../prisma';
import store from '../results/results.json';
import type { ResultsStore } from '../results/types';
import { generalDocLabel } from '../doc-label';
import readsStore from '../calls-read/reads.json';
import type { CallReadsStore } from '../calls-read/types';
import { getAllEvents } from '../events/server';
import checkpointsStore from '../checkpoints/checkpoints.json';

/** The "Top Takeaways" of a call analysis (up to four; most analyses list three to five), as plain one-liners. */
function takeaways(summary: string | null, n = 4): string[] {
    if (!summary) return [];
    // The points listed under "Top Takeaways", bold heading or not; failing that, any list points.
    const raw = summary.split('\n');
    const all = raw.map(l => l.trim());
    const indent = (i: number) => raw[i].length - raw[i].trimStart().length;
    const start = all.findIndex(l => /top takeaways/i.test(l));
    // A list point: "- ...", "* ...", "• ..." or "1. ...".
    const MARK = /^([-*•]|\d{1,2}[.)])\s+/;
    const bullet = (l: string) => MARK.test(l) && !/top takeaways/i.test(l) && l.replace(MARK, '').replace(/\*\*/g, '').trim().length > 25;
    // The list ends at the next part of the verdict block ("The Narrative", "Analyst Verdict"...), a heading,
    // or a point less indented than the takeaways themselves.
    const NEXT = /^([-*•]\s+)?\*\*(the narrative|the reality check|analyst verdict|key risks?|bottom line)/i;
    let lines: string[] = [];
    if (start >= 0) {
        // Written as one paragraph after the label: its sentences are the takeaways.
        const inline = all[start].replace(/^.*top takeaways\**\s*:?\**\s*/i, '').trim();
        if (inline.length > 40) lines = inline.split(/(?<=[.!?])\s+(?=[A-Z₹"])/).filter(s => s.length > 25).map(s => `- ${s}`);
        else {
            let level = -1;
            for (let i = start + 1; i < all.length; i++) {
                const l = all[i];
                if (/^#/.test(l) || NEXT.test(l) || (level >= 0 && bullet(l) && indent(i) < level)) break;
                if (bullet(l)) { if (level < 0) level = indent(i); lines.push(l); }
            }
        }
    }
    if (!lines.length) lines = all.filter(bullet);
    return lines.slice(0, n).map(l => {
        const t = l.replace(MARK, '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
        return t.length > 220 ? `${t.slice(0, 217).replace(/\s+\S*$/, '')}…` : t;
    });
}

/** The lists the Filings panel and page load, one per tab. */
export const FEED_PARTS = ['filings', 'news', 'results', 'calls', 'portfolio'] as const;
export type FeedPart = (typeof FEED_PARTS)[number];

/**
 * One tab's list, so opening Filings never waits for the others. 'portfolio' is the holdings' share
 * of every list, with six months of their calls.
 * `shown`: leaves out companies it returns false for (the hidden ones, lib/hidden).
 */
export async function filingsFeed(part: FeedPart, shownFilter: Promise<(company: string) => boolean>) {
    const [shown, held] = await Promise.all([
        shownFilter,
        prisma.company.findMany({ where: { inPortfolio: true }, select: { name: true, sector: true } }),
    ]);
    const portfolio = new Set(held.map(c => c.name));
    const { to, filings } = getAllFilings();
    const rows = <T extends { company: string }>(list: T[]) => list
        .filter(r => (part === 'portfolio' ? portfolio.has(r.company) : shown(r.company)))
        .map(r => ({ ...r, inPortfolio: portfolio.has(r.company) }));
    if (part === 'filings') return { to, filings: rows(filings) };
    if (part === 'news') return { to, news: rows(newsRows()) };
    if (part === 'results') return { to, results: rows(resultRows()) };
    if (part === 'calls') return { to, calls: rows(await callRows(false)) };
    return { to, filings: rows(filings), news: rows(newsRows()), results: rows(resultRows()), calls: rows(await callRows(true)), holdings: holdingRows(held) };
}

function newsRows() {
    return getAllNews().map(n => ({
        company: n.company, sector: n.sector, date: n.date, tone: n.tone, headline: n.headline, summary: n.summary,
        category: n.kind === 'move' ? 'Price move' : n.kind === 'holder' ? 'Large holder' : 'Market and policy',
        url: n.url || '', source: n.source, impact: (n.dot ? 'high' : 'normal') as 'high' | 'normal',
    }));
}

/** Results read the night they came out (lib/results), newest first. The result's own call note is passed as `callNote`. */
function resultRows() {
    return (store as unknown as ResultsStore).results.map(({ call: callNote, ...r }) => ({ ...r, callNote }));
}

/**
 * Earnings calls, AGMs and special calls: the last two months for the Calls tab; six months for
 * holdings (the My portfolio tab's longer views).
 */
async function callRows(holdingsOnly: boolean) {
    const since = new Date(Date.now() - (holdingsOnly ? 185 : 62) * 86400000);
    const ts = await prisma.transcript.findMany({
        where: { company: { isVisible: true, ...(holdingsOnly ? { inPortfolio: true } : {}) }, OR: [{ sourceEventDate: { gte: since } }, { sourceEventDate: null, createdAt: { gte: since } }] },
        select: { companyId: true, quarterId: true, sourceEventDate: true, createdAt: true, fileUrl: true, filePath: true, company: { select: { name: true, sector: true } }, quarter: { select: { name: true, q: true } } },
    });
    // Two IN lists instead of one OR per call (much faster); unmatched pairs are dropped by the key below.
    // Without the long texts, which are then read only for the calls listed: they are most of the wait.
    const wanted = new Map(ts.map(t => [`${t.companyId}|${t.quarterId}`, t]));
    const found = (await prisma.analysis.findMany({
        where: { companyId: { in: [...new Set(ts.map(t => t.companyId))] }, quarterId: { in: [...new Set(ts.map(t => t.quarterId))] } },
        select: { id: true, companyId: true, quarterId: true, investibilityScore: true, guidanceGrowthMin: true, guidanceGrowthMax: true, guidanceFy: true, guidanceBasis: true },
    })).filter(a => wanted.has(`${a.companyId}|${a.quarterId}`));
    const briefs = new Map((await prisma.analysis.findMany({ where: { id: { in: found.map(a => a.id) } }, select: { id: true, investorBrief: true } })).map(a => [a.id, a.investorBrief]));
    // The full analysis only where it is used: no brief to take the points from, or an AGM or special call (for its label).
    const needSummary = found.filter(a => (briefs.get(a.id) ?? '').trim().length <= 20 || wanted.get(`${a.companyId}|${a.quarterId}`)?.quarter.q === 'GEN').map(a => a.id);
    const summaries = new Map(needSummary.length ? (await prisma.analysis.findMany({ where: { id: { in: needSummary } }, select: { id: true, summary: true } })).map(a => [a.id, a.summary]) : []);
    const byKey = new Map(found.map(a => [`${a.companyId}|${a.quarterId}`, { ...a, investorBrief: briefs.get(a.id) ?? null, summary: summaries.get(a.id) ?? null }]));
    return ts.flatMap(t => {
        const a = byKey.get(`${t.companyId}|${t.quarterId}`);
        // An AGM or special call is read the night it is filed, before its analysis is in, so it shows on its read alone.
        const read = t.quarter.q === 'GEN' ? (readsStore as unknown as CallReadsStore).reads[`${t.company.name}|${t.quarter.name}`] ?? null : null;
        if (!a && !read) return [];
        const g = a?.guidanceBasis && a.guidanceBasis !== 'NONE' && (a.guidanceGrowthMin !== null || a.guidanceGrowthMax !== null)
            ? { min: a.guidanceGrowthMin !== null ? Number(a.guidanceGrowthMin) : null, max: a.guidanceGrowthMax !== null ? Number(a.guidanceGrowthMax) : null, fy: a.guidanceFy || undefined }
            : null;
        return [{
            company: t.company.name, sector: t.company.sector, general: t.quarter.q === 'GEN',
            // "General 17 Sep 2026" reads as "Special call · 17 Sep 2026", as on the company card.
            quarter: t.quarter.q === 'GEN' ? generalDocLabel(t.quarter.name, a?.summary) : t.quarter.name,
            date: (t.sourceEventDate || t.createdAt).toISOString().slice(0, 10),
            // Results calls carry Gemini's score; AGMs and special calls a three-way read instead (lib/calls-read).
            score: t.quarter.q === 'GEN' ? null : a?.investibilityScore ?? null,
            read,
            // The transcript: the exchange filing when the call came from it, else our stored PDF copy.
            source: t.filePath && /nseindia\.com|bseindia\.com/.test(t.filePath)
                ? { url: t.filePath, label: /bseindia/.test(t.filePath) ? 'BSE filing' : 'NSE filing' }
                : t.fileUrl && /^https?:/.test(t.fileUrl) ? { url: t.fileUrl, label: 'Transcript PDF' } : null,
            guidance: g, points: takeaways(a?.investorBrief && a.investorBrief.trim().length > 20 ? a.investorBrief : a?.summary ?? null),
        }];
    }).sort((x, y) => y.date.localeCompare(x.date) || x.company.localeCompare(y.company));
}

/**
 * The portfolio tab: per holding, its dates in the next 30 days and its expectations (the ones due
 * next, and any marked met or missed in the last 90 days).
 */
function holdingRows(held: { name: string; sector: string }[]) {
    const today = new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10);
    const in30 = new Date(Date.now() + (5.5 + 30 * 24) * 3600000).toISOString().slice(0, 10);
    const ago90 = new Date(Date.now() - 90 * 86400000).toISOString().slice(0, 10);
    const events = getAllEvents().events;
    type Cp = { company: string; text: string; due: string; status: string; actual?: string; resolvedOn?: string; silentOn?: string };
    const cps = (checkpointsStore as unknown as { checkpoints: Cp[] }).checkpoints;
    const quarterKey = (q: string) => { const m = q.match(/^([QH])([1-4]) FY(\d{2})$/); return m ? Number(m[3]) * 10 + Number(m[2]) * (m[1] === 'H' ? 2 : 1) : 999; };
    return held.map(c => {
        // Ones the due quarter's call left unanswered would otherwise crowd out what comes next.
        const pending = cps.filter(x => x.company === c.name && x.status === 'pending' && !x.silentOn);
        const next = pending.length ? Math.min(...pending.map(x => quarterKey(x.due))) : null;
        return {
            company: c.name, sector: c.sector,
            upcoming: events.filter(e => e.company === c.name && e.date >= today && e.date <= in30).map(e => ({ kind: e.kind, date: e.date, time: e.time })),
            watching: pending.filter(x => quarterKey(x.due) === next).slice(0, 6).map(x => ({ text: x.text, due: x.due })),
            settled: cps.filter(x => x.company === c.name && x.status !== 'pending' && (x.resolvedOn || '') >= ago90)
                .map(x => ({ text: x.text, status: x.status, actual: x.actual, on: x.resolvedOn })),
        };
    });
}
