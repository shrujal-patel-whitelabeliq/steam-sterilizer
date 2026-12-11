// The four industries from the live homepage "What We Do" block: names and icons only.
// The live labels "Food Insustry" and "Chemical Vessal" are shown with corrected spelling (decision D2).
// The live site gives no descriptions or product mapping for them, so none are written here.
import { imageAsset } from './media';

export const INDUSTRIES = [
  { slug: 'food-industry', name: 'Food Industry', liveLabel: 'Food Insustry', icon: imageAsset(2950, '', 'icon') },
  { slug: 'textile-industry', name: 'Textile Industry', liveLabel: 'Textile Industry', icon: imageAsset(2956, '', 'icon') },
  { slug: 'fabrication', name: 'Fabrication', liveLabel: 'Fabrication', icon: imageAsset(2957, '', 'icon') },
  { slug: 'chemical-vessel', name: 'Chemical Vessel', liveLabel: 'Chemical Vessal', icon: imageAsset(2958, '', 'icon') },
] as const;

export type Industry = (typeof INDUSTRIES)[number];
