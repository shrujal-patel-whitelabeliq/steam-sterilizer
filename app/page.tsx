import type { Metadata } from 'next';
import { DESCRIPTIONS } from '@/content/descriptions';
import { HERO_IMAGE } from '@/content/home';
import { SITE } from '@/content/site';
import { organizationJsonLd, pageMetadata, websiteJsonLd } from '@/lib/seo';
import {
  ClientsSection,
  FactsGrid,
  FeaturedCategories,
  FeaturedProducts,
  GalleryPreview,
  HomeHero,
  IndustriesStrip,
  KineticBand,
  ManufacturingRail,
  ProcessShowcase,
  RDQuality,
} from '@/components/home/sections';
import { EnquirySection } from '@/components/layout/cta';
import { JsonLd } from '@/components/ui/primitives';

export const metadata: Metadata = pageMetadata({ title: SITE.homeTitle, absolute: true, description: DESCRIPTIONS.home, path: '/', image: HERO_IMAGE.image });

// Section order follows architecture §6 (product-first).
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <FeaturedCategories />
      <KineticBand />
      <FeaturedProducts />
      <ProcessShowcase />
      <IndustriesStrip />
      <FactsGrid />
      <ManufacturingRail />
      <RDQuality />
      <GalleryPreview />
      <ClientsSection />
      <EnquirySection tone="light" />
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
    </>
  );
}
