// Take poster frames from the company video with Chrome (no ffmpeg needed).
//
//   node scripts/video-poster.mjs <outDir> 5 20 40 60      -> writes candidate frames to <outDir> for review
//   node scripts/video-poster.mjs --pick 20                  -> writes public/media/video/jb_brothers-poster.jpg
//
// The video is served from a throwaway local HTTP server (with Range support) because Chrome
// won't seek media opened from file:// pages. Prints the video's duration and pixel size.
import { chromium } from '@playwright/test';
import http from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const videoPath = join(root, 'public/media/2018/02/jb_brothers.mp4');
const args = process.argv.slice(2);
const pick = args[0] === '--pick';
const outDir = pick ? join(root, 'public/media/video') : args[0];
const times = args.slice(1).map(Number).filter((n) => Number.isFinite(n));
if (!outDir || times.length === 0) {
  console.error('usage: node scripts/video-poster.mjs <outDir> <seconds...> | --pick <seconds>');
  process.exit(1);
}
await mkdir(outDir, { recursive: true });

const size = statSync(videoPath).size;
const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'content-type': 'text/html' });
    res.end('<!doctype html><video id="v" muted preload="auto" src="/v.mp4"></video><canvas id="c"></canvas>');
    return;
  }
  if (req.url === '/v.mp4') {
    const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range ?? '');
    if (m) {
      const start = m[1] ? Number(m[1]) : 0;
      const end = m[2] ? Number(m[2]) : size - 1;
      res.writeHead(206, { 'content-type': 'video/mp4', 'accept-ranges': 'bytes', 'content-range': `bytes ${start}-${end}/${size}`, 'content-length': end - start + 1 });
      createReadStream(videoPath, { start, end }).pipe(res);
    } else {
      res.writeHead(200, { 'content-type': 'video/mp4', 'accept-ranges': 'bytes', 'content-length': size });
      createReadStream(videoPath).pipe(res);
    }
    return;
  }
  res.writeHead(404);
  res.end();
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();

const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${port}/`);
  const meta = await page.evaluate(() => new Promise((resolve, reject) => {
    const v = document.getElementById('v');
    const done = () => resolve({ duration: v.duration, width: v.videoWidth, height: v.videoHeight });
    if (v.readyState >= 1) return done();
    v.addEventListener('loadedmetadata', done, { once: true });
    v.addEventListener('error', () => reject(new Error(`video error ${v.error?.code}: ${v.error?.message}`)), { once: true });
    setTimeout(() => reject(new Error('timed out waiting for metadata')), 20000);
  }));
  console.log('video', JSON.stringify(meta));

  for (const t of times) {
    const dataUrl = await page.evaluate((time) => new Promise((resolve, reject) => {
      const v = document.getElementById('v');
      const c = document.getElementById('c');
      v.addEventListener('seeked', () => {
        c.width = v.videoWidth;
        c.height = v.videoHeight;
        c.getContext('2d').drawImage(v, 0, 0);
        resolve(c.toDataURL('image/jpeg', 0.86));
      }, { once: true });
      setTimeout(() => reject(new Error(`timed out seeking to ${time}s`)), 20000);
      v.currentTime = time;
    }), t);
    const file = pick ? join(outDir, 'jb_brothers-poster.jpg') : join(outDir, `frame-${String(t).padStart(3, '0')}.jpg`);
    await writeFile(file, Buffer.from(dataUrl.split(',')[1], 'base64'));
    console.log('wrote', file);
    if (pick) break;
  }
} finally {
  await browser.close();
  server.close();
}
