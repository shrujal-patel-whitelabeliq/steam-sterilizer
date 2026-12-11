import { describe, expect, it } from 'vitest';
import { CATEGORIES } from '@/content/categories';
import { companyExcerpt } from '@/content/company';
import { categoryDescription, DESCRIPTIONS } from '@/content/descriptions';
import { HOME_FACTS, QUALITY_OBJECTIVE, RD_TEXT } from '@/content/home';
import { PRODUCTS, productHref, SNAPSHOT } from '@/content/products';
import { nextRedirects, REDIRECT_RULES } from '@/content/redirects';
import { SITE_PATHS } from '@/lib/routes';
import { breadcrumbJsonLd, itemListJsonLd, organizationJsonLd, pageMetadata, productJsonLd, websiteJsonLd } from '@/lib/seo';

const flatPageText = (slug: string) =>
  SNAPSHOT.pages
    .find((p) => p.slug === slug)!
    .blocks.flatMap((b) => (b.type === 'paragraph' || b.type === 'heading' ? [b.text.replace(/\n/g, ' ')] : []))
    .join(' ');

describe('routes', () => {
  it('lists 44 unique pages: home, products, 6 categories, 21 products, industries, gallery, 11 company pages, contact, feedback', () => {
    expect(SITE_PATHS).toHaveLength(44);
    expect(new Set(SITE_PATHS).size).toBe(SITE_PATHS.length);
    for (const p of SITE_PATHS) expect(p).toMatch(/^\/([a-z0-9-]+\/)*$/);
  });
});

describe('redirects', () => {
  const sources = new Set(REDIRECT_RULES.map((r) => r.source));

  it('are permanent and never chain (no destination is itself redirected)', () => {
    for (const r of REDIRECT_RULES) {
      expect(r.permanent, r.source).toBe(true);
      const path = r.destination.split('?')[0]!;
      expect(sources.has(path), `${r.source} → ${r.destination}`).toBe(false);
    }
  });

  it('send every live product URL to its new product page', () => {
    for (const p of PRODUCTS) {
      const rule = REDIRECT_RULES.find((r) => r.source === p.legacy.path);
      expect(rule?.destination, p.legacy.path).toBe(productHref(p));
    }
  });

  it('only point at pages that exist (or pattern targets)', () => {
    const pages = new Set(SITE_PATHS);
    for (const r of REDIRECT_RULES) {
      if (r.destination.includes(':') || r.destination === '/sitemap.xml') continue;
      expect(pages.has(r.destination.split('?')[0]!), `${r.source} → ${r.destination}`).toBe(true);
    }
  });

  it('never redirect a page that the new site serves', () => {
    for (const p of SITE_PATHS) expect(sources.has(p), p).toBe(false);
  });

  it('turn the WordPress search query into a has-query rule', () => {
    const search = nextRedirects().find((r) => r.has);
    expect(search).toMatchObject({ source: '/', destination: '/products/?q=:q', has: [{ type: 'query', key: 's' }] });
  });
});

describe('metadata', () => {
  it('builds canonical, Open Graph and Twitter tags with a share image', () => {
    const m = pageMetadata({ title: 'Gallery', description: 'd', path: '/gallery/' });
    expect(m.title).toBe('Gallery');
    expect(m.alternates?.canonical).toBe('/gallery/');
    expect(m.openGraph).toMatchObject({ title: 'Gallery – JB Brothers', url: '/gallery/' });
    expect((m.openGraph as { images: { url: string }[] }).images[0]!.url).toBe('/og/jb-brothers.png');
    expect((m.twitter as { images: { url: string }[] }).images[0]!.url).toBe('/og/jb-brothers.png');
  });

  it('keeps every hand-written description within 155 characters', () => {
    for (const [k, d] of Object.entries(DESCRIPTIONS)) expect(d.length, k).toBeLessThanOrEqual(155);
    for (const c of CATEGORIES) expect(categoryDescription(c).length, c.slug).toBeLessThanOrEqual(155);
  });
});

describe('structured data (verified facts only)', () => {
  const json = (o: object) => JSON.stringify(o);

  it('Organization has no email, founding date or unverified claims', () => {
    const org = organizationJsonLd();
    expect(org).toMatchObject({ '@type': 'Organization', name: 'JB Brothers', telephone: '+917922200977' });
    for (const key of ['email', 'foundingDate', 'aggregateRating', 'review', 'award', 'numberOfEmployees']) expect(json(org)).not.toContain(`"${key}"`);
  });

  it('Product has no offers, prices, ratings or reviews', () => {
    for (const p of PRODUCTS) {
      const ld = productJsonLd(p);
      expect(ld.name).toBe(p.name);
      for (const key of ['offers', 'price', 'aggregateRating', 'review', 'sku', 'gtin']) expect(json(ld), p.slug).not.toContain(`"${key}"`);
      // Descriptions are the product's own first line.
      if (ld.description) expect(json(SNAPSHOT.products)).toContain(ld.description.slice(0, 20));
    }
  });

  it('BreadcrumbList and ItemList number their items from 1 with absolute URLs', () => {
    const bc = breadcrumbJsonLd([
      { name: 'Home', href: '/' },
      { name: 'Products', href: '/products/' },
    ]);
    expect(bc.itemListElement.map((i) => i.position)).toEqual([1, 2]);
    expect(bc.itemListElement[1]!.item).toMatch(/^https:\/\/.+\/products\/$/);
    const list = itemListJsonLd(PRODUCTS);
    expect(list.itemListElement).toHaveLength(21);
    expect(websiteJsonLd().potentialAction.target.urlTemplate).toContain('/products/?q={search_term_string}');
  });
});

describe('homepage facts (decision D13)', () => {
  it('quote the live pages verbatim', () => {
    for (const f of HOME_FACTS) {
      const slug = f.source.href.replace(/\//g, '');
      if (f.kind === 'quote') expect(flatPageText(slug), f.text).toContain(f.text);
    }
    expect(flatPageText('r-d')).toContain(RD_TEXT);
    expect(flatPageText('quality')).toContain(QUALITY_OBJECTIVE);
  });

  it('take figures from the published company profile and lists', () => {
    const figures = HOME_FACTS.filter((f) => f.kind === 'figure');
    expect(figures.map((f) => [f.value, f.unit, f.label])).toEqual([
      ['38000', 'Sq.ft.', 'Total Land Area'],
      ['18500', 'Sq.ft.', 'Constructed Area'],
      ['105', '', 'Clients listed'],
      ['21', '', 'Products'],
    ]);
  });

  it('companyExcerpt refuses text that is not on the page', () => {
    expect(() => companyExcerpt('about-us', 'This sentence is not on the page')).toThrow();
  });
});
