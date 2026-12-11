import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { ProductCardData } from '@/content/cards';
import { cn } from '@/lib/cn';
import { Badge, InlineText } from '@/components/ui/primitives';

const DEFAULT_SIZES = '(min-width: 1536px) 320px, (min-width: 1024px) 400px, (min-width: 480px) 50vw, 100vw';

/** Typographic tile for products with no published photo. Decorative: the name is in the card heading. */
export function ProductPlaceholderTile({ name, className }: { name: string; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'absolute inset-0 flex items-end bg-night-900 p-5',
        'bg-[linear-gradient(var(--color-brand-100)_1px,transparent_1px),linear-gradient(90deg,var(--color-brand-100)_1px,transparent_1px)] bg-[size:24px_24px]',
        className,
      )}
    >
      <span className="font-display text-xl leading-tight font-medium text-brand-300">{name}</span>
    </div>
  );
}

/**
 * The reusable product card. The whole card is one link whose accessible name is the product name;
 * the photo is decorative here (alt="") so it isn't announced twice.
 */
export function ProductCard({
  product,
  size = 'md',
  headingLevel = 3,
  showSpec = false,
  showCategory = true,
  sizes = DEFAULT_SIZES,
  className,
}: {
  product: ProductCardData;
  size?: 'md' | 'lg';
  headingLevel?: 2 | 3 | 4;
  showSpec?: boolean;
  showCategory?: boolean;
  sizes?: string;
  className?: string;
}) {
  const Heading = `h${headingLevel}` as const;
  const onRequest = product.status === 'details-on-request';
  return (
    <article
      data-cursor="view"
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-md border border-white/10 bg-night-800 transition-[border-color,box-shadow,translate] duration-300 ease-out hover:-translate-y-1',
        'hover:border-white/15 hover:shadow-raised has-[a:focus-visible]:border-white/25',
        className,
      )}
    >
      <div data-img-reveal className={cn('relative overflow-hidden bg-photo', size === 'lg' ? 'aspect-[5/4]' : 'aspect-[4/3]')}>
        {product.image ? (
          <Image
            src={product.image.src}
            alt=""
            width={product.image.width}
            height={product.image.height}
            sizes={sizes}
            className="absolute inset-0 m-auto h-auto max-h-[86%] w-auto max-w-[86%] object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.08]"
          />
        ) : (
          <ProductPlaceholderTile name={product.name} />
        )}
        {onRequest && (
          <Badge variant="info" className="absolute top-3 left-3">
            Details on request
          </Badge>
        )}
      </div>
      <div className={cn('flex flex-1 flex-col', size === 'lg' ? 'p-6' : 'p-5')}>
        {showCategory && <p className="eyebrow text-accent-300">{product.categoryName}</p>}
        <Heading className={cn(size === 'lg' ? 'text-h3' : 'text-h4', showCategory && 'mt-2')}>
          <Link
            href={product.href}
            className="after:absolute after:inset-0 after:z-10 after:rounded-md focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent-500"
          >
            {product.name}
          </Link>
        </Heading>
        {showSpec && product.spec && (
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-mist-300">
            <InlineText text={product.spec} />
          </p>
        )}
        <span aria-hidden="true" className="mt-auto inline-flex items-center gap-1.5 pt-5 font-display text-sm font-medium text-accent-300">
          {onRequest ? 'View details' : 'View specifications'}
          <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-1" strokeWidth={1.75} />
        </span>
      </div>
    </article>
  );
}

/** Responsive card grid: 1 column < 480 px, 2 ≥ 480, 3 ≥ 1024, 4 ≥ 1536. List semantics; cards enter in batches (M-STAGGER). */
export function ProductGrid({
  products,
  headingLevel = 3,
  showSpec,
  columns = 4,
  className,
}: {
  products: ProductCardData[];
  headingLevel?: 2 | 3 | 4;
  showSpec?: boolean;
  columns?: 3 | 4;
  className?: string;
}) {
  return (
    <ul data-stagger className={cn('grid gap-5 xs:grid-cols-2 lg:grid-cols-3', columns === 4 && '2xl:grid-cols-4', className)}>
      {products.map((p) => (
        <li key={p.slug}>
          <ProductCard product={p} headingLevel={headingLevel} showSpec={showSpec} />
        </li>
      ))}
    </ul>
  );
}
