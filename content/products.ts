// Builds the 21 products from the verbatim live content plus the approved curation in catalog.ts.
import snapshotJson from './source/content-snapshot.json';
import { CATALOG } from './catalog';
import { applyErrata, RECOVERED_LINES_APPROVED } from './errata';
import { displayId, imageAsset, VIDEO_FILE } from './media';
import { describe, splitLabel } from './text';
import type {
  CategorySlug,
  ContentSnapshot,
  FlowDiagram,
  ImageAsset,
  KeySpec,
  Product,
  SnapshotBlock,
  SnapshotImageBlock,
  SnapshotListItem,
  SnapshotPage,
  TextBlock,
  VideoAsset,
} from './types';

export const SNAPSHOT = snapshotJson as unknown as ContentSnapshot;

const HIDDEN_FLAG = 'hidden-on-live-site';
const isHiddenOnLive = (it: SnapshotListItem) => (it.flags ?? []).some((f) => f.startsWith(HIDDEN_FLAG));

function fixItem(it: SnapshotListItem, product: string): SnapshotListItem | null {
  if (isHiddenOnLive(it) && !RECOVERED_LINES_APPROVED) return null;
  const out: SnapshotListItem = { text: applyErrata(it.text, product) };
  if (it.children?.length) out.children = it.children.map((c) => fixItem(c, product)).filter((c): c is SnapshotListItem => c !== null);
  if (it.details?.length) out.details = it.details.map((d) => fixBlock(d, product)).filter((d): d is SnapshotBlock => d !== null);
  if (isHiddenOnLive(it)) out.recovered = true;
  return out;
}

function fixBlock(b: SnapshotBlock, product: string): SnapshotBlock | null {
  switch (b.type) {
    case 'heading':
    case 'paragraph':
      return { ...b, text: applyErrata(b.text, product) };
    case 'list':
      return { ...b, items: b.items.map((i) => fixItem(i, product)).filter((i): i is SnapshotListItem => i !== null) };
    case 'table':
      return { ...b, rows: b.rows.map((r) => r.map((c) => applyErrata(c, product))) };
    default:
      return b;
  }
}

const isText = (b: SnapshotBlock): b is TextBlock => b.type === 'heading' || b.type === 'paragraph' || b.type === 'list' || b.type === 'table';

/** Resolve a key-spec path ("1.15", "1", "1.12.c.0") against the original live blocks. */
export function resolvePath(blocks: SnapshotBlock[], path: string): { text: string; hiddenOnLive: boolean } | null {
  const parts = path.split('.');
  const block = blocks[Number(parts[0])];
  if (!block) return null;
  if (parts.length === 1) return block.type === 'paragraph' || block.type === 'heading' ? { text: block.text, hiddenOnLive: false } : null;
  if (block.type !== 'list') return null;
  let item: SnapshotListItem | undefined = block.items[Number(parts[1])];
  for (let k = 2; item && k < parts.length; k += 2) {
    if (parts[k] !== 'c') return null;
    item = item.children?.[Number(parts[k + 1])];
  }
  return item ? { text: item.text, hiddenOnLive: isHiddenOnLive(item) } : null;
}

function extractFlowDiagram(blocks: SnapshotBlock[], alt: Record<number, string>): { flow?: FlowDiagram; consumed: Set<number> } {
  const consumed = new Set<number>();
  const start = blocks.findIndex((b) => b.type === 'paragraph' && /^\*\*(.*Flow Diagram)\*\*$/.test(b.text));
  if (start < 0) return { consumed };
  const title = /^\*\*(.*Flow Diagram)\*\*$/.exec((blocks[start] as { text: string }).text)![1]!;
  const legend: string[] = [];
  let j = start + 1;
  consumed.add(start);
  while (blocks[j]?.type === 'paragraph') {
    legend.push((blocks[j] as { text: string }).text);
    consumed.add(j);
    j += 1;
  }
  const img = blocks[j];
  if (img?.type !== 'image') return { consumed: new Set() };
  consumed.add(j);
  const liveId = img.media_id;
  const image = imageAsset(displayId(liveId), requireAlt(alt, liveId), 'diagram', liveId);
  return { flow: { title, legend, image }, consumed };
}

function requireAlt(alt: Record<number, string>, id: number): string {
  const a = alt[id];
  if (!a) throw new Error(`Missing alt text for media #${id} in content/catalog.ts`);
  return a;
}

