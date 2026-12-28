/* Your 2026 Journey, Version 27 Dec: the scenes that changed after the review of 27 Dec.
   Everything not listed here is the Version 26 Dec scene in scenes.js.
   1. "2026" and "2027" are one solid colour, no picture inside the digits.
   2. Training, life moments and annual leave use the official illustrations, no photographs.
   3. Promotion: no bar behind the number, and a gradient of purple only. */
(() => {
const J = window.J26, { esc, lines, E } = J, { add, $, $$, css, sub, P, M, W } = J.kit;
const old = J.scenes, S = J.scenes27 = Object.create(old);

/* ---------- illustrations: inline SVG, so their parts can move ---------- */
J.ill = {};
J.loadIll = names => Promise.all(names.filter(n => !J.ill[n]).map(n => fetch(J.base + 'ill/' + n + '.svg').then(r => { if (!r.ok) throw 0; return r.text(); }).then(x => J.ill[n] = x)));
const LIFE = { newborn: 'newborn', marriage: 'marriage', education: 'graduation', hajj: 'hajj' };
const anniv = e => 'anniversary-' + (e.gender === 'f' ? 'f' : 'm');
J.illFor = (e, seq) => [...new Set(seq.flatMap(s => ({ 'years.yes': [anniv(e)], 'training.yes': ['training'], 'leave.yes': ['vacation'], 'promotion.yes': ['promotion'], 'life.yes': (s.data.list || []).map(k => LIFE[k]) }[s.ch + '.' + s.v] || [])))];
/* puts one on the page and returns pt(): a point of the artwork (1080 x 1920 units) in scene units */
const ill = (c, n, x, y, w) => { const e = add(c.fg, J.ill[n] || '', 'ill'), sv = e.firstChild, v = sv.getAttribute('viewBox').split(' ').map(Number), k = w / v[2], g = document.createElementNS(sv.namespaceURI, 'g');
  /* the artwork sits in one shifted group, so 0 0 is the same corner for every turn() in every browser */
  g.setAttribute('transform', `translate(${-v[0]} ${-v[1]})`); g.append(...sv.childNodes); sv.append(g); sv.setAttribute('viewBox', `0 0 ${v[2]} ${v[3]}`);
  e.style.cssText = css({ left: x, top: y, width: w, height: v[3] * k }); return { e, h: v[3] * k, k, part: p => $$(e, '.i-' + p), pt: (a, b) => [x + (a - v[0]) * k, y + (b - v[1]) * k] }; };

/* ---------- motion inside the illustrations. All of it hangs off the scene's clock, so holding, pausing and Reduce Motion work as before ---------- */
/* one movement around a point of the artwork. Frames: 'rotate(4deg)' or ['scale(0)', opacity] */
const turn = (c, els, [ox, oy], frames, at, dur, ease = E.soft, fill = 'both') => { els.forEach(e => { e.style.transformBox = 'view-box'; e.style.transformOrigin = '0 0'; });
  return c.tl.to(els, frames.map(f => { const [m, o] = [].concat(f), k = { transform: `translate(${ox}px,${oy}px) ${m || 'rotate(0deg)'} translate(${-ox}px,${-oy}px)` }; if (o != null) k.opacity = o; if (fill === 'none') k.easing = 'ease-in-out'; return k; }), at, dur, ease, fill); };
/* the same movement again and again until the scene ends. It starts and ends at rest */
const STAY = 45000; /* the story waits for a tap, so the illustrations stay alive for a while */
const cyc = (c, els, o, frames, at, period, end) => { const n = Math.max(1, Math.ceil((end + STAY - at) / period)), all = [frames[0]]; for (let i = 0; i < n; i++) all.push(...frames.slice(1)); return turn(c, els, o, all, at, n * period, 'linear', 'none'); };
const rock = (c, els, o, deg, at, period, end) => cyc(c, els, o, ['rotate(0deg)', `rotate(${deg}deg)`, 'rotate(0deg)', `rotate(${-deg}deg)`, 'rotate(0deg)'], at, period, end);
const hop = (c, els, o, up, at, period, end) => cyc(c, els, o, ['translate(0px,0px) scale(1,1)', 'translate(0px,0px) scale(1.03,.95)', `translate(0px,${-up}px) scale(.99,1.03)`, 'translate(0px,0px) scale(1.02,.97)', 'translate(0px,0px) scale(1,1)', 'translate(0px,0px) scale(1,1)', 'translate(0px,0px) scale(1,1)'], at, period, end);
const pop = (c, els, o, at, dur = 900, from = 'scale(0)') => turn(c, els, o, [[from, 0], [from.replace(/scale\([^)]*\)/, 'scale(1.12)'), 1], [from.replace(/\([^)]*\)/g, m => /deg/.test(m) ? '(0deg)' : '(1)'), 1]], at, dur, E.out);
const twinkle = (c, els, o, at, period, end) => cyc(c, els, o, [['scale(1) rotate(0deg)', 1], ['scale(.55) rotate(24deg)', .45], ['scale(1.15) rotate(45deg)', 1], ['scale(1) rotate(0deg)', 1]], at, period, end);

