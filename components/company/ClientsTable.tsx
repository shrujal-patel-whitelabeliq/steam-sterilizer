'use client';
import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';

/** All published client rows, verbatim, with a filter. Without JavaScript the full table shows. */
export function ClientsTable({ rows, labelledBy }: { rows: { no: string; name: string; city: string }[]; labelledBy: string }) {
  const [q, setQ] = useState('');
  const filtering = q.trim() !== '';
  const shown = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    return terms.length ? rows.filter((r) => terms.every((t) => `${r.name} ${r.city}`.toLowerCase().includes(t))) : rows;
  }, [rows, q]);
  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between" data-js-only>
        <div className="w-full max-w-md">
          <label htmlFor="clients-q" className="block font-display font-medium text-brand-800">
            Filter by name or city
          </label>
          <div className="relative mt-2">
            <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink-600" strokeWidth={1.75} />
            <input
              id="clients-q"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              autoComplete="off"
              aria-describedby="clients-count"
              className="min-h-12 w-full rounded-sm border border-ink-600 bg-white pr-4 pl-12 text-base text-ink-850 hover:border-brand-500 focus-visible:border-brand-500"
            />
          </div>
        </div>
        <p id="clients-count" role="status" className="text-[0.9375rem] text-ink-600">
          {filtering ? `${shown.length} of ${rows.length} clients shown` : `${rows.length} clients`}
        </p>
      </div>
      {/* Fits the width at 320 px (names wrap), so the table never needs a horizontal scroll. */}
      <div className="mt-6 overflow-hidden rounded-md border border-line">
        <table aria-labelledby={labelledBy} className="w-full border-collapse text-left text-[0.9375rem]">
          <thead className="bg-surface">
            <tr>
              <th scope="col" className="w-12 border-b border-line px-3 py-3 font-display text-sm text-brand-800 sm:w-20 sm:px-4">
                No.
              </th>
              <th scope="col" className="border-b border-line px-3 py-3 font-display text-sm text-brand-800 sm:px-4">
                Name
              </th>
              <th scope="col" className="w-[30%] border-b border-line px-3 py-3 font-display text-sm text-brand-800 sm:px-4">
                City
              </th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r, i) => (
              <tr key={`${r.no}-${i}`} className="border-b border-line last:border-b-0 even:bg-brand-50/50">
                <td className="px-3 py-2.5 align-top text-ink-600 [font-variant-numeric:tabular-nums] sm:px-4">{r.no}</td>
                <td className="px-3 py-2.5 align-top break-words text-ink-850 sm:px-4">{r.name}</td>
                <td className="px-3 py-2.5 align-top break-words text-ink-850 sm:px-4">{r.city}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
