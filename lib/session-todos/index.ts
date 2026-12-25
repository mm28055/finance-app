// "Needs a session": the dashboard chip. Since 23 Dec 2026 (owner's request) it shows only
// warnings when a scheduled job has not run. The hand-kept to-do list in todos.json (added and
// cleared by Claude and the weekly review) is no longer shown on the site: Claude reads it at
// the start of each session and raises the open items there. (The per-sector
// "time for the season refresh" items were dropped on 20 Nov 2026: the sector page is
// charts only now, so there is no write-up to refresh.)
import { prisma } from '../prisma';
import store from './todos.json';
import filingsStore from '../filings/filings.json';
import newsStore from '../news/news.json';
import nights from '../claude-nights.json';
import themesRead from '../themes/read.json';
import chartFigures from '../sector-overviews/live-metrics.json';

export interface SessionTodo { id: string; text: string; addedOn?: string; notBefore?: string }

const IST = 5.5 * 3600000;
const HOUR = 3600000;
const fmt = (t: number) => new Date(t + IST).toISOString().slice(0, 16).replace('T', ' ') + ' IST';

/**
 * The most recent scheduled start (IST hour on one of `days`, 0 = Sunday) whose grace period has
 * passed, as a UTC timestamp. GitHub starts scheduled jobs late (often 2–6 hours), hence the grace.
 */
function lastDue(days: number[], hourIst: number, graceHours: number, now = Date.now()): number | null {
    const istNow = new Date(now + IST);
    for (let back = 0; back < 10; back++) {
        const d = new Date(Date.UTC(istNow.getUTCFullYear(), istNow.getUTCMonth(), istNow.getUTCDate() - back));
        if (!days.includes(d.getUTCDay())) continue;
        const start = d.getTime() + hourIst * HOUR - IST;
        if (start + graceHours * HOUR <= now) return start;
    }
    return null;
}

/** Warnings when a scheduled job has not run: the evening price job, the filings job, the reviews. */
async function jobHealth(): Promise<SessionTodo[]> {
    const out: SessionTodo[] = [];
    try {
        const due = lastDue([1, 2, 3, 4, 5], 18, 10);
        const last = await prisma.company.aggregate({ _max: { lastFinanceSync: true } });
        const ran = last._max.lastFinanceSync?.getTime() ?? 0;
        if (due && ran < due) out.push({ id: 'health-finance', text: `⚠ The 6pm price job has not run since ${ran ? fmt(ran) : 'ever'}: prices, flags and checkpoints are out of date. Check "Daily Finance Sync" on GitHub Actions (or run it by hand).` });
    } catch (e) { console.error('Price-job check failed', e); }

    const dueFilings = lastDue([1, 2, 3, 4, 5, 6], 20, 10);
    const filed = Date.parse((filingsStore as { updated?: string }).updated || '') || 0;
    if (dueFilings && filed < dueFilings) out.push({ id: 'health-filings', text: `⚠ The 8pm filings job has not saved since ${filed ? fmt(filed) : 'ever'}: new filings and call transcripts are not coming in. Check "Daily Filings Digest" on GitHub Actions.` });

    // Market news and "why it moved" run inside the filings job (first run 1 Oct 2026).
    const newsRan = Date.parse((newsStore as { updated?: string }).updated || '') || 0;
    if (dueFilings && dueFilings >= Date.parse('2026-10-01T14:30:00Z') && newsRan < dueFilings) out.push({ id: 'health-news', text: `⚠ The evening news check has not saved since ${newsRan ? fmt(newsRan) : 'ever'}: price moves and market or policy news are not coming in. Check the "Market news" step of "Daily Filings Digest" on GitHub Actions.` });

    // The sector charts' figures: read from Screener after the 7am job, every day.
    const charts = chartFigures as unknown as { updated?: string; problem?: string };
    const chartsRan = Date.parse(charts.updated || '') || 0;
    const dueCharts = lastDue([0, 1, 2, 3, 4, 5, 6], 7, 15);
    if (charts.problem) out.push({ id: 'health-charts', text: `⚠ The sector charts job ${charts.problem}. The charts keep their last good figures. Check "Sector Charts" on GitHub Actions.` });
    else if (dueCharts && chartsRan < dueCharts) out.push({ id: 'health-charts', text: `⚠ The sector charts job has not saved since ${chartsRan ? fmt(chartsRan) : 'ever'}: the charts are not picking up new results. Check "Sector Charts" on GitHub Actions.` });

    // The review runs early on Sunday (GitHub Actions, first run 27 Dec 2026) and always leaves an entry in the record.
    const dueReview = lastDue([0], 2, 15);
    if (dueReview && dueReview >= Date.parse('2026-12-26T18:30:00Z')) {
        const reviewDay = new Date(dueReview + IST).toISOString().slice(0, 10);
        const run = (nights as unknown as { ended: string; steps: Record<string, { failed: number }> }[]).filter(n => n.steps['Sunday review'] && n.ended >= reviewDay).pop();
        if (!run || run.steps['Sunday review'].failed) out.push({ id: 'health-review', text: `⚠ The Sunday note review (${reviewDay}) ${run ? 'stopped before it finished' : 'has not run'}. Check "Weekly Note Review" on GitHub Actions.` });
    }

    // The themes are refreshed on the nights these ranges give (refresh-themes.yml: month, first and last day), from Feb 2027.
    const y = new Date(Date.now() + IST).getUTCFullYear();
    const ended = [y - 1, y].flatMap(yr => [[2, 26, 28], [6, 14, 16], [8, 29, 31], [11, 28, 30]].map(([m, a, b]) => ({ from: Date.UTC(yr, m - 1, a), to: Date.UTC(yr, m - 1, b) })))
        .filter(w => w.from >= Date.UTC(2027, 0, 1) && w.to + (21 + 15) * HOUR - IST <= Date.now()).pop();
    const themes = themesRead as { lastRun: string; left: number };
    if (ended && (themes.lastRun < new Date(ended.from).toISOString().slice(0, 10) || themes.left)) out.push({ id: 'health-themes', text: `⚠ The Themes lists ${themes.left ? `are only partly refreshed (${themes.left} companies left)` : 'were not refreshed after the results season'}. Check "Refresh Themes" on GitHub Actions.` });
    return out;
}

/** What the dashboard chip shows: broken or late scheduled jobs only. */
export async function sessionTodos(): Promise<SessionTodo[]> {
    return jobHealth();
}

/** The to-do list for Claude's next session (todos.json), due today or earlier. Not shown on the site. */
export function sessionWork(): SessionTodo[] {
    const today = new Date().toISOString().slice(0, 10);
    return (store as { items: SessionTodo[] }).items.filter(t => !t.notBefore || t.notBefore <= today);
}
