// Site-wide facts. Contact details are verbatim from the live site (footer and Contact Us page).
export const SITE = {
  name: 'JB Brothers',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.steamsterilizer.in').replace(/\/$/, ''),
  /** Live homepage title. "Machinary" (sic on live) corrected under the approved obvious-typo fixes (D3). */
  homeTitle: 'JB Brothers – Leading Food Processing Machinery Company',
  /** Hero heading, verbatim from the live homepage slider. */
  heroHeading: 'FOOD PROCESSING MACHINERY',
  locale: 'en_IN',
} as const;

export const CONTACT = {
  /** Contact Us page, "Our Location" (three lines as published). */
  addressLines: ['432-B,Opp. Sharda Estate, Nr. Anil Starch,', 'Anil Road, Ahmedabad -380 025.', 'Gujarat, INDIA'],
  /** Footer "Contact Us" widget address (as published). */
  footerAddress: ['432-B,Opp. Sharda Estate,', 'Nr. Anil Starch, Anil Road, Ahmedabad -380 025. Gujarat, INDIA'],
  phone: { label: '+91 – 79 – 22200977', href: 'tel:+917922200977' },
  mobile: {
    label: '+91 -9825009661 / 9909923992',
    numbers: [
      { label: '+91 -9825009661', href: 'tel:+919825009661' },
      { label: '9909923992', href: 'tel:+919909923992' },
    ],
  },
  fax: { label: '+91-79 – 22200593' },
  /** Decision D5 is open: both published addresses are shown where the live site shows them. */
  emailFooter: 'j.b.brothers@hotmail.com',
  emailContactPage: 'kbsons@hotmail.com',
  headings: { location: 'Our Location', anytime: 'Contact us Anytime', write: 'Write Some Words' },
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('432-B, Opp. Sharda Estate, Nr. Anil Starch, Anil Road, Ahmedabad 380025, Gujarat, India'),
} as const;

/** The published address split into schema.org PostalAddress fields (no new information). */
export const POSTAL_ADDRESS = {
  streetAddress: '432-B, Opp. Sharda Estate, Nr. Anil Starch, Anil Road',
  addressLocality: 'Ahmedabad',
  postalCode: '380025',
  addressRegion: 'Gujarat',
  addressCountry: 'IN',
} as const;

/** Company pages, in the order used by the Company menu. All keep their live URLs. */
export const COMPANY_NAV = [
  { slug: 'about-us', label: 'About Us' },
  { slug: 'mds-desk', label: 'MD’s Desk' },
  { slug: 'management', label: 'Management' },
  { slug: 'vision', label: 'Vision' },
  { slug: 'mission', label: 'Mission' },
  { slug: 'quality', label: 'Quality' },
  { slug: 'r-d', label: 'R & D' },
  { slug: 'infrastructure', label: 'Infrastructure' },
  { slug: 'network', label: 'Network' },
  { slug: 'our-clients', label: 'Our Clients' },
  { slug: 'export', label: 'Export' },
] as const;

export type CompanySlug = (typeof COMPANY_NAV)[number]['slug'];

/** Footer link columns, mirroring the live footer menus (plus the new Products, Industries and Gallery pages). */
export const FOOTER_COMPANY_LINKS = [
  ...COMPANY_NAV.map((c) => ({ href: `/${c.slug}/`, label: c.label })),
  { href: '/feedback/', label: 'Feedback' },
  { href: '/contact/', label: 'Contact Us' },
];

export const BRAND = {
  logo: { src: '/media/2018/01/logo.png', width: 937, height: 192 },
  logoWhite: { src: '/media/2018/01/logo_white-1.png', width: 937, height: 192 },
  icon: { src: '/media/2018/01/cropped-icon.png', width: 512, height: 512 },
} as const;
