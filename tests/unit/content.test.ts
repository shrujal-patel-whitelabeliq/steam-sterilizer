import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CATEGORIES } from '@/content/categories';
import { CLIENT_LOGOS, CLIENT_ROWS } from '@/content/clients';
import { COMPANY_PAGES } from '@/content/company';
import { ERRATA, applyErrata } from '@/content/errata';
import { GALLERY } from '@/content/gallery';
import { PRODUCTS, SNAPSHOT, productHref } from '@/content/products';
import type { SnapshotBlock, SnapshotListItem, TextBlock } from '@/content/types';

const root = join(__dirname, '..', '..');

/** Every text string in a block list, in document order. */
function texts(blocks: SnapshotBlock[] | TextBlock[]): string[] {
  const out: string[] = [];
  const item = (it: SnapshotListItem) => {
    out.push(it.text);
    it.children?.forEach(item);
    if (it.details) out.push(...texts(it.details));
  };
  for (const b of blocks) {
    if (b.type === 'heading' || b.type === 'paragraph') out.push(b.text);
    else if (b.type === 'list') b.items.forEach(item);
    else if (b.type === 'table') b.rows.forEach((r) => out.push(...r));
  }
  return out;
}

describe('audit snapshot', () => {
  it('the app copy is identical to the approved audit snapshot', () => {
    const docs = readFileSync(join(root, 'docs/data/content-snapshot.json'), 'utf8');
    const app = readFileSync(join(root, 'content/source/content-snapshot.json'), 'utf8');
    expect(app).toBe(docs);
  });
});

describe('products', () => {
  it('has all 21 live products in live menu order', () => {
    expect(PRODUCTS).toHaveLength(21);
    expect(PRODUCTS.map((p) => p.liveName)).toEqual(SNAPSHOT.products.map((p) => p.page_title));
  });

  it('puts every product in exactly one existing category, with unique slugs', () => {
    const cats = new Set(CATEGORIES.map((c) => c.slug));
    for (const p of PRODUCTS) expect(cats.has(p.category)).toBe(true);
    expect(new Set(PRODUCTS.map((p) => p.slug)).size).toBe(21);
    for (const c of CATEGORIES) expect(PRODUCTS.some((p) => p.category === c.slug)).toBe(true);
    const counts = Object.fromEntries(CATEGORIES.map((c) => [c.slug, PRODUCTS.filter((p) => p.category === c.slug).length]));
    expect(counts).toEqual({
      'sterilization-fumigation': 6,
      'mixing-blending-cooking': 4,
      drying: 4,
      'fruit-vegetable-processing': 3,
      'pumps-filling-conveying': 3,
      'cold-storage': 1,
    });
  });

  it('renders the live text verbatim, changed only by approved errata', () => {
    for (const p of PRODUCTS) {
      const live = SNAPSHOT.products.find((s) => s.slug === p.legacy.path.slice(1, -1))!;
      const expected = texts(live.blocks).map((t) => applyErrata(t, live.slug));
      if (p.status === 'details-on-request') {
        expect(expected).toEqual(['Coming Soon']);
        continue;
      }
      const actual = [
        ...(p.contentHeading ? [p.contentHeading] : []),
        ...texts(p.blocks),
        ...(p.flowDiagram ? [`**${p.flowDiagram.title}**`, ...p.flowDiagram.legend] : []),
      ];
      expect(actual.slice().sort()).toEqual(expected.slice().sort());
    }
  });

  it('gives complete products at least one spec line and one image, and none to details-on-request products', () => {
    for (const p of PRODUCTS) {
      if (p.status === 'complete') {
        expect(texts(p.blocks).length).toBeGreaterThan(0);
        expect(p.images.length).toBeGreaterThan(0);
      } else {
        expect(p.blocks).toHaveLength(0);
        expect(p.images).toHaveLength(0);
        expect(p.keySpecs).toHaveLength(0);
      }
    }
    expect(PRODUCTS.filter((p) => p.status === 'details-on-request').map((p) => p.liveName)).toEqual([
      'Tray dryer',
      'Fruits & vegetable Cutting machine',
    ]);
  });

  it('restores the two rotary dryer lines hidden on the live site (decision D4)', () => {
    const rotary = PRODUCTS.find((p) => p.slug === 'continuous-rotary-dryer')!;
    const list = rotary.blocks.find((b) => b.type === 'list');
    const recovered = list && list.type === 'list' ? list.items.filter((i) => i.recovered).map((i) => i.text) : [];
    expect(recovered).toEqual(['Indirect Heating by Steam, Thermic Fluid, Electric, Hot Air Generator.', 'Adjustable speed, Temperature, Process Time.']);
  });

  it('builds key specs only from verbatim lines of the same product', () => {
    for (const p of PRODUCTS) {
      const all = texts(p.blocks).concat(p.contentHeading ?? []);
      for (const k of p.keySpecs) {
        expect(all).toContain(k.text);
        if (k.label !== undefined) expect(k.label + k.value).toBe(k.text);
      }
    }
  });

  it('only states relations the live site states', () => {
    const withRelations = PRODUCTS.filter((p) => p.relations.length > 0);
    expect(withRelations.map((p) => p.slug)).toEqual(['continuous-steam-sterilizer-with-dryer']);
    expect(withRelations[0]!.relations[0]!.basis).toContain('BATCH TYPE STEAM STERILIZER');
  });

  it('has alt text and a downloaded file for every image', () => {
    const images = PRODUCTS.flatMap((p) => [...p.images, ...(p.flowDiagram ? [p.flowDiagram.image] : [])]);
    expect(images.length).toBeGreaterThanOrEqual(29);
    for (const img of images) {
      expect(img.alt.trim().length).toBeGreaterThan(3);
      expect(existsSync(join(root, 'public', img.src))).toBe(true);
    }
  });

  it('writes meta descriptions of at most 155 characters', () => {
    for (const p of PRODUCTS) {
      expect(p.seoDescription.length).toBeGreaterThan(40);
      expect(p.seoDescription.length).toBeLessThanOrEqual(155);
    }
  });
});

