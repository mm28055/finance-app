/**
 * Asks Claude through the Claude Code command line, so the answer comes out of the owner's Claude
 * plan instead of a paid API. Used by the nightly filings digest since 8 Nov 2026 (it was about
 * ₹2,300 a month on Gemini), and since 23 Dec 2026 by the news and share-move job, the results
 * calendar's call notices and the insider-trade summaries. In GitHub Actions the plan is reached with the CLAUDE_CODE_OAUTH_TOKEN
 * secret (made once with `claude setup-token`).
 *
 * Callers must keep a fallback: when the plan's limit is reached, or the command is missing, this
 * throws and the caller goes back to Gemini. Work marked `hold` is instead left for the catch-up run, which the
 * 8pm job starts by itself once the plan's 5-hour limit has reset (24 Dec 2026, the owner asked).
 */
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

/** Named in full: plain "opus" gave Opus 5.5 on an older command line (24 Dec 2026). Change it here for every job. */
export const OPUS = 'claude-opus-5-6';
/** Half the price of Opus. Since 25 Dec 2026 (the owner's split) Sonnet keeps the site up to date: filings, news, dates, results
 *  views, cards, capacity, Profiles, AGMs and special calls. Opus judges: "What we were watching" after results calls, the Sunday review, Themes. */
export const SONNET = 'claude-sonnet-5-6';

const SYSTEM = 'You answer exactly as the user message asks. When it asks for JSON, reply with the JSON only.';

/** True when this machine can reach Claude: a plan token is set (CI), or CLAUDE_FILINGS=1 locally. */
export const claudeAvailable = () => !!process.env.CLAUDE_CODE_OAUTH_TOKEN || process.env.CLAUDE_FILINGS === '1';

/** What one answer took: its list price (only to compare steps; the plan is not billed by it), and how full the
 *  plan's limits stood just after it: [part used 0-1, when that window resets]. */
export interface Use { model?: string; cost?: number; five?: [number, number]; week?: [number, number] }

/** One line per answer for the night's record (scripts/claude-nights.ts); only where CLAUDE_LOG names a file. */
function record(by: 'claude' | 'failed' | 'gemini' | 'held' | 'paused', why?: string, resets?: string, use: Use = {}) {
    if (!process.env.CLAUDE_LOG) return;
    const job = path.basename(process.argv[1] || '', '.ts') + (process.argv.includes('--news') ? ' --news' : '');
    try { fs.appendFileSync(process.env.CLAUDE_LOG, JSON.stringify({ job, by, ...(why ? { why: why.replace(/\S+@\S+/g, '').replace(/\s+/g, ' ').trim().slice(0, 160) } : {}), ...(resets ? { resets } : {}), ...use }) + '\n'); } catch { /* the record never stops a job */ }
}

/** The plan's limit is reached. `resets` is set only for the 5-hour limit: a weekly one is not worth waiting for. */
export class ClaudeLimit extends Error { constructor(message: string, public resets?: string) { super(message); } }
/** Thrown instead of asking Gemini: this work waits for the catch-up run. */
export class HeldForLater extends Error { }

interface LimitWindow { utilization?: number; resetsAt?: number }
interface LimitInfo { status?: string; resetsAt?: number; rateLimitType?: string; unifiedWindows?: { five_hour?: LimitWindow; seven_day?: LimitWindow } }
/** Reads a failure: the plan's limit (and when it resets), or something else. Exported for the test. */
export function readFailure(message: string, info?: LimitInfo): Error {
    const msg = message.slice(0, 300), rejected = info?.status === 'rejected';
    if (!rejected && !/hit your .{0,40}limit|usage limit reached|5-hour limit reached/i.test(msg)) return new Error(msg);
    const short = rejected && info?.rateLimitType ? info.rateLimitType === 'five_hour' : /5-hour|session/i.test(msg);
    if (!short) return new ClaudeLimit(msg);
    const FIVE_HOURS = 5 * 3600000, at = info?.resetsAt ? info.resetsAt * 1000 : 0;
    return new ClaudeLimit(msg, new Date(at && at < Date.now() + FIVE_HOURS + 600000 ? at : Date.now() + FIVE_HOURS).toISOString());
}

