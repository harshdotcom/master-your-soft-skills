// Clothes, drawn from the front in simple flat shapes. Each function returns SVG markup.
const p = (d, f = 'none', s = 'none', sw = 0, x = '') => `<path d="${d}" class="f-${f} s-${s}"${sw ? ` stroke-width="${sw}"` : ''}${x}/>`;
const dot = (x, y, r = 3, f = 'soft') => `<circle cx="${x}" cy="${y}" r="${r}" class="f-${f} s-none"/>`;

// A collar with the start of a shirt, 120 wide. kinds: point, spread, button, band
export const collar = kind => {
  const shirt = p('M8 100 Q12 58 40 46 L60 60 L80 46 Q108 58 112 100 Z', 'panel', 'soft', 2) + p('M60 60V100', 'none', 'soft', 1.6) + dot(60, 82, 2.6) + p('M40 46 Q42 22 46 6 M80 46 Q78 22 74 6', 'none', 'soft', 2);
  const w = { point: ['M40 42 Q50 30 60 34 L60 50 L46 82 L34 52 Z', 'M80 42 Q70 30 60 34 L60 50 L74 82 L86 52 Z'], spread: ['M40 42 Q50 30 60 34 L60 50 L26 74 L30 50 Z', 'M80 42 Q70 30 60 34 L60 50 L94 74 L90 50 Z'], button: ['M40 42 Q50 30 60 34 L60 50 L44 80 L33 52 Z', 'M80 42 Q70 30 60 34 L60 50 L76 80 L87 52 Z'] }[kind];
  if (kind === 'band') return shirt + p('M39 46 Q60 62 81 46 L80 32 Q60 47 40 32 Z', 'ink', 'none') + dot(60, 47, 2.4, 'bg');
  return shirt + w.map(d => p(d, 'ink', 'bg', 2, ' stroke-linejoin="round"')).join('') + (kind === 'button' ? dot(45, 73, 2.6, 'acc') + dot(75, 73, 2.6, 'acc') : '');
};

// A two-button jacket with shirt and tie, 200 wide and 250 high.
export const jacket = ({ tie = true, marks = false } = {}) =>
  p('M82 26 L78 60 L100 172 L122 60 L118 26 Z', 'soft') +
  (tie ? p('M94 46h12l3 10l-3 6l8 74l-14 18l-14 -18l8 -74l-3 -6z', 'acc') : p('M100 48V160', 'none', 'bg', 1.6)) +
  p('M82 24 Q100 36 118 24 L124 44 L108 58 L100 46 L92 58 L76 44 Z', 'ink', 'bg', 1.5, ' stroke-linejoin="round"') +
  // sleeves behind the body
  p('M34 60 Q18 66 14 100 L8 196 L34 200 L46 96 Z', 'line', 'bg', 2) + p('M166 60 Q182 66 186 100 L192 196 L166 200 L154 96 Z', 'line', 'bg', 2) +
  p('M8 196 L34 200 L33 208 L7 204 Z', 'ink') + p('M192 196 L166 200 L167 208 L193 204 Z', 'ink') +
  p('M7 205 Q6 224 18 226 Q32 226 33 209 Z', 'soft') + p('M193 205 Q194 224 182 226 Q168 226 167 209 Z', 'soft') +
  // body, right front over left
  p('M78 40 Q52 48 34 60 Q44 100 46 130 Q40 180 38 234 Q70 240 96 230 L100 166 L72 74 Z', 'line', 'bg', 2, ' stroke-linejoin="round"') +
  p('M122 40 Q148 48 166 60 Q156 100 154 130 Q160 180 162 234 Q130 240 110 230 Q100 200 100 166 L128 74 Z', 'line', 'bg', 2, ' stroke-linejoin="round"') +
  p('M78 40 L66 92 L76 96 L70 104 L99 166 L88 104 Z', 'dim', 'bg', 1.5, ' stroke-linejoin="round"') + p('M122 40 L134 92 L124 96 L130 104 L101 166 L112 104 Z', 'dim', 'bg', 1.5, ' stroke-linejoin="round"') +
  dot(106, 172, 3.4, marks ? 'acc' : 'ink') + dot(108, 194, 3.4, 'ink') + p('M54 188 L84 192 M146 188 L118 192', 'none', 'bg', 2.4) + p('M132 104 L148 100', 'none', 'bg', 2.4);

