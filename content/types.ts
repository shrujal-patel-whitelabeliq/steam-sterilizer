// Content model. Verbatim text from the live site is stored as InlineText:
// "**x**" marks a bold run and "\n" a line break, exactly as captured in content/source/content-snapshot.json.
export type InlineText = string;

export interface SnapshotListItem {
  text: InlineText;
  children?: SnapshotListItem[];
  details?: SnapshotBlock[];
  flags?: string[];
  /** Set by the content builder on lines restored from the live page source (decision D4). */
  recovered?: boolean;
}

export interface SnapshotImageBlock {
  type: 'image';
  displayed_src: string;
  original_src: string;
  media_id: number;
  original_width: number;
  original_height: number;
  in_media_library: boolean;
  alt: string;
  displayed_width?: string;
  displayed_height?: string;
}

export type SnapshotBlock =
  | { type: 'heading'; level: number; text: InlineText }
  | { type: 'paragraph'; text: InlineText }
  | { type: 'list'; ordered: boolean; items: SnapshotListItem[] }
  | { type: 'table'; head?: string[] | null; rows: string[][] }
  | SnapshotImageBlock
  | { type: 'video'; src: string };

export interface SnapshotPage {
  slug: string;
  url: string;
  wp_id: string;
  html_title: string;
  page_title: string;
  meta_description: string | null;
  header_banner: string | null;
  blocks: SnapshotBlock[];
}

export interface ContentSnapshot {
  source: string;
  captured: string;
  products: SnapshotPage[];
  pages: SnapshotPage[];
}

/** Text blocks rendered on the site (images and video are handled by media components). */
export type TextBlock = Extract<SnapshotBlock, { type: 'heading' | 'paragraph' | 'list' | 'table' }>;

export interface ImageAsset {
  /** WordPress media ID of the file actually served. */
  mediaId: number;
  /** Media ID shown on the live page when a higher-resolution original of the same photo is served instead. */
  liveMediaId?: number;
  src: string;
  width: number;
  height: number;
  alt: string;
  kind: 'photo' | 'diagram' | 'drawing' | 'logo' | 'icon';
}

export type CategorySlug =
  | 'sterilization-fumigation'
  | 'mixing-blending-cooking'
  | 'drying'
  | 'fruit-vegetable-processing'
  | 'pumps-filling-conveying'
  | 'cold-storage';

export interface Category {
  slug: CategorySlug;
  name: string;
  order: number;
  image: ImageAsset;
}

export interface KeySpec {
  /** Path into the live content: "1.15" = block 1, item 15; "1" = block 1 (paragraph); "1.12.c.0" = child item. */
  path: string;
  text: InlineText;
  /** Label part including its separator, when the line has the live "Label :- value" form. */
  label?: string;
  value?: string;
}

export interface FlowDiagram {
  title: string;
  legend: string[];
  image: ImageAsset;
}

export interface VideoAsset {
  src: string;
  poster: ImageAsset;
  durationLabel: string;
  title: string;
}

export interface Product {
  slug: string;
  category: CategorySlug;
  /** Position in the live Products menu (1-based). */
  order: number;
  /** Name exactly as published on the live site. */
  liveName: string;
  /** Name shown on the new site: the approved corrected name (decision D2), or the live name. */
  name: string;
  status: 'complete' | 'details-on-request';
  /** Verbatim text content with approved errata applied (decisions D3, D4). */
  blocks: TextBlock[];
  /** Heading that opens the content on the live page (e.g. "Features"), if any. */
  contentHeading?: string;
  images: ImageAsset[];
  flowDiagram?: FlowDiagram;
  video?: VideoAsset;
  keySpecs: KeySpec[];
  relations: { slug: string; basis: InlineText }[];
  legacy: { url: string; path: string; wpId: number };
  seoDescription: string;
}

export interface CompanyPage {
  slug: string;
  title: string;
  blocks: TextBlock[];
  status: 'complete' | 'coming-soon';
  legacy: { url: string; wpId: number };
  seoDescription: string;
}
