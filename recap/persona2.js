/* Your 2026 Journey, Persona 2 (28 Dec): the "not applicable" stories for a new joiner, from the 7 approved designs.
   Opening, closing and every other story are untouched: they still come from scenes.js and scenes27.js.
   New or changed: years.no, goals.no, requests.no, services (fewer than 3), training.no, leave.none, leave.used, benefits.no.
   Rules (from the design notes): goals.no only for new joiners, others skip the screen. No services used: skip the screen. */
(() => {
const J = window.J26, { esc, lines, E } = J, { add, $, $$, css, sub, hex, P, M, W, C, bridge, roll } = J.kit;
const S = J.scenes; /* scenes27 inherits from this object, so the new stories play in Version 27 too */
const ar = (n, one, two, few, many) => { const r = n % 100; return n === 1 ? one : n === 2 ? two : r >= 3 && r <= 10 ? few : many; };
const en = (n, one, many) => (n === 1 ? one : many);
const pic = n => J.base + 'img/' + n + '.jpg';

/* ---------- the second persona (sample data, fictional) ---------- */
/* everything is Persona 1's record; only the 7 stories in the designs change */
const F = J.employees.find(e => e.id === 'faisal');
J.employees.push({ ...F, id: 'sara', label: 'New joiner, first months',
  join: '2026-07-20', goals: 0, requests: 0, services: [['trip', 14], ['leave', 9]], certs: 0, leave: 21, leaveTaken: 0, benefits: [] });

/* full months of service, for the new joiner version */
J.months = (e, p = J.policy) => { const a = new Date(e.join + 'T00:00:00'), b = new Date(p.asOf + 'T00:00:00'); let m = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth(); if (b.getDate() < a.getDate()) m--; return Math.max(1, m); };

/* ---------- copy ---------- */
const T = (k, L, d) => { const A = L === 'ar', n = d.n; return ({
  'years.no': A ? { h: ['أهلًا بك في', 'عائلة قنوات.'], s: 'فصلك الأول معنا. والقادم أحلى.', u: ar(n, 'شهر', 'شهران', 'أشهر', 'شهرًا') }
    : { h: ['Welcome to the', 'channels family.'], s: 'Your first chapter with us. The best is yet to come.', u: en(n, 'month', 'months') },
  'goals.no': A ? { h: ['وجهتك', 'تبدأ من هنا.'], k: 'أهدافك الأولى', s: '2027 فرصتك تحدد أهداف تهمّك.' }
    : { h: ['Your direction', 'starts here.'], k: 'Your first goals', s: '2027 is your chance to set goals that matter to you.' },
  'requests.no': A ? { h: ['جسور معك', 'متى ما', 'احتجته.'], k: 'دايم على بُعد ضغطة', s: 'ما رفعت أي طلب هالسنة. ومتى ما احتجتنا، حنا هنا.' }
    : { h: ['jusur is here', 'whenever you', 'need it.'], k: 'Always one tap away', s: 'No requests this year. Whenever you need us, we’re here.' },
  'training.no': A ? { h: ['خطوتك الجاية', 'بانتظارك.'], k: 'أكاديمية قنوات', a: 'فيها دورات جاهزة لك', s: 'ابدأ بدورة وحدة في 2027.' }
    : { h: ['Your next step is', 'waiting.'], k: 'channels Academy', a: 'has courses ready for you', s: 'Start with one course in 2027.' },
  'leave.none': A ? { h: ['تستاهل', 'إجازة.'], u: ar(n, 'يوم بانتظارك', 'يومان بانتظارك', 'أيام بانتظارك', 'يومًا بانتظارك'), s: 'ما أخذت إجازتك السنوية هالسنة. خذ وقتك لنفسك في 2027.' }
    : { h: ['You’ve earned a', 'break.'], u: 'days waiting', s: 'You didn’t take annual leave this year. Take time for yourself in 2027.' },
  'leave.used': A ? { h: ['رصيدك خلص،', 'وراحتك كملت.'], u: ar(n, 'يوم استمتعت فيه', 'يومان استمتعت فيهما', 'أيام استمتعت فيها', 'يومًا استمتعت فيه'), s: 'استخدمت كامل رصيد إجازتك السنوية هالسنة. وازنت بين الشغل ونفسك، وهذا بالضبط اللي نبيه. ورصيد 2027 يبدأ من جديد.' }
    : { h: ['Balance used,', 'rest well taken.'], u: 'days enjoyed', s: 'You used your full annual leave this year. You balanced work and yourself, exactly as we hoped. Your 2027 balance starts fresh.' },
  'benefits.no': A ? { h: ['حنا', 'سندك.'], k: 'تستاهل تشوفها', s: 'اكتشفها في جسور وشوف وش يناسبك.' }
    : { h: ['We’ve got your', 'back.'], k: 'Worth checking out', s: 'Explore them in jusur and see what fits you.' }
})[k]; };
J.copy.life.hajj = J.copy.life.hajj || { en: 'You performed Hajj', ar: 'أديت فريضة الحج' };
const text0 = J.text; J.text = (ch, v, L, d, e) => T(ch + '.' + v, L, d || {}) || text0(ch, v, L, d, e);

/* ---------- 02 years, less than one year: one square, the months inside it ---------- */
S['years.no'] = { dur: 7500, trans: 'window', build(c) {
  const { tl, fg, bg, t, d, mx, R } = c, n = d.n, s = 392, y0 = 932; bg.style.background = '#FFFFFF';
  const core = add(bg, '', 'core'), f = add(core, '<em>2026</em>', 'yf'); f.style.cssText = css({ width: s + 400, height: s + 400, top: y0 - s, [R ? 'right' : 'left']: 430 - s, background: P, color: '#fff', 'transform-origin': (R ? 'calc(100% - ' + s + 'px)' : s + 'px') + ' ' + s + 'px' });
  tl.to(f, [{ transform: 'scale(0)' }, { transform: 'none' }], 450, 1100);
  const num = add(fg, `<b>${n}</b><span class="u">${esc(t.u)}</span>`, 'years-n'); num.style[R ? 'left' : 'right'] = '0'; num.style.width = '330px'; const b = $(num, 'b'); b.style.fontSize = '250px';
  tl.fn(450, 1300, p => b.textContent = Math.max(1, Math.round(n * p)), E.soft); tl.to(b, [{ transform: 'translateY(60%)', opacity: 0 }, { transform: 'none', opacity: 1 }], 450, 1300); tl.fade($(num, '.u'), 1700);
  add(fg, lines(t.h) + `<p class="p">${esc(t.s)}</p>`, 'head t-dark'); tl.lines(fg, 1100, 110); sub(c, 1900);
  const o = { x: mx(430 - s - 48, 48), y: y0 - s - 48, w: 48, h: 48 };
  return { ink: 'dark', sq: [{ ...o, x: mx(382, 48), y: 892 }, { at: 450, dur: 1500, ...o }], say: [...t.h, t.s, n, t.u].join(' ') };
} };

/* ---------- 03 goals, new joiner: the square waits above the 7 of 2027 ---------- */
S['goals.no'] = { dur: 7500, build(c) {
  const { tl, fg, bg, t } = c; bg.style.background = C;
  const yr = add(fg, [2, 0, 2, 7].map(x => `<b>${x}</b>`).join(''), 'g27'); yr.dir = 'ltr'; yr.style.cssText = css({ left: 22, top: 500, 'font-size': 168, 'line-height': '.74', 'font-weight': 800, 'letter-spacing': '-.045em', color: '#fff', 'white-space': 'nowrap', 'font-kerning': 'none' });
  const bs = $$(yr, 'b'); bs.forEach(x => x.style.display = 'inline-block');
  bs.forEach((x, i) => tl.to(x, [{ transform: 'translateY(45%)', opacity: 0 }, { transform: 'none', opacity: 1 }], 700 + i * 200, 800));
  add(fg, lines(t.h), 'head t-light'); tl.lines(fg, 350, 110);
  add(fg, `<b>${esc(t.k)}</b><p class="p">${esc(t.s)}</p>`, 'gl-f'); $(fg, '.gl-f').style.top = '772px'; tl.fade($(fg, '.gl-f b'), 2100); sub(c, 2300);
  const s7 = bs[3], q = 34, hop = bs.map((x, i) => ({ at: 640 + i * 200, dur: i ? 200 : 500, x: 22 + x.offsetLeft + x.offsetWidth * (i === 3 ? .42 : .5) - q / 2, y: 500 - q - 26, w: q, h: q, ease: E.soft }));
  return { ink: 'light', sq: [{ x: 28, y: 640, w: 10, h: 10, c: W }, ...hop], say: [...t.h, '2027', t.k, t.s].join(' ') };
} };

/* ---------- 07 requests, none: the same bridge, nothing counted ---------- */
S['requests.no'] = { dur: 7500, build(c) {
  const { tl, fg, bg, t } = c; bg.classList.add('g-violet'); const q = bridge(c, 26);
  add(fg, lines(t.h), 'head t-light'); tl.lines($(fg, '.head'), 500, 110);
  add(fg, `<strong>${esc(t.k)}</strong><p class="p">${esc(t.s)}</p>`, 'br-p rq0'); tl.fade($(fg, '.rq0 strong'), 2000); sub(c, 2300);
  return { ink: 'light', sq: [{ x: q.x, y: 680, w: 26, h: 26 }, { at: 500, dur: 1500, ...q, ease: E.glide }] };
} };

/* ---------- Version 27 look: the same illustrations Persona 1 sees (no photographs) ---------- */
const S7 = J.scenes27, { ill, party, turn, rock, cyc, pop, anniv } = J.k27;

/* 02 years, less than one year: the anniversary desk on the one square, exactly as Persona 1 */
S7['years.no'] = { ...S['years.no'], build(c) {
  const out = S['years.no'].build(c), hh = 222, w = hh * 667 / 525, cx = c.mx(234), a = ill(c, anniv(c.emp), cx - w / 2, 540 - hh + 1, w);
  c.tl.to(a.e, [{ opacity: 0, transform: 'translateY(34px)' }, { opacity: 1, transform: 'none' }], 1200, 1200, E.soft); party(c, a, c.emp.gender === 'f' ? 'f' : 'm', 1500, 8500); return { ...out, dur: 8500 };
} };

/* 09 training, none: the arrow and the academy where the number was, the same training illustration below */
S7['training.no'] = { dur: 8500, trans: 'push', build(c) {
  const { tl, fg, bg, t, mx, R } = c, s = 26; bg.style.background = W;
  add(fg, lines(t.h), 'head t-dark'); tl.lines($(fg, '.head'), 300, 110);
  const ar0 = add(fg, `<svg viewBox="0 0 182 112" aria-hidden="true"><path d="M0 46H140L102 10 117 -4 176 56 117 116 102 102 140 66H0Z" fill="#4F008C"/></svg>`, 'tn2-a'); if (R) ar0.style.transform = 'scaleX(-1)';
  tl.to($(ar0, 'svg'), [{ transform: `translateX(${R ? 60 : -60}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], 700, 1100, E.out);
  add(fg, `<b>${esc(t.k)}</b><span>${esc(t.a)}</span>`, 'tn2-k'); tl.fade($(fg, '.tn2-k b'), 1300); tl.fade($(fg, '.tn2-k span'), 1450);
  const a = ill(c, 'training', 24, 524, 382); tl.to(a.e, [{ opacity: 0, transform: 'translateY(46px)' }, { opacity: 1, transform: 'none' }], 1000, 1500, E.soft);
  const e = 8500, B = [576, 372]; turn(c, a.part('books'), [0, 0], [['translate(-54px,0px)', 0], ['translate(0px,0px)', 1]], 1250, 1300); turn(c, a.part('hand'), [398, 566], [['rotate(-9deg)', 0], ['rotate(0deg)', 1]], 1600, 1300); rock(c, a.part('hand'), [398, 566], 1.5, 2950, 2800, e);
  a.part('rays').flatMap(g => [...g.children]).forEach((q, i) => { pop(c, [q], B, 2400 + i * 120, 700, 'scale(.8)'); cyc(c, [q], B, [['scale(1)', 1], ['scale(1.07)', 1], ['scale(.97)', .35], ['scale(1)', 1]], 3200 + i * 130, 1600, e); });
  pop(c, a.part('cap'), [735, 556], 2000); for (let i = 0; i < 4; i++) turn(c, a.part('ln' + i), [465, 0], ['scale(0,1)', 'scale(1,1)'], 2000 + i * 160, 600);
  turn(c, a.part('scroll'), [720, 717], [['translate(60px,0px) rotate(7deg)', 0], ['translate(0px,0px) rotate(0deg)', 1]], 1700, 1300); rock(c, a.part('scroll'), [720, 717], .9, 3100, 2600, e);
  add(fg, `<p class="p">${esc(t.s)}</p>`, 'tr-p v27'); sub(c, 2300);
  const q = { x: mx(402 - s, s), y: 440 - s, w: s, h: s };
  return { ink: 'dark', sq: [{ ...q, y: 932 }, { at: 700, dur: 560, ...q }], say: [...t.h, t.k, t.a, t.s].join(' ') };
} };

/* 10 annual leave, none taken or all used: Persona 1's leave story (illustration, the square becomes the sun), with 21 and its own words */
S7['leave.none'] = S7['leave.yes']; S7['leave.used'] = S7['leave.yes'];
/* these stories need the same illustrations loaded first */
const ill0 = J.illFor; J.illFor = (e, seq) => [...new Set([...ill0(e, seq), ...seq.flatMap(s => ({ 'years.no': [anniv(e)], 'training.no': ['training'], 'leave.none': ['vacation'], 'leave.used': ['vacation'] }[s.ch + '.' + s.v] || []))])];

/* ---------- 13 benefits, none used: three worth checking out, the square on the first ---------- */
S['benefits.no'] = { dur: 7500, trans: 'cols', build(c) {
  const { tl, fg, bg, t, mx, L, R } = c; bg.classList.add('g-deep'); const beam = add(bg, '', 'beam'); if (R) beam.style.scale = '-1 1'; tl.to(beam, [{ opacity: 0 }, { opacity: 1 }], 200, 2200, E.soft);
  add(fg, lines(t.h), 'head t-light'); tl.lines($(fg, '.head'), 300, 110);
  add(fg, esc(t.k), 'bn0-k'); tl.fade($(fg, '.bn0-k'), 1000);
  const ul = add(fg, ['NPL', 'AH', 'HL'].map((b, i) => `<li class="${i ? 'dim' : ''}"><span class="ln"><span class="li">${esc(J.pick(J.copy.benefit[b], L))}</span></span></li>`).join(''), 'bn bn0'), ls = $$(ul, 'li'), q = 22;
  ls.forEach((l, i) => tl.to($(l, '.li'), [{ transform: 'translateY(115%)' }, { transform: 'none' }], 1300 + i * 260, 1000));
  add(fg, `<p class="p">${esc(t.s)}</p>`, 'bn-p'); sub(c, 2600);
  const at = { x: mx(28, q), y: ul.offsetTop + ls[0].offsetTop + parseFloat(getComputedStyle(ls[0]).fontSize) * .56 - q / 2 + 2 };
  return { ink: 'light', sq: [{ ...at, w: q, h: q, y: at.y - 60, o: 0 }, { at: 1200, dur: 520, ...at, o: 1 }], say: [...t.h, t.k, ...['NPL', 'AH', 'HL'].map(b => J.pick(J.copy.benefit[b], L)), t.s].join('. ') };
} };

/* ---------- the rules for the new versions ---------- */
const wrap = seq => (e, p) => { const r = seq(e, p), y = J.years(e, p || J.policy), out = [];
  r.seq.forEach(s => {
    const k = s.ch + '.' + s.v;
    if (k === 'years.no') out.push({ ...s, data: { n: J.months(e, p || J.policy) }, why: 'Less than one full year: months in the first chapter' });
    else if (k === 'goals.no') { if (y < 1) out.push({ ...s, why: 'New joiner with no goals: the 2027 version' }); else r.held.push({ ch: 'goals', why: 'Skipped: no goals, not a new joiner' }); }
    else if (k === 'services.no') r.held.push({ ch: 'services', why: 'Skipped: no services used' });
    else if (k === 'leave.used') out.push({ ...s, data: { n: e.leaveBalance || 21 }, why: 'Full balance used: days enjoyed' });
    else out.push(s);
    /* no annual leave taken: the full balance is still waiting */
    if (k === 'training.no' || k === 'training.yes') if (e.leaveTaken === 0 && !r.seq.some(x => x.ch === 'leave')) { r.held = r.held.filter(h => h.ch !== 'leave'); out.push({ ch: 'leave', v: 'none', data: { n: e.leave }, why: 'No annual leave taken in 2026' }); }
  });
  return { ...r, seq: out }; };
const use0 = J.use; J.use = v => { use0(v); J.sequence = wrap(J.sequence); }; J.sequence = wrap(J.sequence);
})();
