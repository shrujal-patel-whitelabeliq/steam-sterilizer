// Homepage sections (architecture §6). Server components; motion comes from data attributes.
import { ArrowRight, ArrowUpRight, Pause, Play, Quote } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { toCardData } from '@/content/cards';
import { FEATURED_PRODUCT_SLUGS } from '@/content/catalog';
import { CATEGORIES } from '@/content/categories';
import { CLIENT_LOGOS } from '@/content/clients';
import { GALLERY_PREVIEW, HERO_IMAGE, HOME_FACTS, QUALITY_OBJECTIVE, RAIL_IMAGES, RD_TEXT } from '@/content/home';
import { INDUSTRIES } from '@/content/industries';
import { COMPANY_VIDEO, PRODUCT_BY_SLUG, PRODUCTS, productHref } from '@/content/products';
import { SITE } from '@/content/site';
import { cn } from '@/lib/cn';
import { ClientsMarquee } from '@/components/media/logos';
import { RailControls, VideoPlayer } from '@/components/media/media-client';
import { CategoryCard } from '@/components/product/category';
import { FlowDiagram } from '@/components/product/FlowDiagram';
import { ProductCard } from '@/components/product/ProductCard';
import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow, Section, SectionHeading } from '@/components/ui/primitives';

const rise = (i: number) => ({ ['--rise-index' as string]: i });

/**
 * Splits a heading into words, each behind its own mask, for the CSS word-rise entrance.
 * The words stay real text in one heading, so it reads as one phrase to assistive technology.
 */
function MaskedWords({ text }: { text: string }) {
  return text.split(' ').map((word, i, all) => (
    <span key={i}>
      <span className="hero-word">
        <span style={{ ['--w' as string]: i }}>{word}</span>
      </span>
      {i < all.length - 1 ? ' ' : null}
    </span>
  ));
}

