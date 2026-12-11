import type { Metadata } from 'next';
import { DESCRIPTIONS } from '@/content/descriptions';
import { GALLERY } from '@/content/gallery';
import { COMPANY_VIDEO } from '@/content/products';
import { pageMetadata } from '@/lib/seo';
import { EnquiryBand } from '@/components/layout/cta';
import { PageHeader } from '@/components/layout/page-parts';
import { GalleryGrid, VideoPlayer } from '@/components/media/media-client';
import { Section, SectionHeading } from '@/components/ui/primitives';

export const metadata: Metadata = pageMetadata({ title: 'Gallery', description: DESCRIPTIONS.gallery, path: '/gallery/', image: GALLERY[0]?.image });

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Gallery', href: '/gallery/' },
        ]}
        eyebrow="The Gallery"
        title="Gallery"
        intro={<p>{GALLERY.length} photos and the company video. Select a photo to view it larger.</p>}
      />

      <Section aria-labelledby="photos-title">
        <div className="container-site">
          <SectionHeading id="photos-title" eyebrow="Photos" title="Machines and plants" />
          <div className="mt-10">
            <GalleryGrid items={GALLERY} label="Gallery photos" />
          </div>
        </div>
      </Section>

      <Section tone="surface" aria-labelledby="video-title">
        <div className="container-site">
          <SectionHeading id="video-title" eyebrow="Video" title="Company video" />
          <div className="mt-10 max-w-4xl" data-frame>
            <VideoPlayer
              src={COMPANY_VIDEO.src}
              poster={COMPANY_VIDEO.poster}
              title={COMPANY_VIDEO.title}
              durationLabel={COMPANY_VIDEO.durationLabel}
              durationSpoken="1 minute 41 seconds"
            />
          </div>
        </div>
      </Section>

      <div className="container-site py-14 lg:py-20">
        <EnquiryBand />
      </div>
    </>
  );
}
