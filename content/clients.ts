// Client logos (the 15 shown on the live homepage) and the published client list (Our Clients page).
// Names are read from the logos themselves; no client is added that the live site doesn't show.
import { imageAsset } from './media';
import { SNAPSHOT } from './products';

const LOGOS: { id: number; name: string }[] = [
  { id: 3114, name: 'Shree Bhagwati Flour & Foods Pvt. Ltd.' },
  { id: 3116, name: 'Dani Organics' },
  { id: 3117, name: 'Geo-Fresh' },
  { id: 3118, name: 'ITC Spices' },
  { id: 3120, name: 'Jayanti' },
  { id: 3121, name: 'Kitchen Xpress' },
  { id: 3122, name: 'Paras' },
  { id: 3123, name: 'Plant Lipids' },
  { id: 3124, name: 'Ramdev' },
  { id: 3125, name: 'RC Enterprise' },
  { id: 3126, name: 'Satnam Psyllium Industries' },
  { id: 3127, name: 'Satvam' },
  { id: 3128, name: 'Spices Board India' },
  { id: 3129, name: 'Suruchi' },
  { id: 3130, name: 'Synthite' },
];

export const CLIENT_LOGOS = LOGOS.map((l) => ({ ...l, image: imageAsset(l.id, l.name, 'logo') }));

const page = SNAPSHOT.pages.find((p) => p.slug === 'our-clients')!;
const table = page.blocks.find((b) => b.type === 'table');
if (!table || table.type !== 'table') throw new Error('Our Clients table missing from snapshot');

/** The 105 published rows, verbatim: number, client name, city. */
export const CLIENT_ROWS = table.rows.map(([no, name, city]) => ({ no: no ?? '', name: name ?? '', city: city ?? '' }));
