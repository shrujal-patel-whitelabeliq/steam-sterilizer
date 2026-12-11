import { ArrowRight, Clock, Mail, MapPin, Phone, Printer, Smartphone } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { CONTACT, COMPANY_NAV } from '@/content/site';
import { splitLabel } from '@/content/text';
import type { TextBlock } from '@/content/types';
import { cn } from '@/lib/cn';
import { ButtonLink } from '@/components/ui/Button';
import { InlineText } from '@/components/ui/primitives';

function ProfileLine({ line }: { line: string }) {
  const split = splitLabel(line);
  if (!split) return <InlineText text={line} />;
  return (
    <>
      <span className="font-medium text-white">
        <InlineText text={split.label.trimEnd()} />
      </span>{' '}
      <InlineText text={split.value} />
    </>
  );
}

/**
 * Verbatim company copy. Headings render as H2 (the page title is the H1). Paragraphs that follow the
 * profile heading (About Us, "COMPANY PROFILE") render as a profile list, one published line per row.
 * Tables are left to dedicated components (the Our Clients table).
 */
export function CompanyContent({ blocks, profileHeading }: { blocks: TextBlock[]; profileHeading?: string }) {
  const out: ReactNode[] = [];
  let profile: string[] | null = null;
  const flush = (key: string) => {
    if (!profile) return;
    out.push(
      // One row per published paragraph, keeping its line breaks: some lines break mid-sentence on the live page.
      <ul key={key} className="divide-y divide-white/10 rounded-md border border-white/10 bg-night-800">
        {profile.map((p, i) => (
          <li key={i} className="px-5 py-3.5 text-[1.0625rem] leading-relaxed">
            {p.split('\n').map((line, j) => (
              <span key={j} className="block">
                <ProfileLine line={line} />
              </span>
            ))}
          </li>
        ))}
      </ul>,
    );
    profile = null;
  };

  blocks.forEach((b, i) => {
    if (b.type === 'heading') {
      flush(`p${i}`);
      out.push(
        <h2 key={i}>
          <InlineText text={b.text} />
        </h2>,
      );
      if (profileHeading && b.text === profileHeading) profile = [];
    } else if (b.type === 'paragraph') {
      if (profile) profile.push(b.text);
      else
        out.push(
          <p key={i}>
            <InlineText text={b.text} />
          </p>,
        );
    } else if (b.type === 'list') {
      flush(`p${i}`);
      const List = b.ordered ? 'ol' : 'ul';
      out.push(
        <List key={i} className={cn('space-y-2 pl-5', b.ordered ? 'list-decimal' : 'list-disc')}>
          {b.items.map((it, j) => (
            <li key={j}>
              <InlineText text={it.text} />
            </li>
          ))}
        </List>,
      );
    }
  });
  flush('end');
  return <div className="prose-company">{out}</div>;
}