/* flags, clock, confetti and the person at the desk. Points are read from the two drawings */
const PARTY = {
  m: { fig: [505, 555], bag: [625, 566], clock: [705, 355], star: { A: [803, 606], B: [797, 363], C: [188, 417], D: [532, 253] }, l: [[222, 233], [262, 246], [307, 250], [351, 245], [392, 233]], r: [[622, 231], [662, 244], [707, 248], [751, 243], [792, 231]] },
  f: { fig: [540, 584], bag: [649, 595], clock: [729, 384], star: { A: [827, 635], B: [820, 392], C: [212, 446], D: [550, 298] }, l: [[247, 261], [287, 274], [331, 279], [375, 273], [416, 261]], r: [[646, 259], [686, 272], [731, 277], [774, 272], [816, 259]] } };
const party = (c, a, g, at, end) => { const q = PARTY[g], P0 = a.part;
  ['l', 'r'].forEach((s, h) => q[s].forEach((o, i) => { const f = P0(s + (i + 1)), t0 = at + 350 + h * 200 + i * 90; turn(c, f, o, ['scale(1,0)', 'scale(1,1.1)', 'scale(1,1)'], t0, 700); cyc(c, f, o, ['skewX(0deg)', 'skewX(9deg)', 'skewX(0deg)', 'skewX(-9deg)', 'skewX(0deg)'], t0 + 720, 2300, end); }));
  rock(c, P0('fig'), q.fig, g === 'f' ? 2.2 : 1.1, at + 900, 2200, end); rock(c, P0('arm'), [558, 402], 4, at + 900, 1500, end);
  turn(c, P0('clock'), q.clock, ['rotate(0deg)', 'rotate(360deg)'], at + 500, end - at - 900, E.io); hop(c, P0('bag'), q.bag, 13, at + 1700, 2600, end);
  Object.entries(q.star).forEach(([k, o], i) => { pop(c, P0('star' + k), o, at + 700 + i * 160, 800, 'scale(0) rotate(-60deg)'); twinkle(c, P0('star' + k), o, at + 1700 + i * 330, 2400, end); });
  cyc(c, P0('curl'), [0, 0], ['translate(0px,0px)', 'translate(0px,9px)', 'translate(0px,0px)'], at + 900, 2400, end); };

/* the year in one solid colour */
const yearSolid = (c, d, y) => { const b = add(c.fg, d.map((n, i) => `<span class="dg d${i}">${n}</span>`).join(''), 'year solid'); b.dir = 'ltr'; b.style.top = y + 'px'; return b; };

