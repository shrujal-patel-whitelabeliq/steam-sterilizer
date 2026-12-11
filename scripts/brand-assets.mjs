// Builds the favicon, Apple touch icon and default share image from the client's own logo files.
// Usage: node scripts/brand-assets.mjs
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const media = (p) => path.join(root, 'public', 'media', p);
const icon = media('2018/01/cropped-icon.png');
const logo = media('2018/01/logo.png');
const WHITE = { r: 255, g: 255, b: 255, alpha: 1 };

// Favicon: the published site icon as is (512 × 512).
await sharp(icon).png().toFile(path.join(root, 'app', 'icon.png'));

// Apple touch icon: 180 × 180, icon on white (iOS shows transparency as black).
const apple = await sharp(icon).resize(148, 148, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 4, background: WHITE } })
  .composite([{ input: apple, gravity: 'center' }])
  .flatten({ background: WHITE })
  .png()
  .toFile(path.join(root, 'app', 'apple-icon.png'));

// Default share image (1200 × 630): the logo on white with a brand-colour rule.
await mkdir(path.join(root, 'public', 'og'), { recursive: true });
const logoBuf = await sharp(logo).resize({ width: 760 }).toBuffer();
const rule = await sharp({ create: { width: 1200, height: 14, channels: 4, background: { r: 0x39, g: 0x31, b: 0x85, alpha: 1 } } }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: WHITE } })
  .composite([
    { input: logoBuf, gravity: 'center' },
    { input: rule, top: 616, left: 0 },
  ])
  .flatten({ background: WHITE })
  .png({ compressionLevel: 9 })
  .toFile(path.join(root, 'public', 'og', 'jb-brothers.png'));

console.log('Wrote app/icon.png, app/apple-icon.png and public/og/jb-brothers.png');
