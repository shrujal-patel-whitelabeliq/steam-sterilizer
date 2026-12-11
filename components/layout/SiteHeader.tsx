import { ArrowRight, ChevronDown, Mail, Phone, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { FEATURED_PRODUCT_SLUGS } from '@/content/catalog';
import { CATEGORIES } from '@/content/categories';
import { PRODUCT_BY_SLUG, PRODUCTS, productHref, productsIn } from '@/content/products';
import { BRAND, COMPANY_NAV, CONTACT } from '@/content/site';
import { ButtonLink } from '@/components/ui/Button';
import { HeaderShell, MobileNav, NavDisclosure, NavLink, navItemClasses } from './nav-client';
import { SearchForm } from './SearchForm';

const COMPANY_PATHS = COMPANY_NAV.map((c) => `/${c.slug}/`);

function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="JB Brothers, home" className="inline-flex shrink-0 py-2.5">
      <Image
        src={BRAND.logoWhite.src}
        width={BRAND.logoWhite.width}
        height={BRAND.logoWhite.height}
        alt="JB Brothers"
        loading="eager"
        sizes="200px"
        className={className ?? 'h-9 w-auto transition-[height] duration-200 lg:h-10 group-data-condensed/header:h-8'}
      />
    </Link>
  );
}

function MegaMenu() {
  const featured = FEATURED_PRODUCT_SLUGS.map((s) => PRODUCT_BY_SLUG[s]!);
  return (
    <div className="border-t border-white/10 bg-night-800 shadow-header">
      <div className="container-site grid grid-cols-[1fr_17rem] gap-10 py-8 xl:grid-cols-[1fr_19rem]">
        <ul className="grid grid-cols-3 gap-x-8 gap-y-8">
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link href={`/products/${c.slug}/`} className="font-display text-[0.9375rem] leading-snug font-medium text-white hover:text-accent-300 hover:underline">
                {c.name}
              </Link>
              <ul className="mt-3 space-y-2 border-l border-white/10 pl-3">
                {productsIn(c.slug).map((p) => (
                  <li key={p.slug}>
                    <Link href={productHref(p)} className="block text-[0.9375rem] leading-snug text-mist-300 hover:text-accent-300">
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className="rounded-md bg-night-900 p-5">
          <p className="eyebrow text-accent-300">Featured</p>
          <ul className="mt-4 space-y-3">
            {featured.map((p) => (
              <li key={p.slug}>
                <Link href={productHref(p)} className="group/f flex items-center gap-3 rounded-sm">
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-sm bg-photo">
                    {p.images[0] && <Image src={p.images[0].src} alt="" fill sizes="56px" className="object-contain p-1 mix-blend-multiply" />}
                  </span>
                  <span className="text-[0.9375rem] leading-snug text-white group-hover/f:text-accent-300">{p.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/products/" className="mt-5 inline-flex items-center gap-1.5 font-display text-sm font-medium text-accent-300 hover:underline">
            All products ({PRODUCTS.length})
            <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </div>
  );
}

function CompanyMenu() {
  return (
    <div className="rounded-b-md border border-t-0 border-white/10 bg-night-800 p-5 shadow-raised">
      <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
        {COMPANY_NAV.map((c) => (
          <li key={c.slug}>
            <Link href={`/${c.slug}/`} className="block rounded-sm px-2 py-1.5 text-[0.9375rem] text-white hover:bg-white/[0.04] hover:text-accent-300">
              {c.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MobileMenuContent() {
  return (
    <>
      <SearchForm id="mobile-search" />
      <nav aria-label="Main" className="mt-6">
        <ul className="divide-y divide-white/10 border-y border-white/10">
          <li>
            <details className="group/d">
              <summary className="flex min-h-14 list-none items-center justify-between font-display text-lg font-medium text-white">
                Products
                <ChevronDown aria-hidden="true" className="size-5 transition-transform group-open/d:rotate-180" strokeWidth={1.75} />
              </summary>
              <ul className="space-y-1 pb-5">
                <li>
                  <Link href="/products/" className="flex min-h-11 items-center font-medium text-accent-300">
                    All products ({PRODUCTS.length})
                  </Link>
                </li>
                {CATEGORIES.map((c) => (
                  <li key={c.slug}>
                    <details className="group/c rounded-sm bg-night-900">
                      <summary className="flex min-h-12 list-none items-center justify-between px-4 font-display text-[0.9375rem] font-medium text-white">
                        {c.name}
                        <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open/c:rotate-180" strokeWidth={1.75} />
                      </summary>
                      <ul className="px-4 pb-3">
                        {productsIn(c.slug).map((p) => (
                          <li key={p.slug}>
                            <Link href={productHref(p)} className="flex min-h-11 items-center text-white">
                              {p.name}
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link href={`/products/${c.slug}/`} className="flex min-h-11 items-center text-sm font-medium text-accent-300">
                            View {c.name}
                          </Link>
                        </li>
                      </ul>
                    </details>
                  </li>
                ))}
              </ul>
            </details>
          </li>
          <li>
            <Link href="/industries/" className="flex min-h-14 items-center font-display text-lg font-medium text-white">
              Industries
            </Link>
          </li>
          <li>
            <details className="group/d">
              <summary className="flex min-h-14 list-none items-center justify-between font-display text-lg font-medium text-white">
                Company
                <ChevronDown aria-hidden="true" className="size-5 transition-transform group-open/d:rotate-180" strokeWidth={1.75} />
              </summary>
              <ul className="grid grid-cols-2 gap-x-4 pb-5">
                {COMPANY_NAV.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/${c.slug}/`} className="flex min-h-11 items-center text-white">
                      {c.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/feedback/" className="flex min-h-11 items-center text-white">
                    Feedback
                  </Link>
                </li>
              </ul>
            </details>
          </li>
          <li>
            <Link href="/gallery/" className="flex min-h-14 items-center font-display text-lg font-medium text-white">
              Gallery
            </Link>
          </li>
          <li>
            <Link href="/contact/" className="flex min-h-14 items-center font-display text-lg font-medium text-white">
              Contact
            </Link>
          </li>
        </ul>
      </nav>
      <div className="mt-8 grid gap-3">
        <ButtonLink href="/contact/#enquiry" size="lg">
          <Mail aria-hidden="true" strokeWidth={1.75} />
          Send an enquiry
        </ButtonLink>
        <ButtonLink href={CONTACT.phone.href} variant="secondary" size="lg">
          <Phone aria-hidden="true" strokeWidth={1.75} />
          Call {CONTACT.phone.label}
        </ButtonLink>
      </div>
    </>
  );
}

export function SiteHeader() {
  return (
    <HeaderShell>
      <div className="container-site flex h-full items-center gap-4">
        <Logo />
        <nav aria-label="Main" className="ml-auto hidden h-full lg:block">
          <ul className="flex h-full items-center">
            <NavDisclosure id="nav-products" label="Products" match={['/products/']} panelClassName="absolute inset-x-0 top-full">
              <MegaMenu />
            </NavDisclosure>
            <li className="flex h-full items-center">
              <NavLink href="/industries/" className={navItemClasses}>
                Industries
              </NavLink>
            </li>
            <NavDisclosure id="nav-company" label="Company" match={COMPANY_PATHS} itemClassName="relative" panelClassName="absolute top-full left-0 w-[26rem]">
              <CompanyMenu />
            </NavDisclosure>
            <li className="flex h-full items-center">
              <NavLink href="/gallery/" className={navItemClasses}>
                Gallery
              </NavLink>
            </li>
            <li className="flex h-full items-center">
              <NavLink href="/contact/" className={navItemClasses}>
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>
        <ul className="ml-auto flex h-full items-center gap-1 lg:ml-2">
          <NavDisclosure
            id="nav-search"
            label={<span className="sr-only xl:not-sr-only">Search</span>}
            ariaLabel="Search products"
            icon={<Search aria-hidden="true" className="size-5" strokeWidth={1.75} />}
            hover={false}
            focusSelector="input"
            itemClassName="relative hidden lg:flex"
            panelClassName="absolute top-full right-0 w-[26rem]"
          >
            <div className="rounded-b-md border border-t-0 border-white/10 bg-night-800 p-5 shadow-raised">
              <SearchForm id="header-search" />
            </div>
          </NavDisclosure>
          <li className="hidden xs:flex">
            <ButtonLink href="/contact/#enquiry" size="sm" className="ml-2">
              Enquire
            </ButtonLink>
          </li>
          <li className="flex lg:hidden">
            <MobileNav logo={<Logo className="h-9 w-auto" />}>
              <MobileMenuContent />
            </MobileNav>
          </li>
        </ul>
      </div>
    </HeaderShell>
  );
}
