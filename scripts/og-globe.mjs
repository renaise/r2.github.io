// Moving social card (2026-11-25, Renaise: "the social thumbnail is moving, only the globe, the
// center artifact highlighted while moving"). Renders the LIVE globe alone at 1200x630, turns it one
// full revolution so the loop is seamless, and highlights whichever tile is at the center as it turns
// (lifted, enlarged, outlined; the hand-over between tiles is continuous). Every frame waits for its
// images, which is what the retired 2026-11 GIF did not do (one frame caught an unloaded tile).
//
// 2026-12-30 (Renaise): her signature sits at the top, the globe under it, at half the old speed. New
// file names, so link previews that cached the old card fetch this one.
//
// Writes assets/og-signature.gif (og:image / twitter:image) and assets/og-signature.mp4 (og:video), plus
// assets/og-signature.jpg (frame 0, the still fallback). X, LinkedIn and iMessage show frame 0 only, so
// frame 0 is composed to stand on its own: the first artifact is already open.
//
// Run from the repo root (needs ffmpeg, gifsicle, python3 with Pillow + numpy, and system Chrome):
//   NODE_PATH=<dir with puppeteer-core>/node_modules node scripts/og-globe.mjs [https://renaise.com/]
import fs from 'fs';
import os from 'os';
import path from 'path';
import { execFileSync } from 'child_process';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const puppeteer = require('puppeteer-core');

const URL = process.argv[2] || 'https://renaise.com/';
const W = 1200, H = 630, FPS = 20, SECONDS = 28;   // one turn in 28s
const BOX = 575, TOP = 100;   // the globe's box and where it starts, under the signature
const SIG = 112, SIG_Y = 26;   // signature height + top
const START = +(process.env.START || .335);   // where the turn begins (0 to 1): sets the still that most apps show
const WORKERS = 4;
const TEST = process.env.TEST;   // TEST=1 writes frame 0 only
const FRAMES = FPS * SECONDS;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'og-globe-'));

await Promise.all([...Array(TEST ? 1 : WORKERS).keys()].map(async k => {
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
const p = await b.newPage();
await p.setViewport({ width: 1600, height: 1000, deviceScaleFactor: 2 });
await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }, { name: 'prefers-reduced-motion', value: 'no-preference' }]);
// Expose the globe's closure: rotation, hover and the atlas. The page itself is untouched.
await p.setRequestInterception(true);
p.on('request', async r => {
  if (r.resourceType() !== 'document') return r.continue();
  const res = await fetch(r.url()); let html = await res.text();
  const hook = "window.__g3={setRot:function(y,x){rotY=y;if(x!=null)rotX=x;},hover:function(i){setHover(i);},cur:function(){return hover;},A:A,tiles:tiles,N:N,draw:function(){frame(performance.now());},stop:function(){spin=0;}};";
  if (!html.includes('function kick(){ if(!raf)')) throw new Error('globe hook point moved: update og-globe.mjs');
  html = html.replace('function kick(){ if(!raf)', hook + 'function kick(){ if(!raf)');
  r.respond({ status: 200, contentType: 'text/html; charset=utf-8', body: html });
});
await p.goto(URL, { waitUntil: 'networkidle2' });
// Only the globe, at card size, on the page's own ground.
await p.addStyleTag({ content: `
  html,body{overflow:hidden!important}
  .side{position:fixed!important;inset:0!important;width:${W}px!important;height:${H}px!important;padding:0!important;margin:0!important;border:0!important;
        -webkit-mask-image:none!important;mask-image:none!important;box-shadow:none!important;z-index:50!important;display:block!important}
  .side>*:not(.feed){display:none!important}
  .side>.feed{position:absolute!important;inset:${TOP}px 0 auto 0!important;height:${BOX}px!important;min-height:0!important;margin:0!important}
  .sig.globe{width:${W}px!important;height:${BOX}px!important;max-height:none!important;min-height:0!important;flex:none!important;margin:0!important}
  .wrap,#cs{display:none!important}
  #ogsig{position:fixed;z-index:60;top:${SIG_Y}px;left:0;width:${W}px;display:flex;justify-content:center}
  #ogsig svg{display:block;height:${SIG}px;aspect-ratio:1856/687;fill:var(--ink);overflow:visible;--ab:.075}` });
  // The rail's own signature, dry, with its color fringe open.
  await p.evaluate(() => { const m = document.querySelector('.side .brand .sig-mk').cloneNode(true); m.classList.remove('write'); m.querySelectorAll('mask').forEach(x => x.remove()); const d = document.createElement('div'); d.id = 'ogsig'; d.append(m); document.body.append(d); });
