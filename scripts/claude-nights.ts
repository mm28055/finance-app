/**
 * Keeps one entry per night of who did the night job's work: how many answers Claude gave in each step,
 * how many Gemini gave in its place, how many tries at Claude failed, and why. Last but one step of the
 * 8pm job, and of the Sunday review (weekly-review.yml), which adds an entry of its own. The lines come from lib/claude-cli.ts, which writes them where CLAUDE_LOG points.
 *
 *   npx tsx scripts/claude-nights.ts           (adds tonight to lib/claude-nights.json)
 *   npx tsx scripts/claude-nights.ts --show    (prints the last nights)
 */
import fs from 'fs';
import path from 'path';

interface Step { claude: number; gemini: number; failed: number; why?: string[] }
interface Night { ended: string; ok: boolean; steps: Record<string, Step> }

const FILE = path.join(process.cwd(), 'lib', 'claude-nights.json'), KEEP = 150;
const NAMES: Record<string, string> = {
    'sync-filings': 'Filings', 'sync-market-news': 'News and share moves', 'sync-events': 'Dates', 'sync-results': 'Results first view',
    'judge-checkpoints': 'What we were watching', 'sync-call-reads': 'AGMs and special calls', 'refresh-cards --news': 'Cards from filings and news',
    'refresh-cards': 'Cards from calls', redraw: 'Capacity pictures', 'refresh-profiles': 'Profiles', 'weekly-review': 'Sunday review',
};

const nights: Night[] = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : [];
if (process.argv.includes('--show')) {
    for (const n of nights.slice(-10)) {
        console.log(`${n.ended} ${n.ok ? 'all by Claude' : 'some tries failed or went to Gemini'}`);
        for (const [s, v] of Object.entries(n.steps)) console.log(`   ${s}: Claude ${v.claude}, Gemini ${v.gemini}, failed tries ${v.failed}${v.why ? ` (${v.why.join(' | ')})` : ''}`);
    }
} else {
    const log = process.env.CLAUDE_LOG;
    const steps: Record<string, Step> = {};
    for (const line of log && fs.existsSync(log) ? fs.readFileSync(log, 'utf8').split('\n').filter(Boolean) : []) {
        let x: { job: string; by: 'claude' | 'gemini' | 'failed'; why?: string };
        try { x = JSON.parse(line); } catch { continue; }
        const s = (steps[NAMES[x.job] || x.job] ??= { claude: 0, gemini: 0, failed: 0 });
        s[x.by]++;
        if (x.why && !s.why?.includes(x.why) && (s.why?.length || 0) < 4) s.why = [...(s.why || []), x.why];
    }
    // India time, the end of the run.
    const ended = new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 16).replace('T', ' ');
    const night = { ended, ok: Object.keys(steps).length > 0 && Object.values(steps).every(s => !s.gemini && !s.failed), steps };
    fs.writeFileSync(FILE, JSON.stringify([...nights, night].slice(-KEEP), null, 1) + '\n');
    console.log(JSON.stringify(night, null, 1));
}
