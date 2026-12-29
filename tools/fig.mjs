// Draws the figures of the course as SVG while the site is built.
// A figure is a few lines of drawing code inside a ```fig block of a lesson.
import { readFileSync } from 'node:fs';
import * as wear from './wear.mjs';
const W = JSON.parse(readFileSync(new URL('./font-widths.json', import.meta.url)));
export const textWidth = (s, size) => [...String(s)].reduce((a, c) => a + (W[c] ?? 0.6), 0) * size;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const n1 = v => Math.round(v * 10) / 10;
const COL = /^(ink|soft|line|panel|acc|bg|none|dim)$/;

export function figure(code, { w = 640, h = 260, name = 'figure', alt = '' } = {}, warn = console.warn) {
  const out = [], texts = [];
  const col = c => { if (!COL.test(c)) throw new Error(`${name}: unknown colour ${c}`); return c; };
  const st = (o = {}) => `class="f-${col(o.f ?? 'none')} s-${col(o.s ?? 'none')}"${o.sw ? ` stroke-width="${o.sw}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash === true ? '2 7' : o.dash}"` : ''}${o.op ? ` opacity="${o.op}"` : ''}`;
  const raw = s => out.push(s);
  const path = (d, o = {}) => raw(`<path d="${d}" ${st(o.f ? o : { s: 'ink', sw: 2, ...o })}/>`);
  const rect = (x, y, bw, bh, o = {}) => raw(`<rect x="${n1(x)}" y="${n1(y)}" width="${n1(bw)}" height="${n1(bh)}" rx="${o.r ?? 12}" ${st({ f: 'panel', ...o })}/>`);
  const circle = (x, y, r, o = {}) => raw(`<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" ${st({ f: 'ink', ...o })}/>`);
  const line = (x1, y1, x2, y2, o = {}) => raw(`<path d="M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}" ${st({ s: 'line', sw: 2, ...o })}/>`);
  const text = (x, y, str, o = {}) => {
    const size = o.size ?? 16, a = o.a ?? 'start', lh = size * 1.32;
    String(str).split('\n').forEach((ln, i) => {
      const tw = textWidth(ln, size) * (o.b ? 1.05 : 1), x0 = a === 'middle' ? x - tw / 2 : a === 'end' ? x - tw : x, yy = y + i * lh;
      if (x0 < 0 || x0 + tw > w + 1 || yy > h - 1 || yy - size * .75 < 0) warn(`${name}: "${ln}" leaves the canvas (${n1(x0)}..${n1(x0 + tw)}, y ${n1(yy)}; ${w}x${h})`);
      if (o.max && tw > o.max) warn(`${name}: "${ln}" is ${n1(tw)} wide, room for ${o.max}`);
      const bb = [x0, yy - size * .74, x0 + tw, yy + size * .2];
      for (const [t, b] of texts) if (ln.trim() && bb[0] < b[2] && bb[2] > b[0] && bb[1] < b[3] && bb[3] > b[1]) warn(`${name}: "${ln}" overlaps "${t}"`);
      if (ln.trim()) texts.push([ln, bb]);
      raw(`<text class="t-${col(o.c ?? 'ink')}${o.b ? ' b' : ''}${o.say ? ' say' : ''}" x="${n1(x)}" y="${n1(yy)}" font-size="${size}"${a !== 'start' ? ` text-anchor="${a}"` : ''}>${esc(ln)}</text>`);
    });
  };
  const box = (x, y, bw, bh, label, o = {}) => {
    rect(x, y, bw, bh, o); const size = o.size ?? 16, k = String(label).split('\n').length;
    text(x + bw / 2, y + bh / 2 + size * .36 - (k - 1) * size * .66, label, { size, a: 'middle', c: o.c ?? (o.f === 'ink' ? 'bg' : o.f === 'acc' ? 'bg' : 'ink'), b: o.b, max: bw - 14 });
  };
  const head = (x, y, ang, o) => path(`M${n1(x + Math.cos(ang + 2.6) * 10)} ${n1(y + Math.sin(ang + 2.6) * 10)}L${n1(x)} ${n1(y)}L${n1(x + Math.cos(ang - 2.6) * 10)} ${n1(y + Math.sin(ang - 2.6) * 10)}`, o);
  const arrow = (x1, y1, x2, y2, o = {}) => { const p = { s: 'soft', sw: 2, ...o }; line(x1, y1, x2, y2, p); head(x2, y2, Math.atan2(y2 - y1, x2 - x1), { ...p, dash: undefined }); };
  const curve = (pts, o = {}) => { // smooth line through points
    let d = `M${n1(pts[0][0])} ${n1(pts[0][1])}`;
    for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2; d += `C${n1(p1[0] + (p2[0] - p0[0]) / 6)} ${n1(p1[1] + (p2[1] - p0[1]) / 6)} ${n1(p2[0] - (p3[0] - p1[0]) / 6)} ${n1(p2[1] - (p3[1] - p1[1]) / 6)} ${n1(p2[0])} ${n1(p2[1])}`; }
    path(d, { s: 'ink', sw: 3, ...o });
  };
  // a horizontal bar with its label in front and its value behind
  const bar = (x, y, len, label, val, o = {}) => { const lw = o.lw ?? 150; text(x + lw - 12, y + 17, label, { a: 'end', c: 'soft', size: o.size ?? 15, max: lw }); rect(x + lw, y, Math.max(len, 3), 24, { f: o.f ?? 'ink', r: 5 }); text(x + lw + Math.max(len, 3) + 10, y + 17, val, { size: o.size ?? 15, b: true }); };
  // sound as bars: list of [length, loudness], 0 loudness is a pause
  const wave = (x, y, segs, o = {}) => {
    let s = o.seed ?? 5, cx = x; const step = o.step ?? 6, amp = o.amp ?? 40, r = () => (s = (s * 16807) % 2147483647) / 2147483647, marks = [];
    for (const [len, loud, c] of segs) {
      const k = Math.round(len / step), from = cx;
      for (let i = 0; i < k; i++, cx += step) { const env = loud ? Math.sin(Math.PI * (i + .6) / (k + .2)) * loud * (.55 + r() * .45) : 0, hh = Math.max(env * amp, 1.6); raw(`<rect x="${n1(cx)}" y="${n1(y - hh)}" width="${n1(step * .55)}" height="${n1(hh * 2)}" rx="${n1(step * .27)}" class="f-${col(c ?? (loud ? 'ink' : 'acc'))} s-none"/>`); }
      marks.push([from, cx]);
    }
    return marks;
  };
  // a plain figure of a person: joints in units of a tenth of the body height, feet at (x, y)
  const person = (x, y, size, p = {}) => {
    const u = size / 10, c = p.c ?? 'ink', P = ([a, b]) => `${n1(x + a * u * (p.flip ? -1 : 1))} ${n1(y - b * u)}`, lean = p.lean ?? 0, drop = p.drop ?? 0, hipY = p.sit ? 3.1 : 4.7;
    const sh = [lean, hipY + 3.45 - drop], L = p.l ?? [[-1.55, 6.5], [-1.45, 4.9]], R = p.r ?? [[1.55, 6.5], [1.45, 4.9]];
    const limb = (pts, sw, k = c) => raw(`<path d="M${pts.map(P).join('L')}" class="f-none s-${col(k)}" stroke-width="${n1(sw * u)}"/>`);
    const w2 = p.side ? .55 : 1.0, dy = hipY - 4.7 - drop;
    const mv = a => a.map(([i, j]) => [i + lean, j + dy]);
    if (p.sit) { limb([[p.side ? 0 : -.55, hipY + .2], p.side ? [2.1, hipY] : [-.85, hipY - .5], p.side ? [2.1, 0.2] : [-.85, .2], ...(p.side ? [[2.9, .15]] : [])], .82); if (!p.side) limb([[.55, hipY + .2], [.85, hipY - .5], [.85, .2]], .82); }
    else { const f = p.legs ?? [[-.55, .2], [.55, .2]]; limb([[-.45, hipY], f[0]], .85); limb([[.45, hipY], f[1]], .85); }
    raw(`<path d="M${P([sh[0] - w2, sh[1]])}L${P([sh[0] + w2, sh[1]])}L${P([.62, hipY - .1])}L${P([-.62, hipY - .1])}Z" class="f-${col(c)} s-${col(c)}" stroke-width="${n1(u * .7)}"/>`);
    if (!p.noarms) { limb([[sh[0] - w2 - .05, sh[1] - .05], ...mv(L)], .62, p.ac); limb([[sh[0] + w2 + .05, sh[1] - .05], ...mv(R)], .62, p.ac); }
    const hd = p.head ?? [0, 0]; raw(`<circle cx="${P([sh[0] + hd[0], sh[1] + 1.32 + hd[1]]).split(' ')[0]}" cy="${P([0, sh[1] + 1.32 + hd[1]]).split(' ')[1]}" r="${n1(u * .74)}" class="f-${col(c)} s-none"/>`);
  };
  const bubble = (x, y, bw, bh, label, o = {}) => { // speech bubble with its tail at the bottom left or right
    const t = o.tail === 'r' ? bw - 34 : 22, r = 16;
    raw(`<path d="M${x + r} ${y}h${bw - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${bh - 2 * r}a${r} ${r} 0 0 1 -${r} ${r}h${-(bw - r - t - 14)}l-10 14l-4 -14h${-(t - r)}a${r} ${r} 0 0 1 -${r} -${r}v${-(bh - 2 * r)}a${r} ${r} 0 0 1 ${r} -${r}z" ${st({ f: o.f ?? 'panel', s: o.s ?? 'line', sw: 1.5 })}/>`);
    const size = o.size ?? 17, k = String(label).split('\n').length; text(x + bw / 2, y + bh / 2 + size * .36 - (k - 1) * size * .66, label, { size, a: 'middle', say: true, c: o.c ?? (o.f === 'ink' || o.f === 'acc' ? 'bg' : 'ink'), max: bw - 20 });
  };
  const at = (x, y, k, s) => raw(`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`);
  const api = { text, rect, box, circle, line, arrow, curve, path, bar, wave, person, bubble, raw, at, wear, W: w, H: h };
  new Function(...Object.keys(api), code)(...Object.values(api));
  if (!alt) warn(`${name}: no alt text`);
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(alt)}" style="--w:${w}">${out.join('')}</svg>`;
}
