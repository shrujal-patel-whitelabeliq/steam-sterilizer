// Download the approved real JB Brothers media from the live site into public/media/<yyyy>/<mm>/,
// keeping the original WordPress filenames, and write content/media-manifest.json.
//
// Only the IDs listed below are fetched (brand files, product photos and drawings, higher-resolution
// originals, the intended gallery set, industry icons and client logos). Stock and theme-demo media
// are never downloaded. Files are validated by their magic bytes and their real pixel size is recorded.
//
// Usage: node scripts/fetch-media.mjs   (idempotent: files already present are re-read, not re-downloaded)
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = 'https://www.steamsterilizer.in';

export const MEDIA_GROUPS = {
  brand: [2561, 2595, 2564, 2771, 2565],
  productPages: [
    2847, 2617, 3096, 2848, 2851, 2850, 3034, 2855, 2853, 2854, 2900, 2901, 2862, 2863, 2857, 2878, 2858,
    2837, 2903, 2906, 2909, 2856, 2914, 2918, 2920, 2924, 2927, 2929, 2859,
  ],
  hiResOriginals: [2615, 2569, 2599, 2603, 2605, 2619, 2620, 2609, 2621, 3086, 3091, 3093, 3100],
  galleryExtras: [2849, 2852, 2860, 2861, 2864, 2865],
  industryIcons: [2950, 2956, 2957, 2958],
  clientLogos: [3114, 3116, 3117, 3118, 3120, 3121, 3122, 3123, 3124, 3125, 3126, 3127, 3128, 3129, 3130],
};
const VIDEO = { key: 'video:jb_brothers', path: '2018/02/jb_brothers.mp4' };

function sniff(buf) {
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
  if (buf.subarray(4, 8).toString('latin1') === 'ftyp') return 'video/mp4';
  return null;
}

function dimensions(buf, mime) {
  if (mime === 'image/png') return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  if (mime === 'image/jpeg') {
    let i = 2;
    while (i < buf.length) {
      if (buf[i] !== 0xff) { i += 1; continue; }
      const marker = buf[i + 1];
      if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; }
      const len = buf.readUInt16BE(i + 2);
      const isSOF = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
      if (isSOF) return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
      i += 2 + len;
    }
  }
  return null;
}

async function exists(p) {
  try { return (await stat(p)).isFile(); } catch { return false; }
}

async function fetchTo(url, dest) {
  const u = new URL(url);
  if (u.origin !== ORIGIN || !u.pathname.startsWith('/wp-content/uploads/')) throw new Error(`refusing URL ${url}`);
  if (await exists(dest)) return readFile(dest);
  const res = await fetch(u, { headers: { 'user-agent': 'site-rebuild-media-fetch/1.0' } });
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, buf);
  return buf;
}

async function main() {
  const inv = JSON.parse(await readFile(join(root, 'docs/data/media-inventory.json'), 'utf8'));
  const byId = new Map(inv.media.map((m) => [m.id, m]));
  const manifest = {};
  const problems = [];
  const all = Object.entries(MEDIA_GROUPS).flatMap(([group, ids]) => ids.map((id) => ({ group, id })));

  for (const { group, id } of all) {
    const m = byId.get(id);
    if (!m) { problems.push(`#${id}: not in media inventory`); continue; }
    const rel = m.url.split('/wp-content/uploads/')[1];
    const dest = join(root, 'public/media', rel);
    try {
      const buf = await fetchTo(m.url, dest);
      const mime = sniff(buf);
      if (!mime || !mime.startsWith('image/')) { problems.push(`#${id}: not an image (${rel})`); continue; }
      const dim = dimensions(buf, mime);
      if (!dim) { problems.push(`#${id}: could not read dimensions (${rel})`); continue; }
      if (dim.width !== m.width || dim.height !== m.height) problems.push(`#${id}: size ${dim.width}x${dim.height} differs from library ${m.width}x${m.height}`);
      manifest[id] = { id, group, src: `/media/${rel}`, width: dim.width, height: dim.height, bytes: buf.length, mime, title: m.title };
      process.stdout.write('.');
    } catch (e) {
      problems.push(`#${id}: ${e.message}`);
    }
  }

  const vdest = join(root, 'public/media', VIDEO.path);
  try {
    const buf = await fetchTo(`${ORIGIN}/wp-content/uploads/${VIDEO.path}`, vdest);
    if (sniff(buf) !== 'video/mp4') problems.push('video: not an MP4');
    manifest[VIDEO.key] = { id: VIDEO.key, group: 'video', src: `/media/${VIDEO.path}`, bytes: buf.length, mime: 'video/mp4' };
  } catch (e) {
    problems.push(`video: ${e.message}`);
  }

  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => String(a).localeCompare(String(b), 'en', { numeric: true })));
  await writeFile(join(root, 'content/media-manifest.json'), JSON.stringify(sorted, null, 1) + '\n');
  console.log(`\n${Object.keys(manifest).length} files in manifest (${all.length} images expected + 1 video)`);
  if (problems.length) {
    console.log('Problems:\n- ' + problems.join('\n- '));
    process.exitCode = 1;
  }
}

main();
