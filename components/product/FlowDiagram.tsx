import type { FlowDiagram as Flow } from '@/content/types';
import { ZoomableFigure } from '@/components/media/media-client';

/** "1. Hopper with load cell" → number and text. Characters are kept; only the separator is restyled. */
function parseStep(line: string, index: number): { n: number; text: string } {
  const m = /^(\d+)\.\s*([\s\S]*)$/.exec(line.trim());
  return m ? { n: Number(m[1]), text: m[2]! } : { n: index + 1, text: line };
}

/**
 * Flow diagram with its verbatim numbered legend as real text (M-STEPS). On desktop the diagram is sticky
 * and the motion engine marks the step crossing mid-viewport; otherwise it's a plain list.
 */
export function FlowDiagram({ flow, legendLabel }: { flow: Flow; legendLabel: string }) {
  const steps = flow.legend.map(parseStep);
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <ZoomableFigure image={flow.image} caption={flow.title} />
        </div>
      </div>
      <div className="lg:col-span-7">
        <h3 className="eyebrow text-accent-300">{legendLabel}</h3>
        <ol data-steps role="list" className="mt-4 space-y-2">
          {steps.map((s) => (
            <li
              key={s.n}
              data-step
              className="flex items-start gap-4 rounded-md border border-white/10 bg-night-900 px-4 py-3 transition-[background-color,border-color,box-shadow] duration-200 lg:py-5"
            >
              <span
                data-step-index
                className="grid size-9 shrink-0 place-items-center rounded-pill border border-white/15 bg-night-800 font-display text-sm font-medium text-brand-200 transition-colors duration-200"
              >
                {s.n}
              </span>
              <span className="pt-1.5 text-white">{s.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
