// Corrections to verbatim product text. Each `from` must occur in that product's live text.
// Only entries with approved: true change what the site shows.
//
// Approval record: on 2026-12-11 the plan was approved including decision D3, "obvious spec typo fixes".
// Entries the audit marked "unclear" stay approved: false until JB Brothers confirms the intended wording.
export interface Erratum {
  /** Live (legacy) product slug. */
  product: string;
  from: string;
  to: string;
  approved: boolean;
  note?: string;
}

export const ERRATA: Erratum[] = [
  // Batch Steam Sterilizer
  { product: 'batch-steam-sterilizer-2', from: 'Each Food Partical Steriled.', to: 'Each food particle sterilized.', approved: true },
  { product: 'batch-steam-sterilizer-2', from: 'Staph qureus', to: 'Staph aureus', approved: true },
  { product: 'batch-steam-sterilizer-2', from: 'Auto clave', to: 'Autoclave', approved: true },
  { product: 'batch-steam-sterilizer-2', from: 'Entero bad', to: 'Enterobacteriaceae', approved: false, note: 'Unclear: possibly “Enterobacteriaceae”. Awaiting client.' },

  // Continuous Steam Sterilizer With Dryer
  { product: 'continuous-steam-sterilizer-with-dryer', from: 'Vessel designee pressure 40 PSIG.', to: 'Vessel design pressure 40 PSIG.', approved: true },
  { product: 'continuous-steam-sterilizer-with-dryer', from: 'ARE LASO AVAILABLE', to: 'ARE ALSO AVAILABLE', approved: true },
  { product: 'continuous-steam-sterilizer-with-dryer', from: 'S.S. Sieve oscillating Beg', to: 'S.S. Sieve oscillating Bed', approved: false, note: 'Unclear: possibly “Bed”. Awaiting client.' },

  // ETO Sterilizer
  { product: 'eto-sterilizer', from: 'retairing flavour', to: 'retaining flavour', approved: true },

  // MBR Fumigation Machine
  { product: 'mbr-fumigation-machine', from: 'device for dozing', to: 'device for dosing', approved: true },
  { product: 'mbr-fumigation-machine', from: 's2 m x 2 m x 4 m.', to: '2 m x 2 m x 4 m.', approved: true },

  // Mass Ribben Paddle Blender
  { product: 'mass-ribben-paddle-blender', from: 'apposite threading', to: 'opposite threading', approved: false, note: 'Unclear: possibly “opposite”. Awaiting client.' },

  // S. S. Liquid Mixing
  { product: 's-s-liquid-mixing', from: 'S.S. Anchore type and Scraper. s', to: 'S.S. Anchor type and Scraper.', approved: true },

  // S. S. Centrifugal Pump
  { product: 's-s-centrifugal-pump', from: 'Floor Rate', to: 'Flow Rate', approved: true },

  // Vacuum dryer
  { product: 'vacuum-dryer', from: 'Suitable to Dry Met material', to: 'Suitable to Dry Wet material', approved: false, note: 'Unclear: possibly “Wet”. Awaiting client.' },

  // Continuous Conveyor Dryer
  { product: 'continuous-conveyor-dryer', from: 'ompartmental cubical insulated body', to: 'Compartmental cubical insulated body', approved: true },
  { product: 'continuous-conveyor-dryer', from: 'Temperature up to 100 0c.', to: 'Temperature up to 100 °C.', approved: true, note: 'The live text uses “0” as a degree sign.' },

  // Cont.Fruit & Veg.Washer
  { product: 'cont-fruit-veg-washer', from: 'Flow control value', to: 'Flow control valve', approved: true },
  { product: 'cont-fruit-veg-washer', from: 'For water correction Tank.', to: 'For water collection Tank.', approved: false, note: 'Unclear: possibly “collection”. Awaiting client.' },
  { product: 'cont-fruit-veg-washer', from: 'Self : Ht. Adjustable Perforated', to: 'Shelf : Ht. Adjustable Perforated', approved: false, note: 'Unclear: possibly “Shelf”. Awaiting client.' },

  // Materials & packing conveyers
  { product: 'materials-packing-conveyers', from: 'Inter mediate guide rollers', to: 'Intermediate guide rollers', approved: true },

  // Walk in Cold room
  { product: 'walk-in-cold-room', from: '+ 5 0 c to 8 0 c. & 8 0 c to – 24 0 c.', to: '+ 5 °C to 8 °C. & 8 °C to – 24 °C.', approved: true, note: 'Only the “0 c” degree notation is changed; signs and spacing are kept.' },
  { product: 'walk-in-cold-room', from: 'REFREGERATION', to: 'REFRIGERATION', approved: true },
  { product: 'walk-in-cold-room', from: 'INSULATIONCORE THICHNESS', to: 'INSULATION CORE THICKNESS', approved: true },
  { product: 'walk-in-cold-room', from: '38-40 Kgs./M 3', to: '38–40 kg/m³', approved: true },
  { product: 'walk-in-cold-room', from: 'Silicon sealent', to: 'Silicone sealant', approved: true },
  { product: 'walk-in-cold-room', from: 'Chequard Alumin sheet', to: 'Chequered Aluminium sheet', approved: true },
  { product: 'walk-in-cold-room', from: '0.6mm G.1 Colour coated sheets', to: '0.6mm G.I. Colour coated sheets', approved: false, note: 'Unclear: possibly “G.I.” (galvanised iron). Awaiting client.' },
  { product: 'walk-in-cold-room', from: 'Gas : R – 22 , 310 , R – 404.', to: 'Gas : R – 22 , 310 , R – 404.', approved: false, note: 'Unclear: “310” may be a refrigerant designation. Awaiting client.' },

  // Continues Rotary Dryer
  { product: 'continues-rotary-dryer', from: 'Heating Direct or Indirect.,/li>', to: 'Heating Direct or Indirect.', approved: true, note: 'Broken HTML visible on the live site.' },
  { product: 'continues-rotary-dryer', from: 'ORM.s.', to: 'or M.S.', approved: false, note: 'Unclear: possibly “or M.S.” (mild steel). Awaiting client.' },
];

/**
 * Decision D4 (approved 2026-12-11): restore the two Continues Rotary Dryer lines that exist in the
 * live page source but are hidden by a malformed `<li.` tag.
 */
export const RECOVERED_LINES_APPROVED = true;

export function applyErrata(text: string, product: string, errata: Erratum[] = ERRATA): string {
  let out = text;
  for (const e of errata) {
    if (e.product === product && e.approved && out.includes(e.from)) out = out.split(e.from).join(e.to);
  }
  return out;
}
