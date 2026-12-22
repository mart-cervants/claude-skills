#!/usr/bin/env node
// Render a silent animated Reel (mp4) from a storyboard JSON, using templates/reel-scene.html.
// Frames are captured with headless Chrome (deterministic seek), piped straight into ffmpeg (no frame files on disk),
// and a contact sheet of a few frames is written so the result can be checked without viewing every frame.
//
// Usage:
//   node render_reel.mjs --kit <kit dir> --storyboard <kit-relative storyboard.json> --out <file.mp4> [--contact <sheet.png>] [--fps 30] [--chrome path]
// Needs: Chrome/Chromium, ffmpeg on PATH, and `npm install` in this folder (playwright-core, sharp).
import fs from 'fs';
import path from 'path';
import http from 'http';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { chromium } from 'playwright-core';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : def; };
const kit = path.resolve(opt('kit', ''));
const sb = opt('storyboard', '');
const out = path.resolve(opt('out', ''));
const contact = opt('contact', '') ? path.resolve(opt('contact')) : null;
const audio = opt('audio', '') ? path.resolve(opt('audio')) : null; // optional narration track; default is a silent AAC track
if (!opt('kit') || !sb || !opt('out')) {
  console.error('Usage: node render_reel.mjs --kit <dir> --storyboard <kit-relative.json> --out <file.mp4> [--contact sheet.png] [--audio voice.wav] [--fps 30] [--chrome path]');
  process.exit(2);
}
const chrome = [opt('chrome'), process.env.CHROME_PATH, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome',
  '/usr/bin/chromium', '/usr/bin/chromium-browser'].filter(Boolean).find(p => fs.existsSync(p));
if (!chrome) { console.error('No Chrome/Chromium found. Pass --chrome <path>.'); process.exit(2); }

const renderDir = path.join(kit, '.render');
fs.mkdirSync(renderDir, { recursive: true });
fs.copyFileSync(path.join(here, '..', 'templates', 'reel-scene.html'), path.join(renderDir, 'reel-scene.html'));
fs.mkdirSync(path.dirname(out), { recursive: true });

const types = { '.html': 'text/html', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => {
  const p = path.normalize(path.join(kit, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (!p.startsWith(kit) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'content-type': types[path.extname(p).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch({ executablePath: chrome, headless: true });
const problems = [];
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
page.on('pageerror', e => problems.push('page error: ' + e.message));
page.on('response', r => { if (r.status() >= 400) problems.push(`HTTP ${r.status()}: ${r.url()}`); });
await page.goto(`${base}/.render/reel-scene.html?sb=${encodeURIComponent(sb)}`, { waitUntil: 'load' });
await page.waitForFunction(() => document.documentElement.dataset.ready === '1', null, { timeout: 20000 });
const { dur, fps0, size } = await page.evaluate(() => ({ dur: window.__duration, fps0: window.__fps, size: window.__size }));
const fps = Number(opt('fps', String(fps0))) || 30;
await page.setViewportSize({ width: size[0], height: size[1] });
const frames = Math.round(dur * fps);

const audioIn = audio ? ['-i', audio, '-af', 'apad'] : ['-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo'];
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-',
  ...audioIn, '-map', '0:v', '-map', '1:a', '-shortest',
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(fps),
  '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
const ffDone = new Promise(r => ff.on('close', r));

const sheetAt = new Set(Array.from({ length: 8 }, (_, i) => Math.min(frames - 1, Math.round(((i + 0.5) / 8) * frames))));
const sheet = [];
for (let i = 0; i < frames; i++) {
  await page.evaluate(t => window.__seek(t), i / fps);
  const buf = await page.screenshot({ type: 'png' });
  if (sheetAt.has(i)) sheet.push(buf);
  if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
}
ff.stdin.end();
const code = await ffDone;
await browser.close(); server.close();

if (contact && sheet.length) {
  const sharp = (await import('sharp')).default;
  const w = 270, h = 480, cols = 4, rows = Math.ceil(sheet.length / cols);
  const tiles = await Promise.all(sheet.map(async (b, i) => ({ input: await sharp(b).resize(w, h).png().toBuffer(), left: (i % cols) * (w + 8), top: Math.floor(i / cols) * (h + 8) })));
  await sharp({ create: { width: cols * (w + 8) - 8, height: rows * (h + 8) - 8, channels: 3, background: '#222222' } }).composite(tiles).png().toFile(contact);
}
if (problems.length) console.error('Problems:\n' + problems.join('\n'));
if (code !== 0) { console.error('ffmpeg failed'); process.exit(1); }
console.log(`ok  ${out}  ${size[0]}x${size[1]}  ${dur.toFixed(1)} s  ${frames} frames @ ${fps} fps`);
