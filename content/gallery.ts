// The 19 images configured for the live homepage gallery grid (broken on the live site), in their
// configured order, plus the company video. Higher-resolution originals of the same photo are served
// where they exist. The "vaccum-kettle" photo has no product page (decision D10: gallery only).
import { CATALOG } from './catalog';
import { displayId, imageAsset } from './media';
import { PRODUCT_BY_SLUG, productHref } from './products';
import type { ImageAsset } from './types';

const GALLERY_LIVE_IDS = [2847, 2848, 2853, 2849, 2850, 2851, 2852, 2854, 2855, 2856, 2857, 2858, 2859, 2860, 2861, 2862, 2865, 2864, 2863];

const PRODUCT_OF: Record<number, string> = {
  2847: 'semi-continuous-steam-sterilizer', 2860: 'semi-continuous-steam-sterilizer', 2861: 'semi-continuous-steam-sterilizer',
  2848: 'batch-steam-sterilizer', 2849: 'batch-steam-sterilizer', 2850: 'batch-steam-sterilizer', 2851: 'batch-steam-sterilizer',
  2853: 'continuous-steam-sterilizer-with-dryer', 2854: 'continuous-steam-sterilizer-with-dryer', 2855: 'continuous-steam-sterilizer-with-dryer',
  2852: 'cone-mixture', 2856: 'continuous-conveyor-dryer', 2857: 'eto-sterilizer', 2858: 'mass-ribbon-paddle-blender',
  2859: 'continuous-rotary-dryer', 2862: 'retort-steam-sterilizer', 2863: 'retort-steam-sterilizer', 2864: 'vacuum-dryer',
};

const GALLERY_ALT: Record<number, string> = {
  2849: 'Operator beside an open Batch Steam Sterilizer loaded with product trays on a trolley',
  2852: 'Cone Mixture, a double cone mixer on a support frame',
  2860: 'Semi Continuous Steam Sterilizer installed in a plant, its vessels mounted in an orange steel structure',
  2861: 'Control console of the Semi Continuous Steam Sterilizer with push buttons, indicator lamps and a monitor',
  2864: 'Two Vacuum Dryer chambers, one with its door open',
  2865: 'Kettle vessel on a raised platform with railings in a factory hall',
};

function altFor(liveId: number): string {
  if (GALLERY_ALT[liveId]) return GALLERY_ALT[liveId];
  for (const entry of Object.values(CATALOG)) if (entry.alt[liveId]) return entry.alt[liveId]!;
  throw new Error(`No alt text for gallery image #${liveId}`);
}

export interface GalleryItem {
  liveId: number;
  image: ImageAsset;
  product?: { name: string; href: string };
}

export const GALLERY: GalleryItem[] = GALLERY_LIVE_IDS.map((liveId) => {
  const slug = PRODUCT_OF[liveId];
  const product = slug ? PRODUCT_BY_SLUG[slug] : undefined;
  return {
    liveId,
    image: imageAsset(displayId(liveId), altFor(liveId), 'photo', liveId),
    ...(product ? { product: { name: product.name, href: productHref(product) } } : {}),
  };
});
