import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { CATEGORIES } from '@/content/categories';
import { productsIn } from '@/content/products';
import type { Category } from '@/content/types';
import { cn } from '@/lib/cn';

/** Category tile: representative real photo, name and product count. One link. */
export function CategoryCard({ category, headingLevel = 3, className }: { category: Category; headingLevel?: 2 | 3; className?: string }) {
  const Heading = `h${headingLevel}` as const;
  const count = productsIn(category.slug).length;
  return (
    <article
      data-cursor="view"
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-md border border-white/10 bg-night-800 transition-[border-color,box-shadow,translate] duration-300 ease-out hover:-translate-y-1',
        'hover:border-white/15 hover:shadow-raised has-[a:focus-visible]:border-white/25',
        className,
      )}
    >
      <div data-img-reveal className="relative aspect-[16/11] overflow-hidden bg-photo">
        <Image
          src={category.image.src}
          alt=""
          width={category.image.width}
          height={category.image.height}
          sizes="(min-width: 1024px) 400px, 50vw"
          className="absolute inset-0 m-auto h-auto max-h-[86%] w-auto max-w-[86%] object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.08]"
        />
      </div>
      <div className="flex flex-1 items-end justify-between gap-4 p-4 sm:p-5">
        <div>
          <Heading className="text-h4">
            <Link
              href={`/products/${category.slug}/`}
              className="after:absolute after:inset-0 after:z-10 after:rounded-md focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent-500"
            >
              {category.name}
            </Link>
          </Heading>
          <p className="mt-1 text-sm text-mist-300">
            {count} {count === 1 ? 'product' : 'products'}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="hidden size-10 shrink-0 place-items-center rounded-pill border border-white/10 text-accent-300 transition-colors duration-150 group-hover:border-white/45 group-hover:bg-brand-500 group-hover:text-white sm:grid"
        >
          <ArrowRight className="size-4" strokeWidth={1.75} />
        </span>
      </div>
    </article>
  );
}

/** Links to the listing and each category page. Plain links (not tabs); the current one is marked. */
export function CategoryChips({ current, label = 'Product categories', className }: { current?: string; label?: string; className?: string }) {
  const chip =
    'inline-flex min-h-10 items-center rounded-pill border px-4 font-display text-sm font-medium transition-colors duration-150 border-white/10 bg-night-800 text-white hover:border-white/25 hover:text-accent-300 aria-[current=page]:border-white/45 aria-[current=page]:bg-brand-500 aria-[current=page]:text-white';
  return (
    <nav aria-label={label} className={className}>
      <ul className="flex flex-wrap gap-2">
        <li>
          <Link href="/products/" aria-current={current === 'all' ? 'page' : undefined} className={chip}>
            All products
          </Link>
        </li>
        {CATEGORIES.map((c) => (
          <li key={c.slug}>
            <Link href={`/products/${c.slug}/`} aria-current={current === c.slug ? 'page' : undefined} className={chip}>
              {c.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
