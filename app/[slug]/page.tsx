// The eleven company pages, at their live URLs (/about-us/, /mds-desk/, … /export/).
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CLIENT_LOGOS, CLIENT_ROWS } from '@/content/clients';
import { COMPANY_PAGES, getCompanyPage } from '@/content/company';
import { pageMetadata } from '@/lib/seo';
import { ClientsTable } from '@/components/company/ClientsTable';
import { ComingSoonNotice, CompanyContent, CompanyNav } from '@/components/company/company';
import { ContactFallback } from '@/components/forms/EnquiryPanel';
import { EnquiryBand } from '@/components/layout/cta';
import { PageHeader } from '@/components/layout/page-parts';
import { LogoGrid } from '@/components/media/logos';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return COMPANY_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = getCompanyPage(slug);
  if (!page) return {};
  return pageMetadata({ title: page.title, description: page.seoDescription, path: `/${page.slug}/` });
}

export default async function CompanyPageRoute({ params }: Params) {
  const { slug } = await params;
  const page = getCompanyPage(slug);
  if (!page) notFound();
  const path = `/${page.slug}/`;

  return (
    <>
      <PageHeader
        crumbs={[
          { name: 'Home', href: '/' },
          { name: page.title, href: path },
        ]}
        eyebrow="Company"
        title={page.title}
      />

      <div className="container-site grid gap-10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
        <div className="lg:col-span-3">
          <CompanyNav current={page.slug} />
        </div>
        <div className="min-w-0 lg:col-span-9 xl:col-span-8">
          {page.status === 'coming-soon' ? (
            <ComingSoonNotice title={page.title} />
          ) : (
            <CompanyContent blocks={page.blocks} profileHeading={page.slug === 'about-us' ? 'COMPANY PROFILE' : undefined} />
          )}

          {page.slug === 'export' && (
            <div className="mt-8 space-y-4">
              <p className="rounded-md border border-dashed border-accent-300 bg-accent-500/10 px-5 py-4 text-[0.9375rem] text-white">
                <span className="font-medium text-accent-200">Email address missing.</span> This page doesn’t give the address to write to yet. Until
                it does, please use the published contact details below.
              </p>
              <ContactFallback product="Export" />
            </div>
          )}

          {page.slug === 'our-clients' && (
            <>
              {/* Under the page's verbatim "LIST OF SOME OF OUR VALUED CLIENTS" heading. */}
              <h3 id="client-logos-title" className="mt-10 text-h3">
                Client logos
              </h3>
              <LogoGrid logos={CLIENT_LOGOS} className="mt-6" />
              <h3 id="client-list-title" className="mt-14 text-h3">
                Client list ({CLIENT_ROWS.length})
              </h3>
              <div className="mt-6">
                <ClientsTable rows={CLIENT_ROWS} labelledBy="client-list-title" />
              </div>
            </>
          )}
        </div>
      </div>

      <div className="container-site pb-14 lg:pb-20">
        <EnquiryBand />
      </div>
    </>
  );
}
