// Builds the whole site with plain Node, no packages to install.
//   node tools/build.mjs            the site, one page per lesson, into dist/
//   node tools/build.mjs --single   also one self-contained file, dist-single/index.html
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { site, parts, refs, lessonFiles } from './course.mjs';
import { renderer, frontmatter, esc, badge, verdicts } from './lesson.mjs';
import { sources } from './sources.mjs';
import { occasions, days, prompts } from './data.mjs';

const root = new URL('..', import.meta.url).pathname, dist = join(root, 'dist'), read = f => readFileSync(join(root, f), 'utf8');
const problems = [], warnings = [], warn = m => warnings.push(m);
const plain = h => h.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').replace(/ ([.,;:?!])/g, '$1').trim();
const pages = [], quizzes = [], says = [], claims = [], aloud = [];
for (const f of lessonFiles()) {
  const { meta, body } = frontmatter(readFileSync(f.path, 'utf8'));
  if (!meta.title || !meta.lead) problems.push(`${f.id}: needs a title and a lead`);
  const r = renderer({ id: f.id, title: meta.title, warn, problems }), html = r.render(body);
  pages.push({ ...f, ...meta, html, toc: r.toc, used: [...r.used] });
  for (const q of r.quizzes) quizzes.push({ ...q, id: f.id, title: meta.title });
  says.push(...r.says); claims.push(...r.claims); aloud.push(...r.aloud);
}
const by = Object.fromEntries(pages.map(p => [p.id, p])), lessons = pages.filter(p => p.part.n);
const usedKeys = new Set(pages.flatMap(p => p.used)); for (const k of Object.keys(sources)) if (!usedKeys.has(k)) warn(`source never used: ${k}`);

