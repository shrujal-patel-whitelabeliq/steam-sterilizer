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
          <label htmlFor="clients-q" className="block font-display font-medium text-white">
            Filter by name or city
          </label>
          <div className="relative mt-2">
            <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-mist-300" strokeWidth={1.75} />
            <input
              id="clients-q"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              autoComplete="off"
              aria-describedby="clients-count"
              className="min-h-12 w-full rounded-sm border border-white/25 bg-night-800 pr-4 pl-12 text-base text-white hover:border-white/45 focus-visible:border-white/45"
            />
          </div>
        </div>
        <p id="clients-count" role="status" className="text-[0.9375rem] text-mist-300">
          {filtering ? `${shown.length} of ${rows.length} clients shown` : `${rows.length} clients`}
        </p>
      </div>
      {/* Fits the width at 320 px (names wrap), so the table never needs a horizontal scroll. */}
      <div className="mt-6 overflow-hidden rounded-md border border-white/10">
        <table aria-labelledby={labelledBy} className="w-full border-collapse text-left text-[0.9375rem]">
          <thead className="bg-night-900">
            <tr>
              <th scope="col" className="w-12 border-b border-white/10 px-3 py-3 font-display text-sm text-white sm:w-20 sm:px-4">
                No.
              </th>
              <th scope="col" className="border-b border-white/10 px-3 py-3 font-display text-sm text-white sm:px-4">
                Name
              </th>
              <th scope="col" className="w-[30%] border-b border-white/10 px-3 py-3 font-display text-sm text-white sm:px-4">
                City
              </th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r, i) => (
              <tr key={`${r.no}-${i}`} className="border-b border-white/10 last:border-b-0 even:bg-white/[0.04]/50">
                <td className="px-3 py-2.5 align-top text-mist-300 [font-variant-numeric:tabular-nums] sm:px-4">{r.no}</td>
                <td className="px-3 py-2.5 align-top break-words text-white sm:px-4">{r.name}</td>
                <td className="px-3 py-2.5 align-top break-words text-white sm:px-4">{r.city}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
