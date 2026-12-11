import type { Metadata, Viewport } from 'next';
import { Montserrat, Mulish } from 'next/font/google';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SkipLink } from '@/components/layout/page-parts';
import { PageMotion } from '@/components/motion/PageMotion';
import { SITE } from '@/content/site';
import './globals.css';

// Only the two approved weights are loaded (brand-guidelines §3); font-synthesis is off in CSS.
const montserrat = Montserrat({ subsets: ['latin'], weight: ['400', '500'], display: 'swap', variable: '--font-montserrat' });
const mulish = Mulish({ subsets: ['latin'], weight: ['400', '500'], display: 'swap', variable: '--font-mulish' });

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE.url}/`),
  title: { default: SITE.homeTitle, template: '%s – JB Brothers' },
  applicationName: SITE.name,
  openGraph: { siteName: SITE.name, locale: SITE.locale, type: 'website' },
  twitter: { card: 'summary_large_image' },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: '#393185',
  width: 'device-width',
  initialScale: 1,
};

// Adds .js before first paint so no-JS fallbacks (menu link, CSS-only drop-downs) switch off without a flash.
const JS_FLAG = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${montserrat.variable} ${mulish.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
      </head>
      <body>
        <div id="top" />
        <SkipLink />
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        {/* Decorative motion layers: reading progress (CSS only) and the route-change curtain. */}
        <div className="scroll-progress" aria-hidden="true" />
        <div data-curtain aria-hidden="true" />
        <PageMotion />
      </body>
    </html>
  );
}
