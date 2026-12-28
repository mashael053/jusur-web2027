/* Liquid Glass for the navigation (Version 27 Dec, user, 27 Dec, 19:10): tab bar, assistant, quick actions, and the header capsules.
   Apple's own material exists only in native code (UITabBarController, .glassEffect() in iOS 26). This is the closest the web can get:
   Chrome bends what is behind the rim with a displacement map. Safari and Firefox cannot do that to a backdrop, so there the rim is lit and brightened instead.
   In the real app, use Apple's components, not this file. */
(() => {
const scr = document.getElementById('screen'), nav = document.getElementById('nav'), head = document.getElementById('head');
const on = () => scr.classList.contains('v27'), still = () => scr.classList.contains('calm') || document.querySelector('.calm') || matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- the bent rim, Chrome only (Safari accepts url() here and then draws nothing, so the browser is checked by name) ---------- */
const CHROME = !!navigator.userAgentData?.brands?.some(b => b.brand === 'Chromium');
let box, uid = 0; const made = new Map();
const map = (w, h, r, bez) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), d = x.createImageData(w, h), p = d.data;
  for (let j = 0, i = 0; j < h; j++) for (let k = 0; k < w; k++, i += 4) { const px = k + .5 - w / 2, py = j + .5 - h / 2, qx = Math.abs(px) - (w / 2 - r), qy = Math.abs(py) - (h / 2 - r);
    let nx, ny, dist; if (qx > 0 && qy > 0) { const l = Math.hypot(qx, qy); dist = r - l; nx = qx / l; ny = qy / l; } else if (qx > qy) { dist = r - qx; nx = 1; ny = 0; } else { dist = r - qy; nx = 0; ny = 1; }
    const t = Math.min(1, Math.max(0, dist / bez)), f = Math.pow(1 - t, 2.2); /* strongest at the edge, flat in the middle, like a rounded lens */
    p[i] = 128 - 127 * f * nx * Math.sign(px || 1); p[i + 1] = 128 - 127 * f * ny * Math.sign(py || 1); p[i + 2] = 128; p[i + 3] = 255; }
  x.putImageData(d, 0, 0); return c.toDataURL(); };
const filterFor = (w, h, r, bez, scale, blur) => { const key = [w, h, r, bez, scale, blur].join(); if (made.has(key)) return made.get(key);
  if (!box) { box = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); box.setAttribute('style', 'position:absolute;width:0;height:0'); box.setAttribute('aria-hidden', 'true'); document.body.append(box); }
  const id = 'lg' + (++uid); box.insertAdjacentHTML('beforeend', `<filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="${blur}" result="b"/><feImage href="${map(w, h, r, bez)}" x="0" y="0" width="${w}" height="${h}" result="m" preserveAspectRatio="none"/><feDisplacementMap in="b" in2="m" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/></filter>`);
  made.set(key, id); return id; };
const bend = e => { const w = Math.round(e.offsetWidth), h = Math.round(e.offsetHeight); if (!w || !h) return; const small = e.classList.contains('ln'), r = Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0, h / 2, w / 2);
  e.style.setProperty('--bend', `url(#${filterFor(w, h, r, small ? 14 : 18, small ? 26 : 44, small ? .3 : 2.5)})`); };
/* while a bar changes size it shows the plain blur; the bent rim is worked out once it rests */
const wait = new Map(), ro = CHROME && new ResizeObserver(l => l.forEach(({ target: e }) => { e.classList.remove('bent'); clearTimeout(wait.get(e)); wait.set(e, setTimeout(() => { bend(e); setTimeout(() => e.classList.add('bent'), 80); }, 140)); })), seen = new WeakSet();
const watch = () => { if (!ro || !on()) return; [...nav.querySelectorAll('.lg,.fab,.ln'), ...head.querySelectorAll('.glass')].forEach(e => { if (!seen.has(e)) { seen.add(e); ro.observe(e); } }); };
new MutationObserver(watch).observe(scr, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] }); watch();

/* ---------- touch: the bar swells a little, a clear lens lifts under the finger, follows it, and lands on a tab ---------- */
let bar, lens, x0, box0, items, at, moved, down = false;
const place = (cx, w, big) => { const lo = w / 2 + 2, hi = box0.w - w / 2 - 2; cx = Math.min(hi, Math.max(lo, cx)); lens.style.width = w + 'px'; lens.style.transform = `translate(${cx - w / 2}px,-50%) scale(${big ? 1.1 : 1},${big ? 1.16 : 1})`; };
const local = x => { const r = bar.getBoundingClientRect(); return (x - r.left) * bar.offsetWidth / r.width; };
const hit = x => items.reduce((a, b) => Math.abs(b.c - x) < Math.abs(a.c - x) ? b : a);
document.addEventListener('pointerdown', e => { bar = on() && e.isPrimary && e.button === 0 && e.target.closest?.('#nav .pillnav'); if (!bar || nav.classList.contains('mini')) { bar = null; return; }
  lens = bar.querySelector('.ln'); if (!lens) { lens = document.createElement('i'); lens.className = 'ln'; lens.setAttribute('aria-hidden', 'true'); bar.append(lens); }
  box0 = { w: bar.offsetWidth }; items = [...bar.querySelectorAll('button')].map(b => ({ b, c: b.offsetLeft + b.offsetWidth / 2, w: b.offsetWidth })); x0 = e.clientX; at = hit(local(x0)); moved = false; down = true;
  const cur = items.find(i => i.b.matches('.cur')) || at; if (still()) return; lens.style.transition = 'none'; place(cur.c, Math.max(74, cur.w), false); lens.offsetWidth; lens.style.transition = ''; bar.classList.add('hold'); place(at.c, 92, true); });
document.addEventListener('pointermove', e => { if (!down || !bar) return; if (!moved && Math.abs(e.clientX - x0) < 8) return; moved = true; const x = local(e.clientX); at = hit(x); if (!still()) place(x, 92, true); });
const up = ok => { if (!down || !bar) return; down = false; const b = bar, go = ok && moved && at.b; if (!still()) { place(at.c, Math.max(74, at.w), false); } setTimeout(() => { if (!down) b.classList.remove('hold'); }, 170);
  if (go) { stop = performance.now(); if (!go.matches('.cur') || go.getAttribute('aria-current') !== 'page') go.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 99 })); } };
let stop = -1e9; /* after a drag, the browser's own click is dropped */
addEventListener('click', e => { if (e.detail !== 99 && performance.now() - stop < 350 && e.target.closest?.('#nav')) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
document.addEventListener('pointerup', () => up(true)); document.addEventListener('pointercancel', () => up(false));
})();
