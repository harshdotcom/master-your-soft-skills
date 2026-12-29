// Turns a lesson file (Markdown plus a few ::: blocks) into HTML.
import { marked } from './vendor/marked.esm.js';
import { figure } from './fig.mjs';
import { sources } from './sources.mjs';
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const slug = s => s.toLowerCase().replace(/<[^>]+>|&[#\w]+;/g, '').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '');
export const verdicts = { strong: ['Strong', 4, 'Several good studies agree'], mixed: ['Mixed', 2, 'Studies disagree, or the effect is small'], weak: ['Weak', 1, 'Little or poor evidence'], myth: ['Myth', 0, 'Checked, and not true as told'], custom: ['Custom', 0, 'A convention between people, not a finding'] };
export const badge = v => `<span class="vd vd-${v}" title="${verdicts[v][2]}">${v === 'custom' || v === 'myth' ? '' : `<i aria-hidden="true">${[0, 1, 2, 3].map(i => `<b${i < verdicts[v][1] ? ' class="on"' : ''}></b>`).join('')}</i>`}${verdicts[v][0]}</span>`;

export function split(src) {
  const out = [], L = src.split('\n'); let buf = [];
  const flush = () => { if (buf.join('').trim()) out.push({ kind: 'md', text: buf.join('\n') }); buf = []; };
  for (let i = 0; i < L.length; i++) {
    const w = /^```flow(.*)$/.exec(L[i]);
    if (w) { flush(); const items = []; while (++i < L.length && !/^```\s*$/.test(L[i])) items.push(L[i]); out.push({ kind: 'flow', plain: /\bplain\b/.test(w[1].replace(/"[^"]*"/g, '')), cap: /cap="([^"]*)"/.exec(w[1])?.[1], items }); continue; }
    const f = /^```fig(.*)$/.exec(L[i]);
    if (f) { flush(); const code = []; while (++i < L.length && !/^```\s*$/.test(L[i])) code.push(L[i]); const o = {}; for (const m of f[1].matchAll(/(\w+)=(?:"([^"]*)"|(\S+))/g)) o[m[1]] = m[2] ?? m[3]; out.push({ kind: 'fig', o, code: code.join('\n') }); continue; }
    const c = /^::: (\w+)\s*(.*)$/.exec(L[i]);
    if (c) {
      flush(); const body = []; let d = 1;
      while (++i < L.length) { if (/^::: \w/.test(L[i])) d++; if (/^:::\s*$/.test(L[i]) && --d === 0) break; body.push(L[i]); }
      if (d) throw new Error(`unclosed ::: ${c[1]} ${c[2]}`);
      out.push({ kind: 'block', type: c[1], title: c[2], body: body.join('\n') }); continue;
    }
    buf.push(L[i]);
  }
  flush(); return out;
}
const halves = b => { const i = b.split('\n').findIndex(l => l === '---'); if (i < 0) return [b, '']; const L = b.split('\n'); return [L.slice(0, i).join('\n'), L.slice(i + 1).join('\n')]; };

export function renderer({ id, title, warn, problems }) {
  let n = 0; const quizzes = [], toc = [], says = [], claims = [], aloud = [], used = new Set();
  const links = h => h.replace(/href="@([\w-]+)(#[\w-]+)?"/g, (m, a, b) => `href="${a}.html${b ?? ''}"`)
    .replace(/\[\[([\w-]+)\]\]/g, (m, k) => { const s = sources[k]; if (!s) { problems.push(`${id}: no source called ${k}`); return ''; } used.add(k); return `<a class="cite" href="${esc(s[1])}" rel="noopener">${esc(s[0])}</a>`; });
  const inline = s => links(marked.parseInline(s));
  const md = s => links(marked.parse(s))
    .replace(/<h([23])>(.*?)<\/h\1>/g, (m, l, t) => { const a = slug(t); if (l === '2') toc.push([a, t]); return `<h${l} id="${a}">${t}</h${l}>`; })
    .replace(/<th[^>]*><\/th>/g, '<td></td>').replace(/<table>/g, '<div class="tb"><table>').replace(/<\/table>/g, '</table></div>')
    .replace(/<table>[\s\S]*?<\/table>/g, t => { const hs = [...t.matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].slice(0, (t.match(/<thead>[\s\S]*?<\/thead>/)?.[0].match(/<t[hd]/g) ?? []).length).map(m => m[1].replace(/<[^>]+>/g, '')); return t.replace(/<tbody>[\s\S]*<\/tbody>/, b => b.replace(/<tr>([\s\S]*?)<\/tr>/g, (r, c) => { let i = 0; return `<tr>${c.replace(/<td([^>]*)>/g, (x, y) => `<td${y} data-l="${esc(hs[i++] ?? '')}">`)}</tr>`; })); });
  const seq = src => split(src).map(s => s.kind === 'md' ? md(s.text) : s.kind === 'fig' ? fig(s) : s.kind === 'flow' ? flow(s) : block(s)).join('');
  const fig = s => `<figure class="fig${s.o.wide ? ' wide' : ''}">${figure(s.code, { w: +(s.o.w ?? 640), h: +(s.o.h ?? 260), name: `${id} fig ${++n}`, alt: s.o.alt ?? '' }, warn)}${s.o.cap ? `<figcaption>${inline(s.o.cap)}</figcaption>` : ''}</figure>`;
  // a row of steps in plain HTML, so that it can stack on a phone:  - Title | small text   (* marks the one that matters)
  const flow = s => `<figure class="flowf"><ol class="flow n${s.items.length}${s.plain ? ' plain' : ''}">${s.items.map(l => { const m = /^([-*]) (.*?)(?: \| (.*))?$/.exec(l); if (!m) { problems.push(`${id}: odd line in flow: ${l}`); return ''; } return `<li${m[1] === '*' ? ' class="on"' : ''}><b>${inline(m[2])}</b>${m[3] ? `<span>${inline(m[3])}</span>` : ''}</li>`; }).join('')}</ol>${s.cap ? `<figcaption>${inline(s.cap)}</figcaption>` : ''}</figure>`;
  const block = s => {
    const [a, b] = halves(s.body);
    switch (s.type) {
      case 'say': { // x = instead of, o = try, ? = why
        const rows = []; for (const l of s.body.split('\n')) { const m = /^([xo?]) (.*)$/.exec(l); if (!m) { if (l.trim()) problems.push(`${id}: odd line in say: ${l}`); continue; } if (m[1] === 'x') rows.push({ x: m[2] }); else if (!rows.length || (m[1] === 'o' && rows.at(-1).o)) rows.push({ [m[1]]: m[2] }); else rows.at(-1)[m[1]] = m[2]; }
        rows.forEach(r => { if (!r.o) problems.push(`${id}: a say pair without "o"`); says.push({ id, title, head: s.title, ...r }); });
        return `<section class="say">${s.title ? `<h3>${inline(s.title)}</h3>` : ''}${rows.map(r => `<div class="pair">${r.x ? `<p class="no"><small>Instead of</small><q>${inline(r.x)}</q></p>` : ''}<p class="yes"><small>${r.x ? 'Say' : 'You can say'}</small><q>${inline(r.o)}</q></p>${r['?'] ? `<p class="because">${inline(r['?'])}</p>` : ''}</div>`).join('')}</section>`;
      }
      case 'aloud': {
        const m = /^(\d+)\s+(.*)$/.exec(s.title); if (!m) problems.push(`${id}: aloud needs seconds and a title`);
        aloud.push({ id, title, sec: +m[1], t: m[2] });
        return `<section class="aloud" data-sec="${m[1]}"><h3><small>Practise aloud</small>${inline(m[2])}</h3>${seq(s.body)}</section>`;
      }
      case 'evidence': {
        const m = /^(\w+)\s+(.*)$/.exec(s.title); if (!m || !verdicts[m[1]]) { problems.push(`${id}: evidence needs a verdict: ${s.title}`); return ''; }
        const html = seq(s.body); if (m[1] !== 'custom' && !/class="cite"/.test(html)) problems.push(`${id}: evidence without a source: ${s.title}`);
        claims.push({ id, title, v: m[1], t: inline(m[2]), html });
        return `<aside class="ev"><p class="evh">${badge(m[1])}<strong>${inline(m[2])}</strong></p>${html}</aside>`;
      }
      case 'exercise': return `<section class="try"><h3><small>Exercise</small>${inline(s.title)}</h3>${seq(a)}${b ? `<details><summary>Show one good answer</summary><div>${seq(b)}</div></details>` : ''}</section>`;
      case 'quiz': {
        const items = [], rest = []; for (const l of a.split('\n')) { const m = /^- \[( |x)\] (.*)$/.exec(l); m ? items.push([m[1] === 'x', m[2]]) : rest.push(l); }
        if (items.filter(i => i[0]).length !== 1) problems.push(`${id}: quiz "${s.title}" needs exactly one right answer`);
        const qid = `${id}-q${quizzes.length + 1}`, why = seq(b);
        const html = `<section class="quiz" id="${qid}"><h3><small>Check yourself</small>${inline(s.title)}</h3>${seq(rest.join('\n'))}<div class="opts">${items.map(([ok, t]) => `<button type="button"${ok ? ' data-ok' : ''}>${inline(t)}</button>`).join('')}</div><div class="why" hidden aria-live="polite">${why}</div><noscript>${why}</noscript></section>`;
        quizzes.push({ qid, html }); return html;
      }
      case 'scene': return `<aside class="scene"><p class="tag">${inline(s.title || 'A scene')} <span>made-up example</span></p>${seq(s.body)}</aside>`;
      case 'idea': return `<aside class="idea">${seq(s.body)}</aside>`;
      case 'trap': return `<aside class="trap"><p class="tag">${inline(s.title || 'Take care')}</p>${seq(s.body)}</aside>`;
      case 'steps': return `<section class="steps">${s.title ? `<h3>${inline(s.title)}</h3>` : ''}${seq(s.body)}</section>`;
      case 'deep': return `<details class="deep"><summary>${inline(s.title)}</summary><div>${seq(s.body)}</div></details>`;
      default: throw new Error(`${id}: unknown block ${s.type}`);
    }
  };
  return { render: seq, inline, quizzes, toc, says, claims, aloud, used };
}
export function frontmatter(text) {
  const m = /^---\n([\s\S]*?)\n---\n/.exec(text), o = {};
  if (m) for (const l of m[1].split('\n')) { const i = l.indexOf(':'); o[l.slice(0, i).trim()] = l.slice(i + 1).trim(); }
  return { meta: o, body: m ? text.slice(m[0].length) : text };
}
