/* Your 2026 Story: the scenes. Coordinates are a 430 x 932 core. mx() mirrors x for Arabic.
   One idea ties them together: the coral square from the Jusur "j" travels through the year. */
(() => {
const J = window.J26, { h, esc, lines, img, fit, E, clamp } = J;
const P = '#4F008C', C = '#FF375E', M = '#A54EE1', W = '#FFFFFF', N = '#4F008C', LV = '#FFFFFF';
const S = J.scenes = {};
const add = (bg, html, cls) => { const e = h(html || '', cls); bg.append(e); return e; };
const $ = (r, s) => r.querySelector(s), $$ = (r, s) => [...r.querySelectorAll(s)];
const css = o => Object.entries(o).map(([k, v]) => `${k}:${typeof v === 'number' ? v + 'px' : v}`).join(';');
const hex = (a, b, p) => { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), f = s => Math.round((A >> s & 255) + ((B >> s & 255) - (A >> s & 255)) * p); return `rgb(${f(16)},${f(8)},${f(0)})`; };
const sub = (c, at) => c.tl.fade($(c.fg, '.p'), at);

/* the year, stacked two by two, with a photograph living inside the digits */
const yearType = (c, d, photo, y, posY) => {
  const tint = photo === 'tower' ? 'linear-gradient(#FF375Edd,#FF375Eaa 45%,#A54EE1dd),' : 'linear-gradient(#EDDCF980,#D2A7F0B3),'; const box = add(c.fg, d.map((n, i) => `<span class="dg d${i}" style="background-image:${tint}url(${img(photo)})">${n}</span>`).join(''), 'year'); box.dir = 'ltr'; box.style.top = y + 'px';
  $$(box, '.dg').forEach((s, i) => { s.style.backgroundPosition = `${i % 2 ? '100%' : '0%'} ${i < 2 ? posY[0] : posY[1]}`; }); return box;
};

const mixRgb = (a, b, p) => { const v = s => s[0] === '#' ? [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)) : s.match(/\d+/g).map(Number), A = v(a), B = v(b); return `rgb(${A.map((x, i) => Math.round(x + (B[i] - x) * p))})`; };
/* when does an easing reach y? keeps separate parts locked to the same movement */
const inv = e => y => { let a = 0, b = 1; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; J.ease(e, m) < y ? a = m : b = m; } return a; };

/* a number that rolls into place: each digit is its own column, so nothing jumps sideways while it counts */
const roll = (c, el, n, at, dur) => {
  const { tl, fg } = c, txt = J.nf(n), k = fg.getBoundingClientRect().width / 430 || 1; el.dir = 'ltr'; el.classList.add('rl-h'); el.innerHTML = `<span class="rl-t">${[...txt].map(x => `<i>${x}</i>`).join('')}</span>`;
  const T = el.firstChild, E0 = el.getBoundingClientRect(), is = [...T.children].map(i => i.getBoundingClientRect()), wide = Math.max(...is.map(r => r.width)) / k, mid = (is[0].left + is[is.length - 1].right) / 2;
  const box = h('', 'rl'); el.append(box); let nth = 0;
  [...txt].forEach((ch, i) => { const r = is[i], col = h('', 'rl-c'); col.style.cssText = css({ left: (r.left - E0.left) / k, width: r.width / k }); box.append(col); const num = /\d/.test(ch), seq = ['']; if (num) for (let v = 0; v <= +ch + 10 * nth; v++) seq.push(v % 10); else seq.push(ch); if (num) nth = Math.min(2, nth + 1);
    const st = h(seq.map((x, j) => `<i style="top:${j * 1.06}em">${x}</i>`).join(''), 'rl-s'); col.append(st); const dx = (mid / k + (i - (is.length - 1) / 2) * wide) - (r.left + r.width / 2) / k;
    tl.to(col, [{ transform: `translateX(${dx}px)` }, { transform: 'none' }], at, dur, E.io); tl.to(st, [{ transform: 'translateY(0)' }, { transform: `translateY(${-(seq.length - 1) * 1.06}em)` }], at + i * 60, dur - (is.length - 1) * 60, E.soft); });
  tl.fn(at + dur, 0, p => { T.style.opacity = p; if (p) T.textContent = txt; box.style.visibility = p ? 'hidden' : 'visible'; });
};

/* a number gaining weight with no steps. Each weight of the typeface becomes a distance field; blending two fields gives every weight in between */
const WT = [100, 300, 400, 500, 700, 800], wCache = {};
const edt = (g, w, hh) => { const m = Math.max(w, hh), f = new Float64Array(m), v = new Uint16Array(m), z = new Float64Array(m + 1);
  const run = (o, st, n) => { let k = 0; v[0] = 0; z[0] = -1e20; z[1] = 1e20; f[0] = g[o]; for (let q = 1; q < n; q++) { f[q] = g[o + q * st]; let s; do { const r = v[k]; s = (f[q] - f[r] + q * q - r * r) / (q - r) / 2; } while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = 1e20; } k = 0; for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; const r = v[k]; g[o + q * st] = f[r] + (q - r) * (q - r); } };
  for (let x = 0; x < w; x++) run(x, w, hh); for (let y = 0; y < hh; y++) run(y * w, 1, w); };
const weigh = (n, fs) => { const key = n + '|' + fs.toFixed(1); if (wCache[key]) return wCache[key];
  const w = 430, hh = 330, cv = document.createElement('canvas'), g = cv.getContext('2d', { willReadFrequently: true }), txt = [...String(n)]; cv.width = w; cv.height = hh; if ('fontKerning' in g) g.fontKerning = 'none'; g.font = `800 ${fs}px JY`; g.textAlign = 'center';
  const ad = txt.map(x => g.measureText(x).width - .05 * fs), tot = ad.reduce((a, b) => a + b, 0), m0 = g.measureText('0'), A = Math.round(m0.fontBoundingBoxAscent), D = Math.round(m0.fontBoundingBoxDescent), y = hh / 2 - fs / 2 + (fs - A - D) / 2 + A - .5; let x = w / 2 - tot / 2 - .025 * fs; const xs = ad.map(a => { const q = x + (a + .05 * fs) / 2; x += a; return q; });
  const F = WT.map(wt => { g.clearRect(0, 0, w, hh); g.font = `${wt} ${fs}px JY`; txt.forEach((c, i) => g.fillText(c, xs[i], y)); const px = g.getImageData(0, 0, w, hh).data, N = w * hh, o = new Float64Array(N), i_ = new Float64Array(N), out = new Float32Array(N); for (let i = 0; i < N; i++) { const a = px[i * 4 + 3] / 255; if (a === 0) { o[i] = 1e20; } else if (a === 1) { i_[i] = 1e20; } else { const d = .5 - a; o[i] = d > 0 ? d * d : 0; i_[i] = d < 0 ? d * d : 0; } } edt(o, w, hh); edt(i_, w, hh); for (let i = 0; i < N; i++) out[i] = Math.sqrt(i_[i]) - Math.sqrt(o[i]); return out; });
  return wCache[key] = { on(cv) { const S = Math.min(3, Math.max(2, Math.round(devicePixelRatio || 1))); cv.width = w * S; cv.height = hh * S; const g = cv.getContext('2d'), im = g.createImageData(w * S, hh * S), px = new Uint32Array(im.data.buffer), mix = new Float32Array(w * hh), W2 = w * S;
    return p => { const q = clamp(p, 0, .99999) * (WT.length - 1), i = q | 0, u = q - i, a = F[i], b = F[i + 1]; for (let k = 0; k < mix.length; k++) mix[k] = a[k] + (b[k] - a[k]) * u; px.fill(0);
      for (let y = 0; y < hh - 1; y++) for (let x = 0; x < w - 1; x++) { const k = y * w + x, A = mix[k], B = mix[k + 1], C = mix[k + w], D = mix[k + w + 1]; if (A < -1 && B < -1 && C < -1 && D < -1) continue; const full = A > 1 && B > 1 && C > 1 && D > 1;
        for (let v = 0; v < S; v++) { const fy = (v + .5) / S, l = A + (C - A) * fy, r = B + (D - B) * fy; let o = ((y * S + v + (S >> 1)) * W2) + x * S + (S >> 1); for (let h = 0; h < S; h++, o++) { const c = full ? 1 : (l + (r - l) * (h + .5) / S) * S + .5; if (c > 0) px[o] = 0x8C004F | ((c >= 1 ? 255 : c * 255 | 0) << 24); } } }
      g.putImageData(im, 0, 0); }; } }; };