let weekNow: [number, number] | undefined, weekAsked: Promise<unknown> | undefined, pauseNoted = false;
/** Claude has said that the weekly limit is used up. */
let weekOut = '';
/** The newest reading of the weekly limit, from this step or an earlier one tonight; none once that week has reset. */
function weekReading(): [number, number] | undefined {
    if (!weekNow && process.env.CLAUDE_LOG && fs.existsSync(process.env.CLAUDE_LOG)) {
        for (const line of fs.readFileSync(process.env.CLAUDE_LOG, 'utf8').split('\n')) try { weekNow = (JSON.parse(line) as Use).week || weekNow; } catch { /* a cut-off line */ }
    }
    return weekNow && weekNow[1] * 1000 > Date.now() ? weekNow : undefined;
}
/**
 * For the work that can wait (cards, capacity pictures, Profiles): says why to stop when CLAUDE_WEEK_CAP percent of
 * the plan's weekly limit is used, whoever used it, or '' to go on. The rest of the week is kept for the filings, news,
 * results, "What we were watching", special calls and the owner (25 Dec 2026, his rule). Asked before each company, so
 * one already begun is finished. Without a reading tonight, one tiny question gets it.
 */
export async function weekPause(): Promise<string> {
    const cap = Number(process.env.CLAUDE_WEEK_CAP || 0);
    if (!cap || !claudeAvailable()) return '';
    if (!weekReading()) await (weekAsked ??= askClaude('Reply with the word ok.', SONNET, 60000).catch(() => ''));
    const now = weekReading();
    if (!weekOut && (!now || now[0] * 100 < cap)) return '';
    const why = weekOut || !now ? `weekly limit used up: ${weekOut}` : `${Math.round(now[0] * 100)}% of the weekly limit used, paused from ${cap}% until ${new Date(now[1] * 1000 + 5.5 * 3600000).toISOString().slice(0, 16).replace('T', ' ')} IST`;
    if (!pauseNoted) { pauseNoted = true; record('paused', why); console.log(`   Paused: ${why}`); }
    return why;
}

/** `search` lets Claude look things up on the web (nothing else: no files, no commands). */
export async function askClaude(prompt: string, model = OPUS, timeoutMs = 180000, search = false): Promise<string> {
    const use: Use = { model };
    try {
        const text = await runClaude(prompt, model, timeoutMs, search, use);
        if (!text.trim()) throw new Error('empty answer');
        record('claude', undefined, undefined, use);
        return text;
    } catch (e: any) {
        if (e instanceof ClaudeLimit && !e.resets) weekOut = e.message;
        record('failed', e.message, e instanceof ClaudeLimit ? e.resets : undefined, use);
        throw e;
    }
}

