import type { Metadata } from 'next';
import { finderIndex } from '@/content/cards';
import { CATEGORIES } from '@/content/categories';
import { DESCRIPTIONS } from '@/content/descriptions';
import { PRODUCTS } from '@/content/products';
import { itemListJsonLd, pageMetadata } from '@/lib/seo';
import { EnquiryBand } from '@/components/layout/cta';
import { PageHeader } from '@/components/layout/page-parts';
import { CategoryChips } from '@/components/product/category';
import { ProductFinder } from '@/components/product/ProductFinder';
import { JsonLd } from '@/components/ui/primitives';

export const metadata: Metadata = pageMetadata({ title: 'Products', description: DESCRIPTIONS.products, path: '/products/' });

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Products', href: '/products/' },
        ]}
        eyebrow="Product range"
        title="Products"
        intro={<p>All {PRODUCTS.length} products, grouped by category.</p>}
      >
        <CategoryChips current="all" className="mt-8" />
      </PageHeader>

      <div className="container-site py-10 lg:py-14">
        <ProductFinder index={finderIndex()} categories={CATEGORIES.map(({ slug, name }) => ({ slug, name }))} />
      </div>

      <div className="container-site pb-14 lg:pb-20">
        <EnquiryBand />
      </div>

      <JsonLd data={itemListJsonLd(PRODUCTS)} />
    </>
  );
}
