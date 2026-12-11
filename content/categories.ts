// The six product categories (approved proposal, decision D1). Names are navigation labels only;
// the live site has no category descriptions, so none are written here.
import { imageAsset } from './media';
import type { Category, CategorySlug } from './types';

export const CATEGORIES: Category[] = [
  { slug: 'sterilization-fumigation', name: 'Sterilization & Fumigation', order: 1, image: imageAsset(2619, 'Retort Steam Sterilizer, a horizontal cylindrical vessel with a radial locking door') },
  { slug: 'mixing-blending-cooking', name: 'Mixing, Blending & Cooking', order: 2, image: imageAsset(2858, 'Mass Ribbon Paddle Blender, an open U-shaped trough with a geared motor drive') },
  { slug: 'drying', name: 'Drying Equipment', order: 3, image: imageAsset(2859, 'Continuous Rotary Dryer, a long horizontal drum with a feed hopper on a steel frame') },
  { slug: 'fruit-vegetable-processing', name: 'Fruit & Vegetable Processing', order: 4, image: imageAsset(2920, 'Pineapple Skin Remover, a table-top machine operated by hand') },
  { slug: 'pumps-filling-conveying', name: 'Pumps, Filling & Conveying', order: 5, image: imageAsset(2906, 'S. S. Centrifugal Pump') },
  { slug: 'cold-storage', name: 'Cold Storage', order: 6, image: imageAsset(2929, 'Walk-in Cold Room, an insulated panel room with a door') },
];

export const CATEGORY_BY_SLUG = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c])) as Record<CategorySlug, Category>;

export function getCategory(slug: string): Category | undefined {
  return CATEGORY_BY_SLUG[slug as CategorySlug];
}
