// Meta descriptions for pages that have no copy of their own on the live site. They're composed only
// from published facts (product and category names, page labels, contact details) and are kept together
// here so the client can approve them before launch (architecture §8). Product and company pages build
// theirs from their own verbatim text (content/products.ts, content/company.ts).
import { CATEGORIES } from './categories';
import { productsIn } from './products';
import { CONTACT, SITE } from './site';
import { truncate } from './text';
import type { Category } from './types';

export const DESCRIPTIONS = {
  home: `${SITE.name}, Ahmedabad: food processing machinery. Steam sterilizers, ETO sterilizer, fumigation, blenders, dryers, pumps, conveyors and cold rooms.`,
  products: `All products from ${SITE.name}, Ahmedabad, in ${CATEGORIES.length} categories: steam sterilizers, blenders, dryers, fruit & vegetable machines, pumps and cold rooms.`,
  industries: `${SITE.name}, Ahmedabad – What We Do: Food Industry, Textile Industry, Fabrication and Chemical Vessel.`,
  gallery: `Photos of ${SITE.name} machines – steam sterilizers, ETO sterilizer, blenders and dryers – and the company video.`,
  contact: `Contact ${SITE.name}: 432-B, Opp. Sharda Estate, Nr. Anil Starch, Anil Road, Ahmedabad -380 025. Phone ${CONTACT.phone.label}.`,
  feedback: `Send your feedback to ${SITE.name}, Ahmedabad.`,
} as const;

export function categoryDescription(category: Category): string {
  const names = productsIn(category.slug).map((p) => p.name);
  return truncate(`${category.name} from ${SITE.name}, Ahmedabad: ${names.join(', ')}.`, 155);
}
