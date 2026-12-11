import { Phone } from 'lucide-react';
import Link from 'next/link';
import { CONTACT } from '@/content/site';
import type { Category, Product } from '@/content/types';
import type { Crumb } from '@/lib/seo';
import { Breadcrumbs } from '@/components/layout/page-parts';
import { ProductMedia } from '@/components/media/media-client';
import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/primitives';
import { ProductPlaceholderTile } from './ProductCard';
import { DetailsOnRequest, KeySpecs } from './spec';

const rise = (i: number) => ({ ['--rise-index' as string]: i });

/**
 * Product detail top. The name comes first in the source order (so it's read first and leads on small
 * screens); on desktop the media sits on the left across both rows, with the name and key specs beside it.
 */
export function ProductHero({ product, category, crumbs }: { product: Product; category: Category; crumbs: Crumb[] }) {
  const onRequest = product.status === 'details-on-request';
  return (
    <div className="border-b border-white/10 bg-night-800">
      <div className="container-site pt-7 pb-12 lg:pb-16">
        <Breadcrumbs items={crumbs} />
        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-8">
          <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1">
            <div data-hero-rise style={rise(0)}>
              <Eyebrow>
                <Link href={`/products/${category.slug}/`} className="underline-offset-4 hover:underline">
                  {category.name}
                </Link>
              </Eyebrow>
            </div>
            <h1 className="mt-4 text-h1" data-hero-rise style={rise(1)}>
              {product.name}
            </h1>
            <div className="mt-7 flex flex-wrap gap-3" data-hero-rise style={rise(2)}>
              <ButtonLink href="#enquiry" size="lg">
                Send an enquiry
              </ButtonLink>
              <ButtonLink href={CONTACT.phone.href} size="lg" variant="secondary">
                <Phone aria-hidden="true" strokeWidth={1.75} />
                Call {CONTACT.phone.label}
              </ButtonLink>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-7 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            {product.images.length ? (
              <ProductMedia images={product.images} productName={product.name} />
            ) : (
              <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-white/10">
                <ProductPlaceholderTile name={product.name} className="p-8 [&>span]:text-3xl" />
              </div>
            )}
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:self-start">
            {onRequest ? <DetailsOnRequest productName={product.name} /> : <KeySpecs specs={product.keySpecs} fullSpecsId="specifications" />}
          </div>
        </div>
      </div>
    </div>
  );
}
