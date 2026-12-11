import { Mail, Phone, Smartphone } from 'lucide-react';
import { PRODUCTS } from '@/content/products';
import { CONTACT } from '@/content/site';
import { isDeliveryConfigured } from '@/lib/enquiry/deliver';
import { ButtonLink } from '@/components/ui/Button';
import { EnquiryForm, FeedbackForm } from './forms-client';

/** Shown instead of a form while no delivery method is configured (decision D6), so no message is ever lost. */
export function ContactFallback({ product, kind = 'enquiry' }: { product?: string; kind?: 'enquiry' | 'feedback' }) {
  const subject = kind === 'feedback' ? 'Feedback' : product ? `Enquiry: ${product}` : 'Enquiry';
  const mailto = (address: string) => `mailto:${address}?subject=${encodeURIComponent(subject)}`;
  const item = 'w-full justify-start break-all text-left';
  return (
    <div className="rounded-md border border-white/10 bg-night-800 p-6 sm:p-8">
      <p className="text-h4 text-white">{kind === 'feedback' ? 'Send your feedback by email' : 'Send your enquiry by email or phone'}</p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        <li>
          <ButtonLink href={mailto(CONTACT.emailFooter)} className={item}>
            <Mail aria-hidden="true" strokeWidth={1.75} />
            {CONTACT.emailFooter}
          </ButtonLink>
        </li>
        <li>
          <ButtonLink href={mailto(CONTACT.emailContactPage)} variant="secondary" className={item}>
            <Mail aria-hidden="true" strokeWidth={1.75} />
            {CONTACT.emailContactPage}
          </ButtonLink>
        </li>
        <li>
          <ButtonLink href={CONTACT.phone.href} variant="secondary" className={item}>
            <Phone aria-hidden="true" strokeWidth={1.75} />
            {CONTACT.phone.label}
          </ButtonLink>
        </li>
        <li>
          <ButtonLink href={CONTACT.mobile.numbers[0].href} variant="secondary" className={item}>
            <Smartphone aria-hidden="true" strokeWidth={1.75} />
            {CONTACT.mobile.numbers[0].label}
          </ButtonLink>
        </li>
      </ul>
    </div>
  );
}

export function EnquiryPanel({ product }: { product?: string }) {
  if (!isDeliveryConfigured()) return <ContactFallback product={product} />;
  return <EnquiryForm products={PRODUCTS.map((p) => p.name)} defaultProduct={product} />;
}

export function FeedbackPanel() {
  if (!isDeliveryConfigured()) return <ContactFallback kind="feedback" />;
  return <FeedbackForm />;
}
