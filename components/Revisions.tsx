import React from 'react';
import type { Revision, RevisionKind } from '@/lib/checkpoints/types';

// How management's own number or date moved since we wrote it down: a coloured tag, the date, the new wording.
const TAG: Record<RevisionKind, { label: string; cls: string }> = {
    raised: { label: 'Raised', cls: 'bg-emerald-50 text-emerald-700' },
    earlier: { label: 'Brought forward', cls: 'bg-emerald-50 text-emerald-700' },
    cut: { label: 'Cut', cls: 'bg-rose-50 text-rose-700' },
    dropped: { label: 'Dropped', cls: 'bg-rose-50 text-rose-700' },
    delayed: { label: 'Delayed', cls: 'bg-amber-50 text-amber-700' },
    changed: { label: 'Changed', cls: 'bg-[#F5F0FA] text-[#6B3FA0]' },
    kept: { label: 'Kept', cls: 'bg-gray-100 text-gray-500' },
    note: { label: 'Update', cls: 'bg-gray-100 text-gray-500' },
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const shortDate = (iso: string) => {
    const [y, m, d] = iso.split('-').map(Number);
    return y && m && d ? `${d} ${MONTHS[m - 1]} ${y}` : iso;
};

export function RevisionTag({ kind }: { kind?: RevisionKind }) {
    const t = TAG[kind || 'changed'];
    return <span className={`inline-block px-1.5 rounded text-[10px] font-semibold ${t.cls}`}>{t.label}</span>;
}

export function Revisions({ list, small }: { list?: Revision[]; small?: boolean }) {
    if (!list?.length) return null;
    return <>{list.map(r => (
        <p key={r.on + r.text} className={`${small ? 'text-[10px]' : 'text-[11px]'} text-gray-600 mt-1 leading-snug`}>
            <RevisionTag kind={r.kind} /> <span className="text-gray-400">{shortDate(r.on)}</span> {r.text}
        </p>
    ))}</>;
}
