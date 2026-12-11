// Homepage sections (architecture §6). Server components; motion comes from data attributes.
import { ArrowDownRight, ArrowRight, ArrowUpRight, Plus, Quote } from 'lucide-react';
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

/** Circular text badge for the hero (M-BADGE). Decorative: the words are the site's own title. */
function RotatingBadge() {
  const text = 'LEADING FOOD PROCESSING MACHINERY COMPANY \u2022 JB BROTHERS \u2022 ';
  return (
    <div aria-hidden="true" className="relative grid size-32 place-items-center rounded-full bg-night-950/80 backdrop-blur-md sm:size-36">
      <svg viewBox="0 0 120 120" className="badge-spin absolute inset-0 size-full">
        <defs>
          <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text className="fill-white font-display text-[8.4px] font-medium tracking-[0.18em]">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <span className="grid size-12 place-items-center rounded-full bg-accent-500 text-night-950">
        <ArrowDownRight className="size-5" strokeWidth={1.75} />
      </span>
    </div>
  );
}

/**
 * Floating objects (M-OBJECTS): outlined rings, dots, a plus and a square that bob slowly in CSS and
 * shift in depth with the mouse (data-depth, desktop fine pointers). Purely decorative.
 */
function FloatingObjects() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div data-depth="0.02" className="absolute top-[12%] right-[4%] size-[34rem] max-w-[90vw]">
        <span className="float-slow block size-full rounded-full border border-white/[0.07]" />
      </div>
      <div data-depth="0.035" className="absolute top-[22%] right-[14%] size-[22rem] max-w-[70vw]">
        <span className="spin-slow block size-full rounded-full border border-dashed border-accent-500/25" />
      </div>
      <div data-depth="0.09" className="absolute top-[18%] left-[46%] hidden lg:block">
        <span className="float-a block size-4 rounded-full bg-accent-400 shadow-[0_0_24px_4px_rgb(0_154_211/0.6)]" />
      </div>
      <div data-depth="0.06" className="absolute bottom-[18%] left-[42%] hidden lg:block">
        <span className="float-b block text-amber-500">
          <Plus className="size-8" strokeWidth={1.25} />
        </span>
      </div>
      <div data-depth="0.07" className="absolute top-[14%] left-[6%] hidden sm:block">
        <span className="spin-mid block size-10 rotate-12 rounded-sm border border-brand-300/40" />
      </div>
      <div data-depth="0.045" className="absolute bottom-[10%] left-[8%] hidden md:block">
        <span className="float-a block h-20 w-28 bg-[radial-gradient(rgb(255_255_255/0.35)_1px,transparent_1.5px)] bg-[size:12px_12px]" />
      </div>
      <div data-depth="0.11" className="absolute right-[6%] bottom-[16%] hidden lg:block">
        <span className="float-b block size-3 rounded-full bg-amber-500 shadow-[0_0_20px_3px_rgb(237_184_32/0.55)]" />
      </div>
      <div data-depth="0.05" className="absolute top-[58%] right-[44%] hidden lg:block">
        <span className="spin-slow block size-16 rounded-full border-2 border-transparent border-t-accent-400/70 border-r-accent-400/30" />
      </div>
    </div>
  );
}

/** A few slow floating objects for darker sections further down the page (M-OBJECTS). Decorative. */
function AmbientObjects() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <span className="float-slow absolute -top-24 -right-24 block size-80 rounded-full border border-white/[0.06]" />
      <span className="spin-slow absolute top-1/3 -right-10 block size-40 rounded-full border border-dashed border-accent-500/20" />
      <span className="float-a absolute bottom-16 left-[8%] block size-3 rounded-full bg-accent-400 shadow-[0_0_20px_3px_rgb(0_154_211/0.5)]" />
      <span className="float-b absolute top-20 left-[45%] block text-amber-500/70">
        <Plus className="size-6" strokeWidth={1.25} />
      </span>
    </div>
  );
}