export function HomeHero() {
  const { image, product } = HERO_IMAGE;
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
      <div aria-hidden="true" className="hero-glow -top-40 right-[-10%] size-[38rem] bg-brand-100/70" />
      <div aria-hidden="true" className="hero-glow bottom-[-30%] left-[-15%] size-[30rem] bg-accent-100/60 [animation-delay:-9s]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--color-brand-50)_1px,transparent_1px),linear-gradient(90deg,var(--color-brand-50)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_70%_40%,#000_20%,transparent_70%)]"
      />
      <div className="container-site relative grid items-center gap-10 pt-10 pb-14 lg:grid-cols-12 lg:gap-12 lg:pt-16 lg:pb-24">
        <div className="lg:col-span-6">
          <div data-hero-rise style={rise(0)}>
            <Eyebrow>JB Brothers, Ahmedabad</Eyebrow>
          </div>
          <h1 id="hero-title" className="mt-5 text-display text-brand-800">
            <MaskedWords text={SITE.heroHeading} />
          </h1>
          <div className="mt-8 flex flex-wrap gap-3" data-hero-rise style={rise(2)}>
            <ButtonLink href="/products/" size="lg" data-magnetic>
              Explore products
              <ArrowRight aria-hidden="true" strokeWidth={1.75} />
            </ButtonLink>
            <ButtonLink href="#enquiry" size="lg" variant="secondary" data-magnetic>
              Send an enquiry
            </ButtonLink>
          </div>
          {/* Hidden on phones, where the category grid follows straight after the hero. */}
          <nav aria-label="Product categories" className="mt-10 hidden sm:block" data-hero-rise style={rise(3)}>
            <ul className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/products/${c.slug}/`}
                    className="inline-flex min-h-9 items-center rounded-pill border border-line bg-white px-3.5 text-sm text-ink-850 transition-colors duration-150 hover:border-brand-300 hover:text-brand-500"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="lg:col-span-6">
          <div data-drift>
            <figure data-hero-media className="relative overflow-hidden rounded-md bg-photo">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(min-width: 1320px) 620px, (min-width: 1024px) 48vw, 100vw"
                preload
                fetchPriority="high"
                className="h-auto w-full"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-900/85 to-transparent px-5 pt-12 pb-4">
                <Link href={product.href} className="inline-flex items-center gap-1.5 font-display text-[0.9375rem] font-medium text-white underline-offset-4 hover:underline">
                  {product.name}
                  <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
                </Link>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturedCategories() {
  return (
    <Section tone="surface" aria-labelledby="categories-title">
      <div className="container-site">
        <SectionHeading
          id="categories-title"
          eyebrow="Products"
          title="Product categories"
          action={
            <ButtonLink href="/products/" variant="secondary">
              All products ({PRODUCTS.length})
            </ButtonLink>
          }
        />
        <ul data-stagger className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <CategoryCard category={c} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/**
 * Kinetic category band (M-KINETIC). The category names loop in large type and lean into the scroll.
 * Decorative: the same names are links in the hero and the category grid, so the moving copy is
 * aria-hidden. The loop has a Pause button (WCAG 2.2.2) and stays still under reduced motion.
 */
export function KineticBand() {
  return (
    <div data-marquee data-kinetic data-marquee-speed="70" className="marquee kinetic group/marquee relative overflow-hidden bg-brand-800 py-10 sm:py-14">
      <div data-marquee-track className="marquee-track" aria-hidden="true">
        <ul className="marquee-group">
          {CATEGORIES.map((c) => (
            <li key={c.slug} className="kinetic-item">
              {c.name}
              <span className="inline-block size-[0.22em] shrink-0 rounded-full bg-amber-500" />
            </li>
          ))}
        </ul>
      </div>
      <div className="container-site mt-6 flex justify-end">
        <button
          type="button"
          data-marquee-toggle
          hidden
          className="inline-flex min-h-11 items-center gap-2 rounded-pill border border-white/25 px-4 font-display text-sm font-medium text-white hover:border-white"
        >
          <Pause aria-hidden="true" className="size-4 group-data-paused/marquee:hidden" strokeWidth={1.75} />
          <Play aria-hidden="true" className="hidden size-4 group-data-paused/marquee:block" strokeWidth={1.75} />
          <span className="group-data-paused/marquee:hidden">Pause moving text</span>
          <span className="hidden group-data-paused/marquee:inline">Play moving text</span>
        </button>
      </div>
    </div>
  );
}

export function FeaturedProducts() {
  const featured = FEATURED_PRODUCT_SLUGS.map((s) => toCardData(PRODUCT_BY_SLUG[s]!));
  return (
    <Section aria-labelledby="featured-title">
      <div className="container-site">
        <SectionHeading id="featured-title" eyebrow="Featured" title="Steam sterilizers" />
        <ul data-stagger className="mt-12 grid gap-5 md:grid-cols-3">
          {featured.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} size="lg" showSpec showCategory={false} sizes="(min-width: 768px) 33vw, 100vw" />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function ProcessShowcase() {
  const product = PRODUCT_BY_SLUG['semi-continuous-steam-sterilizer']!;
  const flow = product.flowDiagram!;
  return (
    <Section tone="surface" aria-labelledby="process-title">
      <div className="container-site">
        <SectionHeading
          id="process-title"
          eyebrow="Process"
          title={flow.title}
          lead={
            <p>
              From the{' '}
              <Link href={productHref(product)} className="link">
                {product.name}
              </Link>{' '}
              specifications.
            </p>
          }
        />
        <div className="mt-12">
          <FlowDiagram flow={flow} legendLabel="Legend" />
        </div>
      </div>
    </Section>
  );
}

export function IndustriesStrip() {
  return (
    <Section tone="dark" aria-labelledby="industries-title">
      <div className="container-site">
        <SectionHeading
          id="industries-title"
          tone="dark"
          eyebrow="Industries"
          title="What We Do"
          action={
            <ButtonLink href="/industries/" variant="outline-inverse">
              View industries
            </ButtonLink>
          }
        />
        <ul data-stagger className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 lg:grid-cols-4">
          {INDUSTRIES.map((ind) => (
            <li key={ind.slug} className="bg-ink-900">
              <Link href={`/industries/#${ind.slug}`} className="group flex h-full flex-col gap-6 p-6 transition-colors duration-150 hover:bg-ink-800 sm:p-8">
                <Image src={ind.icon.src} alt="" width={64} height={64} className="size-12 sm:size-16" />
                <span className="flex items-center justify-between gap-2 font-display text-lg font-medium text-white">
                  {ind.name}
                  <ArrowRight aria-hidden="true" className="size-5 text-amber-500 transition-transform duration-150 group-hover:translate-x-1" strokeWidth={1.75} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function FactsGrid() {
  const figures = HOME_FACTS.filter((f) => f.kind === 'figure');
  const quotes = HOME_FACTS.filter((f) => f.kind === 'quote');
  const sourceLink = 'mt-auto inline-flex items-center gap-1 pt-5 text-sm text-brand-500 underline-offset-4 hover:underline';
  return (
    <Section aria-labelledby="facts-title">
      <div className="container-site">
        <SectionHeading id="facts-title" eyebrow="Company profile" title="Why JB Brothers" />
        <ul data-stagger className="mt-12 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {figures.map((f) => (
            <li key={f.label} className="flex flex-col bg-white p-6 sm:p-8">
              <p className="font-display text-brand-800">
                <span className="text-[clamp(2.5rem,3vw+1rem,3.5rem)] leading-none font-medium [font-variant-numeric:tabular-nums]">
                  <span data-count aria-hidden="true">
                    {f.value}
                  </span>
                  <span className="sr-only">{f.value}</span>
                </span>
                {f.unit && <span className="ml-2 text-lg text-accent-700">{f.unit}</span>}
              </p>
              <p className="mt-3 text-ink-850">{f.label}</p>
              <Link href={f.source.href} className={sourceLink}>
                Source: {f.source.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul data-stagger className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {quotes.map((f) => (
            <li key={f.text} className="flex flex-col rounded-md border border-line bg-surface p-6">
              <Quote aria-hidden="true" className="size-6 text-accent-500" strokeWidth={1.5} />
              <p className="mt-4 eyebrow text-accent-700">{f.label}</p>
              <blockquote className="mt-2 text-ink-850">
                <p>{f.text}</p>
              </blockquote>
              <Link href={f.source.href} className={sourceLink}>
                Source: {f.source.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function ManufacturingRail() {
  return (
    <Section tone="surface" aria-labelledby="plant-title">
      <div className="container-site">
        <SectionHeading id="plant-title" eyebrow="Manufacturing" title="Plant and equipment" action={<RailControls railId="plant-rail" label="Scroll the photos" />} />
      </div>
      <ul id="plant-rail" className="rail mt-12" aria-label="Plant and equipment photos" tabIndex={0}>
        {RAIL_IMAGES.map(({ image, product }) => (
          <li key={image.src}>
            <figure className="flex h-full flex-col overflow-hidden rounded-md border border-line bg-white">
              <div data-img-reveal className="relative aspect-[4/3] overflow-hidden bg-photo">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 1024px) 480px, 82vw"
                  className="absolute inset-0 m-auto h-auto max-h-full w-auto max-w-full object-contain"
                />
              </div>
              <figcaption className="flex flex-1 items-center justify-between gap-3 p-4">
                <Link href={product.href} className="font-display text-[0.9375rem] font-medium text-brand-700 underline-offset-4 hover:underline">
                  {product.name}
                </Link>
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-brand-400" strokeWidth={1.75} />
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function RDQuality() {
  return (
    <Section tone="indigo" aria-labelledby="rd-title">
      <div className="container-site">
        <SectionHeading id="rd-title" tone="dark" eyebrow="Company" title="R & D and Quality" />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {[
            { title: 'R & D', text: RD_TEXT, href: '/r-d/', link: 'Read R & D' },
            { title: 'Quality Objective:', text: QUALITY_OBJECTIVE, href: '/quality/', link: 'Read Quality Objective and Policy' },
          ].map((b) => (
            <article key={b.href} data-reveal className="flex flex-col rounded-md border border-white/10 bg-white/[0.04] p-6 sm:p-8">
              <h3 className="flex items-center gap-3 text-h3">
                <span aria-hidden="true" className="h-0.5 w-6 bg-amber-500" />
                {b.title}
              </h3>
              <p className="mt-4 leading-relaxed text-brand-100">{b.text}</p>
              <Link href={b.href} className="mt-auto inline-flex items-center gap-1.5 pt-6 font-display text-sm font-medium text-white underline decoration-amber-500 underline-offset-4">
                {b.link}
                <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function GalleryPreview() {
  return (
    <Section aria-labelledby="gallery-title">
      <div className="container-site">
        <SectionHeading
          id="gallery-title"
          eyebrow="Gallery"
          title="The Gallery"
          action={
            <ButtonLink href="/gallery/" variant="secondary">
              View All Gallery
            </ButtonLink>
          }
        />
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <div data-frame className="col-span-2 overflow-hidden rounded-md lg:row-span-2">
            <VideoPlayer
              src={COMPANY_VIDEO.src}
              poster={COMPANY_VIDEO.poster}
              title={COMPANY_VIDEO.title}
              durationLabel={COMPANY_VIDEO.durationLabel}
              durationSpoken="1 minute 41 seconds"
              className="lg:aspect-auto lg:h-full"
            />
          </div>
          {GALLERY_PREVIEW.map((g, i) => (
            <Link
              key={g.liveId}
              href={g.product?.href ?? '/gallery/'}
              data-img-reveal
              data-parallax
              data-cursor="view"
              className={cn('group relative block aspect-square overflow-hidden rounded-md border border-line bg-photo', i >= 4 && 'hidden sm:block')}
            >
              <Image
                src={g.image.src}
                alt={g.product ? `${g.image.alt} (${g.product.name})` : g.image.alt}
                width={g.image.width}
                height={g.image.height}
                sizes="(min-width: 1024px) 300px, 50vw"
                className="absolute inset-0 m-auto h-auto max-h-[88%] w-auto max-w-[88%] object-contain mix-blend-multiply transition-transform duration-300 ease-out group-hover:scale-[1.04]"
              />
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function ClientsSection() {
  return (
    <Section tone="surface" aria-labelledby="clients-title">
      <div className="container-site">
        <SectionHeading
          id="clients-title"
          eyebrow="Clients"
          title="Our Clients"
          action={
            <ButtonLink href="/our-clients/" variant="secondary">
              Full client list
            </ButtonLink>
          }
        />
      </div>
      <div className="mt-12">
        <ClientsMarquee logos={CLIENT_LOGOS} label="Client logos" />
      </div>
    </Section>
  );
}
