/* iPhone, opened from the Home Screen: iOS 26 lays its own light veil over the status bar and takes its colour from the page: first from an opaque fixed bar at the top edge, then from html and body.
   This keeps a bar of exactly the status bar's height in the colour of the page under it, so the veil is never white. Nothing happens in a normal browser tab */
(() => {
const bar = document.querySelector('.edge'), scr = document.getElementById('screen'), root = document.documentElement; let last = '';
const has = q => !!document.querySelector(q), shade = c => { const n = parseInt(c.slice(1), 16), b = [10, 0, 25]; return '#' + [n >> 16, n >> 8 & 255, n & 255].map((v, i) => Math.round((v + b[i]) / 2).toString(16).padStart(2, '0')).join(''); };
const hex = v => { const m = v.match(/[\d.]+/g); return m && +(m[3] ?? 1) > .5 ? '#' + m.slice(0, 3).map(n => Math.round(n).toString(16).padStart(2, '0')).join('') : ''; };
const now = () => { const k = scr.classList, dk = k.contains('dk'), nite = k.contains('nite'), top = nite ? '#300069' : dk ? '#4f008c' : '#5d0eaf';
  if (document.getElementById('launch').childElementCount) return [top, 1];
  const rc = document.getElementById('rcx')?.shadowRoot; if (rc) { const l = [...rc.querySelectorAll('.jy-bg')].pop(); return [l && hex(getComputedStyle(l).backgroundColor) || '#4f008c', 0]; } /* full-screen stories keep their picture to the very top */
  if (k.contains('lightbar')) return ['#270649', 0];
  const past = document.getElementById('status').classList.contains('dark'), tint = document.getElementById('head').classList.contains('tint');
  let c = past ? nite ? '#101418' : dk ? '#230846' : '#4f008c' : tint ? nite ? '#2b005e' : dk ? '#4f008c' : '#4b0a8d' : top; if (has('#sheet .shade') || has('#dialog .shade')) c = shade(c); return [c, 1]; };
const run = () => { if (!root.classList.contains('app')) return; const [c, solid] = now(), key = c + solid; if (key === last) return; last = key;
  bar.style.backgroundColor = c; bar.style.display = solid ? '' : 'none'; root.style.backgroundColor = document.body.style.backgroundColor = c; };
setInterval(run, 120); document.getElementById('view').addEventListener('scroll', run, { passive: true }); run();
})();
