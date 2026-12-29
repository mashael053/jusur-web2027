/* Your 2026 Story: timeline, travelling square, player and gestures. No dependencies. */
(() => {
const J = window.J26 = window.J26 || {};
J.base = J.base || (document.currentScript ? document.currentScript.src.replace(/[^/]*$/, '') : './recap/');

/* ---------- easing ---------- */
const bez = (a, b, c, d) => x => { if (x <= 0) return 0; if (x >= 1) return 1; let t = x;
  for (let i = 0; i < 8; i++) { const u = 1 - t, f = 3*u*u*t*a + 3*u*t*t*c + t*t*t - x, g = 3*u*u*a + 6*u*t*(c - a) + 3*t*t*(1 - c); if (Math.abs(f) < 1e-4 || !g) break; t -= f / g; }
  const u = 1 - t; return 3*u*u*t*b + 3*u*t*t*d + t*t*t; };
J.E = { out: 'cubic-bezier(.16,1,.3,1)', io: 'cubic-bezier(.7,0,.18,1)', soft: 'cubic-bezier(.3,.1,.2,1)', glide: 'cubic-bezier(.5,.02,.12,1)', lin: 'linear', in: 'cubic-bezier(.6,0,.9,.4)' };
const F = {}; for (const k in J.E) { const m = J.E[k].match(/-?[\d.]+/g); F[J.E[k]] = m && m.length === 4 ? bez(...m.map(Number)) : x => Math.min(1, Math.max(0, x)); }
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
J.ease = (e, x) => F[e](clamp(x)); J.clamp = clamp;

/* ---------- timeline: every motion in a scene hangs off one clock ---------- */
class TL {
  constructor() { this.an = []; this.fns = []; this.end = 0; }
  to(el, kf, at, dur, ease = J.E.out, fill = 'both') {
    if (!el) return this;
    (el.length != null && !el.tagName ? [...el] : [el]).forEach(n => { const a = n.animate(kf, { delay: at, duration: dur, easing: ease, fill }); a.pause(); this.an.push([a, at + dur]); });
    this.end = Math.max(this.end, at + dur); return this;
  }
  stag(els, kf, at, dur, gap, ease) { [...els].forEach((e, i) => this.to(e, kf, at + i * gap, dur, ease)); return this; }
  fn(at, dur, cb, ease = J.E.lin) { this.fns.push({ at, dur, cb, ease, last: -1 }); this.end = Math.max(this.end, at + dur); return this; }
  lines(root, at, gap = 90, dur = 900) { return this.stag(root.querySelectorAll('.li'), [{ transform: 'translateY(118%)' }, { transform: 'none' }], at, dur, gap); }
  fade(el, at, dur = 700, y = 14) { return this.to(el, [{ opacity: 0, transform: `translateY(${y}px)` }, { opacity: 1, transform: 'none' }], at, dur); }
  tick(t) { for (const f of this.fns) { const p = f.dur ? clamp((t - f.at) / f.dur) : +(t >= f.at); if (p !== f.last) { f.last = p; f.cb(F[f.ease](p), t); } } }
  seek(t) { this.an.forEach(([a, e]) => { a.pause(); a.currentTime = Math.min(t, e); }); this.fns.forEach(f => f.last = -1); this.tick(t); }
  play() { this.an.forEach(([a, e]) => { if (a.currentTime < e) a.play(); }); }
  pause() { this.an.forEach(([a, e]) => { if (a.playState === 'running') a.pause(); }); }
  kill() { this.an.forEach(([a]) => a.cancel()); this.an = []; this.fns = []; }
}

/* ---------- helpers used by scenes ---------- */
const h = (html, cls) => { const d = document.createElement('div'); d.className = cls || ''; d.innerHTML = html; return d; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
J.h = h; J.esc = esc;
J.lines = (arr, cls = '') => `<div class="lines ${cls}">${arr.map(l => `<span class="ln"><span class="li">${esc(l)}</span></span>`).join('')}</div>`;
J.img = n => J.base + 'img/' + n + '.jpg';
J.fit = (el, w, max = 900) => { el.style.fontSize = '100px'; const s = Math.min(max, 100 * w / el.offsetWidth); el.style.fontSize = s + 'px'; return s; };
J.LOGO = (word, dot) => `<svg viewBox="130.7 480.3 378.6 119.4" aria-hidden="true" class="jy-logo"><g fill="${word}">
<path d="M130.77 583.68h25.7c3.78 0 6.1-2.03 6.1-6.53v-64.98h-15.83v-15.96h33.96v82.97c0 12.33-7.25 20.46-22.63 20.46h-27.3z"/>
<path d="M271.64 496.21v74.42h-18.13v-9c-5.94 7.11-14.65 11.17-25.09 11.17-16.83 0-26.98-11.6-26.98-29.01v-47.58h18.13v43.23c0 9.72 4.5 16.83 14.36 16.83 7.69 0 16.25-5.23 19.58-12.77v-47.29z"/>
<path d="M288.32 547.56h18.57c1.6 6.24 6.96 9.87 15.81 9.87 9.28 0 14.94-3.34 14.94-9 0-5.5-2.18-8.27-16.1-8.85-23.79-1.01-31.18-8.7-31.18-21.9 0-14.8 11.74-23.5 31.47-23.5 19.29 0 30.17 8.85 32.35 22.2h-18.13c-1.75-3.92-5.52-7.11-14.37-7.11-8.41 0-13.63 2.9-13.63 7.69 0 4.93 2.18 6.96 15.66 7.54 24.23 1.02 31.77 8.56 31.77 23.21 0 15.67-12.19 25.09-32.49 25.09-21.18 0-33.22-10.3-34.67-25.24"/>
<path d="M444.4 496.21v74.42h-18.13v-9c-5.95 7.11-14.65 11.17-25.1 11.17-16.82 0-26.97-11.6-26.97-29.01v-47.58h18.12v43.23c0 9.72 4.5 16.83 14.36 16.83 7.69 0 16.25-5.23 19.59-12.77v-47.29z"/>
<path d="M509.23 496.21v15.96h-9.13c-9.58 0-15.67 4.06-18.86 8.85v49.6h-18.13v-74.41h18.13v10.88c4.79-6.53 11.6-10.88 20.6-10.88z"/></g>
${dot ? `<path fill="${dot}" d="M146.64 496.24h-15.87v-15.88h15.87z"/>` : ''}</svg>`;

/* ---------- square: [{at,dur,x,y,w,h,c,o,r,ease}], evaluated at t ---------- */
const rgb = c => { const n = parseInt(c.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const mix = (a, b, p) => { const A = rgb(a), B = rgb(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * p).toString(16).padStart(2, '0')).join(''); };
const SQ0 = { x: 191, y: 442, w: 48, h: 48, c: '#FF375E', o: 1, r: 0 };
const lerpSq = (a, b, p) => { const o = {}; for (const k of ['x', 'y', 'w', 'h', 'o', 'r']) o[k] = a[k] + (b[k] - a[k]) * p; o.c = a.c === b.c ? a.c : mix(a.c, b.c, p); return o; };
const sqAt = (track, t) => { let s = { ...SQ0, ...track[0] };
  for (let i = 1; i < track.length; i++) { const k = track[i]; if (t < k.at) break; if (k.f) { s = { ...s, ...k.f(J.ease(k.ease || J.E.io, (t - k.at) / k.dur)) }; if (t < k.at + k.dur) break; continue; } const to = { ...s, ...k }; s = lerpSq(s, to, k.dur ? J.ease(k.ease || J.E.io, (t - k.at) / k.dur) : 1); if (t < k.at + (k.dur || 0)) break; }
  return s; };
J.sqAt = sqAt;

/* ---------- one scene instance ---------- */
J.fontsReady = null;
J.loadFonts = () => J.fontsReady = J.fontsReady || Promise.all([100, 300, 400, 500, 700, 800].map(w => document.fonts.load(`${w} 40px JY`, 'Aa2026قصتك')));

class Scene {
  constructor(host, item, emp, lang, dims) {
    this.item = item; this.lang = lang; const def = J.scenes[item.ch + '.' + item.v];
    this.bg = document.createElement('div'); this.bg.className = 'jy-bg'; this.fg = document.createElement('div'); this.fg.className = 'jy-fg';
    [this.bg, this.fg].forEach(n => { n.dataset.s = item.ch + '-' + item.v; n.dir = lang === 'ar' ? 'rtl' : 'ltr'; });
    host.bgs.append(this.bg); host.fgs.append(this.fg);
    this.tl = new TL(); this.tl.item = item;
    const R = lang === 'ar', t = J.text(item.ch, item.v, lang, item.data, emp);
    const c = { bg: this.bg, fg: this.fg, tl: this.tl, R, L: lang, t, d: item.data, emp, W: dims.W, H: dims.H, ox: (dims.W - 430) / 2, oy: (dims.H - 932) / 2, mx: (x, w = 0) => R ? 430 - x - w : x };
    const out = def.build(c) || {};
    /* a headline never leaves its column, in either language */
    this.fg.querySelectorAll('.lines').forEach(l => { const m = Math.max(...[...l.querySelectorAll('.li')].map(x => x.offsetWidth)), av = Math.min(376, l.clientWidth || 376); if (m > av) l.style.fontSize = parseFloat(getComputedStyle(l).fontSize) * av / m + 'px'; });
    this.ink = out.ink || def.ink || 'light'; this.track = out.sq || [{}]; this.dur = out.dur || def.dur || 7500; this.trans = out.trans || def.trans || 'window'; this.stay = !!out.stay; this.still = out.still || null;
    this.say = out.say || Object.values(t).flat(2).filter(v => typeof v === 'string' && v).join(' ');
  }
  seek(t) { this.tl.seek(t); }
  kill() { this.tl.kill(); this.bg.remove(); this.fg.remove(); }
}

/* ---------- frame: scales a 430 x 932 core into any phone ---------- */
J.Frame = class {
  constructor(root) {
    this.root = root; root.classList.add('jy'); root.innerHTML = '<div class="jy-stage"><div class="jy-bgs"></div><i class="jy-sq"></i><div class="jy-fgs"></div></div>';
    this.stage = root.firstChild; this.bgs = this.stage.children[0]; this.sq = this.stage.children[1]; this.fgs = this.stage.children[2]; this.measure();
  }
  measure() { const w = this.root.clientWidth || 430, hh = this.root.clientHeight || 932, k = Math.min(w / 430, hh / 932); this.k = k; this.dims = { W: w / k, H: hh / k };
    this.stage.style.cssText = `width:${w / k + 1}px;height:${hh / k + 1}px;transform:scale(${k});--ox:${(w / k - 430) / 2}px;--oy:${(hh / k - 932) / 2}px;--W:${w / k}px;--H:${hh / k}px`; }
  setSq(s) { this.cur = s; this.sq.style.transform = `translate3d(${s.x + this.dims.W / 2 - 215}px,${s.y + this.dims.H / 2 - 466}px,0) rotate(${s.r}deg) scale(${s.w / 100},${s.h / 100})`; this.sq.style.background = s.c; this.sq.style.opacity = s.o; }
  still(item, emp, lang, t) { this.sc && this.sc.kill(); const sc = this.sc = new Scene(this, item, emp, lang, this.dims); const at = t != null ? t : sc.still || 60000; sc.seek(at); this.setSq(sqAt(sc.track, at)); this.root.dataset.ink = sc.ink; return sc; }
};

/* ---------- player ---------- */
const IC = { x: '<path d="M6 6l12 12M18 6 6 18"/>', pause: '<path d="M8 5.5v13M16 5.5v13"/>', play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>', lock: '<path d="M7 11V8a5 5 0 0 1 10 0v3M5.5 11h13v9h-13z"/>' };
const ic = (n, s = 20, w = 1.9) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="square" aria-hidden="true">${IC[n]}</svg>`;

J.Player = class {
  /* o: {host, emp, lang, policy, start, from(sq start), reduced, manual (never moves on by itself), onclose, onstate, status(element to clone)} */
  constructor(o) {
    this.o = o; this.lang = o.lang || 'en'; this.emp = o.emp; this.ui = J.copy.ui; const U = k => this.ui[k][this.lang];
    this.seq = J.sequence(o.emp, o.policy || J.policy).seq; this.i = clamp(o.start || 0, 0, this.seq.length - 1);
    this.reduced = o.reduced != null ? o.reduced : matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = this.el = document.createElement('div'); el.className = 'jy-player'; el.dir = this.lang === 'ar' ? 'rtl' : 'ltr'; el.lang = this.lang; el.tabIndex = -1;
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', U('title'));
    el.innerHTML = `<div class="jy-view"></div><div class="jy-chrome"><div class="jy-bars" aria-hidden="true">${this.seq.map(() => '<span><i></i></span>').join('')}</div>
      <div class="jy-head"><div class="jy-id"><b>${U('title')}</b><small>${ic('lock', 11, 2.2)}${U('priv')}</small></div>
      <button class="jy-b" data-a="pause" aria-label="${U('pause')}">${ic('pause')}</button><button class="jy-b" data-a="close" aria-label="${U('close')}">${ic('x')}</button></div></div>
      <button class="jy-sr" data-a="prev">${U('prev')}</button><button class="jy-sr" data-a="next">${U('next')}</button><p class="jy-sr" aria-live="polite"></p>`;
    o.host.append(el);
    if (o.status) { const s = o.status.cloneNode(true); s.classList.add('jy-status'); el.append(s); }
    this.frame = new J.Frame(el.firstChild); this.fit(); this.bars = [...el.querySelectorAll('.jy-bars i')]; this.live = el.querySelector('[aria-live]'); this.pb = el.querySelector('[data-a=pause]');
    this.t = 0; this.paused = true; this.held = false; this.dead = false;
    this.ro = new ResizeObserver(() => { const d = this.frame.dims; this.frame.measure(); this.fit(); if (this.sc && (Math.abs(d.W - this.frame.dims.W) > 1 || Math.abs(d.H - this.frame.dims.H) > 1)) this.go(this.i, 0, true); }); this.ro.observe(el);
    this.gestures(); this.key = e => this.onkey(e); el.addEventListener('keydown', this.key); this.vis = () => { this.lastTs = 0; if (document.hidden) this.sync(); }; document.addEventListener('visibilitychange', this.vis);
  }
  fit() { this.el.style.setProperty('--k', this.el.clientWidth / 430); }
  async start() { await J.loadFonts(); if (this.dead) return; this.paused = false; this.go(this.i, 1, true); this.el.focus({ preventScroll: true }); this.loop = ts => { if (this.dead) return; this.raf = requestAnimationFrame(this.loop); this.step(ts); }; this.raf = requestAnimationFrame(this.loop); }
  get running() { return !this.paused && !this.held && !this.dead && !document.hidden; }
  sync() { if (!this.sc) return; this.running && !this.reduced ? this.sc.tl.play() : this.sc.tl.pause(); }
  step(ts) {
    const dt = this.lastTs ? Math.min(64, ts - this.lastTs) : 0; this.lastTs = ts; if (!this.running || !this.sc) return;
    this.t += dt; const sc = this.sc, t = this.t;
    if (!this.reduced) { sc.tl.tick(t);
      /* keep WAAPI and the clock together after a slow frame */
      const a = sc.tl.an.find(([a, e]) => a.playState === 'running'); if (a && Math.abs(a[0].currentTime - t) > 90) { sc.tl.an.forEach(([a, e]) => { if (a.playState === 'running') a.currentTime = Math.min(t, e); }); }
      let s = sqAt(sc.track, t); if (this.sqFrom && t < 700) s = lerpSq(this.sqFrom, s, J.ease(J.E.io, t / 700)); this.frame.setSq(s); this.wipe && this.wipe(t); }
    this.bars[this.i].style.transform = `scaleX(${clamp(t / sc.dur)})`;
    if (t >= sc.dur) { if (this.i < this.seq.length - 1) { if (!this.o.manual) this.go(this.i + 1, 1); /* manual: the story waits for a tap, a swipe or a key */ } else if (!this.completed) { this.completed = true; this.o.onstate && this.o.onstate({ i: this.i, n: this.seq.length, done: true }); } }
  }
  /* dir: 1 forward, -1 back, 0 redraw */
  go(i, dir = 1, first = false) {
    if (i < 0) i = 0; if (i >= this.seq.length) return; const F = this.frame, old = this.sc, prevSq = first ? this.o.from : F.cur; if (this.old) { this.old.kill(); this.old = null; }
    this.i = i; this.t = 0; this.completed = false; const sc = this.sc = new Scene(F, this.seq[i], this.emp, this.lang, F.dims); this.wipe = null; this.sqFrom = null;
    this.bars.forEach((b, k) => b.style.transform = `scaleX(${k < i ? 1 : 0})`); this.el.dataset.ink = sc.ink; F.root.dataset.ink = sc.ink;
    if (this.reduced) { sc.seek(60000); F.setSq(sqAt(sc.track, 60000)); old && old.kill(); sc.fg.animate([{ opacity: 0 }, { opacity: 1 }], 220); }
    else { sc.seek(0); this.sqFrom = prevSq || null; F.setSq(prevSq || sqAt(sc.track, 0));
      if (old) { this.old = old; old.tl.pause(); this.transition(old, sc, prevSq, dir); } this.sync(); }
    this.lastTs = 0;   // building a scene takes a moment: start its clock on the next frame, so nothing skips
    this.live.textContent = `${this.ui.of[this.lang](i + 1, this.seq.length)}. ${sc.say}`;
    this.o.onstate && this.o.onstate({ i, n: this.seq.length, done: false }); J.pre && J.pre(this.seq[i + 1]);
  }
  transition(old, sc, q, dir) {
    const { W, H } = this.frame.dims, ox = W / 2 - 215, oy = H / 2 - 466, back = dir < 0, D = back ? 460 : 760, type = back ? 'push' : sc.trans, R = this.lang === 'ar', s = (R ? -1 : 1) * (back ? -1 : 1);
    old.fg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: back ? 200 : 320, fill: 'forwards', easing: 'ease-out' });
    const fin = () => { sc.bg.style.clipPath = ''; sc.bg.style.transform = ''; old.kill(); if (this.old === old) this.old = null; this.wipe = null; };
    const L = q.x + ox, T = q.y + oy, r = W - L - q.w, b = H - T - q.h;
    const f = {
      window: p => { const u = 1 - p; sc.bg.style.clipPath = `inset(${T * u}px ${r * u}px ${b * u}px ${L * u}px)`; },
      push: p => { sc.bg.style.transform = `translate3d(${(1 - p) * W * s}px,0,0)`; old.bg.style.transform = `translate3d(${-p * W * .3 * s}px,0,0)`; },
      rise: p => { sc.bg.style.transform = `translate3d(0,${(1 - p) * H}px,0)`; old.bg.style.transform = `translate3d(0,${-p * H * .25}px,0)`; },
      cols: (p, x) => { const n = 4, pts = []; for (let c = 0; c < n; c++) { const k = R ? n - 1 - c : c, y = (1 - J.ease(J.E.io, clamp(x * 1.6 - k * .2))) * 100; pts.push(`${c * 100 / n}% ${y}%`, `${(c + 1) * 100 / n + .2}% ${y}%`); } sc.bg.style.clipPath = `polygon(0% 100%,${pts.join(',')},100% 100%)`; },
      fade: p => { sc.bg.style.opacity = p; }
    }[type] || (() => {});
    this.wipe = t => { const x = clamp(t / D); f(J.ease(J.E.io, x), x); if (x >= 1) { sc.bg.style.opacity = ''; fin(); } }; this.wipe(0);
  }
  next() { if (this.i < this.seq.length - 1) this.go(this.i + 1, 1); }
  prev() { this.t > 2500 || this.i === 0 ? this.go(this.i, 0) : this.go(this.i - 1, -1); }
  replay() { this.setPaused(false); this.go(0, 1); }
  setPaused(p) { this.paused = p; this.pb.innerHTML = ic(p ? 'play' : 'pause'); this.pb.setAttribute('aria-label', this.ui[p ? 'play' : 'pause'][this.lang]); this.el.classList.toggle('is-paused', p); this.sync(); }
  hold(v) { if (this.held === v) return; this.held = v; this.el.classList.toggle('is-held', v); this.sync(); }
  close() { if (this.closing) return; this.closing = true; this.hold(true); this.o.onclose ? this.o.onclose(this) : this.destroy(); }
  destroy() { this.dead = true; cancelAnimationFrame(this.raf); this.ro.disconnect(); document.removeEventListener('visibilitychange', this.vis); this.sc && this.sc.kill(); this.old && this.old.kill(); this.el.remove(); }
  act(a) { ({ pause: () => this.setPaused(!this.paused), close: () => this.close(), next: () => this.next(), prev: () => this.prev(), replay: () => this.replay(), done: () => this.close() }[a] || (() => {}))(); }
  onkey(e) { const R = this.lang === 'ar', k = e.key; if (k === 'Escape') this.close(); else if (k === 'ArrowRight') R ? this.prev() : this.next(); else if (k === 'ArrowLeft') R ? this.next() : this.prev();
    else if (k === ' ' && !e.target.closest('button')) this.setPaused(!this.paused); else if (k === 'Tab') { const f = [...this.el.querySelectorAll('button')], a = f[0], z = f[f.length - 1]; if (e.shiftKey && (this.el.getRootNode().activeElement === a || this.el.getRootNode().activeElement === this.el)) { z.focus(); e.preventDefault(); } else if (!e.shiftKey && this.el.getRootNode().activeElement === z) { a.focus(); e.preventDefault(); } return; } else return;
    e.preventDefault(); e.stopPropagation(); }
  gestures() {
    const el = this.el; let p = null;
    el.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) { e.stopPropagation(); this.act(b.dataset.a); } });
    el.addEventListener('contextmenu', e => e.preventDefault());
    el.addEventListener('pointerdown', e => { e.stopPropagation(); if (e.target.closest('button') || (e.button && e.pointerType === 'mouse')) return; const r = el.getBoundingClientRect(); p = { x: e.clientX, y: e.clientY, k: r.width / el.clientWidth || 1, l: r.left, w: r.width, at: performance.now(), m: '' };
      try { el.setPointerCapture(e.pointerId); } catch {} p.h = setTimeout(() => { if (p) { p.m = p.m || 'hold'; this.hold(true); } }, 180); });
    el.addEventListener('pointermove', e => { if (!p) return; const dx = (e.clientX - p.x) / p.k, dy = (e.clientY - p.y) / p.k;
      if ((!p.m || p.m === 'hold') && Math.hypot(dx, dy) > 12) { p.m = Math.abs(dx) > Math.abs(dy) ? 'x' : dy > 0 ? 'y' : 'n'; this.hold(true); }
      if (p.m === 'y') { const d = Math.max(0, dy), s = 1 - d / 2400; this.el.style.transform = `translateY(${d * .75}px) scale(${s})`; this.el.style.borderRadius = Math.min(40, d / 4) + 'px'; }
      if (p.m === 'x') this.frame.fgs.style.transform = `translateX(${dx * .22}px)`; });
    const up = e => { if (!p) return; const q = p, dx = (e.clientX - q.x) / q.k, dy = (e.clientY - q.y) / q.k; p = null; clearTimeout(q.h); const R = this.lang === 'ar'; this.frame.fgs.style.transform = '';
      if (e.type === 'pointercancel') { el.style.transform = el.style.borderRadius = ''; this.hold(false); return; }
      if (q.m === 'y') { if (dy > 110) { this.close(); return; } el.animate([{ transform: el.style.transform }, { transform: 'none' }], { duration: 260, easing: J.E.out }); el.style.transform = el.style.borderRadius = ''; this.hold(false); return; }
      this.hold(false); if (q.m === 'x') { if (Math.abs(dx) > 44) (dx < 0) !== R ? this.next() : this.goPrev(); return; } if (q.m) return;
      const f = (q.x - q.l) / q.w, back = R ? f > .66 : f < .34; back ? this.prev() : this.next(); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  }
  goPrev() { this.i ? this.go(this.i - 1, -1) : this.go(0, 0); }
};
J.pre = item => { if (!item) return; J.warm && setTimeout(() => J.warm(item), 4600); const s = J.scenes[item.ch + '.' + item.v]; (typeof s.img === 'function' ? s.img(item.data) : s.img || []).forEach(n => { const i = new Image(); i.src = J.img(n); i.decode && i.decode().catch(() => {}); (J.kept = J.kept || {})[n] = i; }); };
})();