const nav = cur => parts.map(p => `<details${p.lessons.includes(cur) || (!cur && p.n === 1) ? ' open' : ''}><summary>${p.n ? `<b>${p.n}</b>` : '<b></b>'}<span>${p.title}</span></summary><ol>${p.lessons.filter(id => by[id]).map(id => `<li data-id="${id}"><a href="${id}.html"${id === cur ? ' aria-current="page"' : ''}>${by[id].title}</a></li>`).join('')}</ol></details>`).join('') + `<p class="ref">${refs.map(([id, t]) => `<a href="${id}.html"${cur === id ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</p>`;

const lessonBody = p => {
  const i = pages.indexOf(p), prev = pages[i - 1], next = pages[i + 1];
  return `<article data-id="${p.id}"><header class="lh"><p class="where">${p.part.n ? `<a href="index.html#part-${p.part.n}">${p.part.title}</a> <span>${p.n} of ${p.part.lessons.length}</span>` : p.part.title}</p><h1>${p.title}</h1><p class="lead">${p.lead}</p></header>${p.html}
${p.one ? `<section class="one"><p>${p.one}</p></section>` : ''}
${p.used.length ? `<details class="srcs"><summary>Sources for this lesson</summary><ul>${p.used.map(k => `<li><a href="${esc(sources[k][1])}" rel="noopener">${esc(sources[k][0])}</a> <small>${host(sources[k][1])}</small></li>`).join('')}</ul></details>` : ''}
<footer class="lf"><button type="button" class="done" aria-pressed="false">Mark this lesson as done</button><div class="pn">${prev ? `<a rel="prev" href="${prev.id}.html"><small>Previous</small>${prev.title}</a>` : '<span></span>'}${next ? `<a rel="next" href="${next.id}.html"><small>Next</small>${next.title}</a>` : '<a rel="next" href="plan.html"><small>Next</small>The 30-day plan</a>'}</div></footer></article>`;
};
const host = u => esc(new URL(u).hostname.replace(/^www\./, ''));
const head2 = (where, h, lead) => `<header class="lh"><p class="where">${where}</p><h1>${h}</h1><p class="lead">${lead}</p></header>`;

// Pages made from the lessons themselves, so they cannot drift apart from them.
const phrase = `<article class="wide" id="pb">${head2('Reference', 'Phrasebook', `Every line from the lessons in one place: ${says.length} things worth saying, with what they replace and why.`)}
<div class="tools"><label for="pb-q">Find a line</label><input id="pb-q" type="search" placeholder="no, sorry, late, price" autocomplete="off"><label for="pb-p">Chapter</label><select id="pb-p"><option value="">All chapters</option>${parts.filter(p => p.n).map(p => `<option value="${p.id}">${p.title}</option>`).join('')}</select><span id="pb-n" aria-live="polite"></span></div>
<div class="pb">${says.map(s => { const p = by[s.id].part; const r = renderer({ id: 'pb', title: '', warn, problems }); return `<div class="pair" data-p="${p.id}">${s.x ? `<p class="no"><small>Instead of</small><q>${r.inline(s.x)}</q></p>` : ''}<p class="yes"><small>${s.x ? 'Say' : 'You can say'}</small><q>${r.inline(s.o)}</q></p><p class="because">${s['?'] ? r.inline(s['?']) + ' ' : ''}<a href="${s.id}.html">${s.title}</a></p></div>`; }).join('')}</div></article>`;
const sheet = `<article class="wide">${head2('Reference', 'Evidence sheet', `${claims.length} popular claims, checked. What each verdict means is on <a href="evidence.html">How sure is that?</a>`)}
${['myth', 'weak', 'mixed', 'strong', 'custom'].map(v => { const c = claims.filter(x => x.v === v); return `<h2 id="${v}">${{ myth: 'Not true as told', weak: 'Weaker than its fame', mixed: 'It depends', strong: 'Holds up', custom: 'Custom, not science' }[v]}</h2><div class="claims">${c.map(x => `<section><h3>${x.t}</h3>${badge(v)}<div>${x.html}</div><p class="from"><a href="${x.id}.html">${x.title}</a></p></section>`).join('')}</div>`; }).join('')}</article>`;
const srcPage = `<article class="wide">${head2('Reference', 'Sources', `${usedKeys.size} outside pages support this course. Each one was opened and read on 29 December 2026. Some are the papers themselves, some are summaries by a university or a professional body. Pages move, so a link may break later.`)}${parts.map(p => { const ks = [...new Set(p.lessons.flatMap(id => by[id]?.used ?? []))]; return ks.length ? `<h2>${p.title}</h2><ul class="cols">${ks.map(k => `<li><a href="${esc(sources[k][1])}" rel="noopener">${esc(sources[k][0])}</a> <small>${host(sources[k][1])}</small></li>`).join('')}</ul>` : ''; }).join('')}</article>`;
const planPage = `<article class="wide">${head2('Practice', '30 days, 15 minutes a day', 'One lesson, then one thing done out loud. Tick a day when you have spoken, not when you have read. Miss a day and carry on with the next one.')}<ol class="days">${days.map(([id, act], i) => { if (!by[id]) problems.push(`plan: no lesson ${id}`); return `<li data-day="${i + 1}"><label><input type="checkbox" id="day-${i + 1}"><b>Day ${i + 1}</b></label><div><a href="${id}.html">${by[id]?.title}</a><p>${act}</p></div></li>`; }).join('')}</ol><p id="day-n" aria-live="polite"></p></article>`;
const wearPage = `<article class="wide" id="wearp">${head2('Reference', 'What to wear', 'Choose the occasion. The advice is custom, not law: when the invitation is unclear, ask the host. Hosts like the question.')}<div class="tools"><label for="oc">Occasion</label><select id="oc">${occasions.map((o, i) => `<option value="${i}">${o.name}</option>`).join('')}</select></div><div class="ocs">${occasions.map((o, i) => `<section data-oc="${i}"><h2>${o.name}</h2><p class="lead">${o.idea}</p><dl>${o.wear.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><p><b>Leave at home:</b> ${o.not}</p></section>`).join('')}</div><p>The reasons are in <a href="fit.html">Fit</a>, <a href="jacket-rules.html">Jackets</a>, <a href="shoes.html">Shoes</a> and <a href="indian-formal.html">Indian formal wear</a>.</p></article>`;
const reviewPage = `<article class="review">${head2('Practice', 'Review questions', 'Memory fades unless you use it. A right answer comes back later, a wrong one comes back today.')}
<div class="tools"><label for="rv-scope">Ask me about</label><select id="rv-scope"><option value="done">lessons I have finished</option><option value="all">everything</option>${parts.filter(p => p.n).map(p => `<option value="${p.id}">${p.title}</option>`).join('')}</select><span id="rv-count" aria-live="polite"></span></div><div id="rv-card"></div><noscript><p>This page needs JavaScript. The same questions are at the end of each lesson.</p></noscript></article>`;
// The picture on the first page: one request, said twice. Bars are an illustration, not a recording.
const wave = () => {
  const N = 96, bars = Array.from({ length: N }, () => [.03, .03, 0, 0]); let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const put = (k, segs) => { const tot = segs.reduce((a, x) => a + x[0], 0); let at = 0; for (const [len, loud, mark] of segs) { const a = Math.round(at / tot * N), b = Math.round((at + len) / tot * N); for (let i = a; i < b; i++) { bars[i][k] = loud ? Math.max(.05, Math.sin(Math.PI * (i - a + .6) / (b - a + .2)) * loud * (.5 + rnd() * .5)) : .025; bars[i][k + 2] = mark ? 1 : 0; } at += len; } };
  put(0, [[3, .3], [3, .42, 1], [2, .34], [3, .4], [3, .38], [4, .44, 1], [4, .4, 1], [3, .42], [3, .38], [4, .4, 1], [4, .44], [4, .42], [3, .38]]);
  put(1, [[5, .8], [4, .7], [6, .9], [4, .6], [7, .95], [12, 0, 1], [3, .55], [10, 1]]);
  return `<div class="wave" data-s="b"><div class="bars" role="img" aria-label="One request as sound, said twice. The everyday version is one even stream with fillers. The practised version is shorter, with a clear pause before the last word.">${bars.map(([a, b, pa, pb]) => `<i class="${[pa && 'pa', pb && 'pb'].filter(Boolean).join(' ')}" style="--a:${a.toFixed(2)};--b:${b.toFixed(2)}"></i>`).join('')}</div><p class="wline la">So, <em>um</em>, I just wanted to, <em>like, maybe</em>, ask if we could, <em>you know</em>, move the meeting?</p><p class="wline lb">Could we move the meeting <em>(pause)</em> to Thursday?</p><div class="seg" role="group" aria-label="Which version"><button type="button" data-s="a" aria-pressed="false">Everyday</button><button type="button" data-s="b" aria-pressed="true">Practised</button></div></div>`;
};
const home = () => read('content/home.html').replace('{{wave}}', wave)
  .replace('{{chapters}}', () => parts.filter(p => p.n).map(p => `<li id="part-${p.n}"><details><summary><span class="cn">${p.n}</span><span class="ct">${p.title}</span><span class="cs">${p.short}</span><span class="prog" data-part="${p.lessons.join(' ')}">${p.lessons.length} lessons</span></summary><div><p>${p.blurb}</p><ol>${p.lessons.filter(id => by[id]).map(id => `<li data-id="${id}"><a href="${id}.html">${by[id].title}</a></li>`).join('')}</ol></div></details></li>`).join(''))
  .replaceAll('{{lessons}}', lessons.length).replaceAll('{{lines}}', says.length).replaceAll('{{claims}}', claims.length).replaceAll('{{sources}}', usedKeys.size).replaceAll('{{myths}}', claims.filter(c => c.v === 'myth' || c.v === 'weak').length);

const shell = ({ body, id, t, desc, head = '', tail = '', home: isHome }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(t)}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${esc(desc)}">
${head}
</head>
<body${isHome ? ' class="home"' : ''}>
<a class="skip" href="#main">Skip to the text</a>
<header class="top"><button type="button" id="menu" aria-expanded="false" aria-controls="side">Lessons</button><a class="brand" href="index.html">${site.title}</a><span class="grow"></span><a class="tl" href="desk.html">Speaking desk</a><a class="tl" href="phrasebook.html">Phrasebook</a><a class="tl" href="plan.html">30-day plan</a><button type="button" id="find">Search</button><button type="button" id="theme">Light</button></header>
<div class="frame"><nav id="side" aria-label="Course">${nav(id)}</nav><main id="main" tabindex="-1">${body}</main></div>
<footer class="foot"><p>Scenes and dialogues are made up and marked as examples. Figures come from the linked <a href="sources.html">sources</a>, read on 29 December 2026. The chapter on looking after yourself is general information, not medical advice: <a href="get-help.html">when to get help</a>.</p></footer>
<dialog id="search" aria-label="Search the course"><form method="dialog"><input id="q" type="search" placeholder="Search lessons and lines" aria-label="Search" autocomplete="off"><button>Close</button></form><ul id="hits"></ul></dialog>
${tail}
</body>
</html>`;
const early = `<script>try{document.documentElement.dataset.look=localStorage.getItem('mss-look')||'dark'}catch(e){document.documentElement.dataset.look='dark'}</script>`;
const icon = `<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23000'/%3E%3Cg fill='%23fff'%3E%3Crect x='6' y='13' width='3' height='6' rx='1.5'/%3E%3Crect x='11' y='8' width='3' height='16' rx='1.5'/%3E%3Crect x='22' y='10' width='3' height='12' rx='1.5'/%3E%3C/g%3E%3Ccircle cx='18' cy='16' r='2' fill='%23ff7d55'/%3E%3C/svg%3E">`;
const desc = 'A course in human psychology, storytelling, speaking, ethical influence, honesty, precise articulation, body language, dressing well and looking after yourself. Every popular claim checked against its source.';
const T = s => `${s} | ${site.title}`;
const all = [
  { id: 'index', t: site.title, desc, body: home(), home: true },
  ...pages.map(p => ({ id: p.id, t: T(plain(p.title)), desc: plain(p.lead), body: lessonBody(p) })),
  { id: 'phrasebook', t: T('Phrasebook'), desc: 'What to say instead, line by line.', body: phrase },
  { id: 'desk', t: T('Speaking desk'), desc: 'Check a transcript for fillers, set your pace, and practise against a clock.', body: read('content/desk.html').replace('{{prompts}}', JSON.stringify(prompts).replace(/'/g, '&#39;')) },
  { id: 'occasions', t: T('What to wear'), desc: 'What to wear for each occasion.', body: wearPage },
  { id: 'plan', t: T('30-day plan'), desc: 'Thirty days of practice, fifteen minutes a day.', body: planPage },
  { id: 'evidence-sheet', t: T('Evidence sheet'), desc: 'Popular claims about people, checked.', body: sheet },
  { id: 'review', t: T('Review questions'), desc: 'Spaced review of every question in the course.', body: reviewPage },
  { id: 'sources', t: T('Sources'), desc: 'Every outside source this course relies on.', body: srcPage },
];
const ids = new Set(all.map(p => p.id));
for (const p of all) {
  const own = new Set([...p.body.matchAll(/ id="([^"]+)"/g)].map(m => m[1]));
  for (const [, a, b] of p.body.matchAll(/href="([\w-]+)\.html(?:#([\w-]+))?"/g)) { if (!ids.has(a)) problems.push(`${p.id}: broken link to ${a}`); else if (b && !all.find(x => x.id === a).body.includes(` id="${b}"`)) problems.push(`${p.id}: broken link to ${a}#${b}`); }
  for (const [, b] of p.body.matchAll(/href="#([\w-]+)"/g)) if (!own.has(b)) problems.push(`${p.id}: broken anchor #${b}`);
}
const index = pages.map(p => [p.id, plain(p.title), p.toc.map(t => plain(t[1])).join(' · '), plain(p.lead + ' ' + p.html).slice(0, 5000)]);
const data = `window.COURSE=${JSON.stringify({ index, quiz: quizzes.map(q => ({ q: q.qid, id: q.id, t: plain(q.title), p: by[q.id].part.id, h: q.html })) }).replace(/</g, '\\u003c')};`;

rmSync(dist, { recursive: true, force: true }); mkdirSync(join(dist, 'assets'), { recursive: true });
cpSync(join(root, 'assets'), join(dist, 'assets'), { recursive: true });
writeFileSync(join(dist, 'assets/course-data.js'), data); writeFileSync(join(dist, '.nojekyll'), '');
const v = createHash('sha256').update(['style.css', 'app.js'].map(f => read('assets/' + f)).join('') + JSON.stringify(all.map(p => p.body))).digest('hex').slice(0, 8);
const head = `${early}\n${icon}\n<link rel="stylesheet" href="assets/style.css?v=${v}">`, tail = `<script src="assets/app.js?v=${v}" defer></script>`;
for (const p of all) writeFileSync(join(dist, `${p.id}.html`), shell({ ...p, head, tail }));
writeFileSync(join(dist, '404.html'), shell({ id: '404', t: T('Page not found'), desc, body: '<article><h1>There is no page here</h1><p>The address may have changed. Use the lesson list, or go back to the <a href="index.html">start of the course</a>.</p></article>', head, tail }));

if (process.argv.includes('--single')) {
  const css = read('assets/style.css').replace(/url\(fonts\/([^)]+)\)/g, (m, f) => `url(data:font/woff2;base64,${readFileSync(join(root, 'assets/fonts', f)).toString('base64')})`);
  const re = (h, id) => h.replace(/href="([\w-]+)\.html(?:#([\w-]+))?"/g, (m, a, b) => `href="#${a}${b ? '--' + b : ''}"`).replace(/href="#([\w-]+)"/g, (m, a) => ids.has(a.split('--')[0]) ? m : `href="#${id}--${a}"`);
  const search = `<meta name="claude:search" content="A soft skills course: human psychology, storytelling, what to say and leave unsaid, ethical influence, lies and tact, precise articulation, body language, men's dress and grooming, and looking after yourself. Short lessons with drawings, better wordings, practice aloud with a timer, a transcript filler checker, a phrasebook, a 30-day plan and checked claims with sources. Black pages with very large clean type.">`;
  const html = shell({ id: '', t: site.title, desc, body: re(all[0].body, 'index'), home: true, head: `${search}\n${early}\n${icon}\n<style>${css}</style>`,
    tail: `${all.map(p => `<template data-page="${p.id}" data-t="${esc(p.t)}">${re(p.body, p.id)}</template>`).join('\n')}<script>${data}</script><script>${read('assets/app.js').replace(/<\/script/g, '<\\/script')}</script>` })
    .replace(/(<header class="top">[\s\S]*?<\/nav>)/, m => re(m, 'index')).replace(/<footer class="foot">[\s\S]*?<\/footer>/, m => re(m, 'index')).replace('href="#index--main"', 'href="#main"');
  mkdirSync(join(root, 'dist-single'), { recursive: true }); writeFileSync(join(root, 'dist-single/index.html'), html);
  console.log(`single file: ${(html.length / 1e6).toFixed(1)} MB`);
}
if (warnings.length) console.log('warnings:\n  ' + warnings.slice(0, 60).join('\n  ') + (warnings.length > 60 ? `\n  and ${warnings.length - 60} more` : ''));
if (problems.length) { console.log('PROBLEMS:\n  ' + problems.join('\n  ')); process.exitCode = 1; }
console.log(`${all.length} pages, ${lessons.length} lessons, ${quizzes.length} questions, ${says.length} lines, ${claims.length} claims, ${aloud.length} aloud, ${usedKeys.size} sources`);