function runClaude(prompt: string, model: string, timeoutMs: number, search: boolean, use: Use): Promise<string> {
    return new Promise((resolve, reject) => {
        const args = ['-p', '--model', model, '--output-format', 'stream-json', '--verbose', '--tools', search ? 'WebSearch' : '',
            ...(search ? ['--allowedTools', 'WebSearch'] : []), '--system-prompt', SYSTEM,
            '--no-session-persistence', '--strict-mcp-config', '--setting-sources', ''];
        // On Windows `claude` is a .cmd shim, which can't take these arguments safely: run the program behind it
        // (a claude.exe in newer versions, a node script in older ones).
        const win = process.platform === 'win32';
        const pkg = path.join(process.env.APPDATA || '', 'npm', 'node_modules', '@anthropic-ai', 'claude-code');
        const exe = path.join(pkg, 'bin', 'claude.exe');
        // CLAUDE_BIN: a stand-in script, for trying out what happens at the limit.
        const child = process.env.CLAUDE_BIN ? spawn(process.execPath, [process.env.CLAUDE_BIN, ...args], { stdio: ['pipe', 'pipe', 'pipe'] }) : win
            ? fs.existsSync(exe)
                ? spawn(exe, args, { stdio: ['pipe', 'pipe', 'pipe'] })
                : spawn(process.execPath, [path.join(pkg, 'cli.js'), ...args], { stdio: ['pipe', 'pipe', 'pipe'] })
            : spawn('claude', args, { stdio: ['pipe', 'pipe', 'pipe'] });
        let out = '', err = '';
        const timer = setTimeout(() => { child.kill(); reject(new Error('Claude timed out')); }, timeoutMs);
        child.stdout.on('data', d => { out += d; });
        child.stderr.on('data', d => { err += d; });
        child.on('error', e => { clearTimeout(timer); reject(e); });
        child.on('close', code => {
            clearTimeout(timer);
            // One JSON message a line: the answer is the "result" one, and the limit's state comes in its own.
            let j: { is_error?: boolean; result?: string; total_cost_usd?: number } | undefined, info: LimitInfo | undefined;
            for (const line of out.split('\n')) {
                if (!line.startsWith('{')) continue;
                try {
                    const m = JSON.parse(line);
                    if (m.type === 'result') j = m;
                    else if (m.type === 'rate_limit_event') info = m.rate_limit_info;
                } catch { /* a cut-off line */ }
            }
            const full = (w?: LimitWindow): [number, number] | undefined => typeof w?.utilization === 'number' && w.resetsAt ? [w.utilization, w.resetsAt] : undefined;
            use.cost = j?.total_cost_usd;
            use.five = full(info?.unifiedWindows?.five_hour);
            use.week = full(info?.unifiedWindows?.seven_day);
            if (use.week) weekNow = use.week;
            if (!j || j.is_error || code !== 0) return reject(readFailure(String(j?.result || err || (j ? '' : out) || `exit ${code}`), info));
            resolve(String(j.result || ''));
        });
        child.stdin.end(prompt);
    });
}

interface TextModel { generateContent(prompt: string): Promise<any> }

/** How many answers each side gave in this run, for the log. */
export const claudeTally = { claude: 0, gemini: 0 };
let on = claudeAvailable(), failsInRow = 0, lastWhy = 'no Claude token', held = '';

/**
 * Stands in for a Gemini model: Claude (Opus, or `model`) answers, and the given Gemini model takes any question
 * Claude fails on. After two failures in a row (usually the plan's limit) the rest of the run goes to Gemini.
 * With `hold`, where CLAUDE_HOLD=1 (the 8pm job), a 5-hour limit stops the questions instead (HeldForLater): the
 * catch-up run asks Claude again, and there Gemini does stand in.
 * With `waitWeek` (Profiles) a used-up weekly limit does not go to Gemini either: the work waits for the reset.
 */
export function claudeFirst(fallback: TextModel, opts: { model?: string; search?: boolean; hold?: boolean; waitWeek?: boolean; timeoutMs?: number } = {}): TextModel {
    return {
        async generateContent(prompt: string) {
            const wait = () => { record('held', held); return new HeldForLater(`left for the catch-up run: ${held}`); };
            if (held && opts.hold) throw wait();
            if (on) {
                try {
                    const text = await askClaude(prompt, opts.model ?? OPUS, opts.timeoutMs ?? (opts.search ? 420000 : 180000), opts.search);
                    failsInRow = 0; claudeTally.claude++;
                    return { response: { text: () => text }, by: 'claude' as const };
                } catch (e: any) {
                    lastWhy = e.message;
                    if (opts.waitWeek && e instanceof ClaudeLimit && !e.resets) throw new HeldForLater(`left until the weekly limit resets: ${e.message}`);
                    if (opts.hold && process.env.CLAUDE_HOLD === '1' && e instanceof ClaudeLimit && e.resets) { held = e.message; throw wait(); }
                    console.warn(`  Claude failed (${e.message}) — Gemini takes this one`);
                    if (++failsInRow >= 2 && on) { on = false; console.warn('  Claude failed twice in a row — Gemini for the rest of the run'); }
                }
            }
            const res = await fallback.generateContent(prompt);
            claudeTally.gemini++;
            record('gemini', lastWhy);
            return res;
        },
    };
}
