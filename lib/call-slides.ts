// -----------------------------------------------------------------------------
// The results presentation a company filed for the quarter of a call, as text, so
// the call brief can read the figures that are on the slides but never said aloud.
// Found through the "PPT" link in the Concalls list of the company's Screener page
// (NSE has refused our requests since about 1 Dec 2026). Best effort: any failure
// returns null and the brief is written from the transcript alone.
// -----------------------------------------------------------------------------
// eslint-disable-next-line @typescript-eslint/no-require-imports
const pdf = require('pdf-parse');

/** At most this much slide text goes into the prompt (about 8k tokens). */
const MAX_CHARS = 30000;
const MON = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** PPT links in a Screener page's Concalls list, with the month each is filed under. */
export function screenerDecks(html: string): { month: Date; url: string }[] {
    const at = html.indexOf('documents concalls');
    if (at === -1) return [];
    const out: { month: Date; url: string }[] = [];
    for (const li of html.slice(at, at + 200000).match(/<li[\s\S]*?<\/li>/g) || []) {
        const label = li.match(/>\s*([A-Z][a-z]{2})\s+(\d{4})\s*</);
        const link = li.match(/<a[^>]+href="([^"]+)"[^>]*>\s*PPT\s*<\/a>/i);
        if (!label || !link) continue;
        const mon = MON.indexOf(label[1].toLowerCase());
        if (mon < 0) continue;
        let url = link[1].replace(/&amp;/g, '&');
        const bse = url.match(/AnnPdfOpen\.aspx\?Pname=([^&]+\.pdf)/i);
        if (bse) url = `https://www.bseindia.com/xml-data/corpfiling/AttachHis/${bse[1]}`;
        out.push({ month: new Date(Date.UTC(+label[2], mon, 1)), url });
    }
    return out;
}

interface PdfPage { pageNumber: number; getTextContent(): Promise<{ items: { str: string; width: number; transform: number[] }[] }> }
/** A page's text as it stands on the slide, line by line, so that a chart's label stays beside its figure. */
async function pageAsLaidOut(page: PdfPage): Promise<string> {
    const items = (await page.getTextContent()).items.filter(i => i.str.trim())
        .map(i => ({ x: i.transform[4], y: i.transform[5], end: i.transform[4] + i.width, s: i.str.trim() })).sort((a, b) => b.y - a.y);
    const lines: (typeof items)[] = [];
    for (const i of items) { const l = lines[lines.length - 1]; if (l && l[0].y - i.y <= 4) l.push(i); else lines.push([i]); }
    const text = lines.map(l => l.sort((a, b) => a.x - b.x).map((i, k) => (k ? (i.x - l[k - 1].end > 12 ? ' | ' : ' ') : '') + i.s).join('')).join('\n')
        // Letter-spaced headings: "B O D Y   P A R T S" and "3 4 . 0 %".
        .replace(/(?<!\S)\S(?: \S){2,}(?!\S)/g, t => (/[A-Za-z%]/.test(t) && !t.includes('|') ? t.replace(/ /g, '') : t));
    return `\f=== SLIDE ${page.pageNumber}\n${text}`;
}

/** The slides that show how sales or orders split (percentages beside such words), in order, up to the usual length. */
export function splitSlides(laidOut: string): string {
    const pages = laidOut.split('\f').filter(p => p.trim()).map((text, at) => ({
        text: text.trim(), at,
        score: Math.min((text.match(/\d\s?%/g) || []).length, 12) * (/\b(mix|split|break-?\s?(up|down)|contribution|share of|segment|geograph|by (product|region|customer|business|vertical|industry)|revenue|sales|order book)/i.test(text) ? 1 : 0)
            + (/\b(revenue|sales|order book|product|segment|customer|business|geograph\w*)\W+(\w+\W+){0,3}(mix|split|break-?\s?(up|down)|contribution)/i.test(text) ? 15 : 0),
    })).filter(p => p.score > 1).sort((a, b) => b.score - a.score);
    let left = MAX_CHARS;
    return pages.filter(p => (left -= Math.min(p.text.length, 4000)) >= 0).sort((a, b) => a.at - b.at).map(p => p.text.slice(0, 4000)).join('\n\n');
}

/**
 * The deck listed in the call's month (or the month before or after, nearest first)
 * on the company's Screener page. Returns its link and text, or null. `laidOut` gives the
 * slides that show splits, with labels and figures kept side by side (for the cards' bars).
 */
export async function findCallSlides(screenerHtml: string | null, callDate: Date, laidOut = false): Promise<{ url: string; text: string } | null> {
    try {
        if (!screenerHtml) return null;
        const callMonth = Date.UTC(callDate.getUTCFullYear(), callDate.getUTCMonth(), 1);
        const monthsOff = (d: Date) => Math.round((d.getTime() - callMonth) / (30.44 * 86400000));
        const decks = screenerDecks(screenerHtml)
            .filter(d => Math.abs(monthsOff(d.month)) <= 1)
            .sort((a, b) => Math.abs(monthsOff(a.month)) - Math.abs(monthsOff(b.month)));
        for (const d of decks.slice(0, 2)) {
            const res = await fetch(d.url, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(60000) });
            if (!res.ok || !/pdf/i.test(res.headers.get('content-type') || 'pdf')) continue;
            const file = Buffer.from(await res.arrayBuffer());
            const data = await pdf(file);
            const text = (data.text || '').replace(/\u0000/g, '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
            if (text.length < 1500) continue; // a cover letter or a scanned deck with no text
            if (laidOut) return { url: d.url, text: splitSlides((await pdf(file, { pagerender: pageAsLaidOut })).text || '') };
            return { url: d.url, text: text.slice(0, MAX_CHARS) };
        }
        return null;
    } catch (e: any) {
        console.warn(`  -> Slides not read: ${e?.message || e}`);
        return null;
    }
}
