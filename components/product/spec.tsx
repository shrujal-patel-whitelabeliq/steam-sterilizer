// Verbatim specification rendering. Spec text is never animated (animation-guidelines §1).
import { ArrowDown, Info } from 'lucide-react';
import type { KeySpec, SnapshotBlock, SnapshotListItem, TextBlock } from '@/content/types';
import { InlineText } from '@/components/ui/primitives';

type Level = 3 | 4;

function Item({ item, level }: { item: SnapshotListItem; level: Level }) {
  return (
    <li data-recovered={item.recovered ? '' : undefined}>
      <InlineText text={item.text} />
      {item.children?.length ? (
        <ul>
          {item.children.map((c, i) => (
            <Item key={i} item={c} level={level} />
          ))}
        </ul>
      ) : null}
      {item.details?.length ? (
        <div className="spec-details">
          {item.details.map((d, i) => (
            <Block key={i} block={d} level={level} />
          ))}
        </div>
      ) : null}
    </li>
  );
}

function Block({ block, level }: { block: SnapshotBlock; level: Level }) {
  switch (block.type) {
    case 'heading': {
      const Heading = `h${level}` as const;
      return (
        <Heading>
          <InlineText text={block.text} />
        </Heading>
      );
    }
    case 'paragraph':
      return (
        <p>
          <InlineText text={block.text} />
        </p>
      );
    case 'list': {
      const List = block.ordered ? 'ol' : 'ul';
      return (
        <List>
          {block.items.map((it, i) => (
            <Item key={i} item={it} level={level} />
          ))}
        </List>
      );
    }
    case 'table':
      return (
        <div className="overflow-x-auto">
          <table>
            {block.head?.length ? (
              <thead>
                <tr>
                  {block.head.map((h, i) => (
                    <th key={i} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
            ) : null}
            <tbody>
              {block.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      // Images and video are rendered by the media components, never inline here.
      return null;
  }
}

/**
 * Renders verbatim blocks: headings at the given outline level, nested lists, the content that sits
 * after a list item on the live page ("details"), and tables. "**x**" becomes <strong> at weight 500.
 */
export function SpecContent({ blocks, headingLevel = 3 }: { blocks: TextBlock[]; headingLevel?: Level }) {
  return (
    <div className="spec">
      {blocks.map((b, i) => (
        <Block key={i} block={b} level={headingLevel} />
      ))}
    </div>
  );
}

/** Up to six verbatim lines from the product's own content. A scanning aid; the full text is always below. */
export function KeySpecs({ specs, fullSpecsId }: { specs: KeySpec[]; fullSpecsId: string }) {
  if (!specs.length) return null;
  return (
    <section aria-labelledby="key-specs-title" className="rounded-md border border-white/10 bg-night-800">
      <h2 id="key-specs-title" className="border-b border-white/10 px-5 py-3.5 eyebrow text-accent-300">
        Key specifications
      </h2>
      <ul className="divide-y divide-white/10">
        {specs.map((s) => (
          <li key={s.path} className="px-5 py-3 text-[0.9375rem] leading-relaxed text-white [font-variant-numeric:tabular-nums]">
            {s.label && s.value ? (
              <>
                <span className="font-medium text-white">
                  <InlineText text={s.label.trimEnd()} />
                </span>{' '}
                <InlineText text={s.value} />
              </>
            ) : (
              <InlineText text={s.text} />
            )}
          </li>
        ))}
      </ul>
      <a href={`#${fullSpecsId}`} className="flex min-h-11 items-center gap-2 border-t border-white/10 px-5 py-2.5 text-sm font-medium text-accent-300 hover:underline">
        <ArrowDown aria-hidden="true" className="size-4" strokeWidth={1.75} />
        Full specifications
      </a>
    </section>
  );
}

/** Status block for products whose specifications aren't published. No placeholder specs. */
export function DetailsOnRequest({ productName }: { productName: string }) {
  return (
    <div className="flex gap-3 rounded-md border border-accent-500/40 bg-accent-500/10 p-5">
      <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent-300" strokeWidth={1.75} />
      <div>
        <p className="font-display font-medium text-accent-200">Details on request</p>
        <p className="mt-1.5 text-[0.9375rem] text-white">
          Specifications for the {productName} haven’t been published on the website yet. Send an enquiry or call to ask for details.
        </p>
      </div>
    </div>
  );
}
