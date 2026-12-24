/**
 * Asks Claude through the Claude Code command line, so the answer comes out of the owner's Claude
 * plan instead of a paid API. Used by the nightly filings digest since 8 Nov 2026 (it was about
 * ₹2,300 a month on Gemini), and since 23 Dec 2026 by the news and share-move job, the results
 * calendar's call notices and the insider-trade summaries. In GitHub Actions the plan is reached with the CLAUDE_CODE_OAUTH_TOKEN
 * secret (made once with `claude setup-token`).
 *
 * Callers must keep a fallback: when the plan's limit is reached, or the command is missing, this
 * throws and the caller goes back to Gemini.
 */
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

/** Named in full: plain "opus" gave Opus 5.5 on an older command line (24 Dec 2026). Change it here for every job. */
export const OPUS = 'claude-opus-5-6';

const SYSTEM = 'You answer exactly as the user message asks. When it asks for JSON, reply with the JSON only.';

/** True when this machine can reach Claude: a plan token is set (CI), or CLAUDE_FILINGS=1 locally. */
export const claudeAvailable = () => !!process.env.CLAUDE_CODE_OAUTH_TOKEN || process.env.CLAUDE_FILINGS === '1';

/** `search` lets Claude look things up on the web (nothing else: no files, no commands). */
export function askClaude(prompt: string, model = OPUS, timeoutMs = 180000, search = false): Promise<string> {
    return new Promise((resolve, reject) => {
        const args = ['-p', '--model', model, '--output-format', 'json', '--tools', search ? 'WebSearch' : '',
            ...(search ? ['--allowedTools', 'WebSearch'] : []), '--system-prompt', SYSTEM,
            '--no-session-persistence', '--strict-mcp-config', '--setting-sources', ''];
        // On Windows `claude` is a .cmd shim, which can't take these arguments safely: run the program behind it
        // (a claude.exe in newer versions, a node script in older ones).
        const win = process.platform === 'win32';
        const pkg = path.join(process.env.APPDATA || '', 'npm', 'node_modules', '@anthropic-ai', 'claude-code');
        const exe = path.join(pkg, 'bin', 'claude.exe');
        const child = win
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
            try {
                const j = JSON.parse(out);
                if (j.is_error || code !== 0) return reject(new Error(String(j.result || err || `exit ${code}`).slice(0, 300)));
                resolve(String(j.result || ''));
            } catch {
                reject(new Error((err || out || `exit ${code}`).slice(0, 300)));
            }
        });
        child.stdin.end(prompt);
    });
}

interface TextModel { generateContent(prompt: string): Promise<any> }

/** How many answers each side gave in this run, for the log. */
export const claudeTally = { claude: 0, gemini: 0 };
let on = claudeAvailable(), failsInRow = 0;

/**
 * Stands in for a Gemini model: Claude (Opus) answers, and the given Gemini model takes any question
 * Claude fails on. After two failures in a row (usually the plan's limit) the rest of the run goes to Gemini.
 */
export function claudeFirst(fallback: TextModel, opts: { search?: boolean } = {}): TextModel {
    return {
        async generateContent(prompt: string) {
            if (on) {
                try {
                    const text = await askClaude(prompt, OPUS, opts.search ? 420000 : 180000, opts.search);
                    if (!text.trim()) throw new Error('empty answer');
                    failsInRow = 0; claudeTally.claude++;
                    return { response: { text: () => text }, by: 'claude' as const };
                } catch (e: any) {
                    console.warn(`  Claude failed (${e.message}) — Gemini takes this one`);
                    if (++failsInRow >= 2 && on) { on = false; console.warn('  Claude failed twice in a row — Gemini for the rest of the run'); }
                }
            }
            const res = await fallback.generateContent(prompt);
            claudeTally.gemini++;
            return res;
        },
    };
}
