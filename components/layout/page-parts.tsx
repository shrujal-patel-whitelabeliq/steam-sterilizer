import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { breadcrumbJsonLd, type Crumb } from '@/lib/seo';
import { Eyebrow, JsonLd } from '@/components/ui/primitives';

export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only rounded-sm bg-brand-500 px-5 py-3 font-display font-medium text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100]"
    >
      Skip to main content
    </a>
  );
}

/** Breadcrumb trail (the last item is the current page) plus BreadcrumbList JSON-LD. */
export function Breadcrumbs({ items, tone = 'light' }: { items: Crumb[]; tone?: 'light' | 'dark' }) {
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className={cn('flex flex-wrap items-center gap-x-1.5 gap-y-1 text-meta', tone === 'dark' ? 'text-brand-200' : 'text-mist-300')}>
          {items.map((c, i) => {
            const last = i === items.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight aria-hidden="true" className="size-3.5 shrink-0 opacity-60" strokeWidth={1.75} />}
                <Link
                  href={c.href}
                  aria-current={last ? 'page' : undefined}
                  className={cn(
                    'inline-flex min-h-6 items-center underline-offset-4 hover:underline',
                    last && (tone === 'dark' ? 'text-white' : 'text-white'),
                  )}
                >
                  {c.name}
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(items)} />
    </>
  );
}

/** Inner-page header: breadcrumbs, eyebrow, the page's single H1 and an optional intro or aside. */
export function PageHeader({
  crumbs,
  eyebrow,
  title,
  intro,
  aside,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden border-b border-white/10 bg-night-900">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 bg-[linear-gradient(var(--color-brand-100)_1px,transparent_1px),linear-gradient(90deg,var(--color-brand-100)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:linear-gradient(90deg,transparent,#000_60%)] opacity-70 md:block"
      />
      <div className="container-site relative pt-7 pb-12 lg:pb-16">
        <Breadcrumbs items={crumbs} />
        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end">
          <div className={aside ? 'lg:col-span-8' : 'lg:col-span-10'}>
            {eyebrow && (
              <div data-hero-rise style={{ ['--rise-index' as string]: 0 }}>
                <Eyebrow>{eyebrow}</Eyebrow>
              </div>
            )}
            <h1 className={cn('text-h1', eyebrow && 'mt-4')} data-hero-rise style={{ ['--rise-index' as string]: 1 }}>
              {title}
            </h1>
            {intro && (
              <div className="mt-5 max-w-2xl text-lg leading-relaxed text-mist-300" data-hero-rise style={{ ['--rise-index' as string]: 2 }}>
                {intro}
              </div>
            )}
            {children}
          </div>
          {aside && <div className="lg:col-span-4">{aside}</div>}
        </div>
      </div>
    </div>
  );
}
