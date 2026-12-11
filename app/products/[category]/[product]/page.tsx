import { Phone } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { toCardData } from '@/content/cards';
import { CATEGORY_BY_SLUG } from '@/content/categories';
import { getProduct, PRODUCT_BY_SLUG, PRODUCTS, productHref, productsIn } from '@/content/products';
import { CONTACT } from '@/content/site';
import { pageMetadata, productJsonLd } from '@/lib/seo';
import { EnquirySection, StickyActionBar } from '@/components/layout/cta';
import { VideoPlayer } from '@/components/media/media-client';
import { FlowDiagram } from '@/components/product/FlowDiagram';
import { ProductHero } from '@/components/product/ProductHero';
import { MoreInCategory, RelatedNote } from '@/components/product/related';
import { SpecContent } from '@/components/product/spec';
import { ButtonLink } from '@/components/ui/Button';
import { JsonLd, Section, SectionHeading, type SectionTone } from '@/components/ui/primitives';

type Params = { params: Promise<{ category: string; product: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ category: p.category, product: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { category, product } = await params;
  const p = getProduct(category, product);
  if (!p) return {};
  return pageMetadata({ title: p.name, description: p.seoDescription, path: productHref(p), image: p.images.find((i) => i.kind === 'photo') });
}

export default async function ProductPage({ params }: Params) {
  const { category, product } = await params;
  const p = getProduct(category, product);
  if (!p) notFound();

  const cat = CATEGORY_BY_SLUG[p.category];
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products/' },
    { name: cat.name, href: `/products/${cat.slug}/` },
    { name: p.name, href: productHref(p) },
  ];
  const more = productsIn(p.category)
    .filter((o) => o.slug !== p.slug)
    .map(toCardData);
  const related = p.relations.flatMap((r) => {
    const target = PRODUCT_BY_SLUG[r.slug];
    return target ? [{ basis: r.basis, product: toCardData(target) }] : [];
  });

  // Sections after the specifications alternate between the two light tones, whichever ones a product has.
  let n = 0;
  const tone = (): SectionTone => (n++ % 2 === 0 ? 'surface' : 'light');

  return (
    <>
      <ProductHero product={p} category={cat} crumbs={crumbs} />

      {p.status === 'complete' && (
        <section id="specifications" aria-labelledby="specifications-title" className="section-y bg-night-800">
          <div className="container-site grid gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              <h2 id="specifications-title" className="text-h2">
                {p.contentHeading ?? 'Specifications'}
              </h2>
              <div className="mt-8">
                <SpecContent blocks={p.blocks} headingLevel={3} />
              </div>
            </div>
            {/* A plain block, not an <aside>: a complementary landmark may not sit inside the section. */}
            <div className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-28 rounded-md border border-white/10 bg-night-900 p-6">
                <p className="font-display text-h4 text-white">Ask about the {p.name}</p>
                <p className="mt-2 text-[0.9375rem] text-mist-300">Send an enquiry or call {CONTACT.phone.label}.</p>
                <div className="mt-5 grid gap-3">
                  <ButtonLink href="#enquiry">Send an enquiry</ButtonLink>
                  <ButtonLink href={CONTACT.phone.href} variant="secondary">
                    <Phone aria-hidden="true" strokeWidth={1.75} />
                    Call
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {p.flowDiagram && (
        <Section tone={tone()} aria-labelledby="flow-title">
          <div className="container-site">
            <SectionHeading id="flow-title" eyebrow="Process" title={p.flowDiagram.title} />
            <div className="mt-10">
              <FlowDiagram flow={p.flowDiagram} legendLabel="Legend" />
            </div>
          </div>
        </Section>
      )}

      {p.video && (
        <Section tone={tone()} aria-labelledby="video-title">
          <div className="container-site">
            <SectionHeading id="video-title" eyebrow="Video" title="Company video" />
            <div className="mt-10 max-w-4xl" data-frame>
              <VideoPlayer
                src={p.video.src}
                poster={p.video.poster}
                title={p.video.title}
                durationLabel={p.video.durationLabel}
                durationSpoken="1 minute 41 seconds"
              />
            </div>
          </div>
        </Section>
      )}

      {related.map((r) => (
        <RelatedNote key={r.product.slug} basis={r.basis} sourceName={p.name} product={r.product} tone={tone()} />
      ))}

      <MoreInCategory category={cat} products={more} tone={tone()} />

      <EnquirySection product={p.name} tone={tone()} title={p.status === 'complete' ? 'Send an enquiry' : 'Ask for details'} />

      <StickyActionBar />
      <JsonLd data={productJsonLd(p)} />
    </>
  );
}
