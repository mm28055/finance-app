"use client";
import React from 'react';

const STEP = 40;

/**
 * Draws a long list a screenful at a time: the first rows at once, more as the reader nears the end.
 * `filters` identifies the current filters; when it changes the list starts again from the top rows.
 * Put `more` right after the rows.
 */
export function useMoreRows<T>(rows: T[], filters: string): { visible: T[]; more: React.ReactNode } {
    const [state, setState] = React.useState({ filters, count: STEP });
    const count = state.filters === filters ? state.count : STEP;
    const end = React.useRef<HTMLDivElement>(null);
    const left = rows.length > count;
    React.useEffect(() => {
        const el = end.current;
        if (!el || !left) return;
        // Measured against the slide-in panel when inside it, else the window. Set up afresh after each
        // step, so it carries on while the end of the list is still in reach.
        const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) setState({ filters, count: count + STEP }); },
            { root: el.closest('aside .overflow-y-auto'), rootMargin: '1200px 0px' });
        io.observe(el);
        return () => io.disconnect();
    }, [filters, count, left]);
    return { visible: left ? rows.slice(0, count) : rows, more: left ? <div ref={end} className="h-10 bg-gray-100 rounded-xl animate-pulse" /> : null };
}
