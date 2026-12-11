// Plain, serialisable summaries of products for cards, menus and the client-side product finder.
// Client components receive these instead of importing the content modules (which would ship the
// whole content snapshot to the browser).
import { CATEGORY_BY_SLUG } from './categories';
import { PRODUCTS, productHref } from './products';
import { plainText } from './text';
import type { CategorySlug, ImageAsset, Product } from './types';

export interface ProductCardData {
  slug: string;
  href: string;
  name: string;
  categorySlug: CategorySlug;
  categoryName: string;
  status: Product['status'];
  image?: ImageAsset;
  /** One verbatim key-spec line (the first labelled one, else the first). */
  spec?: string;
}

export function toCardData(p: Product): ProductCardData {
  const spec = p.keySpecs.find((k) => k.label) ?? p.keySpecs[0];
  return {
    slug: p.slug,
    href: productHref(p),
    name: p.name,
    categorySlug: p.category,
    categoryName: CATEGORY_BY_SLUG[p.category].name,
    status: p.status,
    ...(p.images[0] ? { image: p.images[0] } : {}),
    ...(spec ? { spec: spec.text } : {}),
  };
}

export interface FinderEntry extends ProductCardData {
  /** Lower-case searchable text: names (display and live), category and the full verbatim content. */
  haystack: string;
}

function blockText(p: Product): string {
  return p.blocks
    .flatMap((b) => {
      if (b.type === 'list') {
        const walk = (items: typeof b.items): string[] => items.flatMap((i) => [i.text, ...walk(i.children ?? [])]);
        return walk(b.items);
      }
      if (b.type === 'table') return b.rows.flat();
      return [b.text];
    })
    .map(plainText)
    .join(' ');
}

export function finderIndex(): FinderEntry[] {
  return PRODUCTS.map((p) => {
    const card = toCardData(p);
    return { ...card, haystack: [p.name, p.liveName, card.categoryName, blockText(p)].join(' ').toLowerCase() };
  });
}
