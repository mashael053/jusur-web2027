/* Your 2026 Journey, CEO (28 Dec): 14 stories from "CEO 2026 Journey - all screens".
   Same engine, type, square and motion as the employee stories. Opening, years and closing are the employee scenes with the CEO's words.
   Numbers shown as 00 are placeholders in the approved screens and stay 00 until HR sends the real values. */
(() => {
const J = window.J26, { esc, lines, E } = J, { add, $, $$, css, sub, P, M, W, C, roll } = J.kit;
const S7 = J.scenes27, L2 = '#E4D4F2', CO = '#FF375E';

J.employees.push({ id: 'ceo', ceo: true, label: 'CEO', name: { en: 'Abu Nawaf', ar: 'أبو نواف' }, gender: 'm', join: '2021-01-01', life: [] });

/* ---------- words, English and Arabic, as in the approved screens ---------- */
const T = {
  'opening.ceo': [e => ({ h: [`Hala ${e.name.en}!`], s: 'Happy new year in advance. Let’s look back at your 2026: your own journey, and the journey of the channels family you lead.' }), e => ({ h: [`هلا ${e.name.ar}!`], s: 'نبارك لك بالسنة الجديدة مقدمًا، وتعال نستعرض تفاصيل رحلتك في 2026: رحلتك أنت، ورحلة عائلة قنوات اللي تقودها.' })],
  'leave.ceo': [{ h: ['Time for you.'], u: 'days left', s: 'You still have days left to make new memories.' }, { h: ['وقت لك.'], u: 'يومًا متبقية', s: 'وترى باقي لك أيام تصنع فيها ذكريات جديدة.' }],
  'tasks.ceo': [{ h: ['Your journey', 'with jusur.'], u: 'tasks closed', s: 'completed on jusur this year.' }, { h: ['رحلتك مع جسور.'], u: 'مهمة', s: 'أنجزتها على جسور هذا العام.' }],
  'requests.ceo': [{ h: ['Whenever you', 'needed something,', 'we were there.'], u: 'requests', s: 'Raised through jusur, with us beside you every step of the way.' }, { h: ['وكل ما احتجت شي،', 'كنا معك.'], u: 'طلبًا', s: 'رفعتها عبر جسور، وكنا معك في كل خطوة.' }],
  'services.ceo': [{ h: ['Your go-to', 'services.'], s: 'We hope jusur had all you needed.', x: n => n === 1 ? 'time' : 'times' }, { h: ['خدمتك الأكثر', 'استخدامًا.'], s: 'نتمنى إننا وفقنا في توفير اللي تحتاجه.', x: n => n === 1 ? 'مرة' : n === 2 ? 'مرتان' : n <= 10 ? 'مرات' : 'مرة' }],
  'benefits.ceo': [{ h: ['Our care for you', 'goes further.'], u: 'benefits used', s: 'Designed with you in mind. It’s the least we can do.' }, { h: ['اهتمامنا فيك يمتد', 'لأبعد مدى.'], u: 'مزايا استفدت منها', s: 'صُممت عشانك، وهذا أقل ما نقدمه.' }],
  'years.ceo': [{ h: ['Leading channels', 'since 2021.'], s: 'Years full of experience, and every one of them has its own story.', u: 'years' }, { h: ['في قيادة قنوات', 'منذ 2021.'], s: 'سنوات مليانة تجارب وخبرات، وكل سنة منها لها حكاية.', u: 'سنوات' }],
  'turn.yes': [{ w: 'The team', p: ['And your story isn’t complete', 'without your team.'], s: ['A quick look at the', 'channels family in 2026.'], k: '' }, { w: 'الفريق', p: ['وحكايتك ما تكتمل', 'إلا مع فريقك.'], s: ['وهذي لمحة سريعة عن', 'عائلة قنوات في 2026.'], k: '' }],
  'c03.yes': [{ h: ['The family grew.'], k: '205 new faces', s: 'joined the channels family in 2026.' }, { h: ['العائلة كبرت.'], k: '205 وجهًا جديدًا', s: 'انضموا إلى عائلة قنوات في 2026.' }],
  'c04.yes': [{ h: ['Onwards and', 'upwards.'], u: 'promotions this year', s: '' }, { h: ['ومنها للأعلى.'], u: 'ترقية هذا العام', s: '' }],
  'c05.yes': [{ h: ['Learning had its', 'share of 2026.'], u: ['trainings completed', 'this year'], s: '' }, { h: ['وكان للتعلّم نصيب', 'من 2026.'], u: ['برنامجًا تدريبيًا', 'هذا العام'], s: '' }],
  'c06.yes': [{ h: ['Voices from your', 'team.'], q: ['“You set the direction for all of us.”', '“Every review made us sharper.”', '“The door was always open.”', '“We grew because you trusted us.”', '“Proud to be part of this year.”'], s: 'Words from every level of channels.' }, { h: ['أصوات من فريقك.'], q: ['«وضحت لنا الوجهة، وحسّينا فيها كلنا.»', '«كل مراجعة خلّتنا أقوى.»', '«بابك كان دايم مفتوح.»', '«كبرنا لأنك وثقت فينا.»', '«فخورين إننا جزء من هالسنة.»'], s: 'كلمات من كل مستويات قنوات.' }],
  'c07.yes': [{ h: ['Talent grown', 'at home.'], u: 'trainees', s: 'joined us through Tamheer and COOP.' }, { h: ['مواهب ننمّيها.'], u: 'متدربًا', s: 'انضموا إلينا عبر برنامج تمهير والتدريب التعاوني.' }],
  'c08.yes': [{ h: ['New leaders, new', 'chapters.'], k: '36 new managers', s: 'stepped into leadership this year.' }, { h: ['قادة جدد، فصول', 'جديدة.'], k: '36 مديرًا جديدًا', s: 'تولّوا القيادة هذا العام.' }],
  'c09.yes': [{ h: ['Loyalty that lasts.'], k: '1,840 colleagues', s: 'have been with channels for 10 years or more.' }, { h: ['ولاء يدوم.'], k: '1,840 زميلًا', s: 'معنا في قنوات منذ 10 سنوات أو أكثر.' }],
  'c10.yes': [{ h: ['Built by Saudi', 'talent.'], n: '85%', k: 'of our people are Saudi', s: '3,898 Saudi colleagues' }, { h: ['بسواعد سعودية.'], n: '85%', k: 'من فريقنا سعوديون', s: '3,898 زميلًا سعوديًا' }],
  'c11.yes': [{ h: ['Empowering women', 'at channels.'], n: '20%', k: 'of our people are women', s: '905 female colleagues' }, { h: ['تمكين المرأة', 'في قنوات.'], n: '20%', k: 'من فريقنا نساء', s: '905 زميلة' }],
  'c12.yes': [{ h: ['channels,', 'one family.'], u: 'colleagues', s: 'Working together across Saudi Arabia, Oman, Kuwait and Bahrain.' }, { h: ['قنوات،', 'عائلة واحدة.'], u: 'زميلًا وزميلة', s: 'يجمعنا العمل في السعودية وعُمان والكويت والبحرين.' }],
  'c13.yes': [{ h: ['On the ground.'], k: '64 field visits', s: 'with our teams this year.' }, { h: ['في الميدان.'], k: '64 زيارة ميدانية', s: 'مع فرقنا هذا العام.' }],
  'closing.ceo': [{ h: ['That was your', '2026 story.'], s: 'Every detail, achievement and moment. Thank you for leading the channels family.', y: 'See you in a new chapter, 2027.' }, { h: ['وهذي كانت', 'حكايتك في 2026.'], s: 'بكل تفاصيلها وإنجازاتها ولحظاتها. شكرًا لقيادتك عائلة قنوات.', y: 'نشوفك في فصل جديد 2027.' }],
};
const text0 = J.text; J.text = (ch, v, L, d, e) => { const k = T[ch + '.' + v], x0 = k && k[L === 'ar' ? 1 : 0], x = typeof x0 === 'function' ? x0(e) : x0; return x || (k && v === 'ceo' ? text0(ch, 'yes', L, d, e) : k ? x : text0(ch, v, L, d, e)); };
Object.assign(J.copy.chapter, { c03: ['New joiners', 'الموظفون الجدد'], turn: ['Your team', 'فريقك'], c04: ['Promotions', 'الترقيات'], c05: ['Training', 'التدريب'], c06: ['Voices from your team', 'أصوات من فريقك'], c07: ['Talent grown at home', 'مواهب ننمّيها'], c08: ['New leaders', 'قادة جدد'], c09: ['Loyalty', 'الولاء'], c10: ['Saudi employees', 'الموظفون السعوديون'], c11: ['Female employees', 'المرأة في قنوات'], c12: ['Total employees', 'إجمالي الموظفين'], c13: ['Field visits', 'الزيارات الميدانية'] });

/* ---------- the CEO's story list ---------- */
/* hidden until HR sends the data: remove from HIDE to show again */
const HIDE = ['c06', 'c07', 'c08', 'c13'];
const seq0 = J.sequence, ceoSeq = e => ({ held: [], seq: [['opening', 'ceo'], ['years', 'ceo', { n: J.years(e), from: +e.join.slice(0, 4) }], ['tasks', 'ceo', { n: 361, week: 7 }], ['requests', 'ceo', { n: 11 }], ['services', 'ceo', { list: [['annual', 6], ['letterreq', 2], ['eduallow', 1]] }], ['benefits', 'ceo', { list: ['EDA'], n: 1, page: 0, pages: 1 }], ...['turn', 'c03', 'c04', 'c05', 'c06', 'c07', 'c08', 'c09', 'c10', 'c11', 'c12', 'c13'].filter(c => !HIDE.includes(c)).map(c => [c, 'yes']), ['closing', 'ceo']].map(([ch, v, data]) => ({ ch, v, data: data || {}, why: 'CEO story' })) });
const use0 = J.use; J.use = v => { use0(v); const s = J.sequence; J.sequence = (e, p) => e.ceo ? ceoSeq(e) : s(e, p); };
const s1 = J.sequence; J.sequence = (e, p) => e.ceo ? ceoSeq(e) : s1(e, p);
const ill0 = J.illFor; J.illFor = (e, seq) => e.ceo ? ['anniversary-m', 'vacation', 'training'] : ill0(e, seq);

/* the employee scenes, with the CEO's words */
S7['opening.ceo'] = S7['opening.yes']; ['tasks', 'requests', 'services', 'leave', 'benefits'].forEach(k => S7[k + '.ceo'] = S7[k + '.yes']); S7['services.ceo'] = { ...S7['services.yes'], build(c) { const o = S7['services.yes'].build(c), h = $(c.fg, '.head'); if (h && c.t.s) { const q = document.createElement('p'); q.className = 'p ceo-sub'; q.textContent = c.t.s; h.append(q); c.tl.fade(q, 900); } return o; } }; S7['years.ceo'] = { ...S7['years.yes'], build(c) { /* steps start at the year he joined (2021 to 2026), so the number is 6 */
  const k = 2027 - (c.d.from || 2027 - c.d.n); c.d = { ...c.d, n: k }; const o = S7['years.yes'].build(c);
  return o; } };
/* benefits: list only, no count */
S7['benefits.ceo'] = { ...S7['benefits.yes'], build(c) { const o = S7['benefits.yes'].build(c), n = $(c.fg, '.bn-n'); if (n) n.style.display = 'none';
  if (c.d.n === 1) { /* one benefit: its name echoes down the screen, like the grade in the promotion story. Care that goes further */
    const ul = $(c.fg, '.bn'); ul.style.visibility = 'hidden'; const name = J.pick(J.copy.benefit[c.d.list[0]], c.L), top = 300, st = c.L === 'ar' ? 62 : 106; const k = c.L === 'ar' ? 5 : 4;
    const box = add(c.fg, Array.from({ length: k }, (_, i) => `<b class="${i ? 'o' : ''}">${esc(name)}</b>`).join(''), 'bn-echo'); box.style.top = top + 'px';
    $$(box, 'b').forEach((b, i) => { b.style.top = i * st + 'px'; const op = i ? .6 - i * .12 : 1; b.style.opacity = op; c.tl.to(b, [{ transform: `translateY(${520 - i * 60}px)`, opacity: 0 }, { transform: 'none', opacity: op }], 900 + i * 90, 1700, E.soft); });
    const sx = c.mx(28, 14); o.sq = [{ x: sx, y: top - 80, w: 14, h: 14, o: 0 }, { at: 800, dur: 700, x: sx, y: top - 34, w: 14, h: 14, o: 1, ease: E.soft }]; }
  return o; } }; S7['closing.ceo'] = { ...S7['closing.yes'], build(c) { const o = S7['closing.yes'].build(c), b = $(c.fg, '.end-b .b1'); if (b) b.textContent = c.L === 'ar' ? 'شاهد مجددًا' : 'Watch again'; return o; } };

/* ---------- shared pieces ---------- */
const box = (c, x, y, w, h, bg, extra = '') => { const e = add(c.fg, '', 'cq' + (extra ? ' ' + extra : '')); e.style.cssText = css({ left: c.mx(x, w), top: y, width: w, height: h, background: bg }); return e; };
const foot = (c, t, top, at) => { const f = add(c.fg, `<b>${esc(t.k)}</b>${t.s ? `<p class="p">${esc(t.s)}</p>` : ''}`, 'cf'); f.style.top = top + 'px'; c.tl.fade($(f, 'b'), at); t.s && c.tl.fade($(f, '.p'), at + 200); return f; };
const head = (c, cls, at = 300) => { if (cls === 't-dark') c.fg.style.color = P; add(c.fg, lines(c.t.h), 'head ' + cls); c.tl.lines($(c.fg, '.head'), at, 110); };
const big = (c, txt, top, size, at) => { const b = add(c.fg, `<b>${esc(txt)}</b>`, 'cn'); b.style.cssText = css({ top, 'font-size': size }); c.tl.to($(b, 'b'), [{ transform: 'translateY(50%)', opacity: 0 }, { transform: 'none', opacity: 1 }], at, 1100); return b; };

/* bars by country: the first one full, the others to scale */
const bars = (c, dark) => { const { fg, tl, t } = c, n = add(fg, '<b></b>', 'cn'); n.style.cssText = css({ top: t.h.length > 2 ? 290 : 250, 'font-size': t.n > 999 ? 140 : 170 }); roll(c, $(n, 'b'), t.n, 600, 2000);
  const u = add(fg, esc(t.u), 'cu'); u.style.top = (t.h.length > 2 ? 420 : 418) + 'px'; tl.fade(u, 1500);
  const mx = t.r[0][1], wrap = add(fg, t.r.map(([l, v], i) => `<div class="cr"><div><span>${esc(l)}</span><b>${J.nf(v)}</b></div><i><s style="width:${Math.max(1.6, v / mx * 100)}%;background:${i ? (dark ? '#9A5BC8' : '#FFFFFF') : (dark ? P : CO)}"></s></i></div>`).join(''), 'crs' + (dark ? ' dk' : ''));
  $$(wrap, '.cr').forEach((r, i) => { tl.fade($(r, 'div'), 1700 + i * 180); tl.to($(r, 's'), [{ transform: 'scaleX(0)' }, { transform: 'none' }], 1900 + i * 180, 1200, E.io); });
  return { x: c.mx(401, 12), y: 524, w: 12, h: 12 }; };

const S = J.scenes;
/* stories that reuse the employee scenes, so they look and move exactly the same */
const reuse = (k, d) => ({ ...S[k], build(c) { c.d = { ...c.d, ...d }; return S[k].build({ ...c, d: c.d }); } });
Object.assign(J.copy.service, { sa: ['Saudi Arabia', 'السعودية'], bh: ['Bahrain', 'البحرين'], om: ['Oman', 'عُمان'] });
J.pre0 = J.pre;
/* 08 the turn: the screen divides at half, as in Mid-year review */
S['turn.yes'] = { ...S['midyear.no'] };
/* 03 new joiners: the grid fills, the new faces arrive last in coral */
/* 03 new joiners: the family in lilac, then the new colleagues join one by one in purple, led by the square */
S['c03.yes'] = { dur: 8500, trans: 'cols', build(c) {
  const { tl, bg, t } = c; bg.style.background = W; head(c, 't-dark');
  const cols = 12, rows = 9, z = 24, g = 32, x0 = 28, y0 = 292, all = cols * rows, nw = 17, old = all - nw, at = 1900, du = 2600;
  const pos = i => ({ x: c.mx(x0 + (i % cols) * g, z), y: y0 + Math.floor(i / cols) * g });
  for (let i = 0; i < all - 1; i++) { const q = pos(i), e = add(c.fg, '', 'cq'); e.style.cssText = css({ left: q.x, top: q.y, width: z, height: z, background: '#EDDCF9' });
    if (i < old) tl.to(e, [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'none' }], 450 + (i % cols + Math.floor(i / cols)) * 45, 600, E.out);
    else { const k = (i - old) / (nw - 1); e.style.opacity = 0; tl.to(e, [{ opacity: 0, background: P, transform: 'scale(.4)' }, { opacity: 1, background: P, transform: 'none' }], at + k * du + 120, 500, E.out); } }
  foot(c, t, 640, 2200);
  return { ink: 'dark', sq: [{ x: c.mx(388, 40), y: 160, w: 40, h: 40 }, { at: 600, dur: 1200, ...pos(old), w: z, h: z, ease: E.io }, ...Array.from({ length: nw - 1 }, (_, j) => ({ at: at + (j + 1) / (nw - 1) * du - 140, dur: 140, ...pos(old + j + 1), ease: E.io }))], say: [...t.h, t.k, t.s].join(' ') };
} };
/* 06 voices: five levels, one card each, from L5 to L1 */
S['c06.yes'] = { dur: 8500, trans: 'push', build(c) {
  const { tl, fg, bg, t, R } = c; bg.style.background = W; head(c, 't-dark');
  for (let i = 0; i < 5; i++) { const dk = i % 2 === 0, e = add(fg, `<small>L${5 - i}</small><span>${esc(t.q[i])}</span>`, 'cv' + (dk ? ' dk' : '')); e.style.cssText = css({ top: 276 + i * 104, 'inset-inline-start': dk ? 28 : 68 }); tl.to(e, [{ opacity: 0, transform: `translateX(${(dk ? -1 : 1) * (R ? -40 : 40)}px)` }, { opacity: 1, transform: 'none' }], 700 + i * 220, 900, E.out); }
  add(fg, `<p class="p">${esc(t.s)}</p>`, 'cfp'); sub(c, 2200);
  return { ink: 'dark', sq: [{ x: c.mx(368, 30), y: 932, w: 30, h: 30 }, { at: 500, dur: 1300, x: c.mx(368, 30), y: 262, w: 30, h: 30, ease: E.glide }], say: [...t.h, t.s].join(' ') };
} };
/* 08 new leaders: one bar rises above the others, the square on top of it */
S['c08.yes'] = { dur: 8000, trans: 'push', build(c) {
  const { tl, bg, t } = c; bg.style.background = W; head(c, 't-dark');
  [150, 190, 130, 380, 170, 140].forEach((h, i) => { const e = box(c, 36 + i * 64, 690 - h, 52, h, i === 3 ? P : L2); e.style.transformOrigin = '50% 100%'; tl.to(e, [{ transform: 'scaleY(0)' }, { transform: 'none' }], i === 3 ? 1200 : 600 + i * 90, i === 3 ? 1400 : 900, E.io); });
  foot(c, t, 720, 2400);
  return { ink: 'dark', sq: [{ x: c.mx(234, 40), y: 650, w: 40, h: 40 }, { at: 1200, dur: 1400, x: c.mx(234, 40), y: 266, w: 40, h: 40, ease: E.io }], say: [...t.h, t.k, t.s].join(' ') };
} };
/* 09 loyalty: years drawn as squares around one coral centre */
S['c09.yes'] = { dur: 8500, trans: 'fade', build(c) {
  const { tl, bg, t } = c; bg.style.background = P; head(c, 't-light');
  [358, 302, 246, 190, 134, 78].forEach((s, i) => { const e = box(c, 221 - s / 2, 430 - s / 2, s, s, 'none'); e.style.border = `2px solid rgba(255,255,255,${(.25 + i * .12).toFixed(2)})`; tl.to(e, [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'none' }], 500 + (5 - i) * 200, 1100, E.out); });
  foot(c, t, 690, 2300);
  return { ink: 'light', sq: [{ x: c.mx(42, 358), y: 251, w: 358, h: 358, o: 0 }, { at: 300, dur: 1600, x: c.mx(201, 40), y: 410, w: 40, h: 40, o: 1, ease: E.io }], say: [...t.h, t.k, t.s].join(' ') };
} };
/* 10 Saudi and 11 women: ten people, the share filled */
const ten = (c, on, fill, rest, sqc) => { const { tl, t } = c; big(c, t.n, 290, 180, 600);
  for (let i = 0; i < 10; i++) { const e = box(c, 30 + i * 39, 520, 33, 120, i < on ? fill : rest); e.style.transformOrigin = '50% 100%'; tl.to(e, [{ transform: 'scaleY(0)' }, { transform: 'none' }], 900 + i * 90, 800, E.io); }
  const k = add(c.fg, esc(t.k) + (t.s ? `<small>${esc(t.s)}</small>` : ''), 'cu ck'); k.style.top = '670px'; tl.fade(k, 2000);
  return [{ x: c.mx(30, 33), y: 932, w: 33, h: 33, c: sqc }, { at: 900, dur: 1100, x: c.mx(30 + (on - 1) * 39, 33), y: 478, w: 33, h: 33, ease: E.glide }]; };
