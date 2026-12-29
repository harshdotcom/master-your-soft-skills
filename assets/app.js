// Everything here is an extra: each lesson can be read in full without it.
(() => {
  const doc = document, root = doc.documentElement, $ = (s, e = doc) => e.querySelector(s), $$ = (s, e = doc) => [...e.querySelectorAll(s)];
  const single = !!$('template[data-page]'); root.classList.add('js');
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('mss-' + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('mss-' + k, JSON.stringify(v)); } catch { /* private mode: lasts for this visit only */ } },
  };
  let done = store.get('done', {}), boxes = store.get('boxes', {}), tick = null, roll = 0;
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.ceil(s) % 60).padStart(2, '0')}`;
  const el = (tag, text, cls) => { const n = doc.createElement(tag); if (text !== undefined) n.textContent = text; if (cls) n.className = cls; return n; };

  const themeBtn = $('#theme'), setTheme = (t, save) => {
    root.dataset.look = t; themeBtn.textContent = t === 'dark' ? 'Light' : 'Dark'; themeBtn.setAttribute('aria-label', `Switch to ${t === 'dark' ? 'light' : 'dark'} mode`);
    if (save) try { localStorage.setItem('mss-look', t); } catch { /* not saved */ }
  };
  setTheme(root.dataset.look === 'light' ? 'light' : 'dark'); themeBtn.onclick = () => setTheme(root.dataset.look === 'dark' ? 'light' : 'dark', true);

  const menu = $('#menu'), openNav = on => { doc.body.classList.toggle('nav-open', on); menu.setAttribute('aria-expanded', on); };
  menu.onclick = () => { const on = !doc.body.classList.contains('nav-open'); openNav(on); if (on) $('#side summary')?.focus(); };
  doc.addEventListener('keydown', e => {
    if (e.key === 'Escape' && doc.body.classList.contains('nav-open')) { openNav(false); menu.focus(); }
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(doc.activeElement.tagName)) { e.preventDefault(); openSearch(); }
  });
  const paint = () => {
    $$('li[data-id]').forEach(li => { li.toggleAttribute('data-done', !!done[li.dataset.id]); const a = $('a', li); if (done[li.dataset.id]) a.setAttribute('aria-label', a.textContent + ', done'); else a.removeAttribute('aria-label'); });
    $$('.prog').forEach(p => { const ids = p.dataset.part.split(' '), n = ids.filter(i => done[i]).length; p.textContent = n ? `${n} of ${ids.length} done` : `${ids.length} lessons`; });
  };
  // One clock at a time. Counts real time, so a sleeping tab does not cheat.
  const clock = (secs, step, end) => { clearInterval(tick); const t0 = Date.now(); step(secs); tick = setInterval(() => { const left = secs - (Date.now() - t0) / 1000; if (left <= 0) { clearInterval(tick); tick = null; step(0); end(); } else step(left); }, 100); };

  function initPage(m) {
    clearInterval(tick); tick = null; cancelAnimationFrame(roll);
    $$('.aloud', m).forEach(a => {
      const secs = +a.dataset.sec, box = el('div', undefined, 'atimer'), b = el('button', 'Start'), bar = el('i'), fill = el('b'), out = el('output', mmss(secs)); b.type = 'button'; bar.append(fill); box.append(b, bar, out); a.append(box);
      let on = false; const reset = t => { on = false; b.textContent = t; };
      b.onclick = () => {
        if (on) { clearInterval(tick); reset('Start'); fill.style.width = 0; out.textContent = mmss(secs); return; }
        $$('.atimer button', m).forEach(x => x !== b && x.textContent === 'Stop' && x.click()); on = true; b.textContent = 'Stop';
        clock(secs, l => { out.textContent = mmss(l); fill.style.width = (1 - l / secs) * 100 + '%'; }, () => { reset('Once more'); out.textContent = 'Done'; });
      };
    });
    $$('.quiz', m).forEach(q => wireQuiz(q));
    const art = $('article[data-id]', m), btn = $('.done', m);
    if (art && btn) { const id = art.dataset.id, draw = () => { btn.setAttribute('aria-pressed', !!done[id]); btn.textContent = done[id] ? 'Done. Press to undo' : 'Mark this lesson as done'; }; btn.onclick = () => { if (done[id]) delete done[id]; else done[id] = 1; store.set('done', done); draw(); paint(); }; draw(); }
    const w = $('.wave', m); if (w) $$('.seg button', w).forEach(b => b.onclick = () => { w.dataset.s = b.dataset.s; $$('.seg button', w).forEach(x => x.setAttribute('aria-pressed', x === b)); });
    if ($('.review', m)) withData(review);
    if ($('#pb', m)) phrases(); if ($('#desk', m)) desk($('#desk', m)); if ($('#wearp', m)) wear(); if ($('.days', m)) plan();
    paint();
  }
  function phrases() {
    const q = $('#pb-q'), p = $('#pb-p'), n = $('#pb-n'), all = $$('.pb .pair').map(e => [e, e.textContent.toLowerCase()]);
    const draw = () => { const ws = q.value.toLowerCase().split(/\s+/).filter(Boolean); let k = 0; for (const [e, t] of all) { const ok = (!p.value || e.dataset.p === p.value) && ws.every(w => t.includes(w)); e.hidden = !ok; k += ok; } n.textContent = k ? `${k} lines` : 'No line has those words. Try another.'; };
    q.oninput = p.onchange = draw; draw();
  }
  function wear() { const s = $('#oc'), draw = () => $$('.ocs section').forEach(x => x.toggleAttribute('data-on', x.dataset.oc === s.value)); s.value = String(store.get('oc', 0)); if (s.selectedIndex < 0) s.value = '0'; s.onchange = () => { store.set('oc', s.value); draw(); }; draw(); }
  function plan() { const d = store.get('days', {}), n = $('#day-n'), bs = $$('.days input'); const draw = () => { const k = bs.filter(b => b.checked).length; n.textContent = k ? `${k} of 30 days done.${k === 30 ? ' Now keep one habit and let the rest go.' : ''}` : ''; }; bs.forEach(b => { b.checked = !!d[b.id]; b.onchange = () => { if (b.checked) d[b.id] = 1; else delete d[b.id]; store.set('days', d); draw(); }; }); draw(); }

  // The speaking desk. Longest phrases first, so "you know" is found before "know".
  const FILL = ['you know', 'i mean', 'kind of', 'sort of', 'basically', 'actually', 'literally', 'honestly', 'like', 'uhm', 'umm', 'um', 'uh', 'erm', 'er', 'hmm'], SOFT = ['i just wanted to', 'i guess', 'i think', 'a little bit', 'a bit', 'maybe', 'perhaps', 'probably', 'possibly', 'might', 'just', 'sorry', 'somehow', 'something like that', 'or something'];
  const DESK = {
    words: t => t.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) ?? [],
    find(t) { const re = new RegExp(`(?<![\\p{L}\\p{N}'’-])(${[...FILL, ...SOFT].sort((a, b) => b.length - a.length).map(w => w.replace(/ /g, '\\s+')).join('|')})(?![\\p{L}\\p{N}'’-])`, 'giu'); return [...t.matchAll(re)].map(m => { const w = m[0].toLowerCase().replace(/\s+/g, ' '); return { at: m.index, len: m[0].length, w, kind: FILL.includes(w) ? 'f' : 'h' }; }); },
    report(t, secs) {
      const n = DESK.words(t).length, hits = DESK.find(t), f = hits.filter(h => h.kind === 'f'), s = t.split(/[.!?]+/).map(x => DESK.words(x).length).filter(Boolean), top = {};
      for (const h of f) top[h.w] = (top[h.w] ?? 0) + 1;
      return { n, hits, fill: f.length, soft: hits.length - f.length, per100: n ? f.length / n * 100 : 0, longest: Math.max(0, ...s), avg: s.length ? n / s.length : 0, wpm: secs > 0 ? n / secs * 60 : 0, top: Object.entries(top).sort((a, b) => b[1] - a[1])[0] };
    },
  };
  window.DESK = DESK;
  function desk(d) {
    const prompts = JSON.parse(d.dataset.prompts), topic = $('#topic'), secs = $('#secs'), go = $('#go'), arc = $('#arc'), left = $('#left'), msg = $('#clockmsg');
    let last = 0, on = false; topic.textContent = prompts[last = Math.floor(Math.random() * prompts.length)];
    $('#newtopic').onclick = () => { let i; do i = Math.floor(Math.random() * prompts.length); while (i === last); topic.textContent = prompts[last = i]; };
    const face = (l, all) => { left.textContent = mmss(l); arc.setAttribute('stroke-dasharray', `${604 * l / all} 604`); };
    const stop = () => { clearInterval(tick); on = false; go.textContent = 'Start'; }; secs.onchange = () => { stop(); face(+secs.value, +secs.value); };
    go.onclick = () => { if (on) { stop(); face(+secs.value, +secs.value); return; } on = true; go.textContent = 'Stop'; msg.textContent = 'Speak.'; const all = +secs.value; clock(all, l => face(l, all), () => { stop(); msg.textContent = 'Stop, even in the middle of a sentence. What was good? What is the one thing for the next round?'; }); };
    const tx = $('#tx'), mins = $('#mins'), res = $('#res'), marked = $('#marked'), f1 = v => v.toLocaleString('en-US', { maximumFractionDigits: 1 });
    const check = () => {
      const r = DESK.report(tx.value, +mins.value), ul = el('ul', undefined, 'nums'), add = (v, t) => { const li = el('li'); li.append(el('b', v), t); ul.append(li); };
      add(f1(r.per100), 'fillers in 100 words'); add(String(r.soft), 'softeners, such as maybe or just'); add(String(r.longest), 'words in the longest sentence'); if (r.wpm) add(String(Math.round(r.wpm)), 'words a minute');
      res.replaceChildren(ul); if (r.top) res.append(el('p', `Your favourite: "${r.top[0]}", ${r.top[1]} ${r.top[1] === 1 ? 'time' : 'times'}. Work on that one only.`)); else if (r.n) res.append(el('p', 'No fillers found. Check by ear whether your app removed them.'));
      marked.replaceChildren(); let at = 0; for (const h of r.hits) { marked.append(tx.value.slice(at, h.at)); marked.append(el('mark', tx.value.slice(h.at, h.at + h.len), h.kind)); at = h.at + h.len; } marked.append(tx.value.slice(at));
    };
    tx.oninput = mins.oninput = () => { store.set('tx', [tx.value, mins.value]); check(); }; const old = store.get('tx', null); if (old) [tx.value, mins.value] = old; check();
    const sp = $('#sp'), wpm = $('#wpm'), o = $('#wpmo'), pm = $('#pacemsg'), box = $('#prompter'), pt = $('#ptext'), rb = $('#roll'); const os = store.get('sp', null); if (os) [sp.value, wpm.value] = os;
    const pace = () => { const n = DESK.words(sp.value).length; o.textContent = wpm.value; pm.textContent = n ? `${n} words, about ${mmss(n / wpm.value * 60)} at this pace. Pauses come on top.` : 'Paste some text first.'; return n; };
    const halt = () => { cancelAnimationFrame(roll); roll = 0; box.hidden = true; rb.textContent = 'Scroll it'; };
    sp.oninput = wpm.oninput = () => { store.set('sp', [sp.value, wpm.value]); halt(); pace(); }; pace();
    rb.onclick = () => {
      if (roll) return halt(); const n = pace(); if (!n) return; pt.textContent = sp.value; box.hidden = false; rb.textContent = 'Stop'; box.scrollTop = 0; box.scrollIntoView({ block: 'center' });
      const dist = pt.scrollHeight - 420, ms = n / wpm.value * 6e4, t0 = performance.now() + 2000; const step = t => { const p = Math.max(0, (t - t0) / ms); box.scrollTop = p * dist; roll = p < 1 ? requestAnimationFrame(step) : (halt(), 0); }; roll = requestAnimationFrame(step);
    };
  }

  function wireQuiz(q, after) {
    let first = true;
    $$('.opts button', q).forEach(b => b.onclick = () => { const ok = 'ok' in b.dataset; b.classList.add(ok ? 'right' : 'wrong'); if (first) { score(q.dataset.q || q.id, ok); after?.(ok); first = false; } if (ok) { $('.why', q).hidden = false; $$('.opts button', q).forEach(x => x.disabled = x !== b); } });
  }
  // Leitner boxes: a right answer moves a question to a longer gap, a wrong one back to today.
  const gaps = [0, 1, 3, 7, 16, 35], day = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };
  function score(id, ok) { const b = boxes[id]?.[0] ?? 0, n = ok ? Math.min(b + 1, gaps.length - 1) : 0; boxes[id] = [n, day() + gaps[n]]; store.set('boxes', boxes); }
  function withData(f) { if (window.COURSE) return f(window.COURSE); const s = el('script'); s.src = 'assets/course-data.js' + ($('script[src*="app.js"]')?.getAttribute('src').match(/\?.*/)?.[0] ?? ''); s.onload = () => f(window.COURSE); doc.head.append(s); }
  function review(data) {
    const scope = $('#rv-scope'), card = $('#rv-card'), count = $('#rv-count'); if (!scope) return; let skip = new Set();
    const next = () => {
      const pool = data.quiz.filter(x => scope.value === 'all' || (scope.value === 'done' ? done[x.id] : x.p === scope.value)), due = pool.filter(x => !skip.has(x.q) && (boxes[x.q]?.[1] ?? 0) <= day());
      count.textContent = pool.length ? `${due.length} of ${pool.length} due today` : ''; card.replaceChildren();
      if (!due.length) { card.append(el('p', !pool.length ? 'You have not marked a lesson as done yet. Finish one, or choose "everything" above.' : 'Nothing is due. Come back tomorrow, or choose a wider set above.')); return; }
      const x = due[Math.floor(Math.random() * due.length)]; card.innerHTML = x.h; if (single) $$('a[href$=".html"]', card).forEach(a => a.setAttribute('href', '#' + a.getAttribute('href').replace('.html', '')));
      const q = $('.quiz', card); q.dataset.q = x.q; q.removeAttribute('id');
      const from = el('p'), a = el('a', x.t); a.href = single ? '#' + x.id : x.id + '.html'; from.append('From the lesson ', a, '.');
      const go = el('button', 'Next question'); go.type = 'button'; go.hidden = true; go.onclick = () => { next(); $('.opts button', card)?.focus(); }; card.append(from, go); wireQuiz(q, ok => { if (!ok) skip.add(x.q); else skip.delete(x.q); go.hidden = false; });
    };
    scope.onchange = () => { skip = new Set(); next(); }; next();
  }

  const dlg = $('#search'), q = $('#q'), hits = $('#hits'), openSearch = () => { dlg.showModal(); q.focus(); withData(() => find()); }; $('#find').onclick = openSearch;
  const find = () => {
    const words = q.value.toLowerCase().split(/\s+/).filter(Boolean); hits.replaceChildren(); if (!words.length || !window.COURSE) return;
    COURSE.index.map(([id, t, h, b]) => { const T = t.toLowerCase(), H = h.toLowerCase(), B = b.toLowerCase(); let s = 0; for (const w of words) { const x = (T.includes(w) ? 12 : 0) + (H.includes(w) ? 5 : 0) + Math.min(B.split(w).length - 1, 4); if (!x) return null; s += x; } const at = B.indexOf(words[0]), cut = at < 0 ? h.slice(0, 110) : (at > 45 ? '... ' : '') + b.slice(Math.max(0, at - 45), at + 85) + ' ...'; return { id, t, cut, s }; })
      .filter(Boolean).sort((a, b) => b.s - a.s).slice(0, 10).forEach(r => { const li = el('li'), a = el('a', r.t); a.href = single ? '#' + r.id : r.id + '.html'; a.append(el('small', r.cut)); a.onclick = () => dlg.close(); li.append(a); hits.append(li); });
    if (!hits.children.length) hits.append(el('li', 'No lesson has all of those words.'));
  };
  q.addEventListener('input', () => withData(find)); q.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('a', hits)?.click(); } });

  // one-file edition: every page is a template, chosen by the address after #
  if (single) {
    const main = $('#main'); let cur = null;
    const route = first => {
      let [id, sec] = decodeURIComponent(location.hash.slice(1)).split('--'); if (id === 'main') return;
      const t = $(`template[data-page="${CSS.escape(id || 'index')}"]`) ?? $('template[data-page="index"]'); id = t.dataset.page;
      if (id !== cur) {
        cur = id; main.replaceChildren(t.content.cloneNode(true)); doc.title = t.dataset.t; doc.body.classList.toggle('home', id === 'index'); openNav(false);
        $$('#side [aria-current]').forEach(a => a.removeAttribute('aria-current')); const a = $(`#side a[href="#${id}"]`); if (a) { a.setAttribute('aria-current', 'page'); a.closest('details')?.setAttribute('open', ''); }
        initPage(main); if (!sec) scrollTo(0, 0); if (!first) main.focus({ preventScroll: true });
      }
      if (sec) { const s = doc.getElementById(sec); s?.scrollIntoView(); s?.querySelector?.(':scope > details')?.setAttribute('open', ''); }
    };
    addEventListener('hashchange', () => route()); route(true);
  } else { initPage($('#main')); const s = location.hash.startsWith('#part-') && doc.getElementById(location.hash.slice(1)); if (s) $('details', s)?.setAttribute('open', ''); }
  const here = $('#side a[aria-current]'), side = $('#side'); if (here && !single) side.scrollTop = here.offsetTop - side.clientHeight / 2;
})();