const VIDEO: VideoAsset = {
  src: VIDEO_FILE.src,
  title: 'JB Brothers company video',
  durationLabel: '1:41',
  poster: { mediaId: 0, src: '/media/video/jb_brothers-poster.jpg', width: 640, height: 352, alt: '', kind: 'photo' },
};

function buildProduct(page: SnapshotPage, index: number): Product {
  const entry = CATALOG[page.slug];
  if (!entry) throw new Error(`No catalog entry for live product ${page.slug}`);
  const raw = page.blocks;
  const { flow, consumed } = extractFlowDiagram(raw, entry.alt);

  const images: ImageAsset[] = raw
    .map((b, i) => ({ b, i }))
    .filter((x): x is { b: SnapshotImageBlock; i: number } => x.b.type === 'image' && !consumed.has(x.i))
    .map(({ b }) => imageAsset(displayId(b.media_id), requireAlt(entry.alt, b.media_id), entry.kind?.[b.media_id] ?? 'photo', b.media_id));
  for (const extra of entry.extraImages ?? []) images.splice(extra.insertAt, 0, imageAsset(extra.id, extra.alt, 'photo'));
  if (entry.leadImage) {
    const at = images.findIndex((i) => (i.liveMediaId ?? i.mediaId) === entry.leadImage);
    if (at < 0) throw new Error(`Lead image #${entry.leadImage} not found for ${page.slug}`);
    images.unshift(...images.splice(at, 1));
  }

  let blocks = raw
    .filter((b, i) => !consumed.has(i))
    .map((b) => fixBlock(b, page.slug))
    .filter((b): b is SnapshotBlock => b !== null)
    .filter(isText);

  const comingSoon = blocks.length === 1 && blocks[0]!.type === 'heading' && blocks[0]!.text === 'Coming Soon';
  let contentHeading: string | undefined;
  if (!comingSoon && blocks[0]?.type === 'heading') {
    contentHeading = blocks[0].text;
    blocks = blocks.slice(1);
  }

  const keySpecs: KeySpec[] = entry.keySpecs.flatMap((path) => {
    const r = resolvePath(raw, path);
    if (!r) throw new Error(`Key spec path ${path} not found for ${page.slug}`);
    if (r.hiddenOnLive && !RECOVERED_LINES_APPROVED) return [];
    const text = applyErrata(r.text, page.slug);
    const split = splitLabel(text);
    return [{ path, text, ...(split ? { label: split.label, value: split.value } : {}) }];
  });

  const relations = (entry.relations ?? []).map((rel) => {
    const r = resolvePath(raw, rel.basisPath);
    if (!r) throw new Error(`Relation basis ${rel.basisPath} not found for ${page.slug}`);
    return { slug: rel.slug, basis: applyErrata(r.text, page.slug) };
  });

  const name = entry.displayName ?? page.page_title;
  const firstLines = blocks.flatMap((b) => (b.type === 'list' ? b.items.slice(0, 4).map((i) => i.text) : b.type === 'paragraph' ? [b.text] : []));
  const seoDescription = comingSoon
    ? `${name} from JB Brothers, Ahmedabad. Specifications are not yet published on the website; send an enquiry for details.`
    : describe(`${name} from JB Brothers, Ahmedabad.`, firstLines);

  return {
    slug: entry.slug,
    category: entry.category,
    order: index + 1,
    liveName: page.page_title,
    name,
    status: comingSoon ? 'details-on-request' : 'complete',
    blocks: comingSoon ? [] : blocks,
    ...(contentHeading ? { contentHeading } : {}),
    images,
    ...(flow ? { flowDiagram: flow } : {}),
    ...(raw.some((b) => b.type === 'video') ? { video: VIDEO } : {}),
    keySpecs,
    relations,
    legacy: { url: page.url, path: `/${page.slug}/`, wpId: Number(page.wp_id) },
    seoDescription,
  };
}

export const PRODUCTS: Product[] = SNAPSHOT.products.map(buildProduct);

export const PRODUCT_BY_SLUG: Record<string, Product> = Object.fromEntries(PRODUCTS.map((p) => [p.slug, p]));

export function getProduct(category: string, slug: string): Product | undefined {
  const p = PRODUCT_BY_SLUG[slug];
  return p && p.category === category ? p : undefined;
}

export function productsIn(category: CategorySlug): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function productHref(p: Pick<Product, 'category' | 'slug'>): string {
  return `/products/${p.category}/${p.slug}/`;
}

export { VIDEO as COMPANY_VIDEO };
