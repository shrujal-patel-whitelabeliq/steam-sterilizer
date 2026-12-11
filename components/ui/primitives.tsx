import { Fragment, type ComponentProps, type ElementType, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** Verbatim InlineText: "**x**" renders as <strong> (weight 500), "\n" as a line break. */
export function InlineText({ text }: { text: string }) {
  return (
    <>
      {text.split('\n').map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line.split('**').map((part, j) => (j % 2 === 1 ? <strong key={j}>{part}</strong> : <Fragment key={j}>{part}</Fragment>))}
        </Fragment>
      ))}
    </>
  );
}

export function Eyebrow({ children, tone = 'light', className, as: Tag = 'p' }: { children: ReactNode; tone?: 'light' | 'dark'; className?: string; as?: ElementType }) {
  return (
    <Tag className={cn('eyebrow flex items-center gap-3', tone === 'dark' ? 'text-accent-300' : 'text-accent-300', className)}>
      <span aria-hidden="true" className={cn('h-px w-6', tone === 'dark' ? 'bg-amber-500' : 'bg-accent-500')} />
      {children}
    </Tag>
  );
}

export type BadgeVariant = 'neutral' | 'info' | 'category';

export function Badge({ children, variant = 'neutral', className }: { children: ReactNode; variant?: BadgeVariant; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 font-display text-xs leading-none font-medium tracking-[0.02em]',
        variant === 'neutral' && 'border-white/10 bg-night-900 text-white',
        variant === 'info' && 'border-accent-500/40 bg-accent-500/10 text-accent-300',
        variant === 'category' && 'border-white/10 bg-white/[0.04] text-brand-200',
        className,
      )}
    >
      {children}
    </span>
  );
}

export type SectionTone = 'light' | 'surface' | 'dark' | 'indigo';

const TONES: Record<SectionTone, string> = {
  light: 'bg-night-950',
  surface: 'bg-night-900',
  dark: 'bg-night-800 text-mist-300 [&_h2]:text-white [&_h3]:text-white',
  indigo: 'bg-[linear-gradient(160deg,var(--color-brand-800),var(--color-night-950)_70%)] text-brand-100 [&_h2]:text-white [&_h3]:text-white',
};

export function Section({ tone = 'light', className, children, ...rest }: { tone?: SectionTone } & ComponentProps<'section'>) {
  return (
    <section className={cn('section-y relative', TONES[tone], className)} {...rest}>
      {children}
    </section>
  );
}

/** Section intro: eyebrow, H2 (line reveal) and optional lead and action. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  action,
  tone = 'light',
  className,
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  action?: ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  return (
    <div className={cn('flex flex-wrap items-end justify-between gap-x-10 gap-y-6', className)}>
      <div className="max-w-3xl">
        {eyebrow && (
          <div data-reveal>
            <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
          </div>
        )}
        <h2 id={id} className={cn('text-h2', eyebrow && 'mt-4')} data-split>
          {title}
        </h2>
        {lead && (
          <div data-reveal className={cn('mt-5 text-lg leading-relaxed', tone === 'dark' ? 'text-ink-300' : 'text-mist-300')}>
            {lead}
          </div>
        )}
      </div>
      {action && (
        <div data-reveal className="shrink-0">
          {action}
        </div>
      )}
    </div>
  );
}

export function VisuallyHidden({ children }: { children: ReactNode }) {
  return <span className="sr-only">{children}</span>;
}

/** Serialises verified structured data. "<" is escaped so content can never close the script element. */
export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
