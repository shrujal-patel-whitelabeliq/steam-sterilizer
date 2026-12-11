// Metadata and JSON-LD helpers. Structured data carries verified, published facts only
// (architecture §8): no offers, prices, ratings, reviews or founding date.
import type { Metadata } from 'next';
import { CATEGORY_BY_SLUG } from '@/content/categories';
import { productHref } from '@/content/products';
import { plainText } from '@/content/text';
import { BRAND, CONTACT, POSTAL_ADDRESS, SITE } from '@/content/site';
import type { ImageAsset, Product } from '@/content/types';

export const TITLE_SUFFIX = ' – JB Brothers';

export function absoluteUrl(path: string): string {
  return new URL(path, `${SITE.url}/`).toString();
}

interface PageMeta {
  /** Page title without the suffix, or the full title when `absolute` is set. */
  title: string;
  description: string;
  path: string;
  image?: Pick<ImageAsset, 'src' | 'width' | 'height' | 'alt'>;
  absolute?: boolean;
}

/** Logo card used when a page has no real product photo to share (scripts/brand-assets.mjs). */
export const DEFAULT_SHARE_IMAGE = { src: '/og/jb-brothers.png', width: 1200, height: 630, alt: 'JB Brothers logo' } as const;

export function pageMetadata({ title, description, path, image, absolute }: PageMeta): Metadata {
  const fullTitle = absolute ? title : `${title}${TITLE_SUFFIX}`;
  const share = image ?? DEFAULT_SHARE_IMAGE;
  const images = [{ url: share.src, width: share.width, height: share.height, alt: share.alt }];
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      title: fullTitle,
      description,
      siteName: SITE.name,
      locale: SITE.locale,
      images,
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images },
  };
}

const ORG_ID = `${SITE.url}/#organization`;

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    logo: absoluteUrl(BRAND.logo.src),
    address: { '@type': 'PostalAddress', ...POSTAL_ADDRESS },
    telephone: CONTACT.phone.href.replace('tel:', ''),
    // Email is left out until the client confirms which published address is current (decision D5).
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: `${SITE.url}/`,
    publisher: { '@id': ORG_ID },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${SITE.url}/products/?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };
}

export interface Crumb {
  name: string;
  href: string;
}

export function breadcrumbJsonLd(items: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: absoluteUrl(c.href) })),
  };
}

export function itemListJsonLd(products: Pick<Product, 'name' | 'category' | 'slug'>[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: absoluteUrl(productHref(p)), name: p.name })),
  };
}

/** The product's first verbatim content line (paragraph or list item), as plain text. */
export function firstLine(p: Product): string | undefined {
  for (const b of p.blocks) {
    if (b.type === 'paragraph') return plainText(b.text);
    if (b.type === 'list' && b.items[0]) return plainText(b.items[0].text);
  }
  return undefined;
}

export function productJsonLd(p: Product) {
  const description = firstLine(p);
  const images = p.images.filter((i) => i.kind === 'photo').map((i) => absoluteUrl(i.src));
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    url: absoluteUrl(productHref(p)),
    category: CATEGORY_BY_SLUG[p.category].name,
    brand: { '@type': 'Brand', name: SITE.name },
    ...(images.length ? { image: images } : {}),
    ...(description ? { description } : {}),
  };
}