// The knot, step by step. Seen from the front; the wide blade starts on the left of the picture.
export const tie = step => {
  const neck = p('M42 26 Q60 44 78 26', 'none', 'soft', 13, ' stroke-linecap="butt"');
  const narrow = o => p(o ? 'M56 58 L66 58 L70 112 L61 120 L53 112 Z' : 'M68 38 L79 30 L78 104 L70 112 L62 104 Z', 'soft', 'bg', 1.5);
  const W = d => p(d, 'acc', 'bg', 1.5, ' stroke-linejoin="round"');
  const arrow = d => p(d, 'none', 'ink', 2.4) ;
  switch (step) {
    case 1: return neck + narrow() + W('M41 30 L52 38 L84 78 L112 106 L92 118 L72 98 L44 52 Z') + arrow('M22 78 Q34 96 52 98 M44 91 L53 98 L44 104');
    case 2: return neck + W('M36 74 L82 58 L84 68 L30 118 L10 104 Z') + narrow(1) + W('M41 30 L52 38 L72 54 L66 68 L46 54 Z') + arrow('M104 74 Q98 92 82 96 M91 89 L81 96 L92 101');
    case 3: return neck + narrow(1) + W('M41 30 L52 38 L70 50 L62 58 L46 52 Z') + W('M42 50 L78 54 L114 92 L98 110 L70 72 L43 66 Z') + arrow('M18 84 Q28 100 46 102 M37 95 L47 102 L38 108');
    case 4: return neck + narrow(1) + W('M44 0 L74 0 L70 32 L66 52 L54 52 L50 32 Z') + W('M42 48 L78 48 L75 66 L45 66 Z') + arrow('M96 60 Q104 38 92 18 M88 28 L92 17 L101 25');
    case 5: return neck + W('M54 20 L70 20 L74 48 L48 48 Z') + narrow(1) + W('M50 62 L72 62 L82 112 L62 132 L40 112 Z') + W('M42 46 L78 46 L74 64 L46 64 Z') + arrow('M98 56 Q104 82 96 104 M90 95 L96 105 L103 96');
    default: return neck + W('M52 52 L68 52 L82 112 L60 134 L38 112 Z') + W('M47 32 L73 32 L68 54 L52 54 Z') + p('M60 58 Q57 70 60 82', 'none', 'bg', 2);
  }
};

// Shoes from above, 90 wide and 210 high
const sole = 'M45 4 Q72 6 76 52 Q78 84 70 116 Q66 140 70 172 Q70 204 45 206 Q20 204 20 172 Q24 140 20 116 Q12 84 14 52 Q18 6 45 4 Z';
const laces = (n, y0, w) => Array.from({ length: n }, (_, i) => p(`M${45 - w} ${y0 + i * 13}L${45 + w} ${y0 + i * 13}`, 'none', 'ink', 2.6)).join('');
export const shoe = kind => p(sole, 'line', 'soft', 2) + p('M45 150 Q62 152 60 176 Q58 196 45 197 Q32 196 30 176 Q28 152 45 150 Z', 'bg', 'soft', 1.5) + ({
  oxford: p('M18 84 Q30 78 45 80 Q60 78 72 84', 'none', 'soft', 2) + p('M43 82 L42 150 M47 82 L48 150', 'none', 'soft', 1.6) + laces(5, 92, 10) + p('M20 40 Q45 52 70 40', 'none', 'soft', 2),
  derby: p('M24 92 Q28 82 40 82 L38 150 L22 146 Z', 'dim', 'soft', 2) + p('M66 92 Q62 82 50 82 L52 150 L68 146 Z', 'dim', 'soft', 2) + laces(5, 92, 12),
  loafer: p('M20 100 Q30 60 45 58 Q60 60 70 100', 'none', 'soft', 2.4) + p('M20 104 L70 104 L69 122 L21 122 Z', 'dim', 'soft', 2) + p('M36 110 h18 v6 h-18z', 'bg', 'none'),
}[kind]);

