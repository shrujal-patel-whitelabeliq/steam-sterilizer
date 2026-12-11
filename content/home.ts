// Homepage curation (architecture §6). Everything shown is looked up from the verbatim content at build
// time; nothing here restates a fact by hand. Which facts appear is decision D13 (approved in design review).
import { CLIENT_ROWS } from './clients';
import { companyExcerpt } from './company';
import { GALLERY } from './gallery';
import { PRODUCTS, productHref, SNAPSHOT } from './products';
import type { CompanySlug } from './site';
import type { ImageAsset } from './types';

/** A product image by the media ID actually served, with the product it belongs to. */
export function productImage(mediaId: number): { image: ImageAsset; product: { name: string; href: string } } {
  for (const p of PRODUCTS) {
    const image = p.images.find((i) => i.mediaId === mediaId);
    if (image) return { image, product: { name: p.name, href: productHref(p) } };
  }
  throw new Error(`Media #${mediaId} is not a product image`);
}

/** Hero: ★ Batch Steam Sterilizer with operator (849×725 original). */
export const HERO_IMAGE = productImage(2569);

/** Manufacturing rail: the higher-resolution plant and equipment photos. */
export const RAIL_IMAGES = [2615, 2609, 2619, 2620, 2617, 2853, 2854].map(productImage);

/** Gallery preview: eight of the nineteen gallery images, chosen to cover different machines. */
const PREVIEW_IDS = [2847, 2849, 2857, 2862, 2858, 2859, 2853, 2865];
export const GALLERY_PREVIEW = PREVIEW_IDS.map((id) => GALLERY.find((g) => g.liveId === id)!);

function profileLine(startsWith: string): { label: string; value: string; unit: string } {
  const about = SNAPSHOT.pages.find((p) => p.slug === 'about-us')!;
  for (const b of about.blocks) {
    if (b.type !== 'paragraph') continue;
    for (const line of b.text.split('\n')) {
      if (!line.startsWith(startsWith)) continue;
      const m = /^(.*?)\s+(\d+)\s+(.+)$/.exec(line.trim());
      if (m) return { label: m[1]!, value: m[2]!, unit: m[3]! };
    }
  }
  throw new Error(`Profile line "${startsWith}" not found`);
}

export type HomeFact =
  | { kind: 'figure'; value: string; unit: string; label: string; source: { href: string; label: string } }
  | { kind: 'quote'; label: string; text: string; source: { href: string; label: string } };

const source = (slug: CompanySlug, label: string) => ({ href: `/${slug}/`, label });

export const HOME_FACTS: HomeFact[] = [
  { kind: 'figure', ...profileLine('Total Land Area'), source: source('about-us', 'About Us') },
  { kind: 'figure', ...profileLine('Constructed Area'), source: source('about-us', 'About Us') },
  { kind: 'figure', value: String(CLIENT_ROWS.length), unit: '', label: 'Clients listed', source: source('our-clients', 'Our Clients') },
  { kind: 'figure', value: String(PRODUCTS.length), unit: '', label: 'Products', source: { href: '/products/', label: 'Products' } },
  { kind: 'quote', label: 'Achievement', text: companyExcerpt('about-us', 'Awarded a Bronze Shield Medal', 'President of India'), source: source('about-us', 'About Us') },
  { kind: 'quote', label: 'Achievement', text: companyExcerpt('about-us', 'Awarded Gold Medal', 'new product.'), source: source('about-us', 'About Us') },
  { kind: 'quote', label: 'Quality', text: companyExcerpt('quality', 'It has its own testing laboratories', 'standards applicable'), source: source('quality', 'Quality') },
  { kind: 'quote', label: 'Export', text: companyExcerpt('export', 'Exports enquiries are generated', 'parts of the world'), source: source('export', 'Export') },
];

/** R & D and Quality block: verbatim paragraphs. */
export const RD_TEXT = companyExcerpt('r-d', 'The success of the company');
export const QUALITY_OBJECTIVE = companyExcerpt('quality', 'Quality has played an important role');
