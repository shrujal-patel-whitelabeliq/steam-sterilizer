import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { DESCRIPTIONS } from '@/content/descriptions';
import { INDUSTRIES } from '@/content/industries';
import { PRODUCTS } from '@/content/products';
import { pageMetadata } from '@/lib/seo';
import { EnquiryBand } from '@/components/layout/cta';
import { PageHeader } from '@/components/layout/page-parts';
import { ButtonLink } from '@/components/ui/Button';
import { Section } from '@/components/ui/primitives';

export const metadata: Metadata = pageMetadata({ title: 'Industries', description: DESCRIPTIONS.industries, path: '/industries/' });

// The four industries from the live homepage "What We Do" block. The live site gives only their names
// and icons, so that's all that's shown, with the gap stated plainly (decision D9).
export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Industries', href: '/industries/' },
        ]}
        eyebrow="What We Do"
        title="Industries"
        intro={<p>Details for each industry haven’t been published yet. Send an enquiry to ask which machines suit your process.</p>}
      />

      <Section tone="dark">
        <ul data-stagger className="container-site grid gap-4 sm:grid-cols-2">
          {INDUSTRIES.map((ind) => (
            <li key={ind.slug} id={ind.slug} className="flex flex-col gap-8 rounded-md border border-white/10 bg-night-900 p-8 sm:p-10">
              <Image src={ind.icon.src} alt="" width={ind.icon.width} height={ind.icon.height} className="size-16 sm:size-20" />
              <div>
                <h2 className="text-h2">{ind.name}</h2>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href="/contact/#enquiry" variant="inverse">
                    Send an enquiry
                  </ButtonLink>
                  <ButtonLink href="/products/" variant="outline-inverse">
                    Browse products ({PRODUCTS.length})
                    <ArrowRight aria-hidden="true" strokeWidth={1.75} />
                  </ButtonLink>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <div className="container-site py-14 lg:py-20">
        <EnquiryBand />
      </div>
    </>
  );
}