J.warm = item => { if (item && item.ch === 'delegation' && item.v === 'yes') { const b = document.createElement('b'), n = item.data.n; b.textContent = n; b.style.cssText = 'position:fixed;visibility:hidden;font:800 100px/1 JY;letter-spacing:-.05em;font-kerning:none;white-space:nowrap'; document.body.append(b); weigh(n, fit(b, n > 9 ? 372 : 250, 430)); b.remove(); } };

/* 01 ------------------------------------------------------------------ opening */
S['opening.yes'] = { img: ['city'], dur: 9000, trans: 'fade', build(c) {
  const { tl, fg, bg, t, mx } = c; bg.style.background = N; const glow = add(bg, '', 'glow');
  const logo = add(fg, J.LOGO('#fff', ''), 'open-logo');
  const yr = yearType(c, [2, 0, 2, 6], 'city', 112, ['18%', '74%']);
  add(fg, lines(t.h) + `<p class="p">${esc(t.s)}</p>`, 'open-copy');
  $$(logo, 'path').forEach((p, i) => tl.to(p, [{ transform: 'translateY(16px)', opacity: 0 }, { transform: 'none', opacity: 1 }], 480 + i * 80, 900, E.soft));
  tl.to(logo, [{ opacity: 1 }, { opacity: 0 }], 1750, 260, E.in, 'forwards');
  $$(yr, '.dg').forEach((d, i) => tl.to(d, [{ transform: `translateY(${i < 2 ? -34 : 34}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], 1900 + [0, 130, 130, 260][i], 1500));
  tl.to(yr, [{ transform: 'scale(.955)' }, { transform: 'none' }], 1850, 7200, E.soft); tl.to(glow, [{ opacity: 0 }, { opacity: 1 }], 1800, 3000, E.lin);
  tl.lines(fg, 3000, 130, 1100); sub(c, 4100);
  return { ink: 'light', sq: [{ x: 191, y: 442, w: 48, h: 48 }, { at: 200, dur: 700, x: 105, y: 431.5, w: 9.3, h: 9.3 }, { at: 1750, dur: 900, x: 196, y: 351, w: 38, h: 38 }] };
} };

/* 02 ------------------------------------------------------------------ years with Channels */
S['years.yes'] = { dur: 7500, trans: 'window', build(c) {
  const { tl, fg, bg, t, d, mx, R } = c, n = d.n; bg.style.background = LV;
  const core = add(bg, '', 'core'), out = 392, inn = n === 1 ? 330 : 250, y0 = 932, k = Math.min(n, 12), st = k > 1 ? (out - inn) / (k - 1) : 0;
  for (let i = 0; i < k; i++) { const s = out - st * i, last = i === k - 1, yr = Math.round(k === 1 ? 2026 : 2027 - n + (n - 1) * i / (k - 1));
    const f = add(core, `<em>${st && st < 22 && i && !last ? '' : yr}</em>`, 'yf'); f.style.cssText = css({ '--thin': st && st < 22 && !i ? 1 : 0, width: s + 400, height: s + 400, top: y0 - s, [R ? 'right' : 'left']: 430 - s, background: hex('#E4CAF6', P, k === 1 ? 1 : i / (k - 1)), color: i / k > .4 || last ? '#fff' : P, 'transform-origin': (R ? 'calc(100% - ' + s + 'px)' : s + 'px') + ' ' + s + 'px' });
    tl.to(f, [{ transform: 'scale(0)' }, { transform: 'none' }], 450 + i * (1300 / k), 1100); }
  const num = add(fg, `<b>${n}</b><span class="u">${esc(t.u)}</span>`, 'years-n'); num.style[R ? 'left' : 'right'] = '0'; num.style.width = inn + 'px'; const b = $(num, 'b'); b.style.fontSize = (n > 9 ? 200 : 250) + 'px';
  tl.fn(450, 1300, p => b.textContent = Math.max(1, Math.round(n * p)), E.soft); tl.to(b, [{ transform: 'translateY(60%)', opacity: 0 }, { transform: 'none', opacity: 1 }], 450, 1300); tl.fade($(num, '.u'), 1900);
  add(fg, lines(t.h) + `<p class="p">${esc(t.s)}</p>`, 'head t-dark'); tl.lines(fg, 1100, 110); sub(c, 1900);
  const o = { x: mx(430 - out - 40, 40), y: y0 - out - 40, w: 40, h: 40 };
  return { ink: 'dark', sq: [{ ...o, x: mx(390, 40), y: 892 }, { at: 450, dur: 1500, ...o }] };
} };
S['years.no'] = { img: ['stage'], dur: 7500, build(c) {
  const { tl, fg, bg, t, d, emp, L, R } = c, ph = add(bg, `<img src="${img('stage')}" alt="">`, 'cover'); if (R) ph.firstChild.style.transform = 'none';
  tl.to(ph, [{ transform: 'scale(1.1)' }, { transform: 'none' }], 0, 7500, E.soft); add(bg, '', 'sh-b');
  add(fg, `<small class="k">${esc(J.month(d.join, L))}</small>` + lines(t.h) + `<p class="p">${esc(t.s)}</p>`, 'foot'); tl.fade($(fg, '.k'), 900); tl.lines(fg, 1000, 130, 1100); sub(c, 1900);
  return { ink: 'light', sq: [{ x: 90, y: 100, w: 200, h: 200 }, { at: 100, dur: 1400, o: 0 }] };
} };

/* 03 ------------------------------------------------------------------ goals: the brand's own weight scale, thin to extra bold */
S['goals.yes'] = { dur: 7500, build(c) {
  const { tl, fg, bg, t, d, R } = c, n = d.n; bg.style.background = C; const from = Math.max(1, n - 5), ns = []; for (let i = from; i <= n; i++) ns.push(i);
  const row = add(fg, ns.map(i => `<b>${i}</b>`).join('') + '<s></s>', 'gl'); row.dir = 'ltr'; const bs = $$(row, 'b'), wt = [100, 300, 400, 500, 700, 800], k = bs.length;
  bs.forEach((b, i) => { b.style.fontWeight = k === 1 ? 800 : wt[Math.round(i / (k - 1) * 5)]; b.style.fontSize = 30 * Math.pow(1.52, i) + 'px'; });
  const f = Math.min(12, 398 / row.offsetWidth); bs.forEach((b, i) => b.style.fontSize = 30 * f * Math.pow(1.52, i) + 'px'); if (k < 4) row.style.right = '28px';
  const gap = Math.min(260, 1500 / k), hop = [], base = 690; row.style.top = base - $(row, 's').offsetTop + 'px';
  bs.forEach((b, i) => { tl.to(b, [{ transform: 'translateY(45%)', opacity: 0 }, { transform: 'none', opacity: 1 }], 700 + i * gap, 800); });
  add(fg, lines(t.h), 'head t-light'); tl.lines(fg, 350, 110);
  add(fg, `<b>${n} ${esc(t.u)}</b><p class="p">${esc(t.s)}</p>`, 'gl-f'); tl.fade($(fg, '.gl-f b'), 2300); sub(c, 2450);
  const box = row.offsetLeft; bs.forEach((b, i) => { const fs = parseFloat(b.style.fontSize); hop.push({ at: 640 + i * gap, dur: i ? gap : 500, x: box + b.offsetLeft + b.offsetWidth / 2 - Math.max(6, fs * .05), y: base - fs * .74 - Math.max(14, fs * .14) - (fs * .1), w: Math.max(12, fs * .1), h: Math.max(12, fs * .1), ease: E.soft }); });
  const l = hop[k - 1]; l.x = Math.min(l.x, 376);
  return { ink: 'light', sq: [{ x: 28, y: 640, w: 10, h: 10, c: W }, ...hop] };
} };
S['goals.no'] = { dur: 7500, build(c) {
  const { tl, fg, bg, t, mx } = c; bg.style.background = C;
  add(fg, `<b>1</b><span>${esc(t.a)}</span><i>2027</i>`, 'day1'); tl.to($(fg, '.day1 b'), [{ transform: 'translateY(100%)', opacity: 0 }, { transform: 'none', opacity: 1 }], 500, 1400); tl.fade($(fg, '.day1 span'), 1300); tl.fade($(fg, '.day1 i'), 1420);
  add(fg, lines(t.h) + `<p class="p">${esc(t.s)}</p>`, 'foot t-light'); tl.lines($(fg, '.foot'), 1100, 110); sub(c, 1900);
  return { ink: 'light', sq: [{ x: mx(28, 44), y: 760, w: 44, h: 44, c: W }, { at: 500, dur: 1400, x: mx(358, 44), y: 176 }] };
} };

/* 04 ------------------------------------------------------------------ mid-year: the screen divides exactly at half */
/* the purple half rises like a tide and stops exactly behind the middle of the word. The word itself is never cut */
const mid = v => ({ dur: 7500, trans: 'push', build(c) {
  const { tl, fg, bg, t, d, mx, H, R, L, oy } = c; bg.style.background = '#FFFFFF'; const lo = add(bg, '', 'mid-lo'), at = 650, du = 1900; tl.to(lo, [{ transform: `translateY(${H - oy - 466}px)` }, { transform: 'none' }], at, du, E.glide);
  const w = add(fg, `<span class="a">${esc(t.w)}<s></s></span>`, 'mid-w'), A = $(w, '.a'), fs = fit(A, v === 'no' ? 330 : 346, 250); A.style.top = fs * (R ? .31 : .35) - $(w, 's').offsetTop + 'px';
  tl.to(A, [{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], 350, 1500, E.soft);
  add(fg, lines(t.p), 'mid-p'); tl.lines($(fg, '.mid-p'), 900, 90);
  const res = v === 'yes' && d.result ? J.copy.result[d.result][L] : null;
  add(fg, res ? `<small>${esc(t.k)}</small>${lines(res)}` : v === 'no' ? `${lines(t.s)}<small>${esc(t.k)}</small>` : lines(t.s), 'mid-r' + (res ? ' big' : '')); tl.lines($(fg, '.mid-r'), 2200, 110); const sm = $(fg, '.mid-r small'); sm && tl.fade(sm, res ? 1900 : 2900);
  const q = { x: mx(388, 14), y: H - oy - 7, w: 14, h: 14 };
  return { ink: 'dark', sq: [q, { at, dur: du, y: 459, ease: E.glide }], say: [...t.p, t.w, ...(res ? [t.k, ...res] : t.s)].join(' ') };
} });
S['midyear.yes'] = mid('yes'); S['midyear.no'] = mid('no');

/* 05 ------------------------------------------------------------------ delegation: a number gaining weight, day by day */
S['delegation.yes'] = { dur: 7500, trans: 'rise', build(c) {
  const { tl, fg, bg, t, d, mx } = c, n = d.n; bg.style.background = W;
  const box = add(fg, `<b style="font-weight:800">${n}</b><canvas></canvas>`, 'dl'), b = $(box, 'b'), mo = weigh(n, fit(b, n > 9 ? 372 : 250, 430)); box.dir = 'ltr'; const at = 600, du = 2700, cv = $(box, 'canvas'), draw = mo.on(cv);
  tl.fn(at, du, draw, E.glide); b.style.opacity = 0; /* the drawn number stays to the end: swapping to live text moved it by a pixel */ tl.to(box, [{ opacity: 0 }, { opacity: 1 }], 250, 900, E.soft); const when = inv(E.glide);
  const m = Math.min(n, 31), g = 374 / m, dd = add(fg, Array.from({ length: m }, () => '<i></i>').join(''), 'dl-d'); $$(dd, 'i').forEach((e, i) => { e.style.width = g - 5 + 'px'; if (i === m - 1) { e.style.opacity = 0; return; } tl.to(e, [{ background: '#EDDCF9', transform: 'scaleY(.35)' }, { background: P, transform: 'none' }], at + du * when((i + .4) / m) - 60, 620, E.soft); });
  add(fg, lines(t.h), 'head t-dark'); tl.lines(fg, 300, 110); add(fg, `<b>${esc(t.u)}</b><p class="p">${esc(t.s)}</p>`, 'dl-f'); tl.fade($(fg, '.dl-f b'), 2300, 1000); tl.fade($(fg, '.dl-f .p'), 2500, 1000);
  return { ink: 'dark', sq: [{ x: mx(28, g - 5), y: 664, w: g - 5, h: 26 }, { at, dur: du, x: mx(28 + g * (m - 1), g - 5), ease: E.glide }], say: [...t.h, n, t.u, t.s].join(' ') };
} };
S['delegation.no'] = { img: ['team'], dur: 7500, trans: 'rise', build(c) {
  const { tl, fg, bg, t, mx } = c; bg.style.background = W; const ph = add(bg, `<img src="${img('team')}" alt="">`, 'dn-ph'); tl.to(ph.firstChild, [{ transform: 'scale(1.12)' }, { transform: 'none' }], 0, 7500, E.soft);
  add(fg, t.h.map(x => `<span class="ln"><span class="li">${esc(x)}</span></span>`).join(''), 'dn-w'); $$(fg, '.dn-w .li').forEach((l, i) => l.style.fontWeight = i ? 800 : 300); tl.lines(fg, 500, 160, 1200); add(fg, `<p class="p">${esc(t.s)}</p>`, 'dn-p'); sub(c, 1700);
  return { ink: 'light', sq: [{ x: mx(28, 60), y: 420, w: 60, h: 60 }, { at: 400, dur: 1100, x: mx(370, 60), y: 420 }] };
} };

/* 06 ------------------------------------------------------------------ tasks: one square per task, and together they are the number */
const glyphCells = (txt, want, W0, H0) => { const cv = document.createElement('canvas'), g = cv.getContext('2d', { willReadFrequently: true }); cv.width = W0; cv.height = H0; let fs = H0 * 1.36; g.font = `800 ${fs}px JY`; const w = g.measureText(txt).width; if (w > W0) fs *= W0 / w; g.font = `800 ${fs}px JY`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; const m = g.measureText(txt); g.fillText(txt, W0 / 2, H0 / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
  const px = g.getImageData(0, 0, W0, H0).data, at = (x, y) => px[(Math.min(H0 - 1, y | 0) * W0 + Math.min(W0 - 1, x | 0)) * 4 + 3] > 110;
  const cells = s => { const o = []; for (let y = 0; y < H0; y += s) for (let x = 0; x < W0; x += s) if (at(x + s / 2, y + s / 2)) o.push([x, y]); return o; };
  let a = 3, b = 40; for (let i = 0; i < 22; i++) { const m = (a + b) / 2; cells(m).length >= want ? a = m : b = m; } const o = cells(a), edge = ([x, y]) => [[-a, 0], [a, 0], [0, -a], [0, a]].filter(q => at(x + q[0] + a / 2, y + q[1] + a / 2)).length;
  while (o.length > want) { let bi = 0, be = 9; const off = (o.length * 7) % o.length; for (let i = 0; i < o.length; i++) { const j = (i + off) % o.length, e = edge(o[j]) + ((j * 37) % 11) / 11; if (e < be) { be = e; bi = j; } } o.splice(bi, 1); } return { o, s: a }; };
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
S['tasks.yes'] = { dur: 9000, trans: 'window', build(c) {
  const { tl, fg, bg, t, d, R } = c, n = d.n; bg.style.background = N; const exact = n >= 150 && n <= 1400, cv = document.createElement('canvas'), dpr = Math.min(3, (window.devicePixelRatio || 1) * 1.5), CW = 430, CH = 700; cv.className = 'tk'; cv.width = CW * dpr; cv.height = CH * dpr; fg.append(cv);
  const g = cv.getContext('2d'), rn = rnd(n * 13 + 7); let cells, s, ox = 24, oy = 366; const H0 = 230;
  if (exact) { const r = glyphCells(String(n), n, 382, H0); cells = r.o; s = r.s; }
  else if (n < 150) { const cols = n <= 24 ? 6 : n <= 60 ? 9 : 13; s = 382 / cols; const rows = Math.ceil(n / cols), k = Math.min(1, 300 / (rows * s)); s *= k; cells = Array.from({ length: n }, (_, i) => [(i % cols) * s, Math.floor(i / cols) * s]); oy = 322; }
  else { const r = glyphCells(J.nf(n), 900, 382, H0); cells = r.o; s = r.s; }
  const N0 = cells.length, last = cells.reduce((b, q, i) => (q[0] * 1 - q[1] * 1.4 > cells[b][0] * 1 - cells[b][1] * 1.4 ? i : b), 0), lc = cells.splice(last, 1)[0]; cells.sort((a, b) => (a[0] - b[0]) * (R && n < 150 ? -1 : 1) + (rn() - .5) * 120);
  const ps = cells.map((q, i) => { const u = i / N0, at = 500 + 2700 * Math.pow(u, .55); return { x: q[0] + ox, y: q[1] + oy, sx: rn() * 430, sy: -40 - rn() * 160, at, z: rn(), c: rn() }; }), gap = s * .16;
  tl.fn(0, 9000, (p, T) => { g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, CW, CH); for (const q of ps) { const u = clamp((T - q.at) / 760); if (u <= 0) continue; const e = J.ease(E.soft, u), x = q.sx + (q.x - q.sx) * J.ease(E.out, u), y = q.sy + (q.y - q.sy) * e, wv = Math.max(0, 1 - Math.abs((T - 4700) / 5 - q.x - (q.y - oy) * .5) / 70); g.globalAlpha = .25 + .75 * e; g.fillStyle = wv > .02 ? hex('#FFFFFF', '#D2A7F0', wv) : '#fff'; g.fillRect(x + gap / 2, y + gap / 2, s - gap, s - gap); } g.globalAlpha = 1; });
  add(fg, lines(t.h), 'head t-light'); tl.lines(fg, 300, 110);
  add(fg, `<b><i>${J.nf(n)}</i> ${esc(t.u)}</b><p class="p">${esc(t.s)}</p>`, 'tk-f'); const i = $(fg, '.tk-f i'); tl.fade($(fg, '.tk-f b'), 700); tl.fn(500, 3400, p => i.textContent = J.nf(Math.round(n * p)), E.soft); sub(c, 4100);
  const w = s - gap; return { ink: 'light', still: 8800, sq: [{ x: 400, y: 60, w: 40, h: 40 }, { at: 2900, dur: 1000, x: lc[0] + ox + gap / 2, y: lc[1] + oy + gap / 2, w, h: w }], say: [...t.h, n, t.u, t.s].join(' ') };
} };
S['tasks.no'] = { dur: 7500, build(c) {
  const { tl, fg, bg, t, mx } = c; bg.style.background = N; const s = 53.75, grid = add(bg, '', 'core slate'); let k = 0;
  for (let r = 0; r < 8; r++) for (let q = 0; q < 8; q++) { const i = add(grid, '', 'cell'); i.style.cssText = css({ left: q * s, top: 300 + r * s, width: s, height: s }); tl.to(i, [{ opacity: 0 }, { opacity: 1 - Math.abs(r - 3.2) * .16 }], 300 + (q + r) * 80, 700); }
  add(fg, lines(t.h), 'head t-light'); tl.lines(fg, 400, 120); add(fg, `<p class="p">${esc(t.s)}</p>`, 'slate-p'); sub(c, 1900);
  const st = { x: mx(0, s), y: 300 + 3 * s, w: s, h: s }; return { ink: 'light', sq: [st, { at: 1700, dur: 500, x: mx(s, s) }, { at: 2500, dur: 500, x: mx(2 * s, s) }] };
} };

/* 07 ------------------------------------------------------------------ requests: Jusur means bridges. One cable for every request */
const bridge = (c, n, dim) => {
  const { tl, fg, R } = c, mast = 296, top = 330, deck = 706, k = Math.min(n, 120), back = Math.max(1, Math.round(k * .28)), fwd = Math.max(1, k - back); let s = '';
  const cable = (i, m, x0, x1) => { const u = m === 1 ? .5 : i / (m - 1); return `<line pathLength="1" class="cb" x1="${mast}" y1="${top + u * 190}" x2="${x0 + (x1 - x0) * u}" y2="${deck}"/>`; };
  const us = []; for (let i = 0; i < fwd; i++) us.push(fwd === 1 ? .5 : i / (fwd - 1)); if (k > 1) for (let i = 0; i < back; i++) us.push(back === 1 ? .5 : i / (back - 1));
  for (let i = 0; i < fwd; i++) s += cable(i, fwd, -40, mast - 34); if (k > 1) for (let i = 0; i < back; i++) s += cable(i, back, 500, mast + 34);
  const e = add(fg, `<svg viewBox="0 0 430 932" ${R ? 'style="transform:scaleX(-1)"' : ''}><g stroke="#fff" stroke-width="${k > 60 ? .8 : 1.15}" opacity="${dim ? .34 : .82}">${s}</g><rect class="ms" x="${mast - 3}" y="${top - 6}" width="6" height="${deck - top + 9}" fill="#fff"/><rect class="dk" x="-300" y="${deck}" width="1060" height="5" fill="#fff"/></svg>`, 'br');
  /* the deck, the mast and every cable overlap, so the bridge grows in one movement, outwards from the mast on both sides */
  tl.to($(e, '.dk'), [{ transform: 'scaleX(0)' }, { transform: 'none' }], 200, 1600, E.glide); tl.to($(e, '.ms'), [{ transform: 'scaleY(0)' }, { transform: 'none' }], 500, 1500, E.glide);
  $$(e, '.cb').forEach((l, i) => { const a = 1250 + (1 - us[i]) * 1300; tl.to(l, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], a, 1700, E.glide); tl.to(l, [{ opacity: 0 }, { opacity: 1 }], a, 500, E.soft); });
return { x: R ? 430 - mast - 13 : mast - 13, y: top - 32, w: 26, h: 26 };
};
S['requests.yes'] = { dur: 8000, build(c) {
  const { tl, fg, bg, t, d, mx } = c, n = d.n; bg.classList.add('g-violet'); const q = bridge(c, n);
  add(fg, lines(t.h), 'head t-light'); tl.lines($(fg, '.head'), 500, 110); add(fg, `<b>${n}</b><div><strong>${esc(t.u)}</strong><p class="p">${esc(t.s)}</p></div>`, 'br-f'); const b = $(fg, '.br-f b'); roll(c, b, n, 1250, 2600); tl.fade($(fg, '.br-f div'), 2200, 1200);
  return { ink: 'light', sq: [{ x: q.x, y: 680, w: 26, h: 26 }, { at: 500, dur: 1500, ...q, ease: E.glide }] };
} };
S['requests.no'] = { dur: 7000, build(c) {
  const { tl, fg, bg, t } = c; bg.classList.add('g-violet'); const q = bridge(c, 26, true); add(fg, lines(t.h), 'head t-light'); tl.lines($(fg, '.head'), 500, 110); add(fg, `<p class="p">${esc(t.s)}</p>`, 'br-p'); sub(c, 2300);
  return { ink: 'light', sq: [{ x: q.x, y: 680, w: 26, h: 26 }, { at: 500, dur: 1500, ...q, ease: E.glide }] };
} };

/* 08 ------------------------------------------------------------------ services: three fields, sized by real use, revealed third to first */
S['services.yes'] = { dur: 8000, trans: 'cols', build(c) {
  const { tl, fg, bg, t, d, mx, L, R } = c, ls = d.list, m = ls.length, y0 = m === 1 ? 330 : 296, tot = 932 - y0, sum = ls.reduce((a, s) => a + s[1], 0), mn = 148; bg.style.background = '#FFFFFF';
  let hs = ls.map(s => Math.max(mn, tot * s[1] / sum)); const ex = hs.reduce((a, b) => a + b, 0) - tot, fl = hs.map(x => x - mn), fs = fl.reduce((a, b) => a + b, 0) || 1; hs = hs.map((x, i) => x - ex * fl[i] / fs);
  const col = [[P, W], [M, W], ['#E4CAF6', P]]; let y = y0; ls.forEach((s, i) => { const [bgc, ink] = col[i], b = add(fg, `<em>${s[1]}</em><div><b>${esc(J.pick(J.copy.service[s[0]], L))}</b><small>${L === "ar" && s[1] < 3 ? (s[1] === 1 ? "مرة واحدة" : "مرتان") : s[1] + " " + esc(t.x(s[1]))}</small></div>`, 'jsv r' + i), hh = hs[i]; b.style.cssText = css({ top: y, height: i === m - 1 ? hh + 300 : hh, background: bgc, color: ink }); const em = $(b, 'em'); const lift = i === m - 1 ? 26 : 0; fit(em, 205, (hh - lift) * 1.08); em.style.top = (hh - lift) / 2 + "px"; 
    const at = 500 + (m - 1 - i) * 850; tl.to(b, [{ transform: `translateY(${932 - y + 300}px)` }, { transform: 'none' }], at, 1000); tl.to($(b, 'em'), [{ transform: `translate(${R ? -30 : 30}%,-50%)`, opacity: 0 }, { transform: 'translate(0,-50%)', opacity: 1 }], at + 250, 1100); tl.fade($(b, 'div'), at + 400); y += hh; });
  add(fg, lines(t.h), 'head t-dark'); tl.lines($(fg, '.head'), 300, 110); const f = 500 + (m - 1) * 850;
  return { ink: 'dark', sq: [{ x: mx(390, 40), y: 932, w: 40, h: 40 }, { at: f, dur: 1000, y: y0 - 40, ease: E.out }], say: [...t.h, ...ls.map(s => `${J.pick(J.copy.service[s[0]], L)}, ${s[1]} ${t.x(s[1])}`)].join(' ') };
} };
S['services.no'] = { dur: 7000, trans: 'cols', build(c) {
  const { tl, fg, bg, t, mx } = c; bg.style.background = '#FFFFFF'; const g = add(bg, '', 'core'), s = 430 / 4, cols = ['#E4CAF6', P, '#EDDCF9', M, P, '#E4CAF6', M, '#EDDCF9', '#EDDCF9', M, P, '#E4CAF6'];
  cols.forEach((k, i) => { const e = add(g, '', 'tile'); e.style.cssText = css({ left: (i % 4) * s, top: 932 - 3 * s + Math.floor(i / 4) * s, width: s + .5, height: s + .5, background: k }); tl.to(e, [{ transform: 'scale(0)' }, { transform: 'none' }], 500 + ((i * 5) % 12) * 80, 800); });
  add(fg, lines(t.h) + `<p class="p">${esc(t.s)}</p>`, 'head t-dark'); tl.lines(fg, 300, 110); sub(c, 1300); return { ink: 'dark', sq: [{ x: mx(0, s), y: 932 - 3 * s, w: s, h: s }, { at: 1500, dur: 700, x: mx(2 * s, s) }, { at: 2500, dur: 700, y: 932 - 2 * s }] };
} };

/* 09 ------------------------------------------------------------------ training: a photograph seen through rising steps */
S['training.yes'] = { img: ['learn'], dur: 8000, trans: 'push', build(c) {
  const { tl, fg, bg, t, d, R, mx } = c, n = d.n, k = clamp(n, 1, 5); bg.style.background = W; const core = add(bg, '', 'core'), w = 430 / k, tops = Array.from({ length: k }, (_, i) => k === 1 ? 470 : 690 - (690 - 392) * i / (k - 1));
  tops.forEach((y, i) => { const e = add(core, '<i></i>', 'stp'), x = R ? 430 - w * (i + 1) : w * i; e.style.cssText = css({ left: x, top: y, width: w + .6, height: 932 - y + 200 }); $(e, 'i').style.cssText = `background-image:url(${img('learn')});width:675px;height:640px;left:${-x - 122}px;top:${340 - y}px`; tl.to(e, [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], 500 + i * 320, 1200, E.io); });
  add(core, '', 'sh-b2'); add(fg, lines(t.h), 'head t-dark'); tl.lines($(fg, '.head'), 300, 110);
  add(fg, `<b>${n}</b><span>${t.u.filter(Boolean).map(esc).join('<br>')}</span>`, 'tr-n' + (k > 3 ? ' sm' : '')); tl.to($(fg, '.tr-n b'), [{ transform: 'translateY(50%)', opacity: 0 }, { transform: 'none', opacity: 1 }], 900, 1100); tl.fade($(fg, '.tr-n span'), 1500); add(fg, `<p class="p">${esc(t.s)}</p>`, 'tr-p'); sub(c, 2100);
  const q = 34, at = i => ({ x: mx(w * i + (w - q) / 2, q), y: tops[i] - q }); return { ink: 'dark', sq: [{ ...at(0), y: 932, w: q, h: q }, ...tops.map((_, i) => ({ at: 700 + i * 380, dur: 620, ...at(i), ease: E.io }))] };
} };
S['training.no'] = { img: ['writing'], dur: 7500, trans: 'push', build(c) {
  const { tl, fg, bg, t, mx } = c; bg.style.background = W; const ph = add(bg, `<img src="${img('writing')}" alt="">`, 'tn-ph'); tl.to(ph, [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }], 200, 1300, E.io); tl.to(ph.firstChild, [{ transform: 'scale(1.14)' }, { transform: 'none' }], 200, 7000, E.soft);
  add(fg, lines(t.h) + `<p class="p">${esc(t.s)}</p>`, 'foot t-dark'); tl.lines(fg, 900, 120); sub(c, 1700); return { ink: 'light', sq: [{ x: mx(28, 56), y: 120, w: 56, h: 56 }, { at: 200, dur: 1300, x: mx(28, 56), y: 604 }] };
} };

/* 10 ------------------------------------------------------------------ annual leave: the slowest scene. The square becomes a low sun */
S['leave.yes'] = { img: ['shore'], dur: 8500, trans: 'fade', build(c) {
  const { tl, fg, bg, t, d, mx } = c, ph = add(bg, `<img src="${img('shore')}" alt="">`, 'cover shore'); tl.to(ph, [{ transform: 'scale(1.12)' }, { transform: 'scale(1.02)' }], 0, 8500, E.lin); add(bg, '', 'shore-g');
  add(fg, `<b>${d.n}</b><span>${esc(t.u)}</span>`, 'lv'); tl.to($(fg, '.lv b'), [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }], 600, 2400, E.soft); tl.fade($(fg, '.lv span'), 1700, 1200); add(fg, lines(t.h) + `<p class="p">${esc(t.s)}</p>`, 'foot'); tl.lines($(fg, '.foot'), 1900, 160, 1400); tl.fade($(fg, '.p'), 2800, 1200);
  return { ink: 'light', sq: [{ x: mx(334, 30), y: 300, w: 30, h: 30, o: 0 }, { at: 400, dur: 5200, y: 446, o: 1, ease: E.soft }] };
} };
S['leave.used'] = { img: ['palms'], dur: 8500, trans: 'fade', build(c) {
  const { tl, fg, bg, t, mx } = c, ph = add(bg, `<img src="${img('palms')}" alt="">`, 'cover palms'); tl.to(ph, [{ transform: 'translateX(-3%) scale(1.08)' }, { transform: 'translateX(3%) scale(1.08)' }], 0, 9000, E.lin); add(bg, '', 'palms-g');
  add(fg, lines(t.h), 'lu'); tl.lines($(fg, '.lu'), 700, 220, 1600); add(fg, `<p class="p">${esc(t.s)}</p>`, 'lu-p'); tl.fade($(fg, '.p'), 2300, 1200); return { ink: 'light', sq: [{ x: mx(28, 26), y: 380, w: 26, h: 26, o: 0 }, { at: 500, dur: 4000, y: 452, o: 1, ease: E.soft }] };
} };

/* 11 ------------------------------------------------------------------ health: window light on a wall. No numbers, no symbols */
const care = { dur: 8500, trans: 'fade', ink: 'dark', build(c) {
  const { tl, fg, bg, t, mx, R } = c; bg.style.background = 'linear-gradient(200deg,#E4CAF6,#EDDCF9 58%,#FFFFFF)'; const w = add(bg, '<i></i><i></i><i></i><i></i><i></i><i></i>', 'wall'); if (R) { const o = add(bg, "", "cover"); o.style.scale = "-1 1"; o.append(w); } tl.to(w, [{ opacity: 0 }, { opacity: 1 }], 0, 2600, E.soft); $$(w, 'i').forEach(i => tl.to(i, [{ transform: 'translate(-26px,16px)' }, { transform: 'translate(22px,-12px)' }], 0, 9000, E.lin));
  add(fg, lines(t.h) + `<p class="p">${esc(t.s)}</p>` + (t.b ? `<p class="p2">${esc(t.b)}</p>` : ''), 'care'); tl.stag($$(fg, '.li'), [{ opacity: 0 }, { opacity: 1 }], 700, 1700, 350, E.soft); tl.fade($(fg, '.p'), 1900, 1500, 6); t.b && tl.fade($(fg, '.p2'), 2700, 1500, 6);
  return { sq: [{ x: mx(30, 22), y: 640, w: 22, h: 22 }, { at: 0, dur: 2200, c: '#D2A7F0', y: 632, w: 14, h: 14, ease: E.soft }] };
} };
S['sick.yes'] = care; S['sick.no'] = care;

/* 12 ------------------------------------------------------------------ accompany: two forms, one leaning on the other */
S['accompany.yes'] = { dur: 8000, trans: 'fade', build(c) {
  const { tl, fg, bg, t, mx, R } = c; bg.classList.add('g-dusk'); const a = add(fg, '', 'ac-a'), g = add(fg, '', 'ac-g'); a.style.left = mx(118, 118) + 'px'; tl.to(a, [{ transform: 'translateY(50px)', opacity: 0 }, { transform: 'none', opacity: 1 }], 200, 1500, E.soft); tl.to(g, [{ transform: 'scaleX(0)' }, { transform: 'none' }], 200, 1500, E.io);
  add(fg, lines(t.h) + `<p class="p">${esc(t.s)}</p>`, 'foot t-dark'); tl.lines(fg, 2300, 150, 1200); tl.fade($(fg, '.p'), 3100, 1100);
  const z = 88, th = 13, a1 = th * Math.PI / 180, cs = Math.cos(a1) * z, sn = Math.sin(a1) * z; return { ink: 'dark', sq: [{ x: mx(388, z), y: 612 - z, w: z, h: z }, { at: 600, dur: 1500, x: mx(250, z), ease: E.soft }, { at: 2000, dur: 900, x: R ? 194 - cs : 236, y: R ? 612 - cs - sn : 612 - cs, r: R ? th : -th, ease: E.io }] };
} };

/* 13 ------------------------------------------------------------------ life moments: an editorial spread that grows with the milestones */
const LP = { newborn: ['newborn', '50% 60%'], marriage: ['henna', '50% 40%'], education: ['writing', '60% 50%'] };
S['life.yes'] = { img: d => d.list.map(k => LP[k][0]), dur: 9000, trans: 'push', build(c) {
  const { tl, fg, bg, t, d, mx, L } = c, k = d.list.length; bg.style.background = W;
  const box = { 1: [[72, 262, 358, 452]], 2: [[150, 262, 280, 306], [28, 486, 196, 226]], 3: [[176, 258, 254, 270], [0, 420, 164, 214], [176, 540, 172, 172]] }[k];
  d.list.forEach((m, i) => { const [x, y, w, hh] = box[i], f = add(fg, `<img src="${img(LP[m][0])}" alt="" style="object-position:${LP[m][1]}">`, 'lf'); f.style.cssText = css({ left: mx(x, w), top: y, width: w, height: hh }); tl.to(f, [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], 500 + i * 450, 1300, E.io); tl.to(f.firstChild, [{ transform: 'scale(1.25)' }, { transform: 'none' }], 500 + i * 450, 3200, E.soft); });
  add(fg, lines(t.h), 'head t-dark'); tl.lines($(fg, '.head'), 300, 120, 1100); add(fg, d.list.map(m => `<li>${esc(J.copy.life[m][L])}</li>`).join('') + `<p class="p">${esc(t.s)}</p>`, 'lf-t k' + k); tl.stag($$(fg, 'li'), [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], 1700, 900, 160); sub(c, 2500);
  const b = box[0], z = 44; return { ink: 'dark', sq: [{ x: mx(b[0], b[2]), y: b[1] + b[3] - 4, w: b[2], h: 4 }, { at: 500, dur: 1500, x: mx(b[0] - z, z), y: b[1] - (k === 1 ? 0 : 0), w: z, h: z }], say: [...t.h, ...d.list.map(m => J.copy.life[m][L]), t.s].join('. ') };
} };
S['life.no'] = { img: ['evening'], dur: 7500, trans: 'push', build(c) {
  const { tl, fg, bg, t, mx } = c, ph = add(bg, `<img src="${img('evening')}" alt="">`, 'cover evening'); tl.to(ph, [{ transform: 'scale(1.1)' }, { transform: 'none' }], 0, 7500, E.soft); add(bg, '', 'evening-g'); add(fg, lines(t.h) + `<p class="p">${esc(t.s)}</p>`, 'head t-light ev'); tl.lines(fg, 600, 150, 1200); sub(c, 1700);
  return { ink: 'light', sq: [{ x: mx(28, 30), y: 600, w: 30, h: 30 }, { at: 600, dur: 1600, y: 432, w: 22, h: 22 }] };
} };

/* 14 ------------------------------------------------------------------ benefits: a roll call. The square marks each one as it arrives */
S['benefits.yes'] = { dur: 8000, trans: 'cols', build(c) {
  const { tl, fg, bg, t, d, mx, L, R } = c, k = d.list.length, solo = d.n === 1, first = d.page === 0; bg.classList.add('g-deep'); const beam = add(bg, '', 'beam'); if (R) beam.style.scale = '-1 1'; tl.to(beam, [{ opacity: 0 }, { opacity: 1 }], 200, 2200, E.soft);
  if (first) { add(fg, lines(t.h), 'head t-light'); tl.lines($(fg, '.head'), 300, 110); }
  if (!solo) { add(fg, `<b>${d.n}</b><span>${esc(t.u)}</span>`, 'bn-n' + (first ? '' : ' cont')); tl.fade($(fg, '.bn-n'), first ? 900 : 200); }
  const ul = add(fg, d.list.map(b => `<li><span class="ln"><span class="li">${esc(J.pick(J.copy.benefit[b], L))}</span></span></li>`).join(''), 'bn' + (solo ? ' solo' : k > 3 || !first ? ' many' : '') + (first ? '' : ' cont'));
  const ls = $$(ul, 'li'), g = solo ? 0 : 520, st = first ? 1300 : 400, q = 14; ls.forEach((l, i) => tl.to($(l, '.li'), [{ transform: 'translateY(115%)' }, { transform: 'none' }], st + i * g, 1000)); add(fg, `<p class="p">${esc(t.s)}</p>`, 'bn-p'); sub(c, st + k * g + 200);
  const at = i => ({ x: mx(28, q), y: ul.offsetTop + ls[i].offsetTop + parseFloat(getComputedStyle(ls[i]).fontSize) * .56 - q / 2 + 2 });
  return { ink: 'light', dur: 6000 + k * 700, sq: [{ ...at(0), w: q, h: q, y: at(0).y - 60, o: 0 }, ...ls.map((_, i) => ({ at: st - 100 + i * g, dur: 460, ...at(i), o: 1 }))], say: [...(first ? t.h : []), d.n, t.u, ...d.list.map(b => J.pick(J.copy.benefit[b], L)), t.s].join('. ') };
} };
S['benefits.no'] = { dur: 7000, trans: 'cols', build(c) {
  const { tl, fg, bg, t, L, mx, R } = c; bg.classList.add('g-deep'); const w = add(bg, Object.values(J.copy.benefit).map(b => `<span>${esc(J.pick(b, L))}</span>`).join(''), 'bw core'); tl.stag(w.children, [{ opacity: 0, transform: `translateX(${R ? -40 : 40}px)` }, { opacity: 1, transform: 'none' }], 300, 1400, 90, E.soft);
  add(fg, lines(t.h) + `<p class="p">${esc(t.s)}</p>`, 'foot'); tl.lines(fg, 900, 120); sub(c, 1700); return { ink: 'light', sq: [{ x: mx(28, 26), y: 700, w: 26, h: 26 }, { at: 700, dur: 900, y: 640 }] };
} };

/* 15 ------------------------------------------------------------------ attendance: one ray for every workday, closing into a full ring inside the screen */
S['attendance.yes'] = { dur: 8500, trans: 'rise', build(c) {
  const { tl, fg, bg, t, d, R, mx } = c, n = d.of, on = d.n; bg.style.background = '#FFFFFF'; const cx = 215, cy = 506, r0 = 132, r1 = 187; let s = '';
  const an = i => Math.PI / 2 + (R ? 1 : -1) * (i + .5) / n * 2 * Math.PI, base = '#E4CAF6', l0 = r0 + 20, rays = [];
  for (let i = 0; i < n; i++) { const a = an(i); rays.push({ x: Math.cos(a), y: -Math.sin(a), l: i < on ? r1 - (i % 5 === 4 ? 0 : 9) : l0, c: i < on ? hex(M, P, Math.min(1, i / on * 1.15)) : base, u: -1 }); s += '<line/>'; }
  const e = add(bg, `<svg viewBox="0 0 430 932">${s}</svg>`, 'core sun'), L0 = $$(e, 'line'), at = 700, du = 3600, soft = 30, f1 = v => v.toFixed(2);
  L0.forEach((l, i) => { const q = rays[i]; l.setAttribute('x1', f1(cx + q.x * r0)); l.setAttribute('y1', f1(cy + q.y * r0)); });
  /* a wide, soft front: about thirty rays are always growing at once, just behind the square */
  tl.to(e, [{ opacity: 0 }, { opacity: 1 }], 150, 1100, E.soft);
  tl.fn(at, du + 500, (_, T) => { const k = J.ease(E.glide, (T - at) / du) * (on - 1) + Math.max(0, T - at - du) / 500 * soft; rays.forEach((q, i) => { const v = i < on ? clamp((k - i) / soft) : 1, u = v * v * (3 - 2 * v); if (u === q.u) return; q.u = u; const len = l0 + (q.l - l0) * u, m = L0[i]; m.setAttribute('x2', f1(cx + q.x * len)); m.setAttribute('y2', f1(cy + q.y * len)); m.setAttribute('stroke', i < on ? mixRgb(base, q.c, Math.min(1, u * 1.6)) : base); }); });
  add(fg, `<b>${on}</b><span>${esc(t.u)}</span><small>${esc(t.s)}</small>`, 'at'); roll(c, $(fg, '.at b'), on, at, du); tl.fade($(fg, ".at > span"), 900, 1200); tl.fade($(fg, '.at small'), 1050, 1200); add(fg, lines(t.h), 'head t-dark'); tl.lines($(fg, '.head'), 300, 110, 1100);
  const q = 12, pt = i => { const a = an(i); return { x: cx + Math.cos(a) * (r0 - 14) - q / 2, y: cy - Math.sin(a) * (r0 - 14) - q / 2 }; };
  return { ink: 'dark', sq: [{ ...pt(0), w: q, h: q }, { at, dur: du, f: p => pt(p * (on - 1)), ease: E.glide }], say: [...t.h, on, t.u, t.s].join(' ') };
} };

/* 16 ------------------------------------------------------------------ promotion: darkness, a pause, then lift */
S['promotion.yes'] = { dur: 10000, trans: 'fade', build(c) {
  const { tl, fg, bg, t, d, mx, R } = c; bg.style.background = '#1D252D'; const lt = add(bg, '', 'pr-l'), bm = add(bg, '', 'pr-b'); const X = 64; bm.style.left = `calc(50% - 215px + ${mx(X, 58)}px)`;
  add(fg, lines(t.a), 'pr-a'); tl.stag($$(fg, '.pr-a .li'), [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], 400, 1200, 250); tl.to($(fg, '.pr-a'), [{ opacity: 1 }, { opacity: 0 }], 2300, 350, E.in, 'forwards');
  tl.to(bm, [{ transform: 'scaleY(0)' }, { transform: 'none' }], 2700, 1300, E.io); tl.to(lt, [{ opacity: 0, transform: 'translateY(30%)' }, { opacity: 1, transform: 'none' }], 2900, 1900, E.soft);
  const nb = add(fg, Array.from({ length: 5 }, (_, i) => `<b class="${i ? 'o' : ''}">${d.grade}</b>`).join(''), 'pr-n'); nb.dir = 'ltr'; const bs = $$(nb, 'b'); bs.forEach((b, i) => { b.style.top = i * 74 + 'px'; if (i) b.style.opacity = .62 - i * .12; tl.to(b, [{ transform: `translateY(${620 - i * 60}px)`, opacity: 0 }, { transform: 'none', opacity: i ? .62 - i * .12 : 1 }], 3000 + i * 90, 1700); });
  const g = add(fg, esc(t.g), 'pr-g'); tl.fade(g, 4100); add(fg, lines(t.h), 'pr-h'); tl.lines($(fg, '.pr-h'), 4300, 130, 1100);
  return { ink: 'light', sq: [{ x: mx(X, 58), y: 837, w: 58, h: 58, o: 0 }, { at: 100, dur: 900, o: 1 }, { at: 2700, dur: 1300, y: 150 }], say: [...t.a, t.g, d.grade, ...t.h].join(' ') };
} };
S['promotion.no'] = { dur: 7500, trans: 'fade', build(c) {
  const { tl, fg, bg, t, mx, R } = c; bg.style.background = '#4F008C'; const core = add(bg, '', 'core'), u = 71.7; const hs = [1, 2, 2, 3, 4, 5]; let k = 0;
  hs.forEach((n, x) => { for (let y = 0; y < n; y++) { const e = add(core, '', 'blk'); e.style.cssText = css({ left: mx(x * u, u), top: 640 - (y + 1) * u, width: u, height: y ? u : u + .5, background: hex(P, M, .25 + (x + y) * .075) }); tl.to(e, [{ transform: 'translateY(-420px)', opacity: 0 }, { transform: 'none', opacity: 1 }], 350 + x * 190 + y * 90, 800); } });
  add(fg, lines(t.h) + `<p class="p">${esc(t.s)}</p>`, 'foot'); tl.lines(fg, 1200, 120); sub(c, 2100); const q = i => ({ x: mx(i * u, u), y: 640 - (hs[i] + 1) * u }); return { ink: 'light', sq: [{ ...q(0), w: u, h: u }, ...[1, 3, 4, 5].map((i, j) => ({ at: 1300 + j * 520, dur: 480, ...q(i) }))] };
} };

/* 17 ------------------------------------------------------------------ performance: the words themselves outgrow the frame */
S['performance.yes'] = { dur: 8500, trans: 'window', build(c) {
  const { tl, fg, bg, t, d, L, mx, R } = c, w = J.copy.rating[d.r][L]; bg.style.background = W; const fr = add(fg, '', 'pf-f'); tl.to(fr, [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }], 300, 1500, E.io);
  add(fg, lines(t.a), 'pf-a'); tl.lines($(fg, '.pf-a'), 500, 110); const b = add(fg, w.map((x, i) => `<span class="ln"><span class="li">${esc(x)}</span></span>`).join(''), 'pf-w'); const ls = $$(b, '.li'); fit(ls[0], 392, 190); fit(ls[1], 402, 150); ls[0].style.fontWeight = 800; ls[1].style.fontWeight = 300; fit(ls[0], 392, 190); fit(ls[1], 402, 150);
  tl.to(ls[0], [{ transform: 'translateY(170%)' }, { transform: 'none' }], 1500, 1500); tl.to(ls[1], [{ transform: 'translateY(170%)' }, { transform: 'none' }], 1750, 1500); add(fg, `<p class="p">${esc(t.s)}</p>`, 'pf-p'); sub(c, 3000);
  return { ink: 'dark', sq: [{ x: mx(64, 24), y: 236, w: 24, h: 24 }, { at: 300, dur: 1500, x: mx(342, 24), y: R ? 732 : 676 }], say: [...t.a, ...w, t.s].join(' ') };
} };
S['performance.no'] = { dur: 7500, trans: 'window', build(c) {
  const { tl, fg, bg, t, mx, L } = c; bg.style.background = P; const b = add(fg, t.w.map((x, i) => `<span class="ln"><span class="li">${esc(x)}</span></span>`).join(''), 'ty'), ls = $$(b, '.li'); ls.forEach((l, i) => { l.style.fontWeight = i ? 800 : 300; fit(l, i ? 400 : 392, 230); }); tl.lines(b, 500, 260, 1500); add(fg, `<p class="p">${esc(t.s)}</p>`, 'ty-p'); sub(c, 1900);
  return { ink: 'light', sq: [{ x: mx(28, 40), y: 160, w: 40, h: 40 }, { at: 500, dur: 1500, x: mx(362, 40), y: 160 }] };
} };

/* 18 ------------------------------------------------------------------ closing: the 6 turns over to 7, and the square comes home */
S['closing.yes'] = { img: ['city', 'tower'], dur: 9500, trans: 'fade', build(c) {
  const { tl, fg, bg, t, mx, L } = c; bg.style.background = N; const dawn = add(bg, '', 'dawn'); tl.to(dawn, [{ opacity: 0 }, { opacity: 1 }], 1500, 3000, E.soft);
  const yr = yearType(c, [2, 0, 2, 6], 'city', 112, ['18%', '74%']), nw = yearType(c, [2, 0, 2, 7], 'tower', 112, ['40%', '88%']); yr.classList.add('end'); nw.classList.add('end'); const o = $$(yr, '.dg'), k = $$(nw, '.dg');
  [0, 1, 2].forEach(i => { tl.to(k[i], [{ opacity: 0 }, { opacity: 1 }], 1700 + i * 150, 1400, E.soft); tl.to(o[i], [{ opacity: 1 }, { opacity: 0 }], 2300 + i * 150, 1100, E.soft); });
  tl.to(o[3], [{ clipPath: 'inset(0 0 0 0)', transform: 'none' }, { clipPath: 'inset(0 0 100% 0)', transform: 'translateY(-22%)' }], 1300, 1000, E.io); tl.to(k[3], [{ clipPath: 'inset(100% 0 0 0)', transform: 'translateY(22%)' }, { clipPath: 'inset(0 0 0 0)', transform: 'none' }], 1400, 1100, E.io);
  add(fg, lines(t.h) + `<p class="p">${esc(t.s)}</p><p class="y">${esc(t.y)}</p>`, 'end-c'); tl.lines($(fg, '.end-c'), 2500, 130, 1100); sub(c, 3300); tl.fade($(fg, '.y'), 3700);
  const U = J.copy.ui; add(fg, `<button data-a="replay" class="b1">${U.replay[L]}</button><button data-a="done" class="b2">${U.done[L]}</button>`, 'end-b'); tl.fade($(fg, '.end-b'), 4300); const lg = add(fg, J.LOGO('#fff', ''), 'end-l'); tl.fade(lg, 4300, 700, 0);
  return { ink: 'light', stay: true, sq: [{ x: 196, y: 292, w: 30, h: 30 }, { at: 1300, dur: 1100, x: 366, y: 292, w: 30, h: 30 }, { at: 3900, dur: 1100, x: 155, y: 842, w: 5.07, h: 5.07 }], say: [...t.h, t.s, t.y].join(' ') };
} };
/* shared with scenes27.js and persona2.js */
J.kit = { add, $, $$, css, sub, hex, P, M, W, C, LV, bridge, roll };
})();