/* 01 ---------- opening */
S['opening.yes'] = { dur: 9000, trans: 'fade', build(c) {
  const { tl, fg, bg, t } = c; bg.style.background = P; const glow = add(bg, '', 'glow'), logo = add(fg, J.LOGO('#fff', ''), 'open-logo'), yr = yearSolid(c, [2, 0, 2, 6], 112);
  add(fg, lines(t.h) + `<p class="p">${esc(t.s)}</p>`, 'open-copy');
  $$(logo, 'path').forEach((p, i) => tl.to(p, [{ transform: 'translateY(16px)', opacity: 0 }, { transform: 'none', opacity: 1 }], 480 + i * 80, 900, E.soft));
  tl.to(logo, [{ opacity: 1 }, { opacity: 0 }], 1750, 260, E.in, 'forwards');
  $$(yr, '.dg').forEach((d, i) => tl.to(d, [{ transform: `translateY(${i < 2 ? -34 : 34}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], 1900 + [0, 130, 130, 260][i], 1500));
  tl.to(yr, [{ transform: 'scale(.955)' }, { transform: 'none' }], 1850, 7200, E.soft); tl.to(glow, [{ opacity: 0 }, { opacity: 1 }], 1800, 3000, E.lin);
  tl.lines(fg, 3000, 130, 1100); sub(c, 4100);
  return { ink: 'light', sq: [{ x: 191, y: 442, w: 48, h: 48 }, { at: 200, dur: 700, x: 105, y: 431.5, w: 9.3, h: 9.3 }, { at: 1750, dur: 900, x: 196, y: 351, w: 38, h: 38 }] };
} };

/* 02 ---------- years: the same nested squares, with the anniversary desk standing on them */
S['years.yes'] = { ...old['years.yes'], build(c) {
  const out = old['years.yes'].build(c), hh = 222, w = hh * 667 / 525, cx = c.mx(234), a = ill(c, anniv(c.emp), cx - w / 2, 540 - hh + 1, w);
  c.tl.to(a.e, [{ opacity: 0, transform: 'translateY(34px)' }, { opacity: 1, transform: 'none' }], 1200, 1200, E.soft); party(c, a, c.emp.gender === 'f' ? 'f' : 'm', 1500, 8500); return { ...out, dur: 8500 };
} };

/* 09 ---------- training: the illustration, and one step for every certificate */
S['training.yes'] = { dur: 8500, trans: 'push', build(c) {
  const { tl, fg, bg, t, d, mx, R } = c, n = d.n, k = J.clamp(n, 1, 5), s = 26; bg.style.background = W;
  add(fg, lines(t.h), 'head t-dark'); tl.lines($(fg, '.head'), 300, 110);
  add(fg, `<b>${n}</b><span>${t.u.filter(Boolean).map(esc).join('<br>')}</span>`, 'tr-n v27'); tl.to($(fg, '.tr-n b'), [{ transform: 'translateY(50%)', opacity: 0 }, { transform: 'none', opacity: 1 }], 700, 1100); tl.fade($(fg, '.tr-n span'), 1300);
  const a = ill(c, 'training', 24, 524, 382); tl.to(a.e, [{ opacity: 0, transform: 'translateY(46px)' }, { opacity: 1, transform: 'none' }], 1000, 1500, E.soft);
  const e = 8500, B = [576, 372]; turn(c, a.part('books'), [0, 0], [['translate(-54px,0px)', 0], ['translate(0px,0px)', 1]], 1250, 1300); turn(c, a.part('hand'), [398, 566], [['rotate(-9deg)', 0], ['rotate(0deg)', 1]], 1600, 1300); rock(c, a.part('hand'), [398, 566], 1.5, 2950, 2800, e);
  a.part('rays').flatMap(g => [...g.children]).forEach((q, i) => { pop(c, [q], B, 2400 + i * 120, 700, 'scale(.8)'); cyc(c, [q], B, [['scale(1)', 1], ['scale(1.07)', 1], ['scale(.97)', .35], ['scale(1)', 1]], 3200 + i * 130, 1600, e); });
  a.part('glass').flatMap(g => [...g.children]).forEach(q => tl.to(q, [{ fill: '#FFFFFF' }, { fill: '#EDDCF9' }, { fill: '#FFFFFF' }, { fill: '#EDDCF9' }, { fill: '#FFFFFF' }, { fill: '#EDDCF9' }, { fill: '#FFFFFF' }, { fill: '#EDDCF9' }], 2500, 5600, 'linear'));
  pop(c, a.part('cap'), [735, 556], 2000); cyc(c, a.part('cap'), [735, 556], ['translate(0px,0px) rotate(0deg)', 'translate(0px,-15px) rotate(-9deg)', 'translate(0px,0px) rotate(3deg)', 'translate(0px,0px) rotate(0deg)', 'translate(0px,0px) rotate(0deg)'], 3200, 2400, e);
  for (let i = 0; i < 4; i++) turn(c, a.part('ln' + i), [465, 0], ['scale(0,1)', 'scale(1,1)'], 2000 + i * 160, 600);
  turn(c, a.part('scroll'), [720, 717], [['translate(60px,0px) rotate(7deg)', 0], ['translate(0px,0px) rotate(0deg)', 1]], 1700, 1300); rock(c, a.part('scroll'), [720, 717], .9, 3100, 2600, e); cyc(c, a.part('seal'), [731, 664], ['scale(1)', 'scale(1.13)', 'scale(1)', 'scale(1)'], 3300, 1700, e);
  add(fg, `<p class="p">${esc(t.s)}</p>`, 'tr-p v27'); sub(c, 2300);
  const y0 = 440, at = i => ({ x: mx(402 - (k - i) * s, s), y: y0 - (i + 1) * s, w: s, h: s });
  for (let i = 0; i < k - 1; i++) { const e = add(fg, '', 'tr-s'), q = at(i); e.style.cssText = css({ left: q.x, top: q.y, width: s, height: s }); tl.to(e, [{ opacity: 0 }, { opacity: 1 }], 1250 + i * 380, 200, E.lin); }
  return { ink: 'dark', sq: [{ ...at(0), y: 932 }, ...Array.from({ length: k }, (_, i) => ({ at: 700 + i * 380, dur: i ? 380 : 560, ...at(i) }))] };
} };

/* 10 ---------- annual leave: the square travels down and becomes the sun */
S['leave.yes'] = { dur: 8500, trans: 'fade', build(c) {
  const { tl, fg, bg, t, d, mx, R } = c; bg.style.background = '#EDDCF9'; const w = R ? 326 : 342;
  add(fg, `<b>${d.n}</b><span>${esc(t.u)}</span>`, 'lv v27'); tl.to($(fg, '.lv b'), [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }], 500, 2000, E.soft); tl.fade($(fg, '.lv span'), 1400, 1200);
  const a = ill(c, 'vacation', (430 - w) / 2, R ? 352 : 364, w), [sx, sy] = a.pt(328, 706); tl.to(a.e, [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }], 900, 1700, E.soft);
  const e = 8800; turn(c, a.part('sun'), [329, 703], ['scale(.3)', 'scale(1.1)', 'scale(1)'], 3250, 1300); cyc(c, a.part('sun'), [329, 703], ['scale(1)', 'scale(1.07)', 'scale(1)'], 4600, 2200, e); tl.to(a.part('sun'), [{ opacity: 0 }, { opacity: 1 }], 3250, 120, E.lin);
  turn(c, a.part('plane'), [449, 494], [['translate(300px,96px) rotate(5deg)', 0], ['translate(150px,40px) rotate(3deg)', 1], ['translate(0px,0px) rotate(0deg)', 1]], 1300, 2600, E.soft); cyc(c, a.part('plane'), [449, 494], ['translate(0px,0px) rotate(0deg)', 'translate(-16px,-12px) rotate(2deg)', 'translate(-20px,5px) rotate(-1.5deg)', 'translate(0px,0px) rotate(0deg)'], 3950, 3000, e);
  turn(c, a.part('palmA'), [783, 752], ['scale(1,.6)', 'scale(1,1)'], 1000, 1300); turn(c, a.part('palmB'), [676, 682], ['scale(1,.6)', 'scale(1,1)'], 1150, 1300); rock(c, a.part('palmA'), [783, 752], 2.6, 2400, 2800, e); rock(c, a.part('palmB'), [676, 682], -3.2, 2500, 2400, e);
  for (let i = 0; i < 10; i++) cyc(c, a.part('glint' + i), [0, 0], [['translate(0px,0px)', 1], [`translate(${i % 2 ? 12 : -12}px,0px)`, .35], ['translate(0px,0px)', 1]], 1200 + i * 130, 1900 + i % 3 * 300, e);
  turn(c, a.part('bag'), [621, 891], [['translate(0px,-90px)', 0], ['translate(0px,0px) scale(1.03,.95)', 1], ['translate(0px,0px) scale(1,1)', 1]], 1100, 1000, E.soft); hop(c, a.part('bag'), [621, 891], 16, 3000, 2700, e);
  add(fg, lines(t.h) + `<p class="p">${esc(t.s)}</p>`, 'foot t-dark'); tl.lines($(fg, '.foot'), 1900, 160, 1400); tl.fade($(fg, '.foot .p'), 2800, 1200);
  return { ink: 'dark', sq: [{ x: mx(372, 30), y: 250, w: 30, h: 30 }, { at: 700, dur: 2700, x: sx - 8, y: sy - 16, w: 16, h: 16, ease: E.io }, { at: 3300, dur: 220, o: 0, ease: E.lin }] };
} };

/* 12 ---------- accompany: same scene, on lilac alone */
S['accompany.yes'] = { ...old['accompany.yes'], build(c) { const o = old['accompany.yes'].build(c); c.bg.classList.add('v27'); return o; } };

/* 13 ---------- life moments: one story for each moment, each with its own illustration */
const LE = 9000, LM = {
  newborn: { bg: W, w: 392, y: 336, go(c, a) {
    [['back', [405, 870], 3.2, 2900], ['coral', [292, 840], -4.2, 2600], ['front', [350, 760], 3.4, 2300]].forEach(([p, o, d, T], i) => { turn(c, a.part(p), o, [['translate(0px,210px)', 0], ['translate(0px,0px)', 1]], 900 + i * 170, 1700); rock(c, a.part(p), o, d, 2650 + i * 170, T, LE); });
    rock(c, a.part('crib'), [500, 903], 2, 1900, 2400, LE); rock(c, a.part('bottle'), [831, 895], -2.6, 2100, 2000, LE); } },
  marriage: { bg: P, w: 382, y: 330, go(c, a) {
    turn(c, a.part('lid'), [470, 696], ['scale(1,.03)', 'scale(1,1.05)', 'scale(1,1)'], 1200, 1300); turn(c, a.part('ring'), [465, 696], [['translate(0px,40px) scale(.3)', 0], ['translate(0px,-8px) scale(1.05)', 1], ['translate(0px,0px) scale(1)', 1]], 1900, 1200);
    cyc(c, a.part('gem'), [465, 596], ['scale(1) rotate(0deg)', 'scale(1.16) rotate(-5deg)', 'scale(1.1) rotate(5deg)', 'scale(1) rotate(0deg)', 'scale(1) rotate(0deg)'], 3200, 2000, LE);
    [['sparkA', [272, 481]], ['sparkB', [266, 390]], ['sparkC', [314, 412]]].forEach(([p, o], i) => { pop(c, a.part(p), o, 2300 + i * 180, 800, 'scale(0) rotate(-60deg)'); twinkle(c, a.part(p), o, 3200 + i * 260, 1900, LE); }); hop(c, a.part('gifts'), [735, 829], 16, 2300, 2500, LE); } },
  education: { bg: P, w: 430, y: 372, go(c, a) {
    pop(c, a.part('note'), [441, 623], 2000); cyc(c, a.part('note'), [441, 623], ['translate(0px,0px) rotate(0deg)', 'translate(0px,-9px) rotate(-3deg)', 'translate(0px,0px) rotate(0deg)'], 3000, 2000, LE);
    const toss = (p, o, d, at) => cyc(c, a.part(p), o, ['translate(0px,0px) rotate(0deg)', `translate(0px,-17px) rotate(${d}deg)`, 'translate(0px,0px) rotate(0deg)', 'translate(0px,0px) rotate(0deg)', 'translate(0px,0px) rotate(0deg)'], at, 2600, LE);
    toss('capM', [787, 575], -9, 2100); toss('capF', [303, 610], 8, 3200); rock(c, a.part('tasM'), [730, 536], 13, 2000, 1300, LE); rock(c, a.part('tasF'), [374, 575], -13, 2200, 1300, LE); } },
  hajj: { bg: W, w: 386, y: 352, go(c, a) { /* calm on purpose: only the sky moves */
    for (let i = 1; i < 8; i++) c.tl.to(a.part('t' + i), [{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], 800 + i * 170, 1100, E.soft);
    for (let i = 0; i < 12; i++) a.part('tw' + i).forEach(q => c.tl.to(q, [{ opacity: 1 }, { opacity: .15 }, { opacity: 1 }, { opacity: .15 }, { opacity: 1 }, { opacity: .15 }, { opacity: 1 }], 1900 + i * 210, 6000, 'ease-in-out', 'none'));
    [['clL', -9], ['clR', 9]].forEach(([p, d]) => cyc(c, a.part(p), [0, 0], ['translate(0px,0px)', `translate(${d}px,0px)`, 'translate(0px,0px)'], 2300, 3300, LE)); } }
};
S['life.yes'] = { dur: 9000, trans: 'push', build(c) {
  const { tl, fg, bg, t, d, mx, L } = c, k = d.list[0], m = LM[k], dark = m.bg === P; bg.style.background = m.bg;
  add(fg, lines(t.h), 'head ' + (dark ? 't-light' : 't-dark')); tl.lines($(fg, '.head'), 300, 120, 1100);
  const a = ill(c, LIFE[k], (430 - m.w) / 2, m.y, m.w); k !== 'hajj' && tl.to(a.e, [{ opacity: 0, transform: 'translateY(44px)' }, { opacity: 1, transform: 'none' }], 700, 1500, E.soft); m.go(c, a);
  add(fg, `<li>${esc(J.copy.life[k][L])}</li><p class="p">${esc(t.s)}</p>`, 'lf-t k1' + (dark ? ' lt' : '')); tl.fade($(fg, '.lf-t li'), 1700, 900); sub(c, 2400);
  const q = 24, y = $(fg, '.lf-t').offsetTop - q - 16; return { ink: dark ? 'light' : 'dark', sq: [{ x: mx(28, 60), y: y - 40, w: 60, h: 60 }, { at: 500, dur: 1500, x: mx(28, q), y, w: q, h: q }], say: [...t.h, J.copy.life[k][L], t.s].join('. ') };
} };

/* 16 ---------- promotion: the square becomes the star in the hand, then the new grade rises. Purple only, nothing behind the number */
S['promotion.yes'] = { dur: 12500, trans: 'fade', build(c) {
  const { tl, fg, bg, t, d, mx } = c, B = 5000; bg.style.background = P; const lt = add(bg, '', 'pr-l v27');
  add(fg, lines(t.a), 'pr-a v27'); tl.stag($$(fg, '.pr-a .li'), [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], 300, 1200, 250);
  const a = ill(c, 'promotion', 48, 360, 334), [sx, sy] = a.pt(545, 566); tl.to(a.e, [{ opacity: 0, transform: 'translateY(60px)' }, { opacity: 1, transform: 'none' }], 500, 1500, E.soft);
  const O = [545, 566], H = [449, 905]; turn(c, a.part('star'), O, ['scale(0) rotate(-70deg)', 'scale(1.12) rotate(6deg)', 'scale(1) rotate(0deg)'], 1650, 1300); cyc(c, a.part('star'), O, ['scale(1) rotate(0deg)', 'scale(1.09) rotate(9deg)', 'scale(1.02) rotate(-7deg)', 'scale(1) rotate(0deg)'], 2950, 1500, B);
  rock(c, a.part('hand'), H, 2.4, 1700, 1900, B); turn(c, a.part('tile'), [671.5, 493.5], ['rotate(0deg)', 'rotate(180deg)'], 900, 4400, E.io); for (let i = 0; i < 8; i++) cyc(c, a.part('dot' + i), [0, 0], ['translate(0px,0px)', 'translate(0px,-15px)', 'translate(0px,0px)', 'translate(0px,0px)'], 1300 + i * 110, 1500, B);
  tl.to([$(fg, '.pr-a'), $(a.e, 'svg')], [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-40px)' }], B - 100, 500, E.in, 'forwards');
  tl.to(lt, [{ opacity: 0, transform: 'translateY(30%)' }, { opacity: 1, transform: 'none' }], B, 1900, E.soft);
  const nb = add(fg, Array.from({ length: 5 }, (_, i) => `<b class="${i ? 'o' : ''}">${d.grade}</b>`).join(''), 'pr-n'); nb.dir = 'ltr'; $$(nb, 'b').forEach((b, i) => { b.style.top = i * 74 + 'px'; const o = i ? .62 - i * .12 : 1; b.style.opacity = o; tl.to(b, [{ transform: `translateY(${620 - i * 60}px)`, opacity: 0 }, { transform: 'none', opacity: o }], B + 150 + i * 90, 1700); });
  tl.fade(add(fg, esc(t.g), 'pr-g v27'), B + 1300); add(fg, lines(t.h), 'pr-h'); tl.lines($(fg, '.pr-h'), B + 1500, 130, 1100);
  return { ink: 'light', sq: [{ x: mx(64, 40), y: 760, w: 40, h: 40, o: 0 }, { at: 200, dur: 500, o: 1 }, { at: 800, dur: 1000, x: sx - 18, y: sy - 18, w: 36, h: 36 }, { at: 1800, dur: 250, o: 0, ease: E.lin }, { at: B + 1000, dur: 1, x: mx(28, 16), y: 175, w: 16, h: 16 }, { at: B + 1300, dur: 500, o: 1, ease: E.lin }], say: [...t.a, t.g, d.grade, ...t.h].join(' ') };
} };

/* 18 ---------- closing: the last digit turns over from 6 to 7 and the year goes from white to #A54EE1 (user, 27 Dec) */
S['closing.yes'] = { dur: 9500, trans: 'fade', build(c) {
  const { tl, fg, bg, t, L } = c; bg.style.background = P; const dawn = add(bg, '', 'dawn v27'); tl.to(dawn, [{ opacity: 0 }, { opacity: 1 }], 1500, 3000, E.soft);
  const yr = yearSolid(c, [2, 0, 2, 6], 112), nw = yearSolid(c, [2, 0, 2, 7], 112); yr.classList.add('end'); nw.classList.add('end'); const o = $$(yr, '.dg'), k = $$(nw, '.dg'); [0, 1, 2].forEach(i => k[i].style.visibility = 'hidden');
  /* as the 6 turns over to 7, the whole year turns moon light */
  k[3].style.color = M; o.forEach((d, i) => tl.to(d, [{ color: W }, { color: M }], 1350 + i * 140, 950, E.soft));
  tl.to(o[3], [{ clipPath: 'inset(0 0 0 0)', transform: 'none' }, { clipPath: 'inset(0 0 100% 0)', transform: 'translateY(-22%)' }], 1300, 1000, E.io); tl.to(k[3], [{ clipPath: 'inset(100% 0 0 0)', transform: 'translateY(22%)' }, { clipPath: 'inset(0 0 0 0)', transform: 'none' }], 1400, 1100, E.io);
  add(fg, lines(t.h) + `<p class="p">${esc(t.s)}</p><p class="y">${esc(t.y)}</p>`, 'end-c'); tl.lines($(fg, '.end-c'), 2500, 130, 1100); sub(c, 3300); tl.fade($(fg, '.y'), 3700);
  const U = J.copy.ui; add(fg, `<button data-a="replay" class="b1">${U.replay[L]}</button><button data-a="done" class="b2">${U.done[L]}</button>`, 'end-b'); tl.fade($(fg, '.end-b'), 4300); tl.fade(add(fg, J.LOGO('#fff', ''), 'end-l'), 4300, 700, 0);
  return { ink: 'light', stay: true, sq: [{ x: 196, y: 292, w: 30, h: 30 }, { at: 1300, dur: 1100, x: 366, y: 292 }, { at: 3900, dur: 1100, x: 155, y: 842, w: 5.07, h: 5.07 }], say: [...t.h, t.s, t.y].join(' ') };
} };

/* the app picks the version before it opens the story */
const seq0 = J.sequence;
J.use = v27 => { J.scenes = v27 ? S : old; J.sequence = v27 ? seq27 : seq0; };
/* Hajj has an illustration now but still no HR source system: it only shows when a record lists it */
const seq27 = (e, p) => { const L0 = Object.keys(LIFE), r = seq0({ ...e, life: (e.life || []).map(k => k === 'hajj' ? 'marriage' : k) }, p), ls = (e.life || []).filter(k => L0.includes(k));
  return { ...r, seq: r.seq.flatMap(s => s.ch === 'life' && s.v === 'yes' ? ls.map(k => ({ ...s, data: { list: [k] } })) : [s]) }; };
/* shared with persona2.js */
J.k27 = { ill, party, turn, rock, cyc, pop, anniv };
})();
