/* Liquid Glass for Musaed and the navigation on Pulse, from the app's glass.js (Version 27 Dec).
   Chrome and Edge bend what is behind the rim with a displacement map. Safari and Firefox cannot, so there the rim is only lit. */
(() => {
const CHROME = !!navigator.userAgentData?.brands?.some(b => b.brand === 'Chromium');
let box, uid = 0; const made = new Map();
const map = (w, h, r, bez) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), d = x.createImageData(w, h), p = d.data;
  for (let j = 0, i = 0; j < h; j++) for (let k = 0; k < w; k++, i += 4) { const px = k + .5 - w / 2, py = j + .5 - h / 2, qx = Math.abs(px) - (w / 2 - r), qy = Math.abs(py) - (h / 2 - r);
    let nx, ny, dist; if (qx > 0 && qy > 0) { const l = Math.hypot(qx, qy); dist = r - l; nx = qx / l; ny = qy / l; } else if (qx > qy) { dist = r - qx; nx = 1; ny = 0; } else { dist = r - qy; nx = 0; ny = 1; }
    const t = Math.min(1, Math.max(0, dist / bez)), f = Math.pow(1 - t, 2.2); /* strongest at the edge, flat in the middle, like a rounded lens */
    p[i] = 128 - 127 * f * nx * Math.sign(px || 1); p[i + 1] = 128 - 127 * f * ny * Math.sign(py || 1); p[i + 2] = 128; p[i + 3] = 255; }
  x.putImageData(d, 0, 0); return c.toDataURL(); };
const filterFor = (w, h, r) => { const key = [w, h, r].join(), small = Math.min(w, h) < 64; if (made.has(key)) return made.get(key);
  if (!box) { box = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); box.setAttribute('style', 'position:absolute;width:0;height:0'); box.setAttribute('aria-hidden', 'true'); document.body.append(box); }
  const id = 'lq' + (++uid); box.insertAdjacentHTML('beforeend', `<filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${map(w, h, r, small ? 15 : 20)}" x="0" y="0" width="${w}" height="${h}" result="m" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="m" scale="${small ? 30 : 48}" xChannelSelector="R" yChannelSelector="G"/></filter>`);
  made.set(key, id); return id; };
const bend = e => { const w = e.offsetWidth, h = e.offsetHeight; if (!w || !h) return;
  e.style.setProperty('--bend', `url(#${filterFor(w, h, Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0, w / 2, h / 2))})`); e.classList.add('bent'); };
/* the first size at once; while a bar opens it shows the plain blur, and bends again when it rests */
const seen = new WeakSet(), wait = new WeakMap();
const ro = CHROME && new ResizeObserver(l => l.forEach(({ target: e }) => { if (!seen.has(e)) { seen.add(e); return bend(e); } if (!e.isConnected) return; e.classList.remove('bent'); clearTimeout(wait.get(e)); wait.set(e, setTimeout(() => bend(e), 160)); }));
window.glass = e => ro && ro.observe(e);
})();