describe('errata', () => {
  it('every correction targets text that exists in its product', () => {
    for (const e of ERRATA) {
      const live = SNAPSHOT.products.find((s) => s.slug === e.product);
      expect(live, e.product).toBeDefined();
      expect(texts(live!.blocks).some((t) => t.includes(e.from)), `${e.product}: ${e.from}`).toBe(true);
    }
  });

  it('unapproved corrections never change output; approved ones change only their target', () => {
    const shown = (slug: string) => texts(PRODUCTS.find((p) => p.legacy.path === `/${slug}/`)!.blocks).join('\n');
    for (const e of ERRATA) {
      const out = shown(e.product);
      if (e.approved) {
        // Remove the corrected text first: a correction may contain its original (e.g. "C" + "ompartmental…").
        expect(out.split(e.to).join('').includes(e.from), e.from).toBe(false);
        expect(out.includes(e.to), e.to).toBe(true);
      } else {
        expect(out.includes(e.from), e.from).toBe(true);
      }
    }
  });

  it('applyErrata leaves other products untouched', () => {
    expect(applyErrata('Floor Rate', 'eto-sterilizer')).toBe('Floor Rate');
    expect(applyErrata('Floor Rate', 's-s-centrifugal-pump')).toBe('Flow Rate');
  });
});

describe('company pages', () => {
  it('keeps all 11 company pages and their live text', () => {
    expect(COMPANY_PAGES.map((c) => c.slug)).toEqual([
      'about-us', 'mds-desk', 'management', 'vision', 'mission', 'quality', 'r-d', 'infrastructure', 'network', 'our-clients', 'export',
    ]);
    for (const c of COMPANY_PAGES) {
      const live = SNAPSHOT.pages.find((p) => p.slug === c.slug)!;
      const liveTexts = texts(live.blocks);
      const shown = texts(c.blocks);
      const dropped = liveTexts.filter((t) => !shown.includes(t));
      // Only a heading that repeats the page title may be dropped (it becomes the H1).
      for (const d of dropped) expect(d.replace(/[….\s]+$/u, '').toLowerCase()).toBe(c.title.toLowerCase());
      expect(c.seoDescription.length).toBeLessThanOrEqual(155);
    }
    expect(COMPANY_PAGES.filter((c) => c.status === 'coming-soon').map((c) => c.slug)).toEqual(['infrastructure', 'network']);
  });

  it('keeps the full client list and the 15 homepage logos', () => {
    expect(CLIENT_ROWS).toHaveLength(105);
    expect(CLIENT_LOGOS).toHaveLength(15);
  });
});

describe('gallery', () => {
  it('has the 19 configured images in order, each with alt text', () => {
    expect(GALLERY.map((g) => g.liveId)).toEqual([2847, 2848, 2853, 2849, 2850, 2851, 2852, 2854, 2855, 2856, 2857, 2858, 2859, 2860, 2861, 2862, 2865, 2864, 2863]);
    for (const g of GALLERY) expect(g.image.alt.length).toBeGreaterThan(3);
    expect(GALLERY.find((g) => g.liveId === 2865)?.product).toBeUndefined();
  });

  it('links gallery images to real product pages', () => {
    const hrefs = new Set(PRODUCTS.map(productHref));
    for (const g of GALLERY) if (g.product) expect(hrefs.has(g.product.href)).toBe(true);
  });
});