// A trouser leg over a shoe, seen from the side, 130 wide and 170 high
export const hem = kind => {
  const s = p('M24 134 Q22 116 34 112 L64 112 Q72 130 100 136 Q122 140 122 152 L24 152 Z', 'dim', 'soft', 2) + p('M24 152 H122 V158 H24 Z', 'ink');
  const leg = { none: 'M28 0 L82 0 L74 112 L30 116 Z', slight: 'M28 0 L82 0 L80 96 Q72 104 82 122 L28 128 Z', full: 'M28 0 L82 0 L84 82 Q64 94 88 108 Q96 116 98 132 L26 142 Z' }[kind];
  const fold = { none: '', slight: p('M80 98 Q66 104 58 102', 'none', 'acc', 3), full: p('M84 84 Q62 96 46 90 M88 108 Q72 114 56 110', 'none', 'acc', 3) }[kind];
  return s + p(leg, 'line', 'soft', 2, ' stroke-linejoin="round"') + p({ none: 'M50 2 L48 112', slight: 'M50 2 L50 124', full: 'M50 2 L48 138' }[kind], 'none', 'soft', 1.2) + fold;
};

// Indian garments, 120 wide and 260 high. kinds: kurta, nehru, bandhgala, achkan, sherwani
export const indian = kind => {
  const head = `<circle cx="60" cy="16" r="13" class="f-soft s-none"/>` + p('M53 26h14v12h-14z', 'soft');
  const legs = tight => p(tight ? 'M42 128 L58 128 L57 238 L46 238 Z M62 128 L78 128 L74 238 L63 238 Z' : 'M36 128 L59 128 L57 238 L40 238 Z M61 128 L84 128 L80 238 L63 238 Z', 'ink') + p('M44 238 h14 v8 h-20 q0 -6 6 -8 z M62 238 h14 q6 2 6 8 h-20z', 'soft');
  const arm = f => p('M32 46 Q20 50 18 72 L14 134 L26 136 L38 78 Z', f, 'bg', 1.5) + p('M88 46 Q100 50 102 72 L106 134 L94 136 L82 78 Z', f, 'bg', 1.5) + dot(20, 141, 6, 'soft') + dot(100, 141, 6, 'soft');
  const body = (len, flare, f) => p(`M46 38 Q36 40 30 48 L36 96 L${36 - flare} ${len} L${84 + flare} ${len} L84 96 L90 48 Q84 40 74 38 Q60 46 46 38 Z`, f, 'bg', 1.5, ' stroke-linejoin="round"');
  const band = p('M49 31 Q60 38 71 31 L73 40 Q60 48 47 40 Z', 'ink', 'bg', 1.2);
  const btn = (n, a, b) => Array.from({ length: n }, (_, i) => dot(60, a + (b - a) * i / (n - 1), 2.2, 'acc')).join('');
  const front = len => p(`M60 44 V${len}`, 'none', 'bg', 1.5);
  switch (kind) {
    case 'kurta': return head + legs(false) + arm('dim') + body(176, 4, 'dim') + p('M60 40 V86', 'none', 'bg', 1.6) + btn(3, 52, 78) + p('M34 150 V176 M86 150 V176', 'none', 'bg', 1.6);
    case 'nehru': return head + legs(false) + arm('dim') + body(176, 4, 'dim') + p('M46 38 Q38 42 40 58 L36 96 L36 132 L84 132 L84 96 L80 58 Q82 42 74 38 Q60 46 46 38 Z', 'line', 'bg', 1.5) + band + front(132) + btn(5, 52, 120) + p('M66 74 h12', 'none', 'bg', 2);
    case 'bandhgala': return head + legs(false) + arm('line') + body(142, 2, 'line') + band + front(142) + btn(5, 52, 116) + p('M66 74 h12 M40 116 h12 M68 116 h12', 'none', 'bg', 2);
    case 'achkan': return head + legs(true) + arm('line') + body(188, 5, 'line') + band + front(188) + btn(7, 52, 130) + p('M34 150 V188 M86 150 V188', 'none', 'bg', 1.6);
    default: return head + legs(true) + arm('line') + body(204, 14, 'line') + band + front(204) + btn(8, 52, 136) + p('M36 96 Q60 102 84 96', 'none', 'dim', 1.6) + p('M88 40 Q98 90 90 170 L82 168 Q88 90 80 40 Z', 'acc', 'bg', 1);
  }
};