await p.waitForFunction(() => window.__g3 && window.__g3.tiles.length, { timeout: 20000 });
await p.evaluate(async () => { const i = new Image(); i.src = '/stage/globe/atlas.webp?v=27'; await i.decode(); });
await p.evaluate(() => { window.__g3.stop(); });
await new Promise(r => setTimeout(r, 800));

const X0 = -0.12;   // nearly level, so tiles cross the middle all the way round
// The center highlight: every tile is lifted, enlarged and outlined by how squarely it faces the
// camera, so whichever tile turns through the middle of the globe is highlighted, and the highlight
// hands over smoothly from tile to tile as the globe turns (no pop-up, the globe stays whole).
const highlight = () => p.evaluate(() => {
  const g = window.__g3; let lit = 0;
  g.tiles.forEach(o => {
    const op = parseFloat(o.el.style.opacity) || 0;
    // facing value from the opacity the globe just drew is not linear; recompute from the matrix instead
    const r = o.el.getBoundingClientRect(), bx = o.el.closest('.g3').getBoundingClientRect();
    const dx = (r.left + r.width / 2 - (bx.left + bx.width / 2)) / (bx.height * .39);
    const dy = (r.top + r.height / 2 - (bx.top + bx.height / 2)) / (bx.height * .39);
    const d = Math.hypot(dx, dy), h = op > .5 ? Math.pow(Math.max(0, 1 - d / .42), 1.6) : 0;
    o.el.style.transform = o.base + (h ? ' translateZ(' + (60 * h).toFixed(1) + 'px) scale(' + (1 + .9 * h).toFixed(3) + ')' : '');
    o.el.style.boxShadow = h ? '0 0 0 ' + (1.5 * h).toFixed(2) + 'px rgba(255,255,255,' + (.9 * h).toFixed(2) + '), 0 12px 40px rgba(0,0,0,' + (.6 * h).toFixed(2) + ')' : '';
    o.el.style.zIndex = h ? '5' : '';
    if (h > .5) lit++;
    if (h) o.el.style.opacity = '1'; else o.el.style.opacity = (op * .72).toFixed(3);
  });
  return lit;
});
// Warm up: the globe resizes a moment after its box does, and a frame taken before that lights every tile.
for (let i = 0; i < 4; i++) { await p.evaluate(x => { window.__g3.setRot(0, x); window.__g3.draw(); }, X0); await highlight(); await new Promise(r => setTimeout(r, 250)); }

for (let f = k; f < (TEST ? 1 : FRAMES); f += WORKERS) {
  const rot = (START + f / FRAMES) * Math.PI * 2;
  await p.evaluate((r, x) => { window.__g3.setRot(r, x); window.__g3.draw(); }, rot, X0);
  const lit = await highlight();
  if (lit > 6) throw new Error('frame ' + f + ': ' + lit + ' tiles lit');
  await p.screenshot({ path: path.join(tmp, `f${String(f).padStart(4, '0')}.png`), clip: { x: 0, y: 0, width: W, height: H } });
}
await b.close();
}));
if (TEST) { fs.copyFileSync(path.join(tmp, 'f0000.png'), TEST); process.exit(0); }

const out = 'assets';
// GIF: X allows 5MB and most crawlers stop near there, so step down width, rate + quality until it fits.
const gif = path.join(out, 'og-signature.gif');
const pal = path.join(tmp, 'pal.png');
execFileSync('python3', ['scripts/og-palette.py', tmp, pal]);
for (const [w, fps, lossy] of [[960, 10, 30], [800, 10, 30], [800, 10, 60], [720, 8, 60]]) {
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(FPS), '-i', path.join(tmp, 'f%04d.png'), '-i', pal,
    '-lavfi', `fps=${fps},scale=${w}:-1:flags=lanczos[x];[x][1:v]paletteuse=dither=none:diff_mode=rectangle`, '-loop', '0', gif]);
  execFileSync('gifsicle', ['-O3', `--lossy=${lossy}`, '-b', gif]);
  const sz = fs.statSync(gif).size; console.log('gif', w, fps, lossy, sz);
  if (sz < 4.5e6) break;
}
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(FPS), '-i', path.join(tmp, 'f%04d.png'),
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-vf', `scale=${W}:-2:flags=lanczos`, '-crf', '22', '-movflags', '+faststart', path.join(out, 'og-signature.mp4')]);
execFileSync('sips', ['-z', String(H), String(W), '-s', 'format', 'jpeg', '-s', 'formatOptions', '90', path.join(tmp, 'f0000.png'), '--out', path.join(out, 'og-signature.jpg')]);
fs.rmSync(tmp, { recursive: true, force: true });
for (const f of ['og-signature.gif', 'og-signature.mp4', 'og-signature.jpg']) console.log(f, fs.statSync(path.join(out, f)).size);
