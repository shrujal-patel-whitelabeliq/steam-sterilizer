import { ArrowUp } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { CATEGORIES } from '@/content/categories';
import { productHref, productsIn } from '@/content/products';
import { BRAND, CONTACT, FOOTER_COMPANY_LINKS } from '@/content/site';

const linkClass = 'text-ink-300 underline-offset-4 decoration-amber-500 hover:text-white hover:underline';

export function SiteFooter() {
  // Decision D16: the © line shows the current year (resolved at build time).
  const year = new Date().getFullYear();
  return (
    <footer id="site-footer" className="bg-night-950 text-[0.9375rem] text-ink-300">
      <div className="container-site grid gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="lg:col-span-4">
          <Link href="/" aria-label="JB Brothers, home" className="inline-block">
            <Image src={BRAND.logoWhite.src} width={BRAND.logoWhite.width} height={BRAND.logoWhite.height} alt="JB Brothers" sizes="220px" className="h-10 w-auto" />
          </Link>
          <h2 className="mt-8 eyebrow text-white">Contact Us</h2>
          <address className="mt-4 space-y-4 not-italic">
            <p>
              {CONTACT.footerAddress[0]}
              <br />
              {CONTACT.footerAddress[1]}
            </p>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
              <dt className="text-mist-400">Phone</dt>
              <dd>
                <a href={CONTACT.phone.href} className={linkClass}>
                  {CONTACT.phone.label}
                </a>
              </dd>
              <dt className="text-mist-400">Mobile</dt>
              <dd>
                <a href={CONTACT.mobile.numbers[0].href} className={linkClass}>
                  {CONTACT.mobile.numbers[0].label}
                </a>
                {' / '}
                <a href={CONTACT.mobile.numbers[1].href} className={linkClass}>
                  {CONTACT.mobile.numbers[1].label}
                </a>
              </dd>
              <dt className="text-mist-400">Email</dt>
              <dd>
                <a href={`mailto:${CONTACT.emailFooter}`} className={`${linkClass} break-all`}>
                  {CONTACT.emailFooter}
                </a>
              </dd>
            </dl>
          </address>
        </div>

        <nav aria-labelledby="footer-products" className="lg:col-span-5">
          <h2 id="footer-products" className="eyebrow text-white">
            <Link href="/products/" className="hover:underline">
              Products
            </Link>
          </h2>
          <ul className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/products/${c.slug}/`} className="font-display font-medium text-white hover:underline decoration-amber-500 underline-offset-4">
                  {c.name}
                </Link>
                <ul className="mt-2 space-y-1.5">
                  {productsIn(c.slug).map((p) => (
                    <li key={p.slug}>
                      <Link href={productHref(p)} className={linkClass}>
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-company" className="lg:col-span-3">
          <h2 id="footer-company" className="eyebrow text-white">
            Company
          </h2>
          <ul className="mt-4 space-y-1.5">
            {FOOTER_COMPANY_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <Link href="/industries/" className={linkClass}>
                Industries
              </Link>
            </li>
            <li>
              <Link href="/gallery/" className={linkClass}>
                Gallery
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      {/* Decorative wordmark (M-WORDMARK): the brand name set large; the letters rise as the footer scrolls in. */}
      <div className="container-site" aria-hidden="true">
        <p data-wordmark className="wordmark">
          {'JB BROTHERS'.split('').map((ch, i) =>
            ch === ' ' ? <span key={i} className="w-[0.3em] shrink-0" /> : <span key={i} data-letter>{ch}</span>,
          )}
        </p>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-wrap items-center justify-between gap-4 py-6 text-sm">
          <p>Copyright {year} by JB Brothers.</p>
          <a href="#top" className={`${linkClass} inline-flex min-h-11 items-center gap-2`}>
            Back to Top
            <ArrowUp aria-hidden="true" className="size-4" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </footer>
  );
}
