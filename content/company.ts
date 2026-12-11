// Company pages, verbatim from the live site. All keep their live URLs.
import { SNAPSHOT } from './products';
import { COMPANY_NAV, type CompanySlug } from './site';
import { describe } from './text';
import type { CompanyPage, SnapshotBlock, TextBlock } from './types';

const isText = (b: SnapshotBlock): b is TextBlock => b.type === 'heading' || b.type === 'paragraph' || b.type === 'list' || b.type === 'table';
const normalise = (s: string) => s.replace(/[….\s]+$/u, '').trim().toLowerCase();

function build(slug: CompanySlug): CompanyPage {
  const page = SNAPSHOT.pages.find((p) => p.slug === slug);
  if (!page) throw new Error(`Company page ${slug} missing from the content snapshot`);
  let blocks = page.blocks.filter(isText);
  // A leading heading that only repeats the page title ("About Us…", "Mission…") becomes the page H1.
  const first = blocks[0];
  if (first?.type === 'heading' && normalise(first.text) === normalise(page.page_title)) blocks = blocks.slice(1);
  const comingSoon = blocks.length === 1 && blocks[0]!.type === 'heading' && blocks[0]!.text === 'Coming Soon';
  const paragraphs = blocks.filter((b): b is Extract<TextBlock, { type: 'paragraph' }> => b.type === 'paragraph').map((b) => b.text);
  return {
    slug,
    title: page.page_title,
    blocks,
    status: comingSoon ? 'coming-soon' : 'complete',
    legacy: { url: page.url, wpId: Number(page.wp_id) },
    seoDescription: comingSoon
      ? `${page.page_title} – JB Brothers, Ahmedabad. This page is marked “Coming Soon”; contact JB Brothers for details.`
      : slug === 'our-clients'
        ? 'Some of the valued clients of JB Brothers, Ahmedabad: the published list of 105 clients with their cities.'
        : describe('', paragraphs),
  };
}

export const COMPANY_PAGES: CompanyPage[] = COMPANY_NAV.map((c) => build(c.slug));

export function getCompanyPage(slug: string): CompanyPage | undefined {
  return COMPANY_PAGES.find((p) => p.slug === slug);
}

/**
 * Verbatim excerpt from a company page: the text from `from` up to and including `through`, with the
 * live line breaks read as spaces. Throws when the text isn't on the page, so excerpts can't drift.
 */
export function companyExcerpt(slug: CompanySlug, from: string, through?: string): string {
  const page = SNAPSHOT.pages.find((p) => p.slug === slug)!;
  for (const b of page.blocks) {
    if (b.type !== 'paragraph') continue;
    const flat = b.text.replace(/\n/g, ' ');
    const i = flat.indexOf(from);
    if (i < 0) continue;
    if (!through) return flat.slice(i);
    const j = flat.indexOf(through, i);
    if (j < 0) break;
    return flat.slice(i, j + through.length);
  }
  throw new Error(`"${from}"…"${through ?? ''}" not found on ${slug}`);
}

/** Verbatim sentence lookup, so homepage excerpts always come from the live text. */
export function companySentence(slug: CompanySlug, startsWith: string): string {
  const page = SNAPSHOT.pages.find((p) => p.slug === slug)!;
  for (const b of page.blocks) {
    if (b.type !== 'paragraph') continue;
    for (const line of b.text.split('\n')) {
      const i = line.indexOf(startsWith);
      if (i >= 0) return line.slice(i);
    }
    const flat = b.text.replace(/\n/g, ' ');
    const i = flat.indexOf(startsWith);
    if (i >= 0) return flat.slice(i);
  }
  throw new Error(`"${startsWith}" not found on ${slug}`);
}
