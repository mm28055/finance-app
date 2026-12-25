/**
 * Keeps one entry per night of who did the night job's work: how many answers Claude gave in each step,
 * how many Gemini gave in its place, how many tries at Claude failed, and why. Last but one step of the
 * 8pm job, and of the Sunday review (weekly-review.yml), which adds an entry of its own. The lines come from lib/claude-cli.ts, which writes them where CLAUDE_LOG points.
 *
 *   npx tsx scripts/claude-nights.ts           (adds tonight to lib/claude-nights.json)
 *   npx tsx scripts/claude-nights.ts --show    (prints the last nights)
 *   npx tsx scripts/claude-nights.ts --resume-at   (when the 5-hour limit met tonight resets; nothing if it was not met)
 *
 * "held" counts questions left for the catch-up run, which writes an entry of its own (CATCH_UP=1).
 */
import fs from 'fs';
import path from 'path';

interface Step { claude: number; gemini: number; failed: number; held?: number; why?: string[] }
interface Night { ended: string; ok: boolean; catchUp?: boolean; steps: Record<string, Step> }

const FILE = path.join(process.cwd(), 'lib', 'claude-nights.json'), KEEP = 150;
const NAMES: Record<string, string> = {
    'sync-filings': 'Filings', 'sync-market-news': 'News and share moves', 'sync-events': 'Dates', 'sync-results': 'Results first view',
    'judge-checkpoints': 'What we were watching', 'sync-call-reads': 'AGMs and special calls', 'refresh-cards --news': 'Cards from filings and news',
    'refresh-cards': 'Cards from calls', redraw: 'Capacity pictures', 'refresh-profiles': 'Profiles', 'write-special-calls': 'AGM and special call write-ups', 'weekly-review': 'Sunday review', 'refresh-themes': 'Themes',
};

const log = process.env.CLAUDE_LOG;
const lines: { job: string; by: 'claude' | 'gemini' | 'failed' | 'held'; why?: string; resets?: string }[] = [];
for (const line of log && fs.existsSync(log) ? fs.readFileSync(log, 'utf8').split('\n').filter(Boolean) : []) try { lines.push(JSON.parse(line)); } catch { /* a cut-off line */ }

const nights: Night[] = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : [];
if (process.argv.includes('--resume-at')) {
    console.log(lines.map(l => l.resets || '').sort().pop() || '');
} else if (process.argv.includes('--show')) {
    for (const n of nights.slice(-10)) {
        console.log(`${n.ended}${n.catchUp ? ' (catch-up run)' : ''} ${n.ok ? 'all by Claude' : 'some tries failed or went to Gemini'}`);
        for (const [s, v] of Object.entries(n.steps)) console.log(`   ${s}: Claude ${v.claude}, Gemini ${v.gemini}, failed tries ${v.failed}${v.held ? `, left for the catch-up run ${v.held}` : ''}${v.why ? ` (${v.why.join(' | ')})` : ''}`);
    }
} else {
    const steps: Record<string, Step> = {};
    for (const x of lines) {
        const s = (steps[NAMES[x.job] || x.job] ??= { claude: 0, gemini: 0, failed: 0 });
        s[x.by] = (s[x.by] || 0) + 1;
        if (x.why && !s.why?.includes(x.why) && (s.why?.length || 0) < 4) s.why = [...(s.why || []), x.why];
    }
    // India time, the end of the run.
    const ended = new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 16).replace('T', ' ');
    const night: Night = { ended, ...(process.env.CATCH_UP ? { catchUp: true } : {}), ok: Object.keys(steps).length > 0 && Object.values(steps).every(s => !s.gemini && !s.failed), steps };
    fs.writeFileSync(FILE, JSON.stringify([...nights, night].slice(-KEEP), null, 1) + '\n');
    console.log(JSON.stringify(night, null, 1));
}
