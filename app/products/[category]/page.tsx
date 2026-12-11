import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { toCardData } from '@/content/cards';
import { CATEGORIES, getCategory } from '@/content/categories';
import { categoryDescription } from '@/content/descriptions';
import { PRODUCTS, productsIn } from '@/content/products';
import { itemListJsonLd, pageMetadata } from '@/lib/seo';
import { EnquiryBand } from '@/components/layout/cta';
import { PageHeader } from '@/components/layout/page-parts';
import { CategoryCard, CategoryChips } from '@/components/product/category';
import { ProductGrid } from '@/components/product/ProductCard';
import { ButtonLink } from '@/components/ui/Button';
import { JsonLd, Section, SectionHeading } from '@/components/ui/primitives';

type Params = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) return {};
  return pageMetadata({ title: c.name, description: categoryDescription(c), path: `/products/${c.slug}/`, image: c.image });
}

export default async function CategoryPage({ params }: Params) {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) notFound();
  const items = productsIn(c.slug);
  const others = CATEGORIES.filter((o) => o.slug !== c.slug);

  return (
    <>
      <PageHeader
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Products', href: '/products/' },
          { name: c.name, href: `/products/${c.slug}/` },
        ]}
        eyebrow="Product category"
        title={c.name}
        intro={
          <p>
            {items.length} {items.length === 1 ? 'product' : 'products'}
          </p>
        }
      >
        <CategoryChips current={c.slug} className="mt-8" />
      </PageHeader>

      <div className="container-site py-12 lg:py-16">
        <ProductGrid products={items.map(toCardData)} headingLevel={2} showSpec columns={3} />
      </div>

      <Section tone="surface" aria-labelledby="other-categories-title">
        <div className="container-site">
          <SectionHeading
            id="other-categories-title"
            eyebrow="Products"
            title="Other categories"
            action={
              <ButtonLink href="/products/" variant="secondary">
                All products ({PRODUCTS.length})
              </ButtonLink>
            }
          />
          <ul data-stagger className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <CategoryCard category={o} />
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <div className="container-site py-14 lg:py-20">
        <EnquiryBand />
      </div>

      <JsonLd data={itemListJsonLd(items)} />
    </>
  );
}