S['c10.yes'] = { dur: 7500, trans: 'cols', build(c) { c.bg.style.background = W; head(c, 't-dark'); return { ink: 'dark', sq: ten(c, 9, P, L2, CO), say: [...c.t.h, c.t.n, c.t.k].join(' ') }; } };
S['c11.yes'] = { dur: 7500, trans: 'cols', build(c) { c.bg.style.background = CO; head(c, 't-light'); const q = ten(c, 3, W, 'rgba(255,255,255,.3)', P); return { ink: 'light', sq: q, say: [...c.t.h, c.t.n, c.t.k].join(' ') }; } };
/* 13 field visits: the route is drawn, the square travels it */
S['c13.yes'] = { dur: 8500, trans: 'push', build(c) {
  const { tl, fg, bg, t, R } = c; bg.style.background = W; head(c, 't-dark');
  const sv = add(fg, '<svg viewBox="0 0 430 932"><path d="M40 640 C 120 560, 80 470, 180 430 S 330 420, 360 300" fill="none" stroke="#4F008C" stroke-width="4" stroke-dasharray="10 8"/></svg>', 'cpath'); if (R) sv.style.transform = 'scaleX(-1)';
  tl.to(sv, [{ clipPath: 'inset(60% 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], 500, 2600, E.io);
  const pa = $(sv, 'path'), Lp = pa.getTotalLength(), at = f => { const q = pa.getPointAtLength(Lp * f); return [q.x - 13, q.y - 13]; }, P4 = [at(0), at(.42), at(.7), at(1)];
  [[P4[0], P], [P4[1], P], [P4[2], '#BB8FDB']].forEach(([[x, y], f], i) => tl.to(box(c, x, y, 26, 26, f), [{ opacity: 0, transform: 'scale(0)' }, { opacity: 1, transform: 'none' }], 600 + i * 800, 500, E.out));
  foot(c, t, 690, 2800);
  const p = (x, y, at, dur) => ({ at, dur, x: c.mx(x, 26), y, w: 26, h: 26, ease: E.io });
  return { ink: 'dark', sq: [{ x: c.mx(P4[0][0], 26), y: P4[0][1], w: 26, h: 26 }, p(...P4[1], 600, 900), p(...P4[2], 1500, 800), p(...P4[3], 2300, 800)], say: [...t.h, t.k, t.s].join(' ') };
} };
/* 04 promotions: the drawn number and its bars, as in Delegation */
S['c04.yes'] = reuse('delegation.yes', { n: 784 });
/* 05 training: one total, as in Training */
S['c05.yes'] = { ...S7['training.yes'], build(c) { const o = S7['training.yes'].build({ ...c, d: { n: 5 } }); const b = c.fg.querySelector('.tr-n b'); if (b) b.textContent = '2,015'; return o; } };
/* 07 talent grown at home: the numbers gain weight, as in Goals */
S['c07.yes'] = { ...S['goals.yes'], build(c) { const o = S['goals.yes'].build({ ...c, d: { n: 50 } }); const b = c.fg.querySelector('.gl-f b'); if (b) b.textContent = '50+ ' + c.t.u; return o; } };
/* 12 one family: a ray for every colleague, as in Attendance */
S['c12.yes'] = { ...S['attendance.yes'], build(c) { c.d = { ...c.d, n: 300, of: 300 }; const o = S['attendance.yes'].build(c), b = $(c.fg, '.at b'), nb = document.createElement('b'); nb.dir = 'ltr'; nb.textContent = '4,611'; b.replaceWith(nb); c.tl.to(nb, [{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }], 900, 1400, E.soft); o.say = [...c.t.h, '4,611', c.t.u, c.t.s].join(' '); return o; } };
})();
