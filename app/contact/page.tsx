import type { Metadata } from 'next';
import Link from 'next/link';
import { DESCRIPTIONS } from '@/content/descriptions';
import { pageMetadata } from '@/lib/seo';
import { ContactCards } from '@/components/company/company';
import { EnquirySection } from '@/components/layout/cta';
import { PageHeader } from '@/components/layout/page-parts';

export const metadata: Metadata = pageMetadata({ title: 'Contact Us', description: DESCRIPTIONS.contact, path: '/contact/' });

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Contact Us', href: '/contact/' },
        ]}
        eyebrow="Contact"
        title="Contact Us"
      />

      <section aria-labelledby="contact-details-title" className="container-site py-12 lg:py-16">
        <h2 id="contact-details-title" className="sr-only">
          Contact details
        </h2>
        <ContactCards />
        <p className="mt-6 text-[0.9375rem] text-mist-300">
          Have a comment about our products or service?{' '}
          <Link href="/feedback/" className="link">
            Send feedback
          </Link>
          .
        </p>
      </section>

      <EnquirySection contactLink={false} />
    </>
  );
}
