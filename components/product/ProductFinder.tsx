'use client';
// Product listing with a search filter (M-LAYOUT). The static HTML lists every product grouped by
// category; the filter is an enhancement and keeps ?q= in the address bar.
import { Search, X } from 'lucide-react';
import { AnimatePresence, LazyMotion, MotionConfig, domMax, m } from 'motion/react';
import Link from 'next/link';
import { useMemo, useState, useSyncExternalStore } from 'react';
import type { FinderEntry } from '@/content/cards';
import { ProductCard, ProductGrid } from './ProductCard';

function subscribe(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  return () => window.removeEventListener('popstate', onChange);
}
const urlQuery = () => new URLSearchParams(window.location.search).get('q') ?? '';
const serverQuery = () => '';

export function ProductFinder({ index, categories }: { index: FinderEntry[]; categories: { slug: string; name: string }[] }) {
  const fromUrl = useSyncExternalStore(subscribe, urlQuery, serverQuery);
  const [typed, setTyped] = useState<string | null>(null);
  const query = typed ?? fromUrl;
  const terms = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query]);
  const results = useMemo(() => (terms.length ? index.filter((p) => terms.every((t) => p.haystack.includes(t))) : index), [index, terms]);

  const update = (value: string) => {
    setTyped(value);
    const url = value.trim() ? `?q=${encodeURIComponent(value.trim())}` : window.location.pathname;
    window.history.replaceState(null, '', url);
  };

  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <div className="flex flex-col gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
          <form role="search" className="w-full max-w-xl" action="/products/" method="get" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="finder-q" className="block font-display font-medium text-white">
              Search products
            </label>
            <div className="relative mt-2">
              <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-mist-300" strokeWidth={1.75} />
              <input
                id="finder-q"
                name="q"
                type="search"
                value={query}
                onChange={(e) => update(e.target.value)}
                placeholder="Name, material or capacity, e.g. S.S. 316"
                autoComplete="off"
                enterKeyHint="search"
                aria-describedby="finder-count"
                className="min-h-12 w-full rounded-sm border border-white/25 bg-night-800 pr-12 pl-12 text-base text-white placeholder:text-mist-300 hover:border-white/45 focus-visible:border-white/45"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => update('')}
                  className="absolute top-1/2 right-1 grid size-10 -translate-y-1/2 place-items-center rounded-sm text-mist-300 hover:bg-white/[0.04] hover:text-brand-200"
                >
                  <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
                  <span className="sr-only">Clear search</span>
                </button>
              )}
            </div>
          </form>
          <p id="finder-count" role="status" className="text-[0.9375rem] text-mist-300">
            {terms.length ? `${results.length} of ${index.length} products match “${query.trim()}”` : `${index.length} products in ${categories.length} categories`}
          </p>
        </div>

        {terms.length ? (
          results.length ? (
            <ul className="mt-10 grid gap-5 xs:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              <AnimatePresence mode="popLayout" initial={false}>
                {results.map((p) => (
                  <m.li
                    key={p.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25, ease: [0.33, 1, 0.68, 1] }}
                  >
                    <ProductCard product={p} headingLevel={2} />
                  </m.li>
                ))}
              </AnimatePresence>
            </ul>
          ) : (
            <div className="mt-10 rounded-md border border-white/10 bg-night-900 p-8">
              <h2 className="text-h3">No products match “{query.trim()}”</h2>
              <p className="mt-3 text-mist-300">Try a shorter word, or browse the categories below.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" onClick={() => update('')} className="inline-flex min-h-11 items-center rounded-sm bg-brand-500 px-5 font-display text-sm font-medium text-white hover:bg-brand-600">
                  Show all products
                </button>
                <Link href="/contact/#enquiry" className="inline-flex min-h-11 items-center rounded-sm border border-white/45 px-5 font-display text-sm font-medium text-accent-300 hover:bg-white/[0.04]">
                  Ask about a product
                </Link>
              </div>
            </div>
          )
        ) : (
          <div className="mt-4">
            {categories.map((c) => {
              const items = index.filter((p) => p.categorySlug === c.slug);
              return (
                <section key={c.slug} id={c.slug} aria-labelledby={`${c.slug}-title`} className="border-b border-white/10 py-10 last:border-b-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h2 id={`${c.slug}-title`} className="text-h3">
                      {c.name}
                      <span className="ml-3 font-sans text-base font-normal text-mist-300">
                        {items.length} {items.length === 1 ? 'product' : 'products'}
                      </span>
                    </h2>
                    <Link href={`/products/${c.slug}/`} className="font-display text-sm font-medium text-accent-300 underline-offset-4 hover:underline">
                      View category
                    </Link>
                  </div>
                  <ProductGrid products={items} className="mt-6" />
                </section>
              );
            })}
          </div>
        )}
      </MotionConfig>
    </LazyMotion>
  );
}
