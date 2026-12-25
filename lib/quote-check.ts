/** Checks that what a model wrote rests on its source: quoted words really there, numbers really given. */
const plain = (s: string) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9.%]+/g, ' ').replace(/\.(?!\d)/g, ' ').split(' ').filter(Boolean);

/** The numbers in a text, without thousands commas. */
export const numbersIn = (s: string): number[] =>
    (s.replace(/(\d),(?=\d)/g, '$1').match(/\d+(?:\.\d+)?/g) || []).map(Number);

const near = (a: number, b: number) => Math.abs(a - b) <= Math.max(0.051, Math.abs(b) * 0.006);

/**
 * Numbers in `text` that are neither in `known` nor simple arithmetic on two figures of `close` (the passage or facts
 * the text rests on): a known figure rounded (482 for 481.8), a sum, a difference, a share, a rate of growth, or lakh/million/billion to crore.
 */
export function strayNumbers(text: string, known: string, close: string): number[] {
    const have = numbersIn(known), base = [...new Set(numbersIn(close))].slice(0, 150);
    const set = new Set(have);
    const derived = (n: number) => {
        if (base.some(a => [a / 10, a * 100, a / 100, a * 10, a * 1000].some(x => near(n, x)))) return true;
        for (const a of base) for (const b of base) {
            if (near(n, a + b) || near(n, Math.abs(a - b)) || near(n, (a + b) / 2)) return true;
            if (b && (near(n, (a / b) * 100) || near(n, Math.abs(a / b - 1) * 100) || (n < 20 && near(n, a / b)))) return true;
        }
        return false;
    };
    const rounded = (n: number) => have.some(h => near(n, h) && Number(h.toFixed(String(n).split('.')[1]?.length || 0)) === n);
    return [...new Set(numbersIn(text))].filter(n => !set.has(n) && !rounded(n) && !derived(n));
}

/** The stretch of the source around a quote, or '' when the quote is not there. */
export function passageOf(text: string, quote: string | undefined, before = 1000, after = 1200): string {
    const w = plain(quote || '');
    if (w.length < 4) return '';
    const hits: number[] = [];
    for (let i = 0; i + 4 <= w.length; i++) {
        const m = new RegExp(w.slice(i, i + 4).map(x => x.replace(/[.]/g, '\\.')).join('[^a-z0-9%]*'), 'i').exec(text);
        if (m) hits.push(m.index);
    }
    // More than half of the four-word runs must be there.
    if (hits.length / (w.length - 3) < 0.55) return '';
    return text.slice(Math.max(0, hits[0] - before), hits[0] + after);
}
