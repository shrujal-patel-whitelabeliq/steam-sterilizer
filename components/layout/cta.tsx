import { Mail, Phone, Smartphone } from 'lucide-react';
import Link from 'next/link';
import { CONTACT } from '@/content/site';
import { cn } from '@/lib/cn';
import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow, Section, type SectionTone } from '@/components/ui/primitives';
import { EnquiryPanel } from '@/components/forms/EnquiryPanel';

/** Enquiry section with the form (or the phone/email fallback, decision D6) and the published phone numbers. */
export function EnquirySection({
  product,
  title = 'Send an enquiry',
  id = 'enquiry',
  tone = 'surface',
  eyebrow = 'Enquiry',
  contactLink = true,
}: {
  product?: string;
  title?: string;
  id?: string;
  tone?: SectionTone;
  eyebrow?: string;
  /** Off on the Contact page itself. */
  contactLink?: boolean;
}) {
  const link = 'text-accent-300 underline decoration-white/30 underline-offset-4 hover:decoration-accent-400';
  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-title`} className="no-print">
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <div data-reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
          <h2 id={`${id}-title`} className="mt-4 text-h2" data-split>
            {title}
          </h2>
          <dl className="mt-8 space-y-4 text-[0.9375rem]" data-reveal>
            <div className="flex gap-3">
              <dt>
                <Phone aria-hidden="true" className="mt-0.5 size-5 text-accent-300" strokeWidth={1.75} />
                <span className="sr-only">Phone</span>
              </dt>
              <dd>
                <a href={CONTACT.phone.href} className={link}>
                  {CONTACT.phone.label}
                </a>
              </dd>
            </div>
            <div className="flex gap-3">
              <dt>
                <Smartphone aria-hidden="true" className="mt-0.5 size-5 text-accent-300" strokeWidth={1.75} />
                <span className="sr-only">Mobile</span>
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
            </div>
            {contactLink && (
              <div className="flex gap-3">
                <dt>
                  <Mail aria-hidden="true" className="mt-0.5 size-5 text-accent-300" strokeWidth={1.75} />
                  <span className="sr-only">Contact page</span>
                </dt>
                <dd>
                  <Link href="/contact/" className={link}>
                    All contact details
                  </Link>
                </dd>
              </div>
            )}
          </dl>
        </div>
        <div className="lg:col-span-8">
          <EnquiryPanel product={product} />
        </div>
      </div>
    </Section>
  );
}

/** Mobile product pages: Call and Enquire stay within reach (≥ 44 px targets). */
export function StickyActionBar() {
  return (
    <div
      data-sticky-actions
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-night-800/95 px-4 py-3 shadow-[0_-8px_24px_-18px_rgb(24_21_56/0.35)] backdrop-blur-sm lg:hidden"
    >
      <div className="mx-auto flex max-w-xl gap-3">
        <ButtonLink href={CONTACT.phone.href} variant="secondary" className="flex-1">
          <Phone aria-hidden="true" strokeWidth={1.75} />
          Call
        </ButtonLink>
        <ButtonLink href="#enquiry" className="flex-1">
          <Mail aria-hidden="true" strokeWidth={1.75} />
          Enquire
        </ButtonLink>
      </div>
    </div>
  );
}

/** Slim call-to-action band linking to the enquiry form and the product range. */
export function EnquiryBand({ className }: { className?: string }) {
  return (
    <div className={cn('rounded-md bg-brand-900 px-6 py-8 text-brand-100 sm:px-10 sm:py-10', className)}>
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-h3 text-white">Looking for a specific machine?</p>
          <p className="mt-2 text-brand-100">Send an enquiry or call {CONTACT.phone.label}.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact/#enquiry" variant="inverse">
            Send an enquiry
          </ButtonLink>
          <ButtonLink href={CONTACT.phone.href} variant="outline-inverse">
            <Phone aria-hidden="true" strokeWidth={1.75} />
            Call
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
