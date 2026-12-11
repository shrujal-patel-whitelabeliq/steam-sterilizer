// Per-product curation, keyed by the live (legacy) slug. Text content itself is never written here:
// it comes verbatim from content/source/content-snapshot.json.
//
// - category / slug / displayName: approved proposals (decisions D1, D2)
// - alt: describes the visible subject only, using the product name; adds no specifications
// - extraImages: other real photos of the same machine from the client's media library (audit §B)
// - keySpecs: paths to verbatim lines shown in the "Key specifications" panel (architecture §5.4)
// - relations: only relationships the live site states, with the path of the sentence that states it
import type { CategorySlug } from './types';

export interface CatalogEntry {
  slug: string;
  category: CategorySlug;
  displayName?: string;
  alt: Record<number, string>;
  kind?: Record<number, 'photo' | 'diagram' | 'drawing'>;
  extraImages?: { id: number; alt: string; insertAt: number }[];
  /** Media ID (as on the live page) of the photo to show first, when the live page opens on a detail part. Order only; nothing is removed. */
  leadImage?: number;
  keySpecs: string[];
  relations?: { slug: string; basisPath: string }[];
}

export const CATALOG: Record<string, CatalogEntry> = {
  'semi-continues-steam-sterllizer': {
    slug: 'semi-continuous-steam-sterilizer',
    category: 'sterilization-fumigation',
    displayName: 'Semi Continuous Steam Sterilizer',
    alt: {
      2847: 'Semi Continuous Steam Sterilizer plant: process vessels on an orange steel frame with an access platform and control cabinet',
      2617: 'Control console of the Semi Continuous Steam Sterilizer with push buttons, indicator lamps and a monitor',
      3096: 'Sterilizer flow diagram with parts numbered 1 to 14; the legend is listed beside it',
    },
    kind: { 3096: 'diagram' },
    extraImages: [{ id: 2615, alt: 'Semi Continuous Steam Sterilizer installed in a plant, its vessels mounted in an orange steel structure', insertAt: 1 }],
    keySpecs: ['1.1', '1.13', '1.15', '1.16', '1.17'],
  },
  'batch-steam-sterilizer-2': {
    slug: 'batch-steam-sterilizer',
    category: 'sterilization-fumigation',
    alt: {
      2848: 'Batch Steam Sterilizer chamber with a tray loading trolley and a control console with monitor',
      2851: 'Batch Steam Sterilizer control panel with push buttons, indicator lamps and a monitor',
      2850: 'Batch Steam Sterilizer autoclave, a horizontal cylindrical vessel with its round door open',
      3034: 'Batch Steam Sterilizer layout plan: product trolley and sterilizer between the non-sterile loading room and the air-conditioned sterile packing room, with service area, pit and wash and change rooms',
    },
    kind: { 3034: 'drawing' },
    extraImages: [{ id: 2569, alt: 'Operator beside an open Batch Steam Sterilizer loaded with product trays on a trolley', insertAt: 1 }],
    keySpecs: ['1.5', '1.6', '1.8', '1.14'],
  },
  'continuous-steam-sterilizer-with-dryer': {
    slug: 'continuous-steam-sterilizer-with-dryer',
    category: 'sterilization-fumigation',
    displayName: 'Continuous Steam Sterilizer with Dryer',
    alt: {
      2855: 'Rotary valve with a square inlet flange and drive shaft',
      2853: 'Continuous Steam Sterilizer autoclave, a horizontal cylindrical vessel with its hinged door open',
      2854: 'Row of dryer compartments labelled “Continuous Fluid bed Dryer”',
      2900: 'Process schematic: material feed, bucket conveyor, screw conveyor, steam resist valve, sterilizer, heater, filter and continuous fluid bed dryer to material out',
      2901: 'Cross-section drawing of a rotary valve',
    },
    kind: { 2900: 'diagram', 2901: 'drawing' },
    // The live page opens on the rotary valve (a component); the sterilizer itself leads here.
    leadImage: 2853,
    keySpecs: ['0', '1', '3.0', '3.1'],
    relations: [{ slug: 'batch-steam-sterilizer', basisPath: '4' }],
  },
  'retort-steam-sterilizer': {
    slug: 'retort-steam-sterilizer',
    category: 'sterilization-fumigation',
    alt: {
      2862: 'Retort Steam Sterilizer, a horizontal cylindrical vessel with a radial locking door',
      2863: 'Inside the Retort Steam Sterilizer chamber, seen through the open door',
    },
    keySpecs: ['1.2', '1.4', '1.6', '1.10'],
  },
  'eto-sterilizer': {
    slug: 'eto-sterilizer',
    category: 'sterilization-fumigation',
    alt: { 2857: 'Two ETO Sterilizer chambers with their radial locking doors open' },
    keySpecs: ['1.1', '1.4', '1.5', '1.7'],
  },
  'mbr-fumigation-machine': {
    slug: 'mbr-fumigation-machine',
    category: 'sterilization-fumigation',
    alt: { 2878: 'MBR Fumigation Machine, a cubical chamber with a vacuum lock door and sacks of material in front' },
    keySpecs: ['1.0', '1.2', '1.3', '1.8'],
  },
  'mass-ribben-paddle-blender': {
    slug: 'mass-ribbon-paddle-blender',
    category: 'mixing-blending-cooking',
    displayName: 'Mass Ribbon Paddle Blender',
    alt: { 2858: 'Mass Ribbon Paddle Blender, an open U-shaped trough with a geared motor drive' },
    keySpecs: ['1.0', '1.1', '1.9', '1.10'],
  },
  'cone-mixuture': {
    slug: 'cone-mixture',
    category: 'mixing-blending-cooking',
    displayName: 'Cone Mixture',
    alt: { 2837: 'Cone Mixture, a double cone mixer on a support frame' },
    keySpecs: ['1.0', '1.2', '1.8', '1.9'],
  },
  's-s-liquid-mixing': {
    slug: 'ss-liquid-mixing',
    category: 'mixing-blending-cooking',
    alt: { 2903: 'S. S. Liquid Mixing vessel on legs with a top-mounted drive' },
    keySpecs: ['1.0', '1.1', '1.3'],
  },
  's-s-centrifugal-pump': {
    slug: 'ss-centrifugal-pump',
    category: 'pumps-filling-conveying',
    alt: { 2906: 'S. S. Centrifugal Pump' },
    keySpecs: ['1.1', '1.2', '1.6'],
  },
  'vacuum-dryer': {
    slug: 'vacuum-dryer',
    category: 'drying',
    displayName: 'Vacuum Dryer',
    alt: { 2909: 'Two Vacuum Dryer chambers, one with its door open' },
    keySpecs: ['1.1', '1.2', '1.4'],
  },
  'continuous-conveyor-dryer': {
    slug: 'continuous-conveyor-dryer',
    category: 'drying',
    alt: { 2856: 'Continuous Conveyor Dryer, an enclosed tunnel with a conveyor belt' },
    keySpecs: ['1.4', '1.6', '1.12', '1.13'],
  },
  'tray-dryer': {
    slug: 'tray-dryer',
    category: 'drying',
    displayName: 'Tray Dryer',
    alt: {},
    keySpecs: [],
  },
  'bottle-pouch-filling-machine': {
    slug: 'bottle-pouch-filling-machine',
    category: 'pumps-filling-conveying',
    displayName: 'Bottle Pouch Filling Machine',
    alt: { 2914: 'Bottle Pouch Filling Machine with a conical hopper on a production floor' },
    keySpecs: ['1.0', '1.2', '1.3'],
  },
  'fruits-vegetable-cutting-machine': {
    slug: 'fruits-vegetable-cutting-machine',
    category: 'fruit-vegetable-processing',
    displayName: 'Fruits & Vegetable Cutting Machine',
    alt: {},
    keySpecs: [],
  },
  'chatni-cooking-kettle': {
    slug: 'chatni-cooking-kettle',
    category: 'mixing-blending-cooking',
    alt: { 2918: 'Chatni Cooking Kettle, a tilting jacketed kettle with a hand wheel on a stand' },
    keySpecs: ['1.0', '1.1', '1.3'],
  },
  'pineapple-skin-remover': {
    slug: 'pineapple-skin-remover',
    category: 'fruit-vegetable-processing',
    alt: { 2920: 'Pineapple Skin Remover, a table-top machine operated by hand' },
    keySpecs: ['1.3', '1.4', '1.5'],
  },
  'cont-fruit-veg-washer': {
    slug: 'continuous-fruit-vegetable-washer',
    category: 'fruit-vegetable-processing',
    displayName: 'Continuous Fruit & Vegetable Washer',
    alt: { 2924: 'Continuous Fruit & Vegetable Washer conveying leafy green vegetables' },
    keySpecs: [],
  },
  'materials-packing-conveyers': {
    slug: 'material-packing-conveyors',
    category: 'pumps-filling-conveying',
    displayName: 'Materials & Packing Conveyors',
    alt: { 2927: 'Materials & Packing Conveyors: a packing line with workers seated along a belt conveyor' },
    keySpecs: ['2.0', '2.1', '2.10'],
  },
  'walk-in-cold-room': {
    slug: 'walk-in-cold-room',
    category: 'cold-storage',
    displayName: 'Walk-in Cold Room',
    alt: { 2929: 'Walk-in Cold Room, an insulated panel room with a door' },
    keySpecs: ['2.0', '2.1', '2.3'],
  },
  'continues-rotary-dryer': {
    slug: 'continuous-rotary-dryer',
    category: 'drying',
    displayName: 'Continuous Rotary Dryer',
    alt: { 2859: 'Continuous Rotary Dryer, a long horizontal drum with a feed hopper on a steel frame' },
    keySpecs: ['1.2', '1.3', '1.4', '1.11'],
  },
};

/** The three sterilizers featured on the live homepage carousel, in its display order. */
export const FEATURED_PRODUCT_SLUGS = [
  'semi-continuous-steam-sterilizer',
  'batch-steam-sterilizer',
  'continuous-steam-sterilizer-with-dryer',
] as const;
