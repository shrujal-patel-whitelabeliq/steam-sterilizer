import type { Metadata } from 'next';
import { DESCRIPTIONS } from '@/content/descriptions';
import { pageMetadata } from '@/lib/seo';
import { CompanyNav } from '@/components/company/company';
import { FeedbackPanel } from '@/components/forms/EnquiryPanel';
import { PageHeader } from '@/components/layout/page-parts';

export const metadata: Metadata = pageMetadata({ title: 'Feedback', description: DESCRIPTIONS.feedback, path: '/feedback/' });

// Same fields as the live feedback form (Contact Form 7 #1211); one submit button.
export default function FeedbackPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Feedback', href: '/feedback/' },
        ]}
        eyebrow="Company"
        title="Feedback"
      />
      <div className="container-site grid gap-10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
        <div className="lg:col-span-3">
          <CompanyNav current="feedback" />
        </div>
        <section aria-labelledby="feedback-form-title" className="min-w-0 lg:col-span-9 xl:col-span-8">
          <h2 id="feedback-form-title" className="text-h3">
            Send your feedback
          </h2>
          <div className="mt-6">
            <FeedbackPanel />
          </div>
        </section>
      </div>
    </>
  );
}
