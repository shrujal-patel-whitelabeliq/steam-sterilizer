import manifestJson from './media-manifest.json';
import type { ImageAsset } from './types';

export interface MediaFile {
  id: number | string;
  group: string;
  src: string;
  width: number;
  height: number;
  bytes: number;
  mime: string;
  title?: string;
}

const manifest = manifestJson as unknown as Record<string, MediaFile>;

/** A downloaded media file by WordPress media ID. Throws if it was never downloaded. */
export function mediaFile(id: number): MediaFile {
  const m = manifest[String(id)];
  if (!m) throw new Error(`Media #${id} is not in content/media-manifest.json (run npm run media:fetch)`);
  return m;
}

export function imageAsset(id: number, alt: string, kind: ImageAsset['kind'] = 'photo', liveMediaId?: number): ImageAsset {
  const m = mediaFile(id);
  return { mediaId: id, ...(liveMediaId && liveMediaId !== id ? { liveMediaId } : {}), src: m.src, width: m.width, height: m.height, alt, kind };
}

/**
 * Higher-resolution originals of exactly the same photograph or drawing that the live page shows at 500 px.
 * Verified visually during the audit (docs/assets-inventory.md §B).
 */
export const HI_RES_SUBSTITUTES: Record<number, number> = {
  2862: 2619, // Retort steam sterilizer, 500x500 -> 1373x989
  2863: 2620, // Retort chamber interior, 500x500 -> 773x831
  2857: 2609, // ETO chambers, 500x500 -> 2221x924
  2900: 2605, // Continuous sterilizer process schematic, 500x500 -> 2089x1401
  3096: 2621, // Sterilizer flow diagram, 500x900 -> 981x2102
  2849: 2569, // Batch sterilizer with operator, 500x500 -> 849x725
  2860: 2615, // Semi continuous plant, 500x500 -> 1194x1729
};

export function displayId(liveId: number): number {
  return HI_RES_SUBSTITUTES[liveId] ?? liveId;
}

export const VIDEO_FILE = manifest['video:jb_brothers']!;
