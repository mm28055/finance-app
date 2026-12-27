/**
 * Keeps one entry per night of who did the night job's work: how many answers Claude gave in each step,
 * how many Gemini gave in its place, how many tries at Claude failed, and why. Last but one step of the
 * 8pm job, and of the Sunday review (weekly-review.yml), which adds an entry of its own. The lines come from lib/claude-cli.ts, which writes them where CLAUDE_LOG points.
 *
 *   npx tsx scripts/claude-nights.ts           (adds tonight to lib/claude-nights.json)
 *   npx tsx scripts/claude-nights.ts --show    (prints the last nights)
 *   npx tsx scripts/claude-nights.ts --resume-at   (when the 5-hour limit met tonight resets; nothing if it was not met)
 *
 * Each entry also says how much of the plan the run used (25 Dec 2026, the owner asked), in points of the 5-hour
 * and the weekly limit, read from Claude's own figure after each answer. Anything else done on the plan in those
 * hours is in it too, and the first answer is not. `share` is a step's part of the run's Claude work, in percent.
 *
 * `model` is which Claude answered: opus or sonnet (25 Dec 2026).
 * "paused" says that a step stopped because the weekly limit was 95% used (weekPause in lib/claude-cli.ts); its work waits for the reset.
 * "held" counts questions left for the catch-up run, which writes an entry of its own (CATCH_UP=1).
 */
import fs from 'fs';
import path from 'path';
import type { Use } from '../lib/claude-cli';

interface Step { claude: number; gemini: number; failed: number; model?: string; held?: number; paused?: number; share?: number; why?: string[] }
/** Percent of the limit used by the run, and how full it stood at the end. */
interface Used { used: number; at: number }
interface Night { ended: string; ok: boolean; catchUp?: boolean; plan?: { fiveHour?: Used; week?: Used }; steps: Record<string, Step> }

const FILE = path.join(process.cwd(), 'lib', 'claude-nights.json'), KEEP = 150;
const NAMES: Record<string, string> = {
    'sync-filings': 'Filings', 'sync-market-news': 'News and share moves', 'sync-events': 'Dates', 'sync-results': 'Results first view',
    'judge-checkpoints': 'What we were watching', 'sync-call-reads': 'AGMs and special calls', 'refresh-cards --news': 'Cards from filings and news',
    'refresh-cards': 'Cards from calls', redraw: 'Capacity pictures', 'refresh-profiles': 'Profiles', 'write-special-calls': 'AGM and special call write-ups', 'weekly-review': 'Sunday review', 'refresh-themes': 'Themes',
};

const log = process.env.CLAUDE_LOG;
const lines: ({ job: string; by: 'claude' | 'gemini' | 'failed' | 'held' | 'paused'; why?: string; resets?: string; reads?: Use[] } & Use)[] = [];
for (const line of log && fs.existsSync(log) ? fs.readFileSync(log, 'utf8').split('\n').filter(Boolean) : []) try { lines.push(JSON.parse(line)); } catch { /* a cut-off line */ }

/** Points of a limit used over the run. Answers come in out of order and the limit may reset midway, so each window counts by its fullest. */
function used(key: 'five' | 'week'): Used | undefined {
    // The Sunday review is one long answer with many readings (`reads`); every other line has one.
    const seen = lines.flatMap(l => l.reads || [l]).flatMap(l => l[key] ? [l[key]] : []);
    if (!seen.length) return undefined;
    // Two readings of one window can differ by a few seconds in their reset time.
    const full = new Map<number, number>();
    for (const [u, resets] of seen) { const w = Math.round(resets / 600); full.set(w, Math.max(full.get(w) || 0, u)); }
    const first = Math.min(...full.keys()), start = Math.min(...seen.filter(([, r]) => Math.round(r / 600) === first).map(([u]) => u));
    const pct = (x: number) => Math.round(x * 100);
    return { used: pct([...full.values()].reduce((a, b) => a + b, 0) - start), at: pct(full.get(Math.max(...full.keys()))!) };
}

const nights: Night[] = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : [];
if (process.argv.includes('--resume-at')) {
    console.log(lines.map(l => l.resets || '').sort().pop() || '');
} else if (process.argv.includes('--show')) {
    for (const n of nights.slice(-10)) {
        console.log(`${n.ended}${n.catchUp ? ' (catch-up run)' : ''} ${n.ok ? 'all by Claude' : 'some tries failed or went to Gemini'}`);
        const p = n.plan, say = (name: string, u?: Used) => u ? `${name} ${u.used} points used, ${u.at}% full at the end` : '';
        if (p) console.log(`   Plan: ${[say('5-hour limit', p.fiveHour), say('weekly limit', p.week)].filter(Boolean).join('; ')}`);
        for (const [s, v] of Object.entries(n.steps)) console.log(`   ${s}: Claude${v.model ? ` (${v.model})` : ''} ${v.claude}${v.share !== undefined ? ` (${v.share}% of the work)` : ''}, Gemini ${v.gemini}, failed tries ${v.failed}${v.held ? `, left for the catch-up run ${v.held}` : ''}${v.paused ? ', paused for the week' : ''}${v.why ? ` (${v.why.join(' | ')})` : ''}`);
    }
} else {
    const steps: Record<string, Step> = {};
    for (const x of lines) {
        const s = (steps[NAMES[x.job] || x.job] ??= { claude: 0, gemini: 0, failed: 0 });
        s[x.by] = (s[x.by] || 0) + 1;
        const m = x.model?.match(/opus|sonnet/)?.[0];
        if (m && !s.model?.includes(m)) s.model = s.model ? `${s.model} and ${m}` : m;
        if (x.why && !s.why?.includes(x.why) && (s.why?.length || 0) < 4) s.why = [...(s.why || []), x.why];
    }
    const cost = (xs: typeof lines) => xs.reduce((a, x) => a + (x.cost || 0), 0), total = cost(lines);
    if (total) for (const [name, s] of Object.entries(steps)) s.share = Math.round(cost(lines.filter(x => (NAMES[x.job] || x.job) === name)) / total * 100);
    const fiveHour = used('five'), week = used('week');
    // India time, the end of the run.
    const ended = new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 16).replace('T', ' ');
    const night: Night = { ended, ...(process.env.CATCH_UP ? { catchUp: true } : {}), ok: Object.keys(steps).length > 0 && Object.values(steps).every(s => !s.gemini && !s.failed), ...(fiveHour || week ? { plan: { ...(fiveHour ? { fiveHour } : {}), ...(week ? { week } : {}) } } : {}), steps };
    fs.writeFileSync(FILE, JSON.stringify([...nights, night].slice(-KEEP), null, 1) + '\n');
    console.log(JSON.stringify(night, null, 1));
}