/** Company section navigation: sticky on desktop, a disclosure on small screens (works without JS). */
export function CompanyNav({ current }: { current: string }) {
  const links = [...COMPANY_NAV.map((c) => ({ href: `/${c.slug}/`, label: c.label, slug: c.slug as string })), { href: '/feedback/', label: 'Feedback', slug: 'feedback' }, { href: '/contact/', label: 'Contact Us', slug: 'contact' }];
  const list = (
    <ul className="space-y-0.5">
      {links.map((l) => (
        <li key={l.href}>
          <Link
            href={l.href}
            aria-current={l.slug === current ? 'page' : undefined}
            className="flex min-h-10 items-center rounded-sm border-l-2 border-transparent px-3 text-[0.9375rem] text-white hover:bg-white/[0.04] hover:text-brand-200 aria-[current=page]:border-accent-500 aria-[current=page]:bg-white/[0.04] aria-[current=page]:font-medium aria-[current=page]:text-white"
          >
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    // Named apart from the footer's "Company" navigation so every landmark has a unique name.
    <nav aria-label="Company pages">
      <details className="group rounded-md border border-white/10 bg-night-800 lg:hidden">
        <summary className="flex min-h-12 list-none items-center justify-between px-4 font-display font-medium text-white">
          Company pages
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-open:rotate-90" strokeWidth={1.75} />
        </summary>
        <div className="border-t border-white/10 p-2">{list}</div>
      </details>
      <div className="hidden lg:sticky lg:top-28 lg:block">
        <p className="eyebrow px-3 text-accent-300">Company</p>
        <div className="mt-3">{list}</div>
      </div>
    </nav>
  );
}

/** Pages the live site marks "Coming Soon": the verbatim status plus a way to get the information. */
export function ComingSoonNotice({ title }: { title: string }) {
  return (
    <div className="rounded-md border border-white/10 bg-night-900 p-8">
      <p className="flex items-center gap-3 font-display text-h3 text-white">
        <Clock aria-hidden="true" className="size-6 text-accent-300" strokeWidth={1.75} />
        Coming Soon
      </p>
      <p className="mt-3 max-w-xl text-mist-300">The {title} page hasn’t been published yet. For information, contact JB Brothers.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <ButtonLink href="/contact/">Contact Us</ButtonLink>
        <ButtonLink href="/products/" variant="secondary">
          Browse products
        </ButtonLink>
      </div>
    </div>
  );
}

function Card({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="flex gap-4 rounded-md border border-white/10 bg-night-800 p-6">
      <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-pill bg-white/[0.04] text-accent-300">
        {icon}
      </span>
      <div className="min-w-0">
        <h3 className="text-h4">{title}</h3>
        <div className="mt-2 text-white">{children}</div>
      </div>
    </div>
  );
}

const link = 'text-accent-300 underline decoration-white/30 underline-offset-4 hover:decoration-accent-400';

/** Contact details exactly as published on the Contact Us page, with tel:/mailto: links and a Maps link. */
export function ContactCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <Card icon={<MapPin className="size-5" strokeWidth={1.75} />} title={CONTACT.headings.location}>
        <address className="not-italic">
          {CONTACT.addressLines.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </address>
        <a href={CONTACT.mapsHref} className={cn(link, 'mt-3 inline-flex items-center gap-1.5 text-[0.9375rem]')} target="_blank" rel="noopener noreferrer">
          Open in Google Maps
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </Card>
      <Card icon={<Phone className="size-5" strokeWidth={1.75} />} title={CONTACT.headings.anytime}>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
          <dt className="flex items-center gap-1.5 text-mist-300">
            <Phone aria-hidden="true" className="size-4" strokeWidth={1.75} />
            Phone:
          </dt>
          <dd>
            <a href={CONTACT.phone.href} className={link}>
              {CONTACT.phone.label}
            </a>
          </dd>
          <dt className="flex items-center gap-1.5 text-mist-300">
            <Smartphone aria-hidden="true" className="size-4" strokeWidth={1.75} />
            Mobile:
          </dt>
          <dd>
            <a href={CONTACT.mobile.numbers[0].href} className={link}>
              {CONTACT.mobile.numbers[0].label}
            </a>
            {' / '}
            <a href={CONTACT.mobile.numbers[1].href} className={link}>
              {CONTACT.mobile.numbers[1].label}
            </a>
          </dd>
          <dt className="flex items-center gap-1.5 text-mist-300">
            <Printer aria-hidden="true" className="size-4" strokeWidth={1.75} />
            Fax:
          </dt>
          <dd>{CONTACT.fax.label}</dd>
        </dl>
      </Card>
      <Card icon={<Mail className="size-5" strokeWidth={1.75} />} title={CONTACT.headings.write}>
        <a href={`mailto:${CONTACT.emailContactPage}`} className={cn(link, 'break-all')}>
          {CONTACT.emailContactPage}
        </a>
      </Card>
    </div>
  );
}
