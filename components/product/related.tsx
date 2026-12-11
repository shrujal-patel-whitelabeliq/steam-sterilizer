import type { ProductCardData } from '@/content/cards';
import type { Category } from '@/content/types';
import { ButtonLink } from '@/components/ui/Button';
import { InlineText, Section, SectionHeading, type SectionTone } from '@/components/ui/primitives';
import { CategoryChips } from './category';
import { ProductCard, ProductGrid } from './ProductCard';

/**
 * "Also available": shown only where the live site states the relationship (architecture §5.5),
 * quoting the sentence that states it.
 */
export function RelatedNote({ basis, sourceName, product, tone }: { basis: string; sourceName: string; product: ProductCardData; tone?: SectionTone }) {
  return (
    <Section tone={tone} aria-labelledby="related-title">
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <SectionHeading id="related-title" eyebrow="Related" title="Also available" />
          <figure className="mt-8" data-reveal>
            <blockquote className="border-l-2 border-accent-500 pl-5 text-lg leading-relaxed text-ink-850">
              <p>
                <InlineText text={basis} />
              </p>
            </blockquote>
            <figcaption className="mt-3 pl-5 text-sm text-ink-600">From the {sourceName} specifications</figcaption>
          </figure>
        </div>
        <div className="lg:col-span-5">
          <ProductCard product={product} showSpec sizes="(min-width: 1024px) 480px, 100vw" />
        </div>
      </div>
    </Section>
  );
}

/** Navigation within the category. Not a compatibility claim. */
export function MoreInCategory({ category, products, tone }: { category: Category; products: ProductCardData[]; tone?: SectionTone }) {
  if (!products.length) {
    return (
      <Section tone={tone} aria-labelledby="more-title">
        <div className="container-site">
          <SectionHeading id="more-title" eyebrow="Products" title="Other categories" />
          <CategoryChips label="Other product categories" className="mt-8" />
        </div>
      </Section>
    );
  }
  return (
    <Section tone={tone} aria-labelledby="more-title">
      <div className="container-site">
        <SectionHeading
          id="more-title"
          eyebrow="Products"
          title={`More in ${category.name}`}
          action={
            <ButtonLink href={`/products/${category.slug}/`} variant="secondary">
              View category
            </ButtonLink>
          }
        />
        <ProductGrid products={products} showSpec className="mt-10" />
      </div>
    </Section>
  );
}