export function HomeHero() {
  const { image, product } = HERO_IMAGE;
  return (
    <section
      aria-labelledby="hero-title"
      data-depth-scope
      className="relative isolate flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-night-950"
    >
      <div aria-hidden="true" className="hero-glow -top-48 right-[-12%] -z-10 size-[44rem] bg-brand-500/45" />
      <div aria-hidden="true" className="hero-glow bottom-[-35%] left-[-18%] -z-10 size-[36rem] bg-accent-500/25 [animation-delay:-9s]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgb(255_255_255/0.045)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.045)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_60%_45%,#000_15%,transparent_72%)]"
      />
      <FloatingObjects />
      <div className="container-site relative grid w-full items-center gap-12 pt-14 pb-24 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="lg:col-span-6">
          <div data-hero-rise style={rise(0)}>
            <Eyebrow tone="dark">JB Brothers, Ahmedabad</Eyebrow>
          </div>
          <h1 id="hero-title" className="mt-6 text-display text-white">
            <MaskedWords text={SITE.heroHeading} />
          </h1>
          <div className="mt-10 flex flex-wrap gap-3" data-hero-rise style={rise(2)}>
            <ButtonLink href="/products/" size="lg" data-magnetic>
              Explore products
              <ArrowRight aria-hidden="true" strokeWidth={1.75} />
            </ButtonLink>
            <ButtonLink href="#enquiry" size="lg" variant="secondary" data-magnetic>
              Send an enquiry
            </ButtonLink>
          </div>
          {/* Hidden on phones, where the category grid follows straight after the hero. */}
          <nav aria-label="Product categories" className="mt-12 hidden sm:block" data-hero-rise style={rise(3)}>
            <ul className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/products/${c.slug}/`}
                    className="inline-flex min-h-9 items-center rounded-pill border border-white/15 bg-white/[0.04] px-3.5 text-sm text-mist-300 backdrop-blur-sm transition-colors duration-150 hover:border-accent-400 hover:text-white"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="relative lg:col-span-6">
          <div data-drift>
            <div data-depth="0.015">
              <div data-tilt className="relative">
                <div aria-hidden="true" className="absolute -inset-px rounded-md bg-[linear-gradient(135deg,var(--color-accent-500),transparent_40%,transparent_60%,var(--color-brand-400))] opacity-70" />
                <figure data-hero-media className="relative overflow-hidden rounded-md bg-photo shadow-[0_40px_80px_-30px_rgb(0_154_211/0.45)]">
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
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night-950/90 to-transparent px-5 pt-12 pb-4 ">
                    <Link href={product.href} className="inline-flex items-center gap-1.5 font-display text-[0.9375rem] font-medium text-white underline-offset-4 hover:underline">
                      {product.name}
                      <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
                    </Link>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
          <div data-depth="0.05" className="absolute -top-14 -right-4 hidden sm:block lg:-right-10">
            <RotatingBadge />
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
 * aria-hidden. It stays still under reduced motion; no pause button (removed at the client's request).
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
      <AmbientObjects />
      <div className="container-site relative">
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
            <li key={ind.slug} className="bg-night-950">
              <Link href={`/industries/#${ind.slug}`} className="group flex h-full flex-col gap-6 p-6 transition-colors duration-150 hover:bg-night-800 sm:p-8">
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
  const sourceLink = 'mt-auto inline-flex items-center gap-1 pt-5 text-sm text-accent-300 underline-offset-4 hover:underline';
  return (
    <Section aria-labelledby="facts-title">
      <div className="container-site">
        <SectionHeading id="facts-title" eyebrow="Company profile" title="Why JB Brothers" />
        <ul data-stagger className="mt-12 grid gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {figures.map((f) => (
            <li key={f.label} className="flex flex-col bg-night-800 p-6 sm:p-8">
              <p className="font-display text-white">
                <span className="text-[clamp(2.5rem,3vw+1rem,3.5rem)] leading-none font-medium [font-variant-numeric:tabular-nums]">
                  <span data-count aria-hidden="true">
                    {f.value}
                  </span>
                  <span className="sr-only">{f.value}</span>
                </span>
                {f.unit && <span className="ml-2 text-lg text-accent-300">{f.unit}</span>}
              </p>
              <p className="mt-3 text-white">{f.label}</p>
              <Link href={f.source.href} className={sourceLink}>
                Source: {f.source.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul data-stagger className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {quotes.map((f) => (
            <li key={f.text} className="flex flex-col rounded-md border border-white/10 bg-night-900 p-6">
              <Quote aria-hidden="true" className="size-6 text-accent-500" strokeWidth={1.5} />
              <p className="mt-4 eyebrow text-accent-300">{f.label}</p>
              <blockquote className="mt-2 text-white">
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
            <figure className="flex h-full flex-col overflow-hidden rounded-md border border-white/10 bg-night-800">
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
                <Link href={product.href} className="font-display text-[0.9375rem] font-medium text-white underline-offset-4 hover:underline">
                  {product.name}
                </Link>
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-brand-300" strokeWidth={1.75} />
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
      <AmbientObjects />
      <div className="container-site relative">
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
              className={cn('group relative block aspect-square overflow-hidden rounded-md border border-white/10 bg-photo', i >= 4 && 'hidden sm:block')}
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
