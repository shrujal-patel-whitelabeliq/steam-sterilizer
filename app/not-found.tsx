import { Phone } from 'lucide-react';
import type { Metadata } from 'next';
import { CONTACT } from '@/content/site';
import { SearchForm } from '@/components/layout/SearchForm';
import { CategoryChips } from '@/components/product/category';
import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/primitives';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <div className="bg-night-900">
      <div className="container-site py-16 lg:py-24">
        <div className="max-w-2xl">
          <Eyebrow>Error 404</Eyebrow>
          <h1 className="mt-4 text-h1">Page not found</h1>
          <p className="mt-5 text-lg leading-relaxed text-mist-300">
            The page you were looking for isn’t here. It may have moved when the website was rebuilt. Search the products, pick a category, or contact
            us.
          </p>
          <div className="mt-8 max-w-xl">
            <SearchForm id="not-found-search" />
          </div>
        </div>
        <h2 className="mt-14 text-h4">Product categories</h2>
        <CategoryChips className="mt-4" label="Product categories" />
        <div className="mt-12 flex flex-wrap gap-3">
          <ButtonLink href="/">Go to the homepage</ButtonLink>
          <ButtonLink href="/contact/" variant="secondary">
            Contact Us
          </ButtonLink>
          <ButtonLink href={CONTACT.phone.href} variant="ghost">
            <Phone aria-hidden="true" strokeWidth={1.75} />
            {CONTACT.phone.label}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
