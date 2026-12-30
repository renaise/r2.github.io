// Moving social card: takes the signature from the live page, has scripts/og-globe.py draw the globe
// frames, then writes assets/og-signature.gif (og:image / twitter:image), .mp4 (og:video) and .jpg (frame 0).
// Many apps show frame 0 only. New versions need a new ?v= in index.html, or apps keep the old card.
//
// Run from the repo root (needs ffmpeg, gifsicle, python3 with Pillow + numpy, and system Chrome):
//   NODE_PATH=<dir with puppeteer-core>/node_modules node scripts/og-globe.mjs [https://renaise.com/]
import fs from 'fs';
import os from 'os';
import path from 'path';
import { execFileSync } from 'child_process';
import { createRequire } from 'module';
const puppeteer = createRequire(import.meta.url)('puppeteer-core');

const URL = process.argv[2] || 'https://renaise.com/', FPS = 20, W = 1200, H = 630, out = 'assets';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'og-globe-'));
const run = (c, a) => execFileSync(c, a, { stdio: 'inherit' });

// The rail's own signature, dry, with its color fringe open, on nothing.
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
const p = await b.newPage();
await p.setViewport({ width: 1400, height: 800, deviceScaleFactor: 2 });
await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
await p.goto(URL, { waitUntil: 'load' });
await p.evaluate(() => {
  const m = document.querySelector('.side .brand .sig-mk').cloneNode(true);
  m.classList.remove('write'); m.querySelectorAll('mask').forEach(x => x.remove());
  const d = document.createElement('div'); d.id = 'ogsig'; d.append(m); document.body.append(d);
});
await p.addStyleTag({ content: `html,body{background:none!important} body>*:not(#ogsig){display:none!important} body::before,body::after{display:none!important}
  #ogsig{position:fixed;left:100px;top:72px} #ogsig svg{display:block;height:144px;aspect-ratio:1856/687;fill:var(--ink);overflow:visible;--ab:.075}` });
await new Promise(r => setTimeout(r, 2200));   // the fringe takes 1.6s to open
const sw = 144 * 1856 / 687, sig = path.join(tmp, 'sig.png');
await p.screenshot({ path: sig, omitBackground: true, clip: { x: 100 - 72, y: 0, width: sw + 144, height: 288 } });
await b.close();

run('python3', ['scripts/og-globe.py', sig, tmp, ...(process.env.TEST ? ['0'] : [])]);
if (process.env.TEST) { fs.copyFileSync(path.join(tmp, 'f0000.png'), process.env.TEST); process.exit(0); }   // TEST=<png> writes frame 0 only

// GIF: X allows 5MB and most crawlers stop near there, so step down width, rate + quality until it fits.
const gif = path.join(out, 'og-signature.gif'), pal = path.join(tmp, 'pal.png'), seq = ['-framerate', String(FPS), '-i', path.join(tmp, 'f%04d.png')];
run('python3', ['scripts/og-palette.py', tmp, pal]);   // also refuses a flicker
for (const [w, fps, lossy] of [[960, 10, 30], [800, 10, 30], [800, 10, 60], [720, 8, 60]]) {
  run('ffmpeg', ['-loglevel', 'error', '-y', ...seq, '-i', pal,
    '-lavfi', `fps=${fps},scale=${w}:-1:flags=lanczos[x];[x][1:v]paletteuse=dither=none:diff_mode=rectangle`, '-loop', '0', gif]);
  run('gifsicle', ['-O3', `--lossy=${lossy}`, '-b', gif]);
  const sz = fs.statSync(gif).size; console.log('gif', w, fps, lossy, sz);
  if (sz < 4.5e6) break;
}
run('ffmpeg', ['-loglevel', 'error', '-y', ...seq, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '22', '-movflags', '+faststart', path.join(out, 'og-signature.mp4')]);
run('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '90', path.join(tmp, 'f0000.png'), '--out', path.join(out, 'og-signature.jpg')]);
fs.rmSync(tmp, { recursive: true, force: true });
for (const e of ['gif', 'mp4', 'jpg']) console.log(e, fs.statSync(path.join(out, 'og-signature.' + e)).size);
