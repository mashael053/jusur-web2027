/* Jusur desktop: app */
(() => {
const D = window.D;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const IMG = k => `assets/img/${k}.${k === 'agent' ? 'png' : 'webp'}`;

/* ---------- icons ---------- */
const P = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  bookmark: '<path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  chevR: '<path d="m9 18 6-6-6-6"/>', chevL: '<path d="m15 18-6-6 6-6"/>', chevD: '<path d="m6 9 6 6 6-6"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>', trash: '<path d="M4.5 7h15"/><path d="M9.5 7V4.5h5V7"/><path d="M6.5 7l1 13h9l1-13"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>', check: '<path d="M20 6 9 17l-5-5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  door: '<path d="M13 4h3a2 2 0 0 1 2 2v14M2 20h3M13 20h9M10 12v.01"/><path d="M13 4.56v16.32a1 1 0 0 1-1.24.97L5 20V5.56a2 2 0 0 1 1.52-1.94l4-1A2 2 0 0 1 13 4.56z"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
  laptop: '<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55A1 1 0 0 1 20.38 20H3.62a1 1 0 0 1-.9-1.45L4 16"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  sitemap: '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M12 12V8"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  sparkle: '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.2"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.2"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.2"/><path d="M17 3.2l3.8 3.8-3.8 3.8-3.8-3.8z"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  chart: '<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
  thumbs: '<path d="M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>', arrowR: '<path d="M5 12h14M12 5l7 7-7 7"/>', arrowL: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
  poll: '<path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="5"/><rect x="12" y="8" width="3" height="9"/><rect x="17" y="5" width="3" height="12"/>',
  play: '<path d="m6 3 14 9-14 9z"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  clip: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  mega: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  download: '<path d="M12 3v12m0 0-5-5m5 5 5-5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>'
};
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
const av = (p, cls = '') => p.img ? `<span class="av ${cls}" style="background-image:url(${IMG(p.img)})"></span>` : `<span class="av ${cls}">${esc(p.ini)}</span>`;

/* ---------- state ---------- */
const KEY = 'jusur.desktop.v1';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } };
const saved0 = load();
const S = {
  persona: (location.hash.slice(1) in D.personaLabel) ? location.hash.slice(1) : (saved0.persona || 'employee'),
  hidden: saved0.hidden || {},
  quick: saved0.quick || null,
  att: { st: 'out', inAt: null, outAt: null },
  wl: null, openReq: null,
  tasks: D.tasks.map(t => ({ ...t })),
  todos: D.todos.map(t => ({ ...t })),
  requests: D.requests.map(r => ({ ...r })),
  trips: D.trips.map(t => ({ ...t, st: [...t.st], legs: t.legs.map(l => [...l]) })),
  content: D.content.map(c => ({ ...c })),
  read: {}, cleared: {}, ntab: 'all',
  moment: 0, lead: 0,
  cal: { y: 2026, m: 11, view: 'day', f: 'all', sel: 8, ev: null },
  liked: {}, likes: Object.fromEntries(D.stories.map(s => [s.id, s.likes])), bm: { news: 1, comms: 1, px: 1, sector: 1, offer: 1 },
  comments: JSON.parse(JSON.stringify(D.comments)),
  set: { lang: 'en', notif: 1, face: 1, photo: 1, loc: 1 },
  added: {}, chat: [['them', 'Hi Faisal. I can check balances, file requests or find anything in Jusur. What do you need?']]
};
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify({ persona: S.persona, hidden: S.hidden, quick: S.quick })); } catch {} };
const isOn = m => !(S.hidden[S.persona] || []).includes(m);
const quickList = () => D.quickOrder.default;

/* demo clock starts at 07:52 */
const t0 = Date.now(), base = 7 * 60 + 52;
const nowMin = () => base + Math.floor((Date.now() - t0) / 60000);
const hm = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

/* ---------- toast ---------- */
let tt;
let undoFn = null;
function toast(msg, undo) {
  const el = $('#toast');
  undoFn = undo || null;
  el.innerHTML = `<i>${ic('check')}</i><span>${esc(msg)}</span>${undo ? '<button data-act="undo">Undo</button>' : ''}`;
  el.classList.toggle('act', !!undo);
  el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => { el.classList.remove('on'); undoFn = null; }, undo ? 5000 : 2600);
}

/* ---------- header ---------- */
$('[data-pop=search]').innerHTML = ic('search');
$('[data-pop=notifs]').insertAdjacentHTML('afterbegin', ic('bell'));
[['home', 'home'], ['myjusur', 'user'], ['channels', 'chat'], ['about', 'info'], ['ai', 'sparkle']].forEach(([k, i]) => { const b = $(`.nav [data-act=${k}]`); b.setAttribute('aria-label', b.textContent); b.innerHTML = ic(i) + `<span>${b.textContent}</span>`; });
const navOn = k => $$('.nav button').forEach(b => { const on = b.dataset.act === k; b.classList.toggle('on', on); on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); });
function pageNav() { return { ai: 'ai', about: 'about' }[S.page] || 'home'; }
navOn('home');
const setAvatar = () => render();
let topTick = 0;
const topSync = () => {
  topTick = 0; const t = $('#top'), c = $('.canopy'), on = t.classList.contains('pill');
  const th = Math.max(4, Math.min(90, c ? c.offsetHeight - 72 - 12 : 4));
  if (!on && scrollY > th) t.classList.add('pill'); else if (on && scrollY < th - 24) t.classList.remove('pill');
};
addEventListener('scroll', () => { if (!topTick) { topTick = 1; requestAnimationFrame(topSync); } }, { passive: true });

/* ---------- HOME ---------- */
const FP = '<svg class="fp" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.81 4.47c-.08 0-.16-.02-.23-.06C15.66 3.42 14 3 12.01 3c-1.98 0-3.86.47-5.57 1.41-.24.13-.54.04-.68-.2-.13-.24-.04-.55.2-.68C7.82 2.52 9.86 2 12.01 2c2.13 0 3.99.47 6.03 1.52.25.13.34.43.21.67-.09.18-.26.28-.44.28zM3.5 9.72c-.1 0-.2-.03-.29-.09-.23-.16-.28-.47-.12-.7.99-1.4 2.25-2.5 3.75-3.27C9.98 4.04 14 4.03 17.15 5.65c1.5.77 2.76 1.86 3.75 3.25.16.22.11.54-.12.7-.23.16-.54.11-.7-.12-.9-1.26-2.04-2.25-3.39-2.94-2.87-1.47-6.54-1.47-9.4.01-1.36.7-2.5 1.7-3.4 2.96-.08.14-.23.21-.39.21zm6.25 12.07c-.13 0-.26-.05-.35-.15-.87-.87-1.34-1.43-2.01-2.64-.69-1.23-1.05-2.73-1.05-4.34 0-2.97 2.54-5.39 5.66-5.39s5.66 2.42 5.66 5.39c0 .28-.22.5-.5.5s-.5-.22-.5-.5c0-2.42-2.09-4.39-4.66-4.39-2.57 0-4.66 1.97-4.66 4.39 0 1.44.32 2.77.93 3.85.64 1.15 1.08 1.64 1.85 2.42.19.2.19.51 0 .71-.11.1-.24.15-.37.15zm7.17-1.85c-1.19 0-2.24-.3-3.1-.89-1.49-1.01-2.38-2.65-2.38-4.39 0-.28.22-.5.5-.5s.5.22.5.5c0 1.41.72 2.74 1.94 3.56.71.48 1.54.71 2.54.71.24 0 .64-.03 1.04-.1.27-.05.53.13.58.41.05.27-.13.53-.41.58-.57.11-1.07.12-1.21.12zM14.91 22c-.04 0-.09-.01-.13-.02-1.59-.44-2.63-1.03-3.72-2.1-1.4-1.39-2.17-3.24-2.17-5.22 0-1.62 1.38-2.94 3.08-2.94 1.7 0 3.08 1.32 3.08 2.94 0 1.07.93 1.94 2.08 1.94s2.08-.87 2.08-1.94c0-3.77-3.25-6.83-7.25-6.83-2.84 0-5.44 1.58-6.61 4.03-.39.81-.59 1.76-.59 2.8 0 .78.07 2.01.67 3.61.1.26-.03.55-.29.64-.26.1-.55-.04-.64-.29-.49-1.31-.73-2.61-.73-3.96 0-1.2.23-2.29.68-3.24 1.33-2.79 4.28-4.6 7.51-4.6 4.55 0 8.25 3.51 8.25 7.83 0 1.62-1.38 2.94-3.08 2.94s-3.08-1.32-3.08-2.94c0-1.07-.93-1.94-2.08-1.94s-2.08.87-2.08 1.94c0 1.71.66 3.31 1.87 4.51.95.94 1.86 1.46 3.27 1.85.27.07.42.35.35.61-.05.23-.26.38-.47.38z"/></svg>';
const hms = s => [Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60].map(n => String(n).padStart(2, '0')).join(':');
const worked = () => { const a = S.att; if (a.st === 'out') return 0; return Math.max(0, Math.floor(((a.st === 'done' ? a.outTs : Date.now()) - a.inTs) / 1000)); };

const FPD = FP.match(/ d="([^"]+)"/)[1];
const FPF = `<svg class="fp" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="fpG" x1="0" y1="0" x2="1" y2="1" spreadMethod="reflect"><stop offset="0" class="fp-s1"/><stop offset=".5" class="fp-s2"/><stop offset="1" class="fp-s3"/><animateTransform attributeName="gradientTransform" type="translate" from="-1 -1" to="1 1" dur="4s" repeatCount="indefinite"/></linearGradient></defs><path fill="url(#fpG)" d="${FPD}"/></svg>`;
function attCard() {
  const a = S.att, A0 = D.attendance, st = a.st, ok = S.fpOk;
  const title = ok ? (st === 'in' ? 'You’re checked in' : 'You’re checked out') : st === 'out' ? 'Ready to check in' : st === 'in' ? `Checked in at ${hm(a.inAt)}` : `Checked out at ${hm(a.outAt)}`;
  const sub = ok ? 'Have a good day' : st === 'out' ? 'Press and hold to check in' : st === 'in' ? 'Press and hold to check out' : 'Done for today · see you tomorrow';
  const label = st === 'out' ? 'Check in' : st === 'in' ? 'Check out' : 'Checked out';
  return `<section class="card att" aria-label="Today’s attendance">
    <div class="ch"><h2>Attendance</h2></div>
    <div class="att-b">
      <div class="fpw">
        <button class="fpb ${st} ${ok ? 'ok' : ''}" id="fpb" ${st === 'done' ? 'disabled' : ''} aria-label="${label}, press and hold"><span class="fpi">${st === 'done' || ok ? ic('check') : `<span class="fp-stk"><span class="fp-base">${FP}</span><span class="fp-fill">${FPF}</span></span>`}</span></button>
        <b class="fpt" id="fpt" aria-live="polite">${esc(title)}</b>
        <span class="timer" id="timer">${hms(worked())}</span>
        <small id="fps">${esc(sub)}</small>
      </div>
      <div class="stk">
        <div><span>Hours this week</span><b>${A0.week} <small>of ${A0.weekOf}</small></b></div>
        <div><span>Remote days left</span><b>${A0.remote} <small>of ${A0.remoteOf}</small></b></div>
        <div><span>Leave balance</span><b>${A0.leave} <small>of ${A0.leaveOf} days</small></b></div>
      </div>
    </div>
    <button class="tm-foot" data-act="time">Time management ${ic('chevR')}</button>
  </section>`;
}
function timeCard() {
  const L = D.leaveBal, T = S.trips.map(tripV);
  const row = t => `<button class="trip" data-act="trip" data-id="${t.id}"><span class="code">${t.code === 'multi' ? ic('plane') : t.code}</span><span style="min-width:0"><span class="tt">${esc(t.t)}</span><span class="tm">${esc(t.kind)} · ${esc(t.p)}</span></span><span class="td">${esc(t.d)}</span></button>`;
  return `<section class="card tcard" aria-label="Trips and leave">
    <div class="ch"><h2>Trips and leave</h2><button class="btn-s tr-book" data-act="form" data-id="trip">${ic('plus')} Book trip</button></div>
    <div class="sub-h"><h3>Upcoming business trips</h3>${T.length ? `<em class="ch-n">${T.length}</em>` : ''}</div>
    ${T.length ? `<div class="trips">${MORE('trips', T, 2, row, 'See all % trips')}</div>` : `<div class="tc-empty"><b>No upcoming trips</b><small>When you book a business trip, it shows here with its dates and stops.</small></div>`}
    <div class="sub-h"><h3>Annual leave</h3></div>
    <div class="lv"><div class="row"><span class="big">${L.left}</span><span class="muted" style="font-size:13px">of ${L.of} days left</span><button class="btn-s" data-act="form" data-id="leave">Book leave</button></div>
      <div class="bar"><i style="width:${L.taken / L.of * 100}%"></i></div>
      <div class="muted" style="font-size:12.5px">${L.taken} taken · ${esc(L.booked)}</div></div>
    <button class="tm-foot" data-act="time">Time management ${ic('chevR')}</button>
  </section>`;
}
function moments() {
  const hr = S.persona === 'hr';
  return `<div class="tiles" role="list" aria-label="Stories">${hr ? `<button class="tile add" data-act="compose" data-id="story">${ic('plus')}<span>Add story</span></button>` : ''}${D.stories.map((s, i) => `<button class="tile ${S.seen[s.id] ? 'seen' : ''}" role="listitem" data-act="story" data-i="${i}" aria-label="${esc(s.kind)}: ${esc(s.slides[0].big)}"><span class="tile-in"><img src="${IMG(s.slides[0].img)}" alt="" loading="lazy"><span class="shade"></span><span class="txt"><span class="k">${esc(s.kind)}</span></span></span></button>`).join('')}${hr ? `<button class="tile more" data-act="content">${ic('list')}<span>Your content</span></button>` : ''}</div>`;
}
const greetWord = () => { const h = Math.floor(nowMin() / 60); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; };
const PAGE_T = { ai: 'AI', time: 'Time management', worklist: 'Worklist', about: 'About us' };
function hero() {
  const pg = S.page, ph = S.set.photo;
  if (pg !== 'home') return `<div class="canopy"><div class="wrap hero sub"><div class="pg-h"><button class="back-btn" data-act="back" aria-label="Back to home">${ic('arrowL')}</button><div class="pg-t"><nav class="crumb" aria-label="Breadcrumb"><button data-act="home">Home</button>${ic('chevR')}<span>${esc(PAGE_T[pg])}</span></nav><h1>${esc(PAGE_T[pg])}</h1></div></div></div></div>`;
  const g = S.hdr === 'b' ? `<div class="greet-b"><button class="me" data-pop="profile" aria-label="Profile: ${esc(D.user.name)}" style="${ph ? `background-image:url(${IMG('me')})` : ''}">${ph ? '' : 'FA'}</button><h1>${greetWord()}, ${esc(D.user.first)}</h1></div>`
    : `<div class="greet"><button class="me" data-pop="profile" aria-label="Profile: ${esc(D.user.name)}" style="${ph ? `background-image:url(${IMG('me')})` : ''}">${ph ? '' : 'FA'}</button><div class="gt"><h1>${greetWord()}, ${esc(D.user.first)}</h1></div></div>`;
  const qo = S.qdOpen !== false;
  const dock = `<nav class="qdock ${qo ? '' : 'shut'}" aria-label="Quick actions"><div class="qd-items" id="qdItems" ${qo ? '' : 'inert'}>${quickList().map((k, i) => { const q = D.quick[k]; return `<button class="qd-b" data-act="form" data-id="${q[3]}" style="--d:${i * 50}ms"><span class="qd-ic">${ic(q[1])}</span><span class="qd-t"><b>${esc(q[0])}</b><small>${esc(q[2])}</small></span></button>`; }).join('')}</div><button class="qd-tg" data-act="qdtg" aria-expanded="${qo}" aria-controls="qdItems" aria-label="Quick actions" title="Quick actions">${ic('grid')}</button></nav>`;
  return `<div class="canopy"><div class="wrap hero"><div class="hero-row">${g}${dock}</div>${isOn('moments') ? moments() : ''}</div></div>`;
}
const hdrSync = () => {
  document.body.classList.toggle('hdr-b', S.hdr === 'b');
  const c = $('#mechip'); if (!c) return;
  c.innerHTML = `<span class="mc-av" style="${S.set.photo ? `background-image:url(${IMG('me')})` : ''}">${S.set.photo ? '' : 'FA'}</span><span class="mc-t"><b>${esc(D.user.name)}</b><small>${esc(D.personaLabel[S.persona])}</small></span>${ic('chevD')}`;
};
/* shared: collapsible sections and "show all" lists */
const isOpen = (k, d) => k in S.sx ? S.sx[k] : d;
const SX = (k, t, n, body, d = true) => { const o = isOpen(k, d); return `<section class="sx ${o ? 'open' : ''}"><button class="sx-h" data-act="sx" data-id="${k}" data-d="${d ? 1 : 0}" aria-expanded="${o}"><span>${t}${n != null ? `<em>${n}</em>` : ''}</span>${ic('chevD')}</button>${o ? `<div class="sx-b">${body}</div>` : ''}</section>`; };
const MORE = (k, arr, n, fn, lab, end) => {
  if (arr.length <= n) return arr.map(fn).join('');
  const all = S.more[k], vis = all ? arr : end ? arr.slice(-n) : arr.slice(0, n);
  const btn = `<button class="sx-more" data-act="more" data-id="${k}" aria-expanded="${!!all}">${all ? 'Show less' : lab.replace('#', arr.length - n).replace('%', arr.length)}</button>`;
  return end ? btn + vis.map(fn).join('') : vis.map(fn).join('') + btn;
};
const ext = f => (f.split('.').pop() || '').toUpperCase().slice(0, 4);
const attRow = ([f, z]) => `<button class="att-r" data-act="toast" data-msg="Opening ${esc(f)}"><span class="ft">${ext(f)}</span><span class="grow"><b>${esc(f)}</b><small>${esc(z)}</small></span>${ic('download')}</button>`;
const curStep = r => (r.tl.find(x => x[1] === 'now' || x[1] === 'rej') || r.tl[r.tl.length - 1])[0];
const MON3 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const addD = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const dayS = d => `${d.getDate()} ${MON3[d.getMonth()]}`;
const rngS = (d, n) => { const e = addD(d, n - 1); return n <= 1 ? dayS(d) : d.getMonth() === e.getMonth() ? `${d.getDate()}–${e.getDate()} ${MON3[e.getMonth()]}` : `${dayS(d)} – ${dayS(e)}`; };
const isoD = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const teDiff = (t0, e) => {
  const tv = tripV(t0), S0 = tv.S, Sd = addD(S0, e.sh), tot = e.L.reduce((a, l) => a + l.n, 0), E = addD(Sd, tot - 1), out = [];
  if (e.sh) out.push(`Departure ${dayS(Sd)} (was ${dayS(S0)})`);
  t0.legs.forEach((l, k) => { const m = e.L.find(x => x.o === k); if (!m) out.push(`${l[0]} removed`); else if (m.n !== l[2]) out.push(`${l[0]}: ${m.n} days (was ${l[2]})`); });
  e.L.filter(x => x.o == null).forEach(x => out.push(`${x.c} added · ${x.n} days`));
  if (E.getTime() !== tv.E.getTime()) out.push(`Return ${dayS(E)} (was ${dayS(tv.E)})`);
  return out;
};
const tripV = t => {
  const S0 = new Date(t.st[0], t.st[1], t.st[2]), tot = t.legs.reduce((a, l) => a + l[2], 0), multi = t.legs.length > 1;
  let c = S0; const starts = t.legs.map(l => { const x = c; c = addD(c, l[2]); return x; });
  return { ...t, S: S0, E: addD(S0, tot - 1), starts, multi, t: t.legs.map(l => l[0]).join(multi ? ' → ' : ' · '), code: multi ? 'multi' : t.legs[0][1],
    kind: multi ? `Multi-city · ${t.legs.length} stops` : 'Single city', d: rngS(S0, tot), ret: dayS(addD(S0, tot - 1)),
    stops: [['from', 'From Riyadh', '', ''], ...t.legs.map((l, k) => [String(k + 1), l[0], l[1], rngS(starts[k], l[2])]), ['end', 'Return to Riyadh', '', dayS(addD(S0, tot - 1))]] };
};
function reqRows(list, open) {
  return list.map(r => `<div class="rq ${open === r.id ? 'open' : ''}"><button class="rqb" data-act="req" data-id="${r.id}" aria-expanded="${open === r.id}">
      <span class="rt">${esc(r.t)}</span><span class="rs">${esc(r.s)}</span>
      <span class="rm"><b>${esc(r.d)}</b><span class="step">${esc(curStep(r))}</span><span class="st ${r.st}">${esc(r.lab)}</span>${ic('chevD', 'chev')}</span></button>
      ${open === r.id ? `<div class="tline fade-in">${r.tl.map(([n, c]) => `<div class="stp ${c}"><i></i>${esc(n)}</div>`).join('')}</div>` : ''}</div>`).join('');
}
function taskRows(list) {
  if (!list.length) return `<div class="empty"><div class="ring">${ic('check')}</div><b>Nothing to approve</b>You’re all caught up.</div>`;
  return list.map(t => `<div class="task" data-act="task" data-id="${t.id}" role="button" tabindex="0">
    <div><span class="rt">${esc(t.t)}</span><span class="rs">${esc(t.s)}</span>
      ${t.note ? `<span class="note">${esc(t.note)}</span>` : ''}
      <div class="who">${esc(t.who)} · ${esc(t.ago)}</div></div>
    <div class="acts"><small>Waiting for you</small>
      <button class="ib no" data-act="rejask" data-id="${t.id}" aria-label="Reject">${ic('x')}</button>
      <button class="ib ok" data-act="decide" data-id="${t.id}" data-v="1" aria-label="Approve">${ic('check')}</button></div></div>`).join('');
}
const WT = { leave: ['sun', 'Annual leave'], remote: ['laptop', 'Remote work'], overtime: ['clock', 'Overtime'], letter: ['file', 'Letter'], adjust: ['sliders', 'Attendance'], trip: ['plane', 'Business trip'], card: ['card', 'Business card'], policy: ['file', 'Policy'], cert: ['award', 'Profile'] };
const typeOf = x => x.ty || (/leave/i.test(x.t) ? 'leave' : /remote/i.test(x.t) ? 'remote' : /overtime/i.test(x.t) ? 'overtime' : /trip/i.test(x.t) ? 'trip' : /attendance/i.test(x.t) ? 'adjust' : /card/i.test(x.t) ? 'card' : 'letter');
const QUICK = { leave: 1, remote: 1, adjust: 1 };
const isQuick = t => !!QUICK[typeOf(t)];
const wlTasks = () => [...(S.persona === 'manager' ? S.tasks : []), ...S.todos];
const wlAll = () => [...wlTasks().map(x => [x, 'tasks']), ...S.requests.map(x => [x, 'req'])];
/* tasks come first, but both types always keep a place in a short list */
const wlPick = n => { const T = wlTasks(), R = S.requests, a = Math.min(T.length, Math.max(n - R.length, Math.ceil(n / 2))); return wlAll().filter(([x, k]) => k === 'tasks' ? T.indexOf(x) < a : R.indexOf(x) < n - a); };
/* worklist type label: pending task (needs your action) or request (you sent it) */
const typeTag = k => `<span class="wty ${k === 'tasks' ? 't-task' : 't-req'}">${k === 'tasks' ? 'Pending task' : 'Ongoing request'}</span>`;
const wlIc = (x, c = '') => `<span class="wr-ic ${c}">${ic(WT[typeOf(x)][0])}</span>`;
const taskLab = t => isQuick(t) ? 'Waiting for you' : 'Needs review';
function wlRow(x, k, sel) {
  const on = sel === x.id;
  if (k === 'req') return `<button class="wr ${on ? 'on' : ''}" data-act="wlopen" data-k="req" data-id="${x.id}">${wlIc(x)}${typeTag(k)}<span class="wr-tx"><b>${esc(x.t)}</b><small>${esc(x.ref || x.s)} · ${esc(x.d)}</small></span><span class="st ${x.st}">${esc(x.lab)}</span></button>`;
  const inline = !x.todo && sel === undefined && isQuick(x);
  return `<div class="wr ${on ? 'on' : ''}" role="button" tabindex="0" data-act="wlopen" data-k="tasks" data-id="${x.id}">${wlIc(x)}${typeTag(k)}<span class="wr-tx"><b>${esc(x.t)}</b><small>${esc(x.hint || `${x.who} · ${x.ago}`)}</small></span>${inline ? `<span class="wr-acts"><button class="ib no" data-act="rejask" data-id="${x.id}" aria-label="Reject">${ic('x')}</button><button class="ib ok" data-act="decide" data-id="${x.id}" data-v="1" aria-label="Approve">${ic('check')}</button></span>` : x.todo || isQuick(x) ? (sel === undefined ? `<span class="wr-go">${ic('chevR')}</span>` : '') : `<span class="st info">${taskLab(x)}</span>`}</div>`;
}
const wlEmpty = big => `<div class="wl-empty ${big ? 'big' : ''}"><b>You’re all caught up</b><small>Tasks that need you and requests you send, like leave or letters, show up here.</small><button class="btn-s" data-act="qa-open">${ic('plus')} New request</button></div>`;
function worklist() {
  const n = wlAll().length;
  return `<section class="card wl" aria-label="Worklist">
    <div class="ch"><h2>Worklist</h2></div>
    <div class="wl-list">${n ? wlPick(4).map(([x, k]) => wlRow(x, k)).join('') : wlEmpty()}</div>
    <button class="tm-foot" data-act="wlpage">${n > 4 ? `See all ${n}` : 'Open worklist'} ${ic('chevR')}</button>
  </section>`;
}
const taskRef = x => x.ref || 'TSK-' + (2300 + S.tasks.indexOf(x));
const reqRef = x => x.ref || 'REQ-' + (41000 + S.requests.indexOf(x) * 37);
function wdFields(x, k) {
  if (x.fields) return x.fields;
  if (k === 'tasks') return [['Employee', x.who], ['Request', x.t], ['Details', x.s], ...(x.note ? [['Note', x.note]] : []), ['Submitted', x.ago]];
  return [['Request', x.t], ['Details', x.s], ['Submitted', x.d], ['Status', x.lab]];
}
const STEPW = { done: 'Done', now: 'In progress', rej: 'Stopped', '': 'Next' };
function wlDetail(k, x) {
  if (!x) return `<div class="wd-none"><b>Nothing selected</b><small>Pick a request or task from the list to see its details here.</small></div>`;
  const task = k === 'tasks', ty = typeOf(x), id = x.id;
  const tl = x.tl || (task ? [['Submitted', 'done', x.ago], ['Manager approval', 'now', 'Waiting for you'], ['HR processing', '', 'Next'], ['Completed', '', '']] : [['Submitted', 'done', x.d], ['Review', x.st === 'progress' ? 'now' : 'done', ''], ['Completed', x.st === 'done' ? 'done' : '', '']]);
  const chat = S.chats[id] = S.chats[id] || (x.chat || []).map(c => [...c]);
  const hist = x.hist || tl.filter(t => t[1] === 'done' || t[1] === 'rej').map(t => [t[0], t[2] || '']);
  const att = x.att || [], mode = S.wmode, F = wdFields(x, k);
  const status = x.todo ? '' : task ? `<span class="st ${isQuick(x) ? 'progress' : 'info'}">${taskLab(x)}</span>` : `<span class="st ${x.st}">${esc(x.lab)}</span>`;
  const info = `<div class="wd-kv">${F.filter(f => String(f[1]).length <= 48).map(([a, b]) => `<div><small>${esc(a)}</small><b>${esc(b)}</b></div>`).join('')}</div>${F.filter(f => String(f[1]).length > 48).map(([a, b]) => `<div class="wd-long"><small>${esc(a)}</small><p>${esc(b)}</p></div>`).join('')}`;
  const dk = id + ':d', desc = x.desc ? `<div class="wd-long"><small>Description</small><p class="${S.more[dk] || x.desc.length <= 220 ? '' : 'clamp'}">${esc(x.desc)}</p>${x.desc.length > 220 ? `<button class="sx-more" data-act="more" data-id="${dk}">${S.more[dk] ? 'Show less' : 'Read more'}</button>` : ''}</div>` : '';
  const msg = ([w, i, t, tm]) => `<div class="wc ${w === 'You' ? 'me' : ''}">${av(w === 'You' ? D.user : { ini: i })}<div><b>${esc(w)}<small>${esc(tm)}</small></b><p>${esc(t)}</p></div></div>`;
  const foot = !task ? '' : x.todo ? `<div class="wd-foot"><div class="wd-btns"><button class="btn ok" data-act="tododone" data-id="${id}">${ic('check')} ${esc(x.todo)}</button></div></div>` : `<div class="wd-foot">${mode ? `<div class="wd-cf"><label class="lab" for="wdCm">${mode === 'reject' ? 'Reason for rejecting' : `What should ${esc(x.who.split(' ')[0])} change?`}</label><textarea class="fld" id="wdCm" placeholder="${mode === 'reject' ? `Tell ${esc(x.who.split(' ')[0])} why, so they can fix it` : 'Say what to update before sending it again'}">${esc(S.wcm || '')}</textarea><div class="wd-btns"><button class="btn sec" data-act="wdcancel">Cancel</button><button class="btn ${mode === 'reject' ? 'rej' : ''}" data-act="wdsend" data-id="${id}" ${(S.wcm || '').trim() ? '' : 'disabled'}>${mode === 'reject' ? 'Reject request' : 'Return request'}</button></div></div>`
      : `<div class="wd-btns"><button class="btn sec" data-act="wdmode" data-v="return">${ic('undo')} Return</button><button class="btn danger" data-act="wdmode" data-v="reject">${ic('x')} Reject</button><button class="btn ok" data-act="wdok" data-id="${id}">${ic('check')} Approve</button></div>`}</div>`;
  return `<div class="wd-h"><div class="grow"><small class="wd-ty">${typeTag(k)}${esc(WT[ty][1])} · ${esc(task ? taskRef(x) : reqRef(x))}</small><h2>${esc(x.t)}</h2><span class="wd-who">${x.todo ? esc(x.hint) : task ? `${esc(x.who)} · sent ${esc(x.ago.toLowerCase())}` : `Sent ${esc(x.d.toLowerCase())}`}</span></div>${status}</div>
    <div class="wd-body">
      <div class="wd-main">
        ${SX(id + ':i', x.todo ? 'Task information' : 'Request information', null, info + desc)}
        ${SX(id + ':a', 'Attachments', att.length, att.length ? `<div class="att-l">${MORE(id + ':a', att, 3, attRow, 'Show all % files')}</div>` : '<p class="wd-mt">No attachments.</p>')}
        ${SX(id + ':c', 'Discussion', chat.length, `<div class="wd-chat">${chat.length ? MORE(id + ':c', chat, 3, msg, 'Show # earlier messages', true) : `<p class="wd-mt">No messages yet. Ask a question about this ${x.todo ? 'task' : 'request'}.</p>`}</div>
          <form class="wd-say" id="wdSay" data-id="${id}"><input class="fld" id="wdIn" placeholder="Write a message" autocomplete="off" maxlength="280" aria-label="Write a message"><button class="btn-s" type="submit">Send</button></form>`)}
      </div>
      <aside class="wd-rail">
        <section><h3>Progress</h3><ol class="wd-steps">${tl.map(([n, c, w]) => `<li class="${c}"><i></i><span><b>${esc(n)}</b><small>${esc(w || STEPW[c])}</small></span></li>`).join('')}</ol></section>
        <section><h3>Activity</h3><div class="wd-hist">${MORE(id + ':h', hist.slice().reverse(), 4, ([a, b]) => `<div class="wh"><i></i><span><b>${esc(a)}</b><small>${esc(b)}</small></span></div>`, 'Show # older')}</div></section>
      </aside>
    </div>
    ${foot}`;
}
function wlPage() {
  const all = wlAll(), cur = (S.wsel && all.find(([x, k]) => k === S.wsel.k && x.id === S.wsel.id)) || all[0];
  if (cur) S.wsel = { k: cur[1], id: cur[0].id };
  return `<div class="wrap wlp">
    <aside class="card wlp-l" aria-label="Tasks and requests">
      <div class="ch"><h2>All items <em class="ch-n">${all.length}</em></h2></div>
      <div class="wlp-list">${all.length ? all.map(([x, k]) => wlRow(x, k, cur[1] === k && cur[0].id === x.id ? x.id : null)).join('') : wlEmpty(1)}</div>
    </aside>
    <section class="card wlp-r" aria-live="polite">${cur ? wlDetail(cur[1], cur[0]) : wlDetail()}</section>
  </div>`;
}
function doneTodo(id) {
  const t = S.todos.find(x => x.id === id); if (!t) return;
  const at = S.todos.indexOf(t);
  S.todos = S.todos.filter(x => x !== t); S.wsel = null;
  toast(t.ok, () => { S.todos.splice(at, 0, t); S.wsel = { k: 'tasks', id }; render(); });
  render();
}
function decideTask(id, how) {
  const t = S.tasks.find(x => x.id === id); if (!t) return;
  const at = S.tasks.indexOf(t), rec = { t: t.t, who: t.who, ok: how === 'ok' };
  (S.handled = S.handled || []).unshift(rec);
  S.tasks = S.tasks.filter(x => x !== t); S.wmode = null; S.wcm = '';
  const nx = S.tasks[at] || S.tasks[at - 1]; S.wsel = nx ? { k: 'tasks', id: nx.id } : null;
  toast(`${how === 'ok' ? 'Approved' : how === 'reject' ? 'Rejected' : 'Returned'} · ${t.who} will be told`, () => { S.tasks.splice(at, 0, t); S.handled = S.handled.filter(x => x !== rec); S.wsel = { k: 'tasks', id: t.id }; render(); toast('Decision undone'); });
  render();
}
function quickCard(wide) {
  return `<section class="card qa-card ${wide ? 'wide' : ''}" aria-label="Quick actions">
    <div class="ch"><h2>Quick actions</h2></div>
    <div class="qa">${quickList().map(k => { const q = D.quick[k]; return `<button class="press" data-act="form" data-id="${q[3]}"><i>${ic(q[1])}</i><b>${esc(q[0])}</b><small>${esc(q[2])}</small></button>`; }).join('')}</div>
  </section>`;
}
const phoneOf = p => (p.rows.find(r => r[0] === 'Phone') || [])[1] || '';
const TS = [['office', 'In office', '#4F008C'], ['remote', 'Remote', '#A54EE1'], ['leave', 'Annual leave', '#FF375E'], ['trip', 'Business trip', '#FF6A39']];
const TEAMS = {
  mixed: ['Mixed day', { office: 10, remote: 2, leave: 1, trip: 1 }],
  office: ['Everyone in the office', { office: 14 }],
  remote: ['Everyone remote', { remote: 14 }],
  hybrid: ['Half office, half remote', { office: 7, remote: 7 }],
  leave: ['Many on annual leave', { office: 6, remote: 2, leave: 6 }],
  away: ['Many away', { office: 5, remote: 2, leave: 5, trip: 2 }]
};
function roster() {
  const T = D.team, ppl = [[T.leave.ini, T.leave.n, T.leave.r], [T.onTrip.ini, T.onTrip.n, T.onTrip.r], ...T.remote.map(x => x.slice(0, 3)), ...T.office.map(x => x.slice(0, 3))];
  const c = TEAMS[S.team][1], pref = { leave: ['MA'], trip: ['KS'], remote: ['NQ', 'OH'] }, used = new Set(), out = [];
  ['leave', 'trip', 'remote', 'office'].forEach(k => {
    let n = c[k] || 0; const take = p => { used.add(p[0]); out.push({ ini: p[0], n: p[1], r: p[2], k }); n--; };
    (pref[k] || []).forEach(i => { const p = ppl.find(x => x[0] === i); if (n > 0 && p && !used.has(i)) take(p); });
    ppl.forEach(p => { if (n > 0 && !used.has(p[0])) take(p); });
  });
  return out;
}
const delOf = (p, all) => {
  if (p.ini === 'MA') return D.team.delegate; if (p.ini === 'KS') return D.team.tripDelegate;
  const w = all.filter(x => x.k === 'office' || x.k === 'remote'), d = w[p.n.length % Math.max(1, w.length)];
  return d ? { ini: d.ini, n: d.n, r: d.r, rows: [['Covering for', p.n], ['Period', 'Today'], ['Phone', `+966 55 ${300 + p.n.length * 7} ${1000 + p.n.length * 13}`]] } : null;
};
const AWT = { leave: ['Annual leave', 'leave'], trip: ['Business trip', 'warn'] };
const awayRow = (p, dl) => `<div class="aw-row">
      <button class="aw-p" data-act="team" data-id="${p.k}">${av(p)}<span class="t"><b>${esc(p.n)}</b><small>${esc(p.r)}</small></span><span class="tag ${AWT[p.k][1]}">${AWT[p.k][0]}</span></button>
      ${dl ? `<div class="aw-d"><span class="aw-l">Delegate</span><button class="aw-dn" data-act="team" data-id="${p.k}">${av(dl)}<span class="aw-dt"><b>${esc(dl.n)}</b>${phoneOf(dl) ? `<small>${esc(phoneOf(dl))}</small>` : ''}</span></button>
        <span class="aw-ib"><button class="ib" data-act="contact" data-id="call" data-n="${esc(dl.n)}" data-p="${esc(phoneOf(dl))}" aria-label="Call ${esc(dl.n)}">${ic('phone')}</button><button class="ib" data-act="contact" data-id="msg" data-n="${esc(dl.n)}" aria-label="Message ${esc(dl.n)}">${ic('chat')}</button></span></div>` : `<div class="aw-d"><span class="aw-l">No delegate set</span></div>`}</div>`;
function teamCard() {
  const R = roster(), cnt = k => R.filter(p => p.k === k).length, tot = R.length, avail = cnt('office') + cnt('remote');
  const away = R.filter(p => AWT[p.k]), sorted = TS.flatMap(t => R.filter(p => p.k === t[0]));
  return `<section class="card team" aria-label="Team today">
    <div class="ch"><h2>Team today</h2><button class="lnk" data-act="team" data-id="office">${tot} members ${ic('chevR')}</button></div>
    <div class="team-b">
      <div class="tt-l">
        <div class="tt-sum"><b>${avail}</b><span>of ${tot} working today</span><em>${Math.round(avail / tot * 100)}%</em></div>
        <div class="tt-bar" aria-hidden="true">${TS.map(([k, l, c]) => cnt(k) ? `<i style="flex:${cnt(k)};background:${c}"></i>` : '').join('')}</div>
        <div class="tt-grid" role="img" aria-label="${TS.map(t => `${cnt(t[0])} ${t[1].toLowerCase()}`).join(', ')}">${sorted.map(p => `<i class="tt-c k-${p.k}" title="${esc(p.n)} · ${esc(TS.find(t => t[0] === p.k)[1])}">${esc(p.ini)}</i>`).join('')}</div>
        <div class="tt-leg">${TS.map(([k, l, c]) => { const n = cnt(k); return `<button class="${n ? '' : 'zero'}" data-act="team" data-id="${k}" ${n ? '' : 'disabled'}><i style="background:${c}"></i><span>${l}</span><b>${n}</b></button>`; }).join('')}</div>
      </div>
      <div class="tt-r"><p class="oh">Away today · ${away.length}</p>
        ${away.length ? `<div class="aw">${away.slice(0, 3).map(p => awayRow(p, delOf(p, R))).join('')}</div>${away.length > 3 ? `<button class="lnk tt-more" data-act="team" data-id="${away[3].k}">${away.length - 3} more away ${ic('chevR')}</button>` : ''}`
        : `<div class="tt-none"><b>Everyone is working today</b><small>${cnt('office') === tot ? 'The whole team is in the office.' : cnt('remote') === tot ? 'The whole team is working remotely.' : `${cnt('office')} in the office and ${cnt('remote')} remote.`}</small></div>`}</div>
    </div>
  </section>`;
}
const contentRow = c => `<button class="crow" data-act="contentItem" data-i="${S.content.indexOf(c)}"><span class="th" style="${c.img ? `background-image:url(${IMG(c.img)})` : ''}">${c.img ? '' : ic('poll')}</span><span><span class="rt">${esc(c.t)}</span><span class="rs">${esc(c.m)}</span></span><span class="badge ${c.st}">${c.st === 'live' ? 'Live' : c.st === 'scheduled' ? 'Scheduled' : 'Draft'}</span></button>`;
function studioCard() {
  const f = S.stab || 'live', cnt = k => S.content.filter(c => c.st === k).length, list = S.content.filter(c => c.st === f);
  const L = { live: 'Live', scheduled: 'Scheduled', draft: 'Drafts' };
  return `<section class="card studio" aria-label="Comms studio">
    <div class="ch"><h2>Comms studio</h2><button class="lnk" data-act="insights">Insights ${ic('chevR')}</button></div>
    <div class="studio-g">
      <div class="sg-col">
        <div class="sub-h"><h3>Your content</h3><div class="wlseg sm" role="tablist">${Object.entries(L).map(([k, l]) => `<button role="tab" aria-selected="${f === k}" class="${f === k ? 'on' : ''}" data-act="stab" data-id="${k}">${l}<em>${cnt(k)}</em></button>`).join('')}</div><button class="lnk" data-act="content">See all ${S.content.length}</button></div>
        <div class="sg-list">${list.slice(0, 4).map(contentRow).join('') || `<div class="tc-empty"><b>No ${L[f].toLowerCase()} content</b><small>${f === 'draft' ? 'Drafts you save show up here.' : f === 'scheduled' ? 'Schedule a story to publish it later.' : 'Publish a story, poll or event to reach your audience.'}</small></div>`}</div>
        ${list.length > 4 ? `<button class="sx-more" data-act="content">See ${list.length - 4} more ${L[f].toLowerCase()}</button>` : ''}
      </div>
      <div class="sg-col">
        <div class="sub-h"><h3>Create</h3></div>
        <div class="create">${[['story', 'sparkle', 'Announcement', 'Story for all employees'], ['recog', 'heart', 'Recognition', 'Thank a person or team'], ['poll', 'poll', 'Poll', 'Ask a quick question'], ['event', 'cal', 'Event', 'Add to the calendar']].map(([k, i, l, d]) => `<button data-act="compose" data-id="${k}"><span class="cr-ic">${ic(i)}</span><span><b>${l}</b><small>${d}</small></span></button>`).join('')}</div>
      </div>
    </div>
  </section>`;
}

/* calendar data */
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function monthEvents(y, m) {
  const f = S.cal.f, out = [];
  if (f !== 'hol' && y === 2026 && m === 11) D.events.forEach(e => out.push({ ...e, kind: 'co' }));
  if (f !== 'co') D.holidays.forEach(h => { if (y === 2027 && h.mon === m) out.push({ ...h, kind: 'hol', wd: new Date(2027, m, h.day).toLocaleDateString('en-GB', { weekday: 'short' }) }); });
  return out.sort((a, b) => a.day - b.day);
}
function upcoming() {
  const f = S.cal.f, all = [];
  if (f !== 'hol') D.events.forEach(e => all.push({ ...e, kind: 'co', k: 2026 * 400 + 11 * 32 + e.day }));
  if (f !== 'co') D.holidays.forEach(h => all.push({ ...h, kind: 'hol', k: 2027 * 400 + h.mon * 32 + h.day }));
  return all.sort((a, b) => a.k - b.k);
}
const evCard = e => { const hol = e.kind === 'hol', ol = e.loc === 'Online';
  const meta = hol ? `<span>${ic('globe')}Nationwide</span>` : e.loc ? `<span>${ic(ol ? 'globe' : 'pin')}${esc(e.loc)}</span>` : '';
  return `<button class="evc ${hol ? 'hol' : ''}" data-act="${hol ? 'holiday' : 'event'}" data-id="${e.id}"><span class="dt"><b>${e.day}</b><small>${hol ? MON[e.mon].slice(0, 3).toUpperCase() : 'DEC'}</small></span><span class="sep"></span><span class="bd"><b>${esc(e.t)}</b><span class="mt">${meta}</span></span><span class="etag">${hol ? 'Holiday' : 'Event'}</span></button>`; };
const evBtn = e => `<button class="ev ${e.kind === 'hol' ? 'hol' : ''}" data-act="${e.kind === 'hol' ? 'holiday' : 'event'}" data-id="${e.id}"><span class="n">${e.day}<small>${e.kind === 'hol' ? MON[e.mon].slice(0, 3).toUpperCase() : 'DEC'}</small></span><span class="sep"></span><span><b>${esc(e.t)}</b><span>${e.kind === 'hol' ? esc(e.hijri) : `${esc(e.wd)} · ${esc(e.loc)} · ${esc(e.time)}`}</span></span></button>`;
const filterChips = () => `<div class="fchips">${[['all', 'All'], ['hol', 'Public Holidays'], ['co', 'Company Events']].map(([k, l]) => `<button class="${S.cal.f === k ? 'on' : ''} ${k}" data-act="calf" data-f="${k}">${k !== 'all' ? '<i></i>' : ''}${l}</button>`).join('')}</div>`;
function eventsCard() {
  const co = D.events.map(e => ({ ...e, kind: 'co' })).slice(0, 4), ho = D.holidays.map(h => ({ ...h, kind: 'hol' })).slice(0, 2), list = [...co, ...ho];
  return `<section class="card evs" id="events" aria-label="Upcoming events">
    <div class="ch"><h2>Upcoming events</h2><span style="display:flex;gap:10px;align-items:center">${S.persona === 'hr' ? `<button class="lnk" data-act="compose" data-id="event">${ic('plus')} Create event</button>` : ''}<button class="calpill" data-act="calendar">Calendar ${ic('cal')}</button></span></div>
    <div class="evg">${list.map(evCard).join('')}</div>
  </section>`;
}
function monthGrid() {
  const { y, m, view, sel, r0, r1 } = S.cal, start = new Date(y, m, 1).getDay(), dim = new Date(y, m + 1, 0).getDate(), prevDim = new Date(y, m, 0).getDate();
  const ev = monthEvents(y, m), cells = [], weeks = Math.ceil((start + dim) / 7);
  for (let i = 0; i < weeks * 7; i++) {
    const d = i - start + 1;
    if (d < 1 || d > dim) { cells.push(`<div class="d out">${d < 1 ? prevDim + d : d - dim}</div>`); continue; }
    const es = ev.filter(e => e.day === d), today = y === 2026 && m === 11 && d === 8;
    const inr = view === 'range' && d >= Math.min(r0, r1) && d <= Math.max(r0, r1);
    cells.push(`<button class="d ${today ? 'today' : ''} ${view === 'month' && sel === d ? 'sel' : ''} ${inr ? 'inr' : ''}" data-act="day" data-d="${d}" aria-label="${d} ${MON[m]}${es.length ? ', ' + es.length + ' events' : ''}">${d}<div class="bars">${es.map(e => `<i class="${e.kind === 'hol' ? 'h' : ''}"></i>`).join('')}</div></button>`);
  }
  return `<div class="month">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(w => `<div class="wd">${w}</div>`).join('')}${cells.join('')}</div>`;
}
function yearGrid() {
  const months = []; for (let i = 0; i < 12; i++) { const m = (11 + i) % 12, y = i ? 2027 : 2026; months.push([y, m]); }
  return `<div class="year">${months.map(([y, m]) => { const n = monthEvents(y, m).length; return `<button class="${y === 2026 && m === 11 ? 'cur' : ''}" data-act="gomonth" data-y="${y}" data-m="${m}"><b>${MON[m]}</b><small>${y} · ${n ? n + ' event' + (n > 1 ? 's' : '') : 'No events'}</small></button>`; }).join('')}</div>`;
}
const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const hijriOf = d => d.toLocaleDateString('en-GB-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' });
const isTodayD = (y, m, d) => y === 2026 && m === 11 && d === 8;
const tLabel = t => { const [h, m] = t.split(':').map(Number), f = (h, m) => `${h % 12 || 12}${m ? ':' + String(m).padStart(2, '0') : ''} ${h < 12 ? 'am' : 'pm'}`; return `${f(h, m)} – ${f((h + 1) % 24, m)}`; };
const dayEvents = (y, m, d) => monthEvents(y, m).filter(e => e.day === d);
const kindMap = (y, m) => { const o = {}; monthEvents(y, m).forEach(e => { if (!o[e.day]) o[e.day] = e.kind; }); return o; };
const evCal = (id, act, da) => S.evCal === id
  ? `<div class="sec ev-cal" id="evcal"><div class="sub-h"><h3>Calendar</h3><button class="sx-more" data-act="evcalx">Hide calendar</button></div>${calendarBody()}</div>`
  : `<div class="sec"><button class="btn-s sec ev-calb" data-act="evcal" data-k="${act}" data-id="${id}" ${da}>${ic('cal')} View in calendar</button></div>`;
function calendarBody() {
  const c = S.cal, v = c.view;
  const atToday = v === 'day' ? isTodayD(c.y, c.m, c.sel) : v === 'month' ? (c.y === 2026 && c.m === 11) : c.y === 2026;
  const bar = `<div class="cv-bar"><div class="cv-seg">${[['day', 'Day'], ['month', 'Month'], ['year', 'Year']].map(([k, l]) => `<button class="${v === k ? 'on' : ''}" data-act="calview" data-id="${k}">${l}</button>`).join('')}</div>
    <div class="cv-nav"><button data-act="mstep" data-v="-1" aria-label="Previous">${ic('chevL')}</button><button class="cv-today ${atToday ? 'off' : ''}" data-act="caltoday">Today</button><button data-act="mstep" data-v="1" aria-label="Next">${ic('chevR')}</button></div></div>`;
  if (v === 'year') {
    return bar + `<div class="cv-year"><h4>${c.y}</h4><div class="cv-ygrid">${MON.map((mn, m) => {
      const st = new Date(c.y, m, 1).getDay(), dim = new Date(c.y, m + 1, 0).getDate(), km = kindMap(c.y, m);
      let g = '<i></i>'.repeat(st);
      for (let d = 1; d <= dim; d++) g += `<i class="${isTodayD(c.y, m, d) ? 'tdy' : km[d] === 'hol' ? 'h' : km[d] ? 'co' : ''}">${d}</i>`;
      return `<button class="cv-ym ${c.y === 2026 && m === 11 ? 'cur' : ''}" data-act="gomonth" data-y="${c.y}" data-m="${m}"><b>${mn.slice(0, 3)}</b><span class="cv-ymg">${g}</span></button>`;
    }).join('')}</div></div>`;
  }
  if (v === 'month') {
    const st = new Date(c.y, c.m, 1).getDay(), dim = new Date(c.y, c.m + 1, 0).getDate(), km = kindMap(c.y, c.m), ev = monthEvents(c.y, c.m);
    let g = ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(w => `<small>${w}</small>`).join('') + '<span></span>'.repeat(st);
    for (let d = 1; d <= dim; d++) { const wd = (st + d - 1) % 7; g += `<button class="${isTodayD(c.y, c.m, d) ? 'tdy' : ''} ${c.sel === d ? 'sel' : ''} ${wd > 4 ? 'we' : ''}" data-act="calday" data-y="${c.y}" data-m="${c.m}" data-d="${d}" aria-label="${d} ${MON[c.m]}${km[d] ? ', has events' : ''}"><span>${d}</span><i class="${km[d] === 'hol' ? 'h' : km[d] ? '' : 'no'}"></i></button>`; }
    return bar + `<h4 class="cv-mt">${MON[c.m]} <small>${c.y}</small></h4><div class="cv-mgrid">${g}</div>
      <h5 class="cv-mh">Events in ${MON[c.m]} ${c.y} · ${ev.length}</h5>
      <div class="cv-ml">${ev.map(e => { const d = new Date(c.y, c.m, e.day); return `<button data-act="calday" data-y="${c.y}" data-m="${c.m}" data-d="${e.day}" data-ev="${e.id}"><i class="${e.kind === 'hol' ? 'h' : ''}"></i><b>${esc(e.t)}</b><small>${WD[d.getDay()].slice(0, 3)}, ${e.day} ${MON[c.m].slice(0, 3)} ${c.y}</small></button>`; }).join('') || '<p class="cv-empty">No events this month.</p>'}</div>`;
  }
  const d = c.sel || 1, dt = new Date(c.y, c.m, d), ws = addD(dt, -dt.getDay());
  const week = [...Array(7)].map((_, k) => addD(ws, k));
  const evs = dayEvents(c.y, c.m, d), timed = evs.filter(e => e.kind === 'co'), allday = evs.filter(e => e.kind === 'hol');
  const hrs = timed.map(e => +e.time.split(':')[0]), h0 = Math.min(7, ...hrs), h1 = Math.max(18, ...hrs.map(h => h + 2)), H = 36;
  const sel = evs.find(e => e.id === c.ev) || evs[0];
  const strip = `<button class="cv-back" data-act="calview" data-id="month">${ic('chevL')}${MON[c.m]}</button>
    <div class="cv-week">${['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(w => `<small>${w}</small>`).join('')}${week.map(x => { const y = x.getFullYear(), m = x.getMonth(), n = x.getDate(), k = kindMap(y, m)[n];
      return `<button class="${n === d && m === c.m ? 'on' : ''} ${isTodayD(y, m, n) ? 'tdy' : ''} ${m !== c.m ? 'out' : ''}" data-act="calday" data-y="${y}" data-m="${m}" data-d="${n}"><span>${n}</span><i class="${k === 'hol' ? 'h' : k ? '' : 'no'}"></i></button>`; }).join('')}</div>
    <div class="cv-dayhead"><b>${WD[dt.getDay()]}, ${d} ${MON[c.m]} ${c.y}</b><small>${hijriOf(dt)}</small></div>`;
  const tl = allday.map(h => `<button class="cv-allday ${sel && sel.id === h.id ? 'on' : ''}" data-act="calev" data-id="${h.id}"><small>All day</small><b>${esc(h.t)}</b></button>`).join('') +
    `<div class="cv-tl" style="height:${(h1 - h0) * H + 12}px">${[...Array(h1 - h0 + 1)].map((_, k) => { const h = h0 + k; return `<div class="cv-hr" style="top:${k * H}px"><span>${h === 12 ? '<em>Midday</em>' : `${h % 12 || 12}<small>${h < 12 ? 'am' : 'pm'}</small>`}</span><i></i></div>`; }).join('')}
      ${isTodayD(c.y, c.m, d) ? `<div class="cv-now" style="top:${(nowMin() / 60 - h0) * H}px"></div>` : ''}
      ${timed.map(e => { const [h, mm] = e.time.split(':').map(Number); return `<button class="cv-ev ${sel && sel.id === e.id ? 'on' : ''}" data-act="calev" data-id="${e.id}" style="top:${(h + mm / 60 - h0) * H + 1}px;height:${H - 2}px"><b>${esc(e.t)}</b><small>${tLabel(e.time)} · ${esc(e.loc)}</small></button>`; }).join('')}</div>`;
  const det = sel ? `<div class="cv-det"><div class="cv-box"><div class="cv-r1"><b>${esc(sel.t)}</b><span class="cv-tag ${sel.kind === 'hol' ? 'h' : ''}"><i></i>${sel.kind === 'hol' ? 'Public holiday' : 'Company event'}</span></div><div class="cv-r2">${sel.kind === 'hol' ? esc(sel.hijri) : esc(sel.loc)}</div></div>
      <div class="cv-box cv-when"><span>${esc(sel.full)}</span><b>${sel.kind === 'hol' ? 'All day' : tLabel(sel.time)}</b></div>
</div>`
    : '<p class="cv-empty">No events on this day.</p>';
  return bar + strip + tl + det;
}
function leader() {
  const l = D.leaders[S.lead];
  return `<section class="lead" aria-label="Leadership corner"><span class="k">Leadership corner</span><img src="${IMG(l.img)}" alt="${esc(l.n)}">
      <div class="tx"><q>${esc(l.q)}</q><div class="by"><b>${esc(l.n)}</b>${esc(l.r)}</div></div>
      <div class="nav2"><button data-act="lead" data-v="-1" aria-label="Previous">${ic('chevL')}</button>${S.lead + 1} / ${D.leaders.length}<button data-act="lead" data-v="1" aria-label="Next">${ic('chevR')}</button></div></section>`;
}
function render() {
  const p = S.persona, pg = S.page;
  let h = hero();
  if (pg === 'ai') h += aiPage();
  else if (pg === 'time') h += timePage();
  else if (pg === 'worklist') h += wlPage();
  else if (pg === 'about') h += aboutPage();
  else {
    h += '<div class="wrap home">';
    h += `<div class="row r1">${p === 'exec' ? timeCard() : attCard()}${worklist()}</div>`;
    h += (p === 'manager' || p === 'exec') && isOn('team') ? teamCard() : p === 'hr' && isOn('studio') ? studioCard() : '';
    if (isOn('calendar')) h += eventsCard();
    h += '</div>';
  }
  $('#app').innerHTML = h;
  updBadge(); navOn(pageNav()); renderDemo(); hdrSync(); topSync();
  document.title = `Jusur | ${pg === 'home' ? 'Home' : PAGE_T[pg]}`;
}
const calRefresh = () => { render(); const k = stack.length && stack[stack.length - 1][0]; if (k === 'calendar' || ((k === 'event' || k === 'holiday') && S.evCal)) redraw(1); };
setInterval(() => { const t = $('#timer'); if (t && S.att.st === 'in') t.textContent = hms(worked()); const c = $('#clock'); if (c) c.textContent = hm(nowMin()); }, 1000);

/* fingerprint: press and hold to check in or out */
let holdT = null, holdP = 0;
const holdStart = e => {
  const b = e.target.closest('#fpb'); if (!b || b.disabled || holdP) return;
  e.preventDefault(); b.classList.remove('drain'); b.classList.add('hold');
  const out = S.att.st === 'out', t = $('#fpt'), s0 = $('#fps');
  if (t) t.textContent = 'Keep holding…'; if (s0) s0.textContent = 'Release to cancel';
  holdT = setTimeout(() => {
    holdT = null; holdP = 1; b.classList.add('proc');
    if (t) t.textContent = out ? 'Checking you in…' : 'Checking you out…'; if (s0) s0.textContent = 'Confirming your location';
    setTimeout(() => { holdP = 0; S.fpOk = 1; A.punch(); setTimeout(() => { S.fpOk = 0; if (S.page === 'home') render(); }, 1800); }, 800);
  }, 2000);
};
const holdEnd = () => {
  if (!holdT) return; clearTimeout(holdT); holdT = null;
  const b = $('#fpb'); if (b) { b.classList.remove('hold'); b.classList.add('drain'); }
  const t = $('#fpt'); if (t) t.textContent = 'Hold a little longer';
  setTimeout(() => { if (S.page === 'home' && !holdT && !holdP) render(); }, 900);
};
document.addEventListener('pointerdown', holdStart);
document.addEventListener('pointerup', holdEnd);
document.addEventListener('pointercancel', holdEnd);
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.id === 'fpb') { e.preventDefault(); A.punch(); } });

/* ---------- POPOVERS ---------- */
let popKind = null;
function openPop(kind, btn) {
  const el = $('#pop');
  popKind = kind; if (kind === 'notifs') S.ntOpen = null;
  el.className = 'pop' + (kind === 'search' ? ' search-pop' : kind === 'persona' ? ' pmenu' : kind === 'saved' ? ' saved-pop' : kind === 'notifs' ? ' notifs-pop' : kind === 'quick' ? ' quick-pop' : '');
  el.innerHTML = POP[kind]();
  el.style.left = el.style.right = el.style.marginLeft = '';
  if (kind !== 'search') {
    const r = btn.getBoundingClientRect(), w = kind === 'persona' ? 300 : kind === 'saved' ? 500 : kind === 'notifs' ? 440 : kind === 'quick' ? 320 : 380, lft = r.left < innerWidth / 2;
    el.style.top = (r.bottom + 10) + 'px';
    el.style.left = Math.max(12, Math.min(innerWidth - w - 12, lft ? r.left : kind === 'persona' ? r.right - w : r.right - w + 8)) + 'px';
  } else el.style.top = '';
  requestAnimationFrame(() => el.classList.add('on'));
  $$('[data-pop]').forEach(b => b.classList.toggle('on', b.dataset.pop === kind));
  if (kind === 'search') setTimeout(() => $('#q')?.focus(), 60);
}
function closePop() { $('#pop').classList.remove('on'); popKind = null; S.lo = 0; $$('[data-pop]').forEach(b => b.classList.remove('on')); }
const refreshPop = () => { if (popKind) { const sc = $('#pop').scrollTop; $('#pop').innerHTML = POP[popKind](); $('#pop').scrollTop = sc; } };

const updBadge = () => { const n = unread(), b = $('#ndot'); b.textContent = n; b.style.display = n ? '' : 'none'; };
const NT_ALL = [
  { id: 1, k: 'task', g: 'Today', t: 'Approve annual leave', what: 'Lama Saad · 22–24 Dec', ref: 'TSK-2291', tm: '09:20', tid: 't1' },
  { id: 2, k: 'task', g: 'Today', t: 'Review business trip', what: 'Omar Haddad · Dubai', ref: 'TSK-2287', tm: '08:40', tid: 't5' },
  { id: 3, k: 'req', g: 'Today', t: 'Your request is in progress', what: 'Salary certificate', ref: 'AM-11470289', tm: '08:25', st: 'progress', rid: 'r1' },
  { id: 9, k: 'news', g: 'Yesterday', t: 'Ramadan working hours start Sunday', what: 'Office hours 09:00–15:00 from 13 Dec', tm: '16:10', story: 1 },
  { id: 10, k: 'task', g: 'Yesterday', t: 'Approve remote work', what: 'Omar Haddad · 10 Dec', ref: 'TSK-2293', tm: '11:05', tid: 't2' },
  { id: 4, k: 'news', g: 'This week', t: 'Five things that moved us this week', what: 'Jusur News', tm: 'Mon', story: 0 },
  { id: 5, k: 'req', g: 'This week', t: 'Your request is completed', what: 'Annual leave', ref: 'LV-30215', tm: 'Sun', st: 'done', rid: 'r2' },
  { id: 12, k: 'offer', g: 'This week', t: 'Car financing support is open', what: 'Up to SAR 2,000 a month', tm: 'Sun', offer: 'car' },
  { id: 6, k: 'offer', g: 'Last week', t: '25% off Hajj 1448 packages', what: 'Ends 31 Jan', tm: '2 Dec', offer: 'gym' },
  { id: 7, k: 'req', g: 'Last week', t: 'Your request was rejected', what: 'Overtime · budget closed', ref: 'OT-88412', tm: '2 Dec', st: 'rej', rid: 'r3' },
  { id: 13, k: 'task', g: 'Last week', t: 'Approve overtime', what: 'Sara Al-Mutairi · 6 hours', ref: 'TSK-2289', tm: '1 Dec', tid: 't3' },
  { id: 14, k: 'news', g: 'Last week', t: 'Year-end evaluations close on Friday', what: 'Submit your self-review', tm: '1 Dec', story: 2 },
  { id: 8, k: 'req', g: 'Earlier this month', t: 'Your request was auto rejected', what: 'Remote work · no action in 48h', ref: 'RW-55120', tm: '30 Nov', st: 'auto', rid: 'r4' },
  { id: 15, k: 'news', g: 'Earlier this month', t: 'Network team wins Network Excellence Award', what: 'Corporate Comms', tm: '29 Nov', story: 2 },
  { id: 16, k: 'task', g: 'Earlier this month', t: 'Approve attendance adjustment', what: 'Yousef Al-Shehri · 7 Dec', ref: 'TSK-2295', tm: '28 Nov', tid: 't4' },
  { id: 17, k: 'news', g: 'Older', t: 'Family gaming and VR day', what: 'Register by 15 Dec', tm: '20 Nov', story: 0 },
  { id: 18, k: 'offer', g: 'Older', t: 'Gym membership 40% off', what: 'Partner gyms', tm: '18 Nov', offer: 'gym' },
  { id: 19, k: 'req', g: 'Older', t: 'Your request is completed', what: 'Experience letter', ref: 'LT-40871', tm: '12 Nov', st: 'done', rid: 'r2' },
  { id: 20, k: 'news', g: 'Older', t: 'Q3 town hall highlights', what: 'Recording available', tm: '5 Nov', story: 0 }
];
const NT_FEW = [1, 2, 3, 4, 5, 6, 7, 8];
const ntBuild = k => (k === 'none' ? [] : k === 'few' ? NT_ALL.filter(n => NT_FEW.includes(n.id)) : NT_ALL).map((x, i) => ({ ...x, read: i > 4 }));
const NT = ntBuild('many');
S.nt = NT; S.ntOpen = null; S.ntShow = 10; S.ntData = 'many';
const NTY = { task: ['Task', 'clip'], req: ['Request', 'file'], news: ['News', 'mega'], offer: ['Offer', 'gift'] };
const NTS = { done: 'Completed', progress: 'Ongoing', rej: 'Rejected', auto: 'Auto rejected', info: 'Received' };
const ntVis = () => S.nt.filter(n => n.k !== 'task' || S.persona === 'manager');
const unread = () => ntVis().filter(x => !x.read).length;
const POP = {
  persona: () => `<div class="ph"><h3>View the homepage as</h3></div>${D.personas.map(p => `<button class="p ${p.id === S.persona ? 'on' : ''}" data-act="persona" data-id="${p.id}"><b>${esc(p.n)}</b><small>${esc(p.d)}</small></button>`).join('')}`,
  notifs: () => {
    const V0 = ntVis(), F = S.ntF || 'all', VF = F === 'all' ? V0 : V0.filter(n => n.k === F), V = VF.slice(0, S.ntShow), un = unread(), groups = [];
    V.forEach(n => { const g = groups.find(z => z[0] === n.g); g ? g[1].push(n) : groups.push([n.g, [n]]); });
    const kinds = ['task', 'req', 'news', 'offer'].filter(k => V0.some(n => n.k === k));
    const tabs = `<div class="ttabs nt-f" role="tablist" aria-label="Filter notifications">${[['all', 'All', V0.length], ...kinds.map(k => [k, { task: 'Tasks', req: 'Requests', news: 'News', offer: 'Offers' }[k], V0.filter(n => n.k === k).length])].map(([k, l, n]) => `<button role="tab" aria-selected="${F === k}" class="chip ${F === k ? 'on' : ''}" data-act="ntf" data-v="${k}">${l} <em>${n}</em></button>`).join('')}</div>`;
    const tail = n => {
      if (n.k === 'task') {
        const t = S.tasks.find(x => x.id === n.tid);
        if (!t) return `<span class="st done">Done</span>`;
        return isQuick(t) ? `<span class="st progress">Waiting for you</span>` : `<span class="st info">Needs review</span>`;
      }
      return n.k === 'req' ? `<span class="st ${n.st}">${NTS[n.st]}</span>` : '';
    };
    return `<div class="ph"><h3>Notifications</h3><button class="link" data-act="readall" ${un ? '' : 'disabled'}>Mark all as read</button></div>${V0.length ? tabs : ''}
      ${groups.length ? groups.map(([g, xs]) => `<div class="ngrp"><div class="ng"><span>${g}</span><em>${xs.length}</em></div>${xs.map(n => { const tl = tail(n); return `<article class="ntc2 ${n.read ? 'read' : ''}" data-act="ngo" data-id="${n.id}" role="button" tabindex="0">
        <span class="ntc-ic t-${n.k}">${ic(NTY[n.k][1])}</span>
        <div class="n2-tx"><div class="n2-l1"><b>${esc(n.t)}</b>${tl}</div>
          <div class="n2-l2"><span class="n2-m">${esc(n.what)}</span><small>${esc(n.tm)}</small></div></div>${n.read ? '' : '<i class="ntr-dot" aria-label="Unread"></i>'}</article>`; }).join('')}</div>`).join('')
      : `<div class="empty"><b>${F === 'all' ? 'You’re all caught up' : `No ${NTY[F][0].toLowerCase()} notifications`}</b>New notifications will appear here.</div>`}${VF.length > V.length ? `<button class="sx-more nt-more" data-act="ntmore">Show older notifications · ${VF.length - V.length}</button>` : ''}`;
  },
  quick: () => `<div class="ph"><h3>Quick actions</h3><button class="link" data-act="editqa">Edit</button></div><div role="menu" aria-label="Quick actions">${quickList().map(k => { const q = D.quick[k]; return `<button class="srow qk" role="menuitem" data-act="qago" data-id="${q[3]}"><span class="qk-ic">${ic(q[1])}</span><span class="t">${esc(q[0])}<small>${esc(q[2])}</small></span>${ic('chevR')}</button>`; }).join('')}</div>`,
  saved: () => {
    const tab = S.stab || 'news', tabs = [['news', 'News'], ['offers', 'Offers'], ['services', 'Services'], ['docs', 'Documents']];
    let body;
    if (tab === 'news') body = `<div class="saved-grid">${D.saved.news.map(([im, t, exp]) => `<button class="${exp ? 'exp' : ''}" style="background-image:url(${IMG(im)})" data-act="savedNews" data-img="${im}"><span>${esc(t)}</span></button>`).join('')}</div>`;
    else if (tab === 'offers') body = `<div class="saved-grid">${D.saved.offers.map(([im, t, k]) => `<button style="background-image:url(${IMG(im)})" data-act="toast" data-msg="${esc(t)} · opens in Benefits"><span>${esc(k)}<br><b>${esc(t)}</b></span></button>`).join('')}</div>`;
    else if (tab === 'services') body = D.saved.services.map(([i, t, d, f]) => `<button class="srow" data-act="form" data-id="${f}">${ic(i)}<span class="t">${esc(t)}<small>${esc(d)}</small></span>${ic('chevR')}</button>`).join('');
    else body = D.saved.docs.map(([t, d]) => `<button class="srow" data-act="toast" data-msg="${esc(t)} opens in My Space">${ic('file')}<span class="t">${esc(t)}<small>${esc(d)}</small></span></button>`).join('');
    return `<div class="ph"><h3>Your bookmarks</h3></div><div class="ptabs">${tabs.map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" data-act="stab" data-id="${k}"><i class="sq"></i>${l} ${D.saved[k].length}</button>`).join('')}</div>${body}`;
  },
  profile: () => {
    const s = S.set;
    return `<div class="prof"><span class="ph2" style="background-image:url(${IMG('me')})"></span><span><b>${esc(D.user.name)}</b><small>${esc(D.user.role)}</small></span></div>
      <div class="pf-tiles">
        <button class="pf-t" data-act="lang" data-id="${s.lang === 'en' ? 'ar' : 'en'}">${ic('globe')}<b>Language</b><small>${s.lang === 'en' ? 'English' : 'عربي'}</small></button>
        <button class="pf-t" data-act="customize">${ic('sliders')}<b>Customize</b><small>Home sections</small></button>
        <button class="pf-t" data-act="requests" data-id="req">${ic('file')}<b>Requests</b><small>${S.requests.length} ongoing</small></button>
        <button class="pf-t" data-act="teamContact">${ic('users')}<b>Team contact</b><small>Manager and team</small></button>
      </div>
      <button class="pf-qa" data-act="pfqa">${ic('sparkle')}Quick access${ic('chevR')}</button>
      <button class="pf-out ${S.lo ? 'arm' : ''}" data-act="logout">${ic('logout')}${S.lo ? 'Click again to log out' : 'Log out'}</button>`;
  },
  search: () => `<div class="sbox">${ic('search')}<input id="q" placeholder="Search people, services and events" autocomplete="off" value="${esc(S.q || '')}"><button class="link" data-act="closepop">Cancel</button></div><div class="sres" id="sres">${searchResults()}</div>`
};
function searchResults() {
  const q = (S.q || '').trim().toLowerCase();
  if (!q) {
    return `<div class="ng"><span>Recent</span></div>${D.recent.map(r => `<button class="srow" data-act="srecent" data-q="${esc(r)}">${ic('clock')}<span class="t">${esc(r)}</span>${ic('arrowR')}</button>`).join('')}
      <div class="ng"><span>People · your team</span></div>${D.people.map(p => `<button class="srow ${p.sub ? 'sub' : ''}" data-act="person" data-id="${p.id}">${av(p, 'l')}<span class="t">${esc(p.n)} ${p.tag ? `<span class="tag">${p.tag}</span>` : ''}<small>${esc(p.r)}</small></span>${p.id === 'me' ? '' : ic('chevR')}</button>`).join('')}`;
  }
  const m = s => s.toLowerCase().includes(q);
  const ppl = D.people.filter(p => m(p.n) || m(p.r));
  const svc = Object.values(D.quick).filter(x => m(x[0]) || m(x[2]) || m(D.forms[x[3]]?.t || ''));
  const evs = D.events.filter(e => m(e.t) || m(e.loc)), hol = D.holidays.filter(h => m(h.t));
  const req = S.requests.filter(r => m(r.t));
  const extra = m('annual leave balance') || m('leave balance') ? `<button class="srow" data-act="form" data-id="leave">${ic('sun')}<span class="t">Annual leave balance<small>${D.leaveBal.annual} days available</small></span></button>` : '';
  const out = [
    ppl.length && `<div class="ng"><span>People</span></div>` + ppl.map(p => `<button class="srow" data-act="person" data-id="${p.id}">${av(p, 'l')}<span class="t">${esc(p.n)}<small>${esc(p.r)}</small></span></button>`).join(''),
    (svc.length || extra) && `<div class="ng"><span>Services</span></div>` + extra + svc.map(x => `<button class="srow" data-act="form" data-id="${x[3]}">${ic(x[1])}<span class="t">${esc(D.forms[x[3]]?.t || x[0])}<small>${esc(x[2])}</small></span></button>`).join(''),
    req.length && `<div class="ng"><span>Your requests</span></div>` + req.map(r => `<button class="srow" data-act="requests" data-id="req">${ic('file')}<span class="t">${esc(r.t)}<small>${esc(r.lab)} · ${esc(r.d)}</small></span></button>`).join(''),
    (evs.length || hol.length) && `<div class="ng"><span>Events</span></div>` + evs.map(e => `<button class="srow" data-act="event" data-id="${e.id}">${ic('cal')}<span class="t">${esc(e.t)}<small>${esc(e.wd)} ${e.day} Dec · ${esc(e.loc)}</small></span></button>`).join('') + hol.map(h => `<button class="srow" data-act="holiday" data-id="${h.id}">${ic('cal')}<span class="t">${esc(h.t)}<small>${esc(h.date)} · Public holiday</small></span></button>`).join('')
  ].filter(Boolean).join('');
  return out || `<p class="muted" style="padding:20px 6px;font-size:13px">No results for “${esc(S.q)}”.</p>`;
}

/* ---------- DRAWER ---------- */
const stack = [];
const NAVK = { myspace: 'myjusur', channels: 'channels', channel: 'channels' };
function drawer(kind, arg, push = true, keep = 0) {
  const d = $('#drawer'), v = DR[kind](arg), wasOn = d.classList.contains('on');
  if (push) stack.push([kind, arg]);
  const back = stack.length > 1 ? `<button class="x back" data-act="dback" aria-label="Back">${ic('arrowL')}</button>` : '';
  d.innerHTML = `${v.raw ? '' : `<div class="dh">${back}<div class="tt"><h2>${v.t}</h2>${v.s ? `<p>${v.s}</p>` : ''}</div><button class="x" data-act="dclose" aria-label="Close">${ic('x')}</button></div>`}<div class="db">${v.b}</div>${v.f ? `<div class="df">${v.f}</div>` : ''}`;
  d.classList.add('on'); $('#scrim').classList.add('on'); closePop();
  d.querySelector('.db').scrollTop = keep;
  navOn(NAVK[kind] || pageNav());
  if (!keep) setTimeout(() => { const f = d.querySelector('[data-auto]') || (wasOn ? null : d.querySelector('[data-act=dclose]')); f && f.focus({ preventScroll: true }); }, 350);
}
const redraw = () => { const [k, a] = stack[stack.length - 1], db = $('#drawer .db'); drawer(k, a, false, db ? db.scrollTop : 0); };
function closeDrawer() { const d = $('#drawer'); if (!d.classList.contains('on')) return; d.classList.remove('on'); $('#scrim').classList.remove('on'); stack.length = 0; navOn(pageNav()); }
const kv = rows => `<div class="kv">${rows.map(([a, b]) => `<div><span>${esc(a)}</span><b>${esc(b)}</b></div>`).join('')}</div>`;

const F = {}; // form state
const workDays = (from, n) => { const out = []; const d = new Date(2026, 11, from); while (out.length < n) { if (d.getDay() !== 5 && d.getDay() !== 6) out.push(new Date(d)); d.setDate(d.getDate() + 1); } return out; };
function fieldHtml(f, v) {
  const val = v[f.k];
  const lab = `<div class="lab">${esc(f.l)}${f.opt ? '<em>Optional</em>' : ''}</div>`;
  if (f.type === 'seg') return lab + `<div class="segc">${f.opts.map(o => `<button class="${val === o ? 'on' : ''}" data-act="fset" data-k="${f.k}" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
  if (f.type === 'chips') return lab + `<div class="chips">${f.opts.map(o => `<button class="chip ${val === o ? 'on' : ''}" data-act="fset" data-k="${f.k}" data-v="${esc(o)}">${val === o ? ic('check') : ''}${esc(o)}</button>`).join('')}</div>`;
  if (f.type === 'text') return lab + `<input class="fld" data-k="${f.k}" placeholder="${esc(f.ph || '')}" value="${esc(val || '')}">`;
  if (f.type === 'area') return lab + `<textarea class="fld" data-k="${f.k}" placeholder="${esc(f.ph || '')}">${esc(val || '')}</textarea>`;
  if (f.type === 'file') return lab + `<label class="file">${ic('upload')}<span>${val ? esc(val) : 'Add a file'}</span><input type="file" class="sr" data-k="${f.k}"></label>`;
  if (f.type === 'times') return lab + `<div style="display:flex;gap:10px"><input class="fld" type="time" data-k="tin" value="${esc(v.tin || '08:00')}"><input class="fld" type="time" data-k="tout" value="${esc(v.tout || '16:00')}"></div>`;
  if (f.type === 'rooms') return lab + `<div class="rooms">${D.rooms.map(([n, s]) => `<button class="${val === n ? 'on' : ''}" data-act="fset" data-k="room" data-v="${esc(n)}"><span><b>${esc(n)}</b><small>${esc(s)}</small></span>${val === n ? ic('check') : ''}</button>`).join('')}</div>`;
  if (f.type === 'days') {
    const days = f.past ? workDays(25, 8).filter(d => d.getMonth() === 10 || d.getDate() < 8) : workDays(f.future ? 9 : 8, 8);
    const sel = val || [];
    return lab + `<div class="days">${days.map(d => { const n = d.getDate(), mo = d.getMonth(), key = mo * 100 + n; return `<button class="${sel.includes(key) ? 'on' : ''} ${mo === 11 && n === 8 ? 'td' : ''}" data-act="fday" data-k="${f.k}" data-v="${key}" data-single="${f.single ? 1 : ''}">${d.toLocaleDateString('en-GB', { weekday: 'short' })}<b>${n}</b>${mo === 11 && n === 8 ? 'today' : mo === 10 ? 'Nov' : ''}</button>`; }).join('')}</div>`;
  }
  return '';
}
function formCheck(id) {
  const f = D.forms[id], v = F[id];
  for (const x of f.fields) { if (x.opt || x.type === 'times') continue; const val = v[x.k]; if (!val || (Array.isArray(val) && !val.length) || (typeof val === 'string' && !val.trim())) return `Add ${x.l.toLowerCase()} to continue`; }
  if (id === 'leave' && (v.dates || []).length > 18) return 'Only 18.5 days available';
  if (id === 'remote' && (v.dates || []).length > 5) return 'You have 5 remote days left this month';
  return null;
}
function formTitle(id, v) {
  const n = (v.dates || []).length;
  if (id === 'leave') return `${v.type === 'Overtime leave' ? 'Overtime leave' : v.type === 'Half day' ? 'Half-day leave' : 'Annual leave'} · ${n} day${n > 1 ? 's' : ''}`;
  if (id === 'remote') return `Remote work · ${n} day(s)`;
  if (id === 'adjust') return 'Attendance adjustment';
  if (id === 'letter') return v.kind;
  if (id === 'trip') return `Business trip · ${v.city}`;
  return D.forms[id].t;
}
const daysLabel = arr => (arr || []).slice().sort((a, b) => a - b).map(k => `${k % 100} ${k >= 1100 ? 'Dec' : 'Nov'}`).join(', ');

const DR = {
  form: id => {
    if (id === 'payslip') return DR.myspace('Payslip · December ready');
    const f = D.forms[id];
    if (!F[id]) { F[id] = {}; f.fields.forEach(x => { if (x.def) F[id][x.k] = x.def; }); }
    if (F[id].__done) {
      const v = F[id];
      return { t: f.instant ? 'Booked' : 'Request sent', b: `<div class="okv"><div class="ring">${ic('check')}</div><h3>${f.instant ? 'Meeting room booked' : 'Request sent'}</h3><p>${f.instant ? `${esc(v.room)} · ${esc(v.slot)} · ${esc(v.len)}` : `${esc(formTitle(id, v))} is with ${esc(f.to)}.`}</p></div>${f.instant ? '' : kv([['Status', 'Ongoing'], ['Sent to', f.to], ['Submitted', 'Just now']])}`,
        f: `<button class="btn sec" data-act="formAgain" data-id="${id}">New request</button><button class="btn" data-act="dclose">Done</button>` };
    }
    const err = F[id].__err ? `<div class="err">${esc(F[id].__err)}</div>` : '';
    return { t: esc(f.t), s: f.to ? `Goes to ${esc(f.to)}` : 'Confirms right away',
      b: (id === 'leave' ? `<div class="k3" style="grid-template-columns:1fr 1fr;margin-bottom:4px"><div><small>Annual days</small><b>${D.leaveBal.annual}</b></div><div><small>Overtime days</small><b>${D.leaveBal.ot}</b></div></div>` : '') + f.fields.map(x => `<div class="sec">${fieldHtml(x, F[id])}</div>`).join('') + err,
      f: `<button class="btn sec" data-act="dclose">Cancel</button><button class="btn" data-act="fsubmit" data-id="${id}">${f.instant ? 'Book' : 'Send request'}</button>` };
  },
  myspace: msg => ({ t: 'Opens in My Space', b: `<div class="ins"><div class="ring">${ic('laptop')}</div><h3 style="font-weight:400;margin:0">${esc(msg || 'This service lives in My Space')}</h3><p class="muted">This module lives outside the homepage scope, so it’s not designed yet.</p></div>`, f: `<button class="btn" data-act="dclose">Got it</button>` }),
  channels: () => ({ t: 'Channels', s: 'Channels you follow',
    b: `<div class="ins"><div class="ring">${ic('chat')}</div><h3 style="font-weight:700;font-size:20px;color:var(--ink);margin:0">No channels yet</h3><p class="muted" style="max-width:340px;margin:8px auto 0">When you follow a channel, its stories and posts will show up here.</p></div>`,
    f: `<button class="btn" data-act="dclose">Got it</button>` }),
  insights: () => ({ t: 'Engagement insights', b: `<div class="ins"><div class="ring">${ic('chart')}</div><h3 style="font-weight:400;margin:0">Opens in My Space</h3><p class="muted">This module lives outside the homepage scope, so it’s not designed yet.</p></div>` }),
  requests: tab => {
    const M = S.persona === 'manager', t = M ? (tab || 'tasks') : 'req', hd = S.handled || [];
    const hdHtml = M && hd.length ? `<div class="vm-hd"><h5>Handled today <em>${hd.length}</em></h5>${hd.map(x => `<div class="vm-row"><span class="vm-ic ${x.ok ? 'ok' : 'no'}">${ic(x.ok ? 'check' : 'x')}</span><span class="grow"><b>${esc(x.t)}</b><small>${esc(x.who)} · Today</small></span><span class="st ${x.ok ? 'done' : 'rej'}">${x.ok ? 'Approved' : 'Rejected'}</span></div>`).join('')}</div>` : '';
    const list = t === 'req' ? (S.requests.length ? reqRows(S.requests, S.openReq) : '<p class="muted">No requests yet</p>') : taskRows(S.tasks);
    return { t: M ? 'Worklist' : 'My requests',
      b: `${M ? `<div class="ptab" role="tablist"><button role="tab" aria-selected="${t === 'req'}" class="${t === 'req' ? 'on' : ''}" data-act="dswap" data-id="req">Ongoing Requests<em>${S.requests.length}</em></button><button role="tab" aria-selected="${t === 'tasks'}" class="${t === 'tasks' ? 'on' : ''}" data-act="dswap" data-id="tasks">Pending Tasks<em>${S.tasks.length}</em></button></div>` : ''}
        <div class="wl-list">${list}</div>${t === 'tasks' ? hdHtml : ''}` };
  },
  newreq: () => ({ t: 'New request', b: `<div class="svc">${Object.entries(D.forms).map(([k, f]) => `<button data-act="form" data-id="${k}">${esc(f.t)}${ic('chevR')}</button>`).join('')}</div>` }),
  task: id => {
    const t = S.tasks.find(x => x.id === id); if (!t) return { t: 'Task', b: '<p class="muted">This task is done.</p>' };
    return { t: esc(t.t), s: 'Waiting for your approval',
      b: `<div class="pr" style="margin-bottom:10px">${av(t, 'l')}<span class="t"><b>${esc(t.who)}</b><small>Submitted ${esc(t.ago)}</small></span><span class="tag warn">Pending</span></div>
        ${kv([['Request', t.t], ['Details', t.s], ...(t.note ? [['Note', t.note]] : []), ['Submitted', t.ago]])}
`,
      f: `<button class="btn danger" data-act="rejask" data-id="${id}">${ic('x')} Reject</button><button class="btn ok" data-act="decide" data-id="${id}" data-v="1">${ic('check')} Approve</button>` };
  },
  cmtask: id => {
    const t = S.tasks.find(x => x.id === id); if (!t) return { t: 'Reject request', b: '<p class="muted">This task is done.</p>' };
    const v = S.cmt || '';
    return { t: 'Reject request', s: `${esc(t.t)} · ${esc(t.who)}`,
      b: `<div class="lab">Reason for rejecting</div><textarea class="fld cmt-in" id="cmtIn" data-auto placeholder="Tell ${esc(t.who.split(' ')[0])} why, so they can fix it and send it again">${esc(v)}</textarea><p class="muted" style="font-size:12.5px;margin:8px 0 0">${esc(t.who)} will see this comment.</p>`,
      f: `<button class="btn sec" data-act="cmcancel">Cancel</button><button class="btn rej" data-act="cmsend" data-id="${id}" ${v.trim() ? '' : 'disabled'}>Reject</button>` };
  },
  time: () => {
    const a = S.att, n = nowMin();
    const status = a.st === 'out' ? 'Not checked in yet' : a.st === 'in' ? 'Working' : 'Checked out';
    const worked = a.st === 'out' ? 0 : (a.st === 'in' ? n : a.outAt) - a.inAt;
    return { t: 'Time management', s: 'Today · Tue 8 Dec',
      b: `<div style="background:var(--paper);padding:16px;border-radius:var(--r)"><div class="muted" style="font-size:12px">${status}</div><div style="font-size:40px;font-weight:300;color:var(--brand)">${Math.floor(worked / 60)}h ${String(worked % 60).padStart(2, '0')}m</div>
          <div class="bar" style="height:6px"><i style="width:${a.st === 'out' ? 0 : Math.min(100, worked / 480 * 100)}%"></i></div><div class="muted" style="font-size:11px;display:flex;justify-content:space-between"><span>08:00</span><span>16:00</span></div></div>
        <div class="k3" style="margin-top:10px"><div><small>Check-in</small><b>${a.inAt ? hm(a.inAt) : '—'}</b></div><div><small>Check-out</small><b>${a.outAt ? hm(a.outAt) : '—'}</b></div><div><small>Remaining</small><b>${a.st === 'out' ? '—' : hm(Math.max(0, 480 - worked))}</b></div></div>
        <div class="sec"><div class="lab">Weekly working hours <em>${D.attendance.week} / 40h</em></div><div class="wk">${D.week.map(([d, h]) => `<div class="${d === 'Tue' ? 'td' : ''}"><i><em style="height:${h / 9 * 100}%"></em></i>${d}</div>`).join('')}</div></div>
        ${D.services.map(([g, items]) => `<div class="sec"><div class="lab">${g}</div><div class="svc">${items.map(x => `<button data-act="svc" data-id="${esc(x)}">${esc(x)}${ic('chevR')}</button>`).join('')}</div></div>`).join('')}`,
      f: S.persona === 'exec' ? '' : `<button class="btn" data-act="punch" ${a.st === 'done' ? 'disabled' : ''}>${a.st === 'out' ? 'Check in' : a.st === 'in' ? 'Check out' : 'Done for today'}</button>` };
  },
  event: id => {
    const e = D.events.find(x => x.id === id), on = S.added[id];
    return { t: esc(e.t), s: '<span class="tag">Company Event</span>',
      b: kv([['Date', e.full], ['Hijri date', e.hijri], ['Time', e.time], ['Location', e.loc]]) + `<div class="sec"><div class="lab">About</div><p style="margin:0;color:var(--muted)">${esc(D.eventAbout)}</p></div>${evCal(id, 'gocal', `data-d="${e.day}" data-id="${e.id}"`)}` };
  },
  holiday: id => {
    const h = D.holidays.find(x => x.id === id), on = S.added[id];
    return { t: esc(h.t), s: '<span class="tag ok">Public Holiday</span>',
      b: kv([['Date', h.full], ['Hijri date', h.hijri], ['Time', 'All day']]) + `<div class="sec"><div class="lab">About</div><p style="margin:0;color:var(--muted)">${esc(D.holidayAbout)}</p></div>${evCal(id, 'gomonth', `data-y="2027" data-m="${h.mon}"`)}` };
  },
  person: id => {
    const p = D.people.find(x => x.id === id);
    const mobile = p.mobile || '+966 55 0' + (id.charCodeAt(0) * 7 % 90 + 10) + ' 4' + (id.charCodeAt(1) % 9) + '18';
    const email = p.email || (p.n.split(' ')[0][0] + p.n.split(' ').slice(-1)[0].replace('Al-', '')).toLowerCase() + '@jusur.com.sa';
    const oc = S.persona === 'hr' ? D.orgChainHr : D.orgChain, chain = id === 'fq' ? oc : [...oc, ['FQ', 'Faisal Al-Qahtani', 'Product Manager']];
    const reports = chain[chain.length - 1][1];
    const open = S.orgOpen;
    return { t: esc(p.n), s: `${esc(p.r)} · ${esc(p.sector || 'Digital Channels')}`,
      b: `<div class="pr" style="margin-bottom:14px">${av(p, 'xl')}<span class="t"><b style="font-size:17px">${esc(p.n)}</b><small>${esc(p.r)}</small></span></div>
        <button class="btn" style="width:100%" data-act="toast" data-msg="Contact card ready to share">${ic('send')} Share contact</button>
        <div class="pa-g"><div class="pa-f"><span class="grow"><small>Mobile</small><b class="pa-v">${esc(mobile)}</b></span><span class="pa-ra"><button class="pc-ib act" data-act="toast" data-msg="Calling ${esc(mobile)}" aria-label="Call">${ic('phone')}</button><button class="pc-ib cp" data-act="copy" data-v="${esc(mobile)}" aria-label="Copy mobile">${ic('copy')}</button></span></div>
          <div class="pa-f"><span class="grow"><small>Email</small><b class="pa-v">${esc(email)}</b></span><span class="pa-ra"><button class="pc-ib act" data-act="toast" data-msg="Opening mail to ${esc(email)}" aria-label="Send mail">${ic('mail')}</button><button class="pc-ib cp" data-act="copy" data-v="${esc(email)}" aria-label="Copy email">${ic('copy')}</button></span></div></div>
        <div class="pa-g"><div class="pa-f"><span class="grow"><small>Sector</small><b>${esc(p.sector || 'Digital Channels')}</b></span></div>
          <div class="pa-f"><span class="grow"><small>Office</small><b>${esc(p.office || 'Jusur Headquarters · Riyadh')}</b></span></div></div>
        <div class="pa-g ${open ? 'op' : ''}"><button class="pa-f pa-org" data-act="org" aria-expanded="${open}"><span class="pc-orgic">${ic('sitemap')}</span><span class="grow"><b>Organization</b><small>Reports to ${esc(reports)} · ${chain.length} levels to CEO</small></span>${ic('chevD', 'pa-orgchev')}</button>
          ${open ? `<div class="pc-tree fade-in">${chain.map(([i, n, r, tag, img]) => `<div class="pc-node">${av({ ini: i, img })}<span class="grow"><b>${esc(n)}</b><small>${esc(r)}</small></span>${tag ? `<em class="pc-lv">${tag}</em>` : ''}</div>`).join('')}<div class="pc-node me">${av(p)}<span class="grow"><b>${esc(p.n)}</b><small>${esc(p.r)}</small></span></div></div>` : ''}</div>` };
  },
  teamContact: () => ({ t: 'Team contact', s: 'Your manager and team', b: D.people.filter(p => p.id !== 'me').map(p => `<button class="srow" data-act="person" data-id="${p.id}">${av(p, 'l')}<span class="t">${esc(p.n)}<small>${esc(p.r)}</small></span>${ic('chevR')}</button>`).join('') }),
  team: arg => {
    const T = D.team, tab = (arg && arg.tab) || 'office', tabs = [['office', 'In office', 10], ['remote', 'Remote', 2], ['leave', 'On leave', 1], ['trip', 'On trip', 1]];
    let body;
    if (tab === 'leave' || tab === 'trip') {
      const op = S.delOpen, L = tab === 'leave', p = L ? T.leave : T.onTrip, dl = L ? T.delegate : T.tripDelegate;
      body = `<button class="pr" style="border-bottom:1px solid var(--line)">${av(p, 'l')}<span class="t"><b>${esc(p.n)}</b><small>${esc(p.back)}</small></span><span class="tag ${L ? 'leave' : 'warn'}">${L ? 'On leave' : 'Business trip'}</span></button>
        <div class="deleg" style="margin-top:10px"><div class="ov">Delegate</div><button class="pr" data-act="deleg" aria-expanded="${!!op}" style="padding-top:4px">${av(dl)}<span class="t"><b>${esc(dl.n)}</b><small>${esc(dl.r)}</small></span>${ic('chevD')}</button>
        ${op ? `<div class="fade-in">${kv(dl.rows)}<div style="display:flex;gap:8px;margin-top:12px"><button class="btn sec" style="flex:1" data-act="contact" data-id="call" data-n="${esc(dl.n)}" data-p="${esc(phoneOf(dl))}">${ic('phone')} Call</button><button class="btn" style="flex:1" data-act="contact" data-id="msg" data-n="${esc(dl.n)}">${ic('chat')} Message ${esc(dl.n.split(' ')[0])}</button></div></div>` : ''}</div>`;
    } else {
      const list = T[tab];
      body = list.map(([i, n, r, x]) => `<div class="pr" style="border-bottom:1px solid var(--line)">${av({ ini: i }, 'l')}<span class="t"><b>${esc(n)}</b><small>${esc(r)}</small></span>${tab === 'office' ? `<span style="text-align:right;font-size:11px;color:var(--muted)">In at<br><b style="color:var(--brand);font-size:13px">${x}</b></span>` : `<span class="tag ${tab === 'trip' ? 'warn' : ''}">${esc(x)}</span>`}</div>`).join('');
    }
    return { t: 'Team today', s: `${T.total} members · Digital Channels`, b: `<div class="ttabs">${tabs.map(([k, l, n]) => `<button class="chip ${k === tab ? 'on' : ''}" data-act="ttab" data-id="${k}">${l} <em>${n}</em></button>`).join('')}</div>${body}` };
  },
  trip: id => {
    const t0 = S.trips.find(x => x.id === id);
    if (!t0) return { t: 'Business trip', b: '<p class="muted">This trip was cancelled.</p>' };
    const t = tripV(t0), cf = S.tripCf === id;
    return { t: 'Business trip',
      b: `<div class="tpd-hd"><span class="code">${t.multi ? `${ic('plane')}<sup>${t.legs.length}</sup>` : t.code}</span><span class="grow"><b>${esc(t.t)}</b><small>${esc(t.p)}</small></span><span class="tag ok">Approved</span></div>
        <div class="tpd-card"><div class="lab">${t.multi ? `Multi-city · ${t.legs.length} stops` : 'One destination'}</div><div class="route">${t.stops.map(([k, c, code, d]) => `<div class="stop"><span class="mk ${/\d/.test(k) ? '' : 's'}">${/\d/.test(k) ? (t.multi ? k : ic('pin')) : ic('plane')}</span><span class="t" style="color:${/\d/.test(k) ? 'var(--ink)' : 'var(--muted)'}">${esc(c)}${code ? `<small>${code}</small>` : ''}</span><span>${esc(d)}</span></div>`).join('')}</div>
          ${t.multi ? `<div class="tpd-route">${['RUH', ...t.legs.map(l => l[1]), 'RUH'].join(' → ')}</div>` : ''}</div>
        <div class="sec">${kv([['Dates', t.d], ['Reference', t.ref]])}</div>`,
      f: `<button class="btn danger ${cf ? 'cf' : ''}" data-act="tripCancel" data-id="${id}">${cf ? 'Click again to cancel' : 'Cancel trip'}</button><button class="btn" data-act="tripUpd" data-id="${id}">Update trip</button>` };
  },
  tripedit: id => {
    const t0 = S.trips.find(x => x.id === id), e = S.te, tv = tripV(t0);
    const S0 = tv.S, Sd = addD(S0, e.sh), tot = e.L.reduce((a, l) => a + l.n, 0), E = addD(Sd, tot - 1);
    let c = Sd; const starts = e.L.map(l => { const x = c; c = addD(c, l.n); return x; });
    const diff = teDiff(t0, e);
    const avail = D.tripStops.filter(st => !e.L.some(l => l.code === st[1]));
    const legs = e.L.map((l, k) => { const o = l.o != null ? t0.legs[l.o] : null, chg = !o || o[2] !== l.n || (o && tv.starts[l.o].getTime() !== starts[k].getTime());
      return `<li class="tpe-row ${o ? '' : 'new'}"><i class="tpe-dot">${k + 1}</i><span class="tpe-tx"><b>${esc(l.c)}${o ? '' : '<em class="tpe-new">New</em>'}</b><small class="${chg ? 'chg' : ''}">${rngS(starts[k], l.n)}</small></span>
        <span class="tpe-step"><button data-act="teN" data-k="${k}" data-v="-1" aria-label="Fewer days in ${esc(l.c)}" ${l.n <= 1 ? 'disabled' : ''}>−</button><output>${l.n} day${l.n > 1 ? 's' : ''}</output><button data-act="teN" data-k="${k}" data-v="1" aria-label="More days in ${esc(l.c)}" ${l.n >= 14 ? 'disabled' : ''}>+</button></span>
        ${e.L.length > 1 ? `<button class="tpe-x" data-act="teRm" data-k="${k}" aria-label="Remove ${esc(l.c)}">${ic('x')}</button>` : ''}</li>`; }).join('');
    return { t: 'Update trip', s: `${esc(tv.t)} · ${t0.ref}`,
      b: `<section class="tpe-sec"><h5>Departure</h5><div class="tpe-row"><i class="tpe-dot end"></i><span class="tpe-tx"><b>From Riyadh</b></span><input type="date" class="fld tpe-date ${e.sh ? 'chg' : ''}" data-te="dep" min="2026-12-16" value="${isoD(Sd)}" aria-label="Departure date"></div></section>
        <section class="tpe-sec"><h5>Stops <em>${e.L.length}</em></h5><ol class="tpe-legs">${legs}</ol>
          ${e.add ? `<div class="tpe-add"><small>Add a stop after ${esc(e.L[e.L.length - 1].c)}</small><form class="tpe-city" id="teCity"><input class="fld" id="teCityIn" placeholder="Type a city" aria-label="City" maxlength="40" autocomplete="off" data-auto><button class="btn" type="submit">Add</button></form>
            ${avail.length ? `<small class="tpe-or">Or pick a suggestion</small><div class="chips">${avail.map(st => `<button class="chip" data-act="teAdd" data-c="${esc(st[0])}" data-code="${st[1]}">${esc(st[0])}</button>`).join('')}</div>` : ''}
            <button class="tpe-link" data-act="teAddT">Close</button></div>` : `<button class="tpe-link" data-act="teAddT">${ic('plus')} Add a stop</button>`}
          <div class="tpe-row ret"><i class="tpe-dot end"></i><span class="tpe-tx"><b>Return to Riyadh</b></span><input type="date" class="fld tpe-date ${E.getTime() !== tv.E.getTime() ? 'chg' : ''}" data-te="ret" min="${isoD(starts[starts.length - 1])}" value="${isoD(E)}" aria-label="Return date"></div></section>`,
      f: `<div class="tpe-foot"><small>${diff.length ? `${diff.length} change${diff.length > 1 ? 's' : ''}` : 'No changes yet'}</small><button class="btn" data-act="teSave" ${diff.length && e.L.length ? '' : 'disabled'}>Save changes</button></div>` };
  },
  customize: () => {
    const mods = D.modules[S.persona], hid = S.hidden[S.persona] || [], draft = S.custDraft || hid;
    return { t: 'Customise home', s: `Showing sections for ${esc(D.personaLabel[S.persona])}. Switch off what you don’t need.`,
      b: `<div class="lab">Always on</div>${mods.filter(m => m[2]).map(([k, n]) => `<div class="set">${ic('lock')}${esc(n)}<span class="v" style="color:var(--grey)">Always on <span class="tg on lock"></span></span></div>`).join('')}
        <div class="sec"><div class="lab">More sections</div>${mods.filter(m => !m[2]).map(([k, n]) => `<div class="set">${ic('list')}${esc(n)}<span class="v"><button class="tg ${draft.includes(k) ? '' : 'on'}" data-act="custTg" data-id="${k}" aria-label="Show ${esc(n)}"></button></span></div>`).join('')}</div>`,
      f: `<button class="btn sec" data-act="custReset">Reset</button><button class="btn" data-act="custSave">Save</button>` };
  },
  editqa: () => {
    const cur = S.qaDraft || quickList();
    return { t: 'Quick actions', s: 'Pick up to 6 shortcuts for your homepage.',
      b: Object.entries(D.quick).map(([k, q]) => `<button class="set" data-act="qaTg" data-id="${k}">${ic(q[1])}${esc(q[0])}<span class="v"><span class="check ${cur.includes(k) ? 'on' : ''}"><i>${ic('check')}</i></span></span></button>`).join('') + `<p class="muted" style="font-size:12px">${cur.length} of 6 selected</p>`,
      f: `<button class="btn sec" data-act="qaReset">Reset</button><button class="btn" data-act="qaSave">Save</button>` };
  },
  channel: key => {
    const c = CH[key] || CH.news, tab = S.chTab || 'pinned', mon = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const ds = d => { if (!d) return 'Today'; const x = new Date(2026, 11, 8 - d); return `${x.getDate()} ${mon[x.getMonth()]}`; };
    const si = D.stories.findIndex(x => x.id === c.story), cur = si < 0 ? [] : D.stories[si].slides.map((sl, k) => ({ cur: 1, k, img: sl.img, big: sl.big, d: 0 }));
    const items = [...cur, ...c.past.map(([img, big, d]) => ({ img, big, d }))], list = tab === 'pinned' ? items : items.filter(x => !x.cur);
    const nt = S.chNotify && S.chNotify[key];
    return { raw: 1, b: `<div class="ph-hero" style="background:linear-gradient(135deg,${c.col[1]},${c.col[0]})"><div style="display:flex;justify-content:flex-end;gap:6px"><button class="x ${nt ? 'on' : ''}" style="color:#fff" data-act="chnotify" data-id="${key}" aria-pressed="${!!nt}" aria-label="Notify me">${ic('bell')}</button><button class="x" style="color:#fff" data-act="dclose" aria-label="Close">${ic('x')}</button></div>
        <div class="chi"><span class="av xl">${c.n.split(' ').map(w => w[0]).slice(0, 2).join('')}</span><span><b>${esc(c.n)}</b> <span class="tag" style="background:var(--coral);color:#fff">✓</span><br><small style="opacity:.8">${esc(c.k)}</small></span></div>
        <p>${esc(c.bio)}</p>
        <div class="tb"><button class="${tab === 'pinned' ? 'on' : ''}" data-act="chtab" data-id="pinned">Pinned <em>${items.length}</em></button><button class="${tab === 'highlights' ? 'on' : ''}" data-act="chtab" data-id="highlights">Highlights <em>${items.filter(x => !x.cur).length}</em></button></div></div>
        <div class="cgrid">${list.map(x => `<button style="background-image:url(${IMG(x.img)})" ${x.cur ? `data-act="chstory" data-i="${si}" data-s="${x.k}"` : `data-act="toast" data-msg="This story has expired · ${ds(x.d)}"`}>${x.cur ? '<em class="chnew">New</em>' : ''}<span><small>${ds(x.d)}</small>${esc(x.big)}</span></button>`).join('')}</div>
        <p class="muted" style="text-align:center;font-size:12px;margin-top:16px">Stories move to Highlights after 24 hours.</p>` };
  },
  content: () => {
    const f = S.cf || 'all', counts = { all: S.content.length, live: S.content.filter(c => c.st === 'live').length, scheduled: S.content.filter(c => c.st === 'scheduled').length, draft: S.content.filter(c => c.st === 'draft').length };
    const list = S.content.filter(c => f === 'all' || c.st === f);
    return { t: 'Your content', s: 'Everything you’ve made for your audience',
      b: `<div class="create" style="grid-template-columns:repeat(4,minmax(0,1fr));margin-bottom:16px">${[['story', 'sparkle', 'Story'], ['recog', 'heart', 'Recognise'], ['poll', 'poll', 'Poll'], ['event', 'cal', 'Event']].map(([k, i, l]) => `<button data-act="compose" data-id="${k}">${ic(i)}${l}</button>`).join('')}</div>
        <div class="ttabs">${[['all', 'All'], ['live', 'Live'], ['scheduled', 'Scheduled'], ['draft', 'Drafts']].map(([k, l]) => `<button class="chip ${f === k ? 'on' : ''}" data-act="cfilter" data-id="${k}">${l} <em>${counts[k]}</em></button>`).join('')}<button class="chip">Past <em>0</em></button></div>
        ${list.map(contentRow).join('') || '<p class="muted">Nothing here yet.</p>'}` };
  },
  contentItem: i => {
    const c = S.content[i];
    return { t: esc(c.t), s: esc(c.m),
      b: (c.img ? `<div style="height:180px;border-radius:var(--r);background:url(${IMG(c.img)}) center/cover;margin-bottom:14px"></div>` : '') + `<span class="badge ${c.st}">${c.st === 'live' ? 'Live' : c.st === 'scheduled' ? 'Scheduled' : 'Draft'}</span>` +
        (c.stats ? `<div class="k3" style="margin-top:14px">${c.stats.map(([v, l]) => `<div><small>${l}</small><b>${v}</b></div>`).join('')}</div>` : '') +
        `<div class="sec">${kv([['Audience', 'All employees'], ['Type', c.m.split(' · ')[0]], ['When', c.m.split(' · ').slice(1).join(' · ')]])}</div>`,
      f: c.st === 'draft' ? `<button class="btn sec" data-act="delContent" data-i="${i}">Delete draft</button><button class="btn" data-act="compose" data-id="poll">Continue editing</button>` : `<button class="btn sec" data-act="insights">View insights</button>` };
  },
  compose: kind => composeView(kind),
  calendar: () => ({ t: 'Calendar', s: 'Company events and public holidays', b: calendarBody() }),
  agent: () => {
    const welcome = S.chat.length < 2 && !S.typing;
    const ACT = { leave: 'Book overtime leave', checkin: 'Check me in', letter: 'Request letter', room: 'Book a room' };
    return { t: 'MusaedAi', s: 'Your virtual colleague',
      b: welcome ? `<div class="m-wel"><img src="${IMG('agent')}" alt=""><h2>What’s happening today?</h2><p>I’m MusaedAi, your virtual colleague. I can help with HR policy questions, show your personal information and submit service requests.</p>
          <div class="m-cards">${['How much leave do I have?', 'Check me in', 'I need a salary certificate', 'Find a free room'].map(q => `<button class="m-card" data-act="agentSay" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div></div>`
        : `<div id="chat">${S.chat.map(([w, t, g]) => `<div class="bub ${w}">${esc(t)}${g ? `<button class="bub-act" data-act="agentGo" data-id="${g}">${ACT[g]} ${ic('arrowR')}</button>` : ''}</div>`).join('')}${S.typing ? '<div class="bub them typing"><i></i><i></i><i></i></div>' : ''}</div>`,
      f: `<div class="m-foot"><form class="ask" id="askf"><input class="fld" id="askq" placeholder="Ask me anything…" aria-label="Message Musaed" autocomplete="off" data-auto><button type="button" class="m-mic" aria-label="Voice input"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg></button><button class="btn m-send">Send</button></form><p class="m-disc">MusaedAi can make mistakes. Check important details with HR.</p></div>` };
  }
};
function agentSay(q) {
  S.chat.push(['me', q]); S.typing = true; aiRefresh();
  const scroll = () => { const db = $('#drawer .db'); if (db) db.scrollTop = db.scrollHeight; }; scroll();
  const r = q.toLowerCase(), M = S.persona === 'manager';
  const a = /leave|balance/.test(r) ? [`You have ${D.leaveBal.annual} annual days and ${D.leaveBal.ot} overtime days (those expire in 9 days). Want me to start a booking?`, 'leave']
    : /check/.test(r) ? (S.att.st === 'out' ? ['You haven’t checked in yet today. I can do it now with your location.', 'checkin'] : [`You’re checked in since ${hm(S.att.inAt)}.`, ''])
    : /letter|salary|certif/.test(r) ? ['A salary certificate usually takes 1 working day. Shall I open the request?', 'letter']
    : /room|meeting/.test(r) ? ['Tuwaiq on floor 9 is free now and seats 12.', 'room']
    : /approv/.test(r) ? [M && S.tasks.length ? `You have ${S.tasks.length} approvals waiting. The oldest is from Lama.` : 'Nothing is waiting for your approval.', '']
    : ['I’m a prototype, so I only know a few things: leave balance, check-in, letters, rooms and approvals. Try one of those.', ''];
  setTimeout(() => { S.typing = false; S.chat.push(['them', a[0], a[1]]); aiRefresh(); }, 900);
}

/* ---------- compose (HR) ---------- */
const C = {};
function cst(kind) { if (!C[kind]) C[kind] = { step: 1, type: 'Announcement', cover: 'city', title: '', cap: '', person: 'Lama Saad', badge: 'Team player', msg: '', share: 1, q: '', opts: ['', ''], open: '3 days', anon: 0, name: '', cat: 'Corporate', day: 9, time: '10:00', loc: '', cap2: 'No limit', rsvp: 1, aud: 'Public', when: 'Publish Now' }; return C[kind]; }
const KT = { story: 'New story', recog: 'Recognise someone', poll: 'New poll', event: 'Create event' };
function composeView(kind) {
  const c = cst(kind), steps = ['Content', 'Audience', 'Review'];
  if (c.step === 4) {
    const what = kind === 'event' ? 'Your event is live' : kind === 'poll' ? 'Your poll is live' : kind === 'recog' ? 'Your recognition is live' : 'Your story is live';
    return { t: '', b: `<div class="okv"><div class="ring">${ic('check')}</div><h3>${what}</h3><p>It’s at the front of Moments for All employees.</p></div>${kv([['Audience', 'All employees'], ['Published', 'Just now'], ['Status', 'Live']])}`,
      f: `<button class="btn sec" data-act="${kind === 'story' ? 'story' : 'content'}" data-i="0">${kind === 'story' ? 'View story' : 'See your content'}</button><button class="btn" data-act="composeDone" data-id="${kind}">Done</button>` };
  }
  const stepper = `<div class="steps">${steps.map((s, i) => `<div class="${i + 1 === c.step ? 'on' : i + 1 < c.step ? 'dn' : ''}">${i + 1}. ${s}</div>`).join('')}</div>`;
  const chips = (k, opts) => `<div class="chips">${opts.map(o => `<button class="chip ${c[k] === o ? 'on' : ''}" data-act="cset" data-kind="${kind}" data-k="${k}" data-v="${esc(o)}">${c[k] === o ? ic('check') : ''}${esc(o)}</button>`).join('')}</div>`;
  const cnt = (k, n) => `<em>${(c[k] || '').length}/${n}</em>`;
  const inp = (k, ph, n, area) => area ? `<textarea class="fld" data-ck="${k}" data-kind="${kind}" maxlength="${n}" placeholder="${esc(ph)}">${esc(c[k])}</textarea>` : `<input class="fld" data-ck="${k}" data-kind="${kind}" maxlength="${n}" placeholder="${esc(ph)}" value="${esc(c[k])}">`;
  const check = (k, l) => `<button class="check ${c[k] ? 'on' : ''}" data-act="ctg" data-kind="${kind}" data-k="${k}"><i>${ic('check')}</i>${esc(l)}</button>`;
  const cover = () => `<div class="sec"><div class="lab">Cover</div><div class="cover"><label class="up" style="width:76px;height:96px;border-radius:4px;flex:none;cursor:pointer">${ic('upload')}Upload<input type="file" accept="image/*" class="sr"></label>${['city', 'stage', 'award', 'well'].map(im => `<button class="${c.cover === im ? 'on' : ''}" style="background-image:url(${IMG(im)})" data-act="cset" data-kind="${kind}" data-k="cover" data-v="${im}" aria-label="Cover ${im}"></button>`).join('')}</div></div>`;
  let b = stepper;
  if (c.step === 1) {
    if (kind === 'story') b += cover() + `<div class="sec"><div class="lab">Type</div>${chips('type', D.storyTypes)}</div><div class="sec"><div class="lab">Headline ${cnt('title', 60)}</div>${inp('title', 'e.g. Ramadan working hours', 60)}</div><div class="sec"><div class="lab">Caption · optional ${cnt('cap', 140)}</div>${inp('cap', 'One or two lines people will read on the story', 140, 1)}</div>`;
    if (kind === 'recog') b += `<div class="sec"><div class="lab">Who are you recognising?</div><div class="chips">${D.people.filter(p => p.sub && p.id !== 'me').map(p => `<button class="chip ${c.person === p.n ? 'on' : ''}" data-act="cset" data-kind="recog" data-k="person" data-v="${esc(p.n)}">${av(p)}${esc(p.n)}</button>`).join('')}</div></div><div class="sec"><div class="lab">Badge</div>${chips('badge', D.badges)}</div><div class="sec"><div class="lab">Message ${cnt('msg', 200)}</div>${inp('msg', 'Say what they did and why it mattered', 200, 1)}</div><div class="sec">${check('share', 'Also share it in Moments')}</div>`;
    if (kind === 'poll') b += `<div class="sec"><div class="lab">Question ${cnt('q', 90)}</div>${inp('q', 'Ask one clear question', 90)}</div><div class="sec"><div class="lab">Options</div>${c.opts.map((o, i) => `<input class="fld" style="margin-bottom:8px" data-opt="${i}" data-kind="poll" placeholder="Option ${i + 1}" value="${esc(o)}">`).join('')}${c.opts.length < 6 ? `<button class="link" data-act="addopt">${ic('plus')} Add option</button>` : ''}</div><div class="sec"><div class="lab">Open for</div>${chips('open', ['1 day', '3 days', '1 week'])}</div><div class="sec">${check('anon', 'Anonymous answers')}</div>`;
    if (kind === 'event') b += cover() + `<div class="sec"><div class="lab">Event name ${cnt('name', 60)}</div>${inp('name', 'e.g. Wellness week kick-off', 60)}</div><div class="sec"><div class="lab">Category</div>${chips('cat', ['Corporate', 'Community'])}</div>
      <div class="sec"><div class="lab">Date · December</div><div class="days">${workDays(9, 8).map(d => `<button class="${c.day === d.getDate() ? 'on' : ''}" data-act="cset" data-kind="event" data-k="day" data-v="${d.getDate()}">${d.toLocaleDateString('en-GB', { weekday: 'short' })}<b>${d.getDate()}</b></button>`).join('')}</div></div>
      <div class="sec" style="display:grid;grid-template-columns:140px 1fr;gap:10px"><div><div class="lab">Start time</div><input class="fld" type="time" data-ck="time" data-kind="event" value="${esc(c.time)}"></div><div><div class="lab">Location*</div>${inp('loc', 'e.g. Auditorium, Tower B', 60)}</div></div>
      <div class="sec"><div class="lab">Capacity</div>${chips('cap2', ['No limit', '50', '100', '300'])}</div><div class="sec">${check('rsvp', 'Ask people to RSVP')}</div>`;
  } else if (c.step === 2) {
    b += `<div class="lab" style="font-size:15px;color:var(--ink)">Target audience</div>
      <div class="sec" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${[['Audience type', ['Public', 'Selected groups']], ['Gender', ['All', 'Male', 'Female']], ['Country', ['All', 'Saudi Arabia', 'Bahrain']], ['Sector', ['All', 'Digital Channels', 'Infrastructure']], ['Division', ['All']], ['Department', ['All']]].map(([l, o]) => `<label><div class="lab">${l}</div><select class="fld">${o.map(x => `<option>${x}</option>`).join('')}</select></label>`).join('')}</div>
      <div class="sec reach">${ic('users')}≈ 4,820 employees · All employees</div>
      <div class="sec"><div class="lab">When</div>${chips('when', ['Publish Now', 'Schedule'])}</div>`;
  } else {
    const title = kind === 'story' ? (c.title || 'Your headline') : kind === 'recog' ? `${c.badge}: ${c.person}` : kind === 'poll' ? (c.q || 'Your question') : (c.name || 'Your event');
    b += `<div class="lab">Preview · how people will see it</div><div class="prev" style="background-image:url(${IMG(kind === 'recog' ? 'award' : kind === 'poll' ? 'well' : c.cover)})"><div><small>${esc(kind === 'story' ? c.type : kind === 'recog' ? 'Recognition' : kind === 'poll' ? 'Poll' : c.cat)}</small><br>${esc(title)}</div></div>
      <div class="sec">${kv([['Audience type', 'Public'], ['Gender', 'All'], ['Country', 'All'], ['Sector', 'All'], ['Division', 'All'], ['Department', 'All'], ['Category', kind === 'story' ? c.type : kind === 'event' ? c.cat : KT[kind]], ['Reach', '≈ 4,820 employees'], ['Publishing', c.when === 'Schedule' ? 'Scheduled' : 'Right away']])}</div>`;
  }
  if (c.step === 1 && c.err) b += `<div class="err">${esc(c.err)}</div>`;
  const f = c.step === 1 ? `<button class="btn sec" data-act="cdraft" data-kind="${kind}">Save draft</button><button class="btn" data-act="cstep" data-kind="${kind}" data-v="2">Next: Audience ${ic('chevR')}</button>`
    : c.step === 2 ? `<button class="btn sec" data-act="cstep" data-kind="${kind}" data-v="1">Back</button><button class="btn" data-act="cstep" data-kind="${kind}" data-v="3">Preview</button>`
    : `<button class="btn sec" data-act="cstep" data-kind="${kind}" data-v="2">Back</button><button class="btn" data-act="cstep" data-kind="${kind}" data-v="4">${c.when === 'Schedule' ? 'Schedule' : 'Publish'}</button>`;
  return { t: KT[kind], b, f };
}

/* ---------- STORY VIEWER ---------- */
const CH = {
  news: { story: 'news', n: 'Jusur News', k: 'Official channel', bio: 'Your weekly digest of what’s moving Jusur.', col: ['#22003F', '#A54EE1'], past: [['vr', 'VR labs open on Floor 9', 6], ['sim', 'eSIM now live for all staff', 11], ['edu', 'Academy intake for Q1 is open', 17], ['desert', 'Solar sites hit 100% uptime', 24], ['stage', 'Recap: Leap 2026 week', 33], ['city', 'New Riyadh HQ wing opens', 45]] },
  offer: { story: 'offer', n: 'Jusur Offers', k: 'Employee benefits', bio: 'Exclusive deals and perks, only for Jusur people.', col: ['#36145F', '#5B1FB4'], past: [['gym', 'Gym membership 40% off', 5], ['gift', 'Year-end gift vouchers', 9], ['house', 'Home financing partner rates', 16], ['carsq', 'Car lease for new joiners', 23], ['hajj', 'Umrah trips this spring', 38]] },
  comms: { story: 'comms', n: 'Corporate Comms', k: 'Official channel', bio: 'Official updates and behind the scenes from Jusur.', col: ['#1D252D', '#4F008C'], past: [['ceocard', 'A note from our CEO', 4], ['team', 'Meet the brand film crew', 10], ['award', 'Jusur wins Best Workplace 2026', 19], ['city', 'Our new visual identity', 27], ['meet', 'Q3 town hall highlights', 41]] },
  px: { story: 'px', n: 'People Experience', k: 'Culture & recognition', bio: 'Celebrating the people who make Jusur.', col: ['#4F008C', '#FF375E'], past: [['run', 'Jusur Runners hit 500 km', 3], ['well', 'Mindful Mondays are back', 8], ['team', 'Welcome our 42 new joiners', 14], ['gym', 'Wellness week schedule', 21], ['edu', 'Graduation day for interns', 30], ['award', 'Long service awards 2026', 44]] },
  sector: { story: 'sector', n: 'Sector Insights', k: 'Industry briefs', bio: 'What’s next for the digital sector, in 2 minutes.', col: ['#0E0533', '#A54EE1'], past: [['sim', '5G Advanced: what changes', 5], ['desert', 'Green data centres in KSA', 12], ['city', 'Smart cities by 2030', 20], ['vr', 'Spatial computing at work', 29], ['stage', 'AI in customer care', 37]] }
};
const RX = [{ k: 'like', n: 'Like', e: '👍' }, { k: 'celebrate', n: 'Celebrate', e: '👏' }, { k: 'support', n: 'Support', e: '❤️' }, { k: 'insightful', n: 'Insightful', e: '💡' }];
const RXM = Object.fromEntries(RX.map(r => [r.k, r]));
const RXP = [['Faisal Al-Qahtani', 'FQ', 'like'], ['Lama Saad', 'LS', 'celebrate'], ['Omar Haddad', 'OH', 'insightful'], ['Reem Al-Dosari', 'RD', 'support'], ['Sara Al-Mutairi', 'SM', 'like'], ['Yousef Al-Shehri', 'YS', 'celebrate'], ['Hind Al-Zahrani', 'HZ', 'like'], ['Majed Al-Ghamdi', 'MG', 'support']];
S.react = {}; S.rc = Object.fromEntries(D.stories.map(st => { const n = st.likes, a = Math.round(n * .5), b = Math.round(n * .25), c = Math.round(n * .15); return [st.id, { like: a, celebrate: b, support: c, insightful: Math.max(0, n - a - b - c) }]; }));
const rxTotal = id => RX.reduce((n, r) => n + (S.rc[id][r.k] || 0), 0);
function setReact(id, k) {
  const was = S.react[id]; if (was) S.rc[id][was]--;
  if (k && k !== was) { S.react[id] = k; S.rc[id][k]++; } else delete S.react[id];
}
const OFFERS = {
  gym: { t: 'Hajj 1448 packages', cat: 'Travel · Employee privilege', badge: '25% off', logo: 'HJ', lc: '#36145F', img: 'hajj', h: 'Hajj 1448 with licensed operators', prov: 'Al Bait Guests · licensed Hajj operator',
    d: 'Packages from approved partner operators, booked through Employee Benefits.', exp: '2027-01-31', rate: 4.6, rn: 128, ph: '+966 11 555 0148', em: 'hajj@albaitguests.sa', code: 'JSR-HAJ-25',
    long: 'Choose from economy, standard and premium packages run by licensed operators. Every package includes accommodation in Makkah and Mina, transport between the holy sites, meals and a guide who speaks Arabic and English. Book through Employee Benefits before 31 January to get the discount, and add family members on the same booking. Spaces are limited and are confirmed in the order bookings are received.',
    loc: [['Riyadh', 'Olaya St, Al Olaya'], ['Jeddah', 'Prince Sultan Rd, Al Rawdah'], ['Makkah', 'Al Aziziyah district'], ['Dammam', 'King Saud St, Al Adamah'], ['Madinah', 'Quba Rd, Al Aziziyah']],
    att: [['Hajj 1448 packages.pdf', '1.2 MB'], ['Package comparison.xlsx', '96 KB'], ['Booking form.docx', '54 KB'], ['Health requirements.pdf', '310 KB'], ['Terms and conditions.pdf', '240 KB']],
    terms: ['Once per employee for each Hajj season.', 'Discount applies to the package price, not to government fees.', 'Subject to the operator’s availability and Hajj permit approval.'] },
  car: { t: 'Car financing support', cat: 'Finance · Benefit', badge: 'SAR 2,000 / mo', logo: 'CF', lc: '#2A0E55', img: 'carsq', h: 'Car financing support', prov: 'Jusur Total Rewards',
    d: 'A monthly contribution towards your car financing, paid with your salary.', exp: '2027-06-30', rate: 4.3, rn: 64, ph: '+966 11 555 0100', em: 'rewards@jusur.sa', code: 'JSR-CAR-26',
    loc: [['Riyadh', 'Jusur HQ, Tower B'], ['Jeddah', 'Western region office']],
    att: [['Benefit guide.pdf', '860 KB']],
    terms: ['Grade 12 and above with 2 years of service.', 'Financing must be from an approved bank.', 'Stops if you change grade band or leave the company.'] }
};
const OF = { how: 'code', ok: 1, st: {} };
const STAR = f => `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M12 2.8l2.83 5.73 6.32.92-4.57 4.46 1.08 6.3L12 17.24l-5.66 2.97 1.08-6.3L2.85 9.45l6.32-.92z" fill="${f ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
DR.offer = id => {
  const o = OFFERS[id], ex = new Date(o.exp + 'T12:00:00'), left = Math.max(0, Math.ceil((ex - new Date(2026, 11, 8)) / 864e5)), st = OF.st[id] || 0;
  const SL = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'], k = 'of:' + id;
  const li = (icn, b, sm, msg) => `<button class="of-li" data-act="toast" data-msg="${esc(msg)}">${ic(icn)}<span class="grow"><b>${esc(b)}</b>${sm ? `<small>${esc(sm)}</small>` : ''}</span>${ic('chevR')}</button>`;
  const long = o.long || o.d, dk = k + ':d';
  const b = `<div class="ofd-h"><span class="of-logo" style="background:${o.lc}">${o.logo}</span><span class="grow"><b>${esc(o.h)}</b><small>${esc(o.prov)}</small></span></div>
    <div class="ofd-facts"><div><small>Benefit</small><b>${esc(o.badge)}</b></div><div><small>Expires</small><b>${ex.getDate()} ${MON[ex.getMonth()].slice(0, 3)} ${ex.getFullYear()}</b><em class="${left <= 60 ? 'soon' : ''}">${left} days left</em></div><div><small>Rating</small><b>${o.rate.toFixed(1)} / 5</b><em>${o.rn} ratings</em></div></div>
    <div class="ofd-code"><span><small>Your promo code</small><b>${o.code}</b></span><button class="btn-s" data-act="ofcopy" data-v="${o.code}">${ic('copy')} Copy</button></div>
    <p class="ofd-alt">Or show your Jusur employee ID at any branch.</p>
    ${SX(k + ':ab', 'About this offer', null, `<p class="ofd-p ${S.more[dk] || long.length <= 200 ? '' : 'clamp'}">${esc(long)}</p>${long.length > 200 ? `<button class="sx-more" data-act="more" data-id="${dk}">${S.more[dk] ? 'Show less' : 'Read more'}</button>` : ''}`)}
    ${SX(k + ':hw', 'How to redeem', null, `<ol class="ofd-steps"><li>Copy your promo code.</li><li>Book online or call ${esc(o.ph)}.</li><li>Enter the code or say it to the agent.</li></ol>`)}
    ${SX(k + ':at', 'Attachments', o.att.length, `<div class="att-l">${MORE(k + ':at', o.att, 3, attRow, 'Show all % files')}</div>`)}
    ${SX(k + ':lo', 'Locations', o.loc.length, `<div class="of-l">${MORE(k + ':lo', o.loc, 3, l => li('pin', l[0], l[1], `Opening ${l[0]} in Maps`), 'Show all % locations')}</div>`, false)}
    ${SX(k + ':ct', 'Contact', null, `<div class="of-l">${li('phone', o.ph, 'Phone', `Calling ${o.ph}`)}${li('mail', o.em, 'Email', `Opening mail to ${o.em}`)}</div>`, false)}
    ${SX(k + ':tc', 'Terms and conditions', o.terms.length, `<ul class="ofd-terms">${o.terms.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`, false)}
    ${SX(k + ':rt', 'Rate this offer', null, `<div class="ofx-rate"><div class="ofx-stars">${[1, 2, 3, 4, 5].map(n => `<button class="${n <= st ? 'on' : ''}" data-act="ofrate" data-id="${id}" data-v="${n}" aria-label="${n} of 5">${STAR(n <= st)}</button>`).join('')}</div><small>${st ? `You rated it ${SL[st]}` : 'Choose a star to rate'}</small></div>`, false)}`;
  return { t: o.t, s: o.cat, b, f: `<button class="btn sec" data-act="dclose">Close</button><button class="btn" data-act="ofcopy" data-v="${o.code}">${ic('copy')} Copy code</button>` };
};
DR.article = id => {
  const st = D.stories.find(x => x.id === id), sl = st.slides[0];
  return { t: st.kind, s: st.role, b: `<div class="article"><img src="${IMG(sl.img)}" alt=""><h3>${esc(sl.big)}</h3><p>Five things from this week: the Digital Summit recap, the new travel policy, 4 million customers kept online during the storm, our running club hitting 600 members, and year-end evaluations closing Friday.</p></div>` };
};
DR.reactions = a => {
  const { id, tab = 'all' } = a, c = S.rc[id], tot = rxTotal(id), mine = S.react[id];
  const ppl = RXP.filter(p => c[p[2]] > 0 && (tab === 'all' || p[2] === tab));
  const more = Math.max(0, (tab === 'all' ? tot : c[tab] || 0) - (mine && (tab === 'all' || tab === mine) ? 1 : 0) - ppl.length);
  return { t: 'Reactions', b: `<div class="ptab rx-tabs">${[['all', 'All', tot], ...RX.map(r => [r.k, r.e, c[r.k] || 0])].map(([k, l, n]) => `<button class="${tab === k ? 'on' : ''}" data-act="rxtab" data-v="${k}" ${k !== 'all' && !n ? 'disabled' : ''}>${l} <span>${n}</span></button>`).join('')}</div>
    <ul class="rx-list">${mine && (tab === 'all' || tab === mine) ? `<li><span class="rx-av">${av(D.user)}<i>${RXM[mine].e}</i></span><span class="grow"><b>You</b><small>${RXM[mine].n}</small></span><button class="chip" data-act="rxremove">Remove</button></li>` : ''}
    ${ppl.map(p => `<li><span class="rx-av">${av({ ini: p[1] })}<i>${RXM[p[2]].e}</i></span><span class="grow"><b>${p[0]}</b><small>${RXM[p[2]].n}</small></span></li>`).join('')}</ul>
    ${more ? `<p class="rx-more">and ${more} more</p>` : ''}` };
};
const STB = {
  news: ['This week: the Digital Summit recap, the new travel policy, and how the network team kept 4 million customers online during the storm.', 'Our running club passed 600 members, and year-end evaluations close on Friday. Make sure yours is in.'],
  comms: ['Our brand film was shot over three days across Riyadh, with more than 40 colleagues on set.', 'Watch the full film in My channels and tell us what it means to you in the comments.'],
  px: ['Reem’s network team kept 4 million customers online through the December storm and won the Network Excellence Award 2026.', 'Leave a note for the team below, and join the ten-minute reset in the Floor 12 wellness room at 2 PM every day.'],
  sector: ['The digital sector is moving fast: 5G Advanced, green data centres and AI in customer care are changing how we work.', 'This two-minute brief covers what it means for Jusur and the Kingdom’s connectivity plans.']
};
function storyCta() {
  const st = D.stories[SV.i];
  if (st.id === 'offer') { const id = SV.s === 1 ? 'car' : 'gym'; closeStory(); return drawer('offer', id); }
  if (st.id === 'px') return toast('Added to your calendar · Daily · 14:00 · Floor 12');
  closeStory(); drawer('article', st.id);
}
const SV = { i: 0, s: 0, timer: null, muted: true, rx: 0, pick: 0, rxTab: 'all' };
const SND = m => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/>${m ? '<path d="m16 9.5 5 5m0-5-5 5"/>' : '<path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>'}</svg>`;
function openStory(i, s = 0) {
  closeDrawer(); SV.i = i; SV.s = s; SV.rx = 0; SV.pick = 0; SV.rxTab = 'all'; S.seen[D.stories[i].id] = 1; closePop(); renderStory();
  $('#story').classList.add('on'); $('#scrim').classList.add('on');
}
function closeStory() {
  const was = $('#story').classList.contains('on'); $('#story').classList.remove('on'); clearTimeout(SV.timer);
  if (!$('#drawer').classList.contains('on')) $('#scrim').classList.remove('on');
  const v = $('#story video'); v && v.pause(); if (was && S.page === 'home') render();
}
const cmList = () => { const id = D.stories[SV.i].id; return S.comments[id] = S.comments[id] || []; };
const cmRow = c => `<div class="cmi">${av(c)}<span class="cm-body"><b>${esc(c.who)} <small>${c.ago || 'now'}</small></b><span class="cm-t">${esc(c.t)}</span></span></div>`;
function renderStory() {
  const st = D.stories[SV.i], sl = st.slides[SV.s], id = st.id, cm = S.comments[id] || [], off = id === 'offer', mine = S.react[id], tot = rxTotal(id), c = S.rc[id];
  const old = $('#story .side2'), keep = old && old.dataset.k === id + SV.s ? old.scrollTop : 0;
  const o = off ? OFFERS[SV.s === 1 ? 'car' : 'gym'] : null;
  const top = RX.filter(r => c[r.k]).sort((a, b) => c[b.k] - c[a.k]).slice(0, 3);
  const body = off ? `<div class="sv-offer"><p>${esc(o.d)}</p><div class="sv-code"><span><small>Your promo code</small><b>${o.code}</b></span><button class="btn-s" data-act="ofcopy" data-v="${o.code}">${ic('copy')} Copy</button></div><div class="sv-facts"><span><small>Benefit</small><b>${esc(o.badge)}</b></span><span><small>Expires</small><b>${o.exp.slice(8, 10)} ${MON[+o.exp.slice(5, 7) - 1].slice(0, 3)} ${o.exp.slice(0, 4)}</b></span></div><button class="btn sec sv-more" data-act="scta">Offer details ${ic('chevR')}</button></div>`
    : `<div class="sv-body">${(STB[id] || []).map(p => `<p>${esc(p)}</p>`).join('')}${id === 'px' ? `<button class="btn-s" data-act="scta">${ic('cal')} Add to calendar</button>` : ''}</div>`;
  const ppl = RXP.filter(p => c[p[2]] > 0 && (SV.rxTab === 'all' || p[2] === SV.rxTab));
  const shown = ppl.length + (mine && (SV.rxTab === 'all' || SV.rxTab === mine) ? 1 : 0), more = Math.max(0, (SV.rxTab === 'all' ? tot : c[SV.rxTab] || 0) - shown);
  $('#story').innerHTML = `<div class="sp-media">${sl.video ? `<video src="assets/img/story.mp4" poster="${IMG(sl.img)}" autoplay ${SV.muted ? 'muted' : ''} loop playsinline></video>` : `<img src="${IMG(sl.img)}" alt="">`}
      <div class="bars">${st.slides.map((_, i) => `<i class="${i < SV.s ? 'dn' : i === SV.s ? 'on' : ''}"><em></em></i>`).join('')}</div>
      <div class="sp-top"><span class="sp-k">${esc(st.kind)}</span>${sl.video ? `<button class="sp-b" data-act="ssound" aria-pressed="${!SV.muted}" aria-label="${SV.muted ? 'Unmute' : 'Mute'}">${SND(SV.muted)}</button>` : ''}<button class="sp-b" data-act="sclose" aria-label="Close">${ic('x')}</button></div>
      <div class="arw"><button data-act="sprev" aria-label="Previous">${ic('chevL')}</button><button data-act="snext" aria-label="Next">${ic('chevR')}</button></div></div>
    <div class="side2" data-k="${id + SV.s}">
      <div class="who2"><button data-act="channel" data-id="${id}" aria-label="View channel profile">${av({ ini: st.ini })}<span><b>${esc(st.author)}</b><small>${esc(st.role)}</small></span></button></div>
      <h2>${esc(sl.big)}</h2><div class="sub">${esc(sl.sub)}</div>
      ${body}
      ${off ? '' : `<div class="rx2">
        <div class="rx-pw"><button class="rx-like ${mine ? 'on' : ''}" data-act="rxpick" aria-expanded="${!!SV.pick}" aria-haspopup="true">${mine ? `<span class="rx-e">${RXM[mine].e}</span>` : ic('thumbs')}<span>${mine ? RXM[mine].n : 'Like'}</span></button>
          ${SV.pick ? `<div class="rx-pick" role="menu" aria-label="Reactions">${RX.map(r => `<button role="menuitem" class="${mine === r.k ? 'on' : ''}" data-act="rxset" data-r="${r.k}" aria-label="${r.n}" title="${r.n}">${r.e}</button>`).join('')}</div>` : ''}</div>
        <button class="rx-n" data-act="rxlist" aria-expanded="${!!SV.rx}" aria-label="See who reacted"><span class="rx-tops">${top.map(r => `<i>${r.e}</i>`).join('')}</span>${tot}</button>
        <span class="rx-c">${ic('chat')} ${cm.length}</span></div>
      ${SV.rx ? `<div class="rx-who"><div class="rx-wh"><b>Reactions</b><button class="link" data-act="rxlist">Hide</button></div>
        <div class="rx-tabs2">${[['all', 'All', tot], ...RX.map(r => [r.k, r.e, c[r.k] || 0])].map(([k, l, n]) => `<button class="${SV.rxTab === k ? 'on' : ''}" data-act="rxtab2" data-v="${k}" ${k !== 'all' && !n ? 'disabled' : ''}>${l} <span>${n}</span></button>`).join('')}</div>
        <ul>${mine && (SV.rxTab === 'all' || SV.rxTab === mine) ? `<li>${av(D.user)}<b>You</b><i>${RXM[mine].e}</i></li>` : ''}${ppl.map(p => `<li>${av({ ini: p[1] })}<b>${esc(p[0])}</b><i>${RXM[p[2]].e}</i></li>`).join('')}</ul>${more ? `<p class="rx-more">and ${more} more</p>` : ''}</div>` : ''}
      <div class="cm"><h4>Comments · ${cm.length}</h4>${cm.map(cmRow).join('') || '<p class="cm-0">Be the first to comment.</p>'}</div>`}
    </div>
    ${off ? '' : `<form class="add" id="cform"><input id="cinput" placeholder="Add a comment…" autocomplete="off" maxlength="280" aria-label="Add a comment"><button class="post" type="submit">Post</button></form>`}`;
  if (keep) $('#story .side2').scrollTop = keep;
  clearTimeout(SV.timer); if (!$('#story').matches(':hover') && !$('#drawer').classList.contains('on') && !SV.rx && !SV.pick) SV.timer = setTimeout(() => step(1), 6000);
}
function step(dir) {
  const st = D.stories[SV.i];
  if (dir > 0) { if (SV.s < st.slides.length - 1) SV.s++; else if (SV.i < D.stories.length - 1) { SV.i++; SV.s = 0; } else return closeStory(); }
  else { if (SV.s > 0) SV.s--; else if (SV.i > 0) { SV.i--; SV.s = 0; } }
  renderStory();
}

/* ---------- ACTIONS ---------- */
const A = {
  home: () => { closeDrawer(); scrollTo({ top: 0 }); },
  time: () => drawer('time'),
  myspace: () => drawer('myspace', 'My Space'),
  channel: el => { closeStory(); S.chTab = 'pinned'; drawer('channel', (el && el.dataset.id) || 'news'); },
  chstory: el => { closeDrawer(); openStory(+el.dataset.i, +el.dataset.s || 0); },
  chnotify: el => { const k = el.dataset.id; S.chNotify = S.chNotify || {}; S.chNotify[k] = !S.chNotify[k]; toast(S.chNotify[k] ? 'You’ll be notified of new stories' : 'Notifications off'); redraw(); },
  channels: () => drawer('channels'),
  customize: () => { S.custDraft = null; drawer('customize'); },
  punch: () => {
    const n = nowMin();
    if (S.att.st === 'out') { S.att = { st: 'in', inAt: n, inTs: Date.now(), outAt: null }; toast(`Checked in at ${hm(n)}`); }
    else if (S.att.st === 'in') { S.att.st = 'done'; S.att.outAt = n; S.att.outTs = Date.now(); toast(`Checked out at ${hm(n)}`); }
    render(); if (stack.length) redraw();
  },
  story: el => { closeDrawer(); openStory(+(el.dataset.i || 0)); },
  savedNews: el => { const i = D.stories.findIndex(s => s.slides.some(x => x.img === el.dataset.img)); if (el.classList.contains('exp')) return toast('This story has expired'); openStory(Math.max(0, i)); },
  wl: el => { S.wl = el.dataset.id; S.openReq = null; S.wlAll = false; render(); },
  wlall: () => { S.wlAll = !S.wlAll; render(); },
  rejask: el => { S.cmt = ''; drawer('cmtask', el.dataset.id); },
  cmcancel: () => { if (stack.length > 1) A.dback(); else closeDrawer(); },
  cmsend: el => { if (!(S.cmt || '').trim()) return; const id = el.dataset.id; closeDrawer(); A.decide({ dataset: { id, v: '0' } }); S.cmt = ''; },
  pfqa: () => { closePop(); scrollTo({ top: 0, behavior: 'smooth' }); setTimeout(() => $('.qd-b')?.focus({ preventScroll: true }), 250); },
  logout: () => { if (!S.lo) { S.lo = 1; return refreshPop(); } closePop(); toast('Signed out (demo)'); },
  req: el => { S.openReq = S.openReq === el.dataset.id ? null : el.dataset.id; render(); if (stack.length && stack[stack.length - 1][0] === 'requests') redraw(); },
  task: el => drawer('task', el.dataset.id),
  decide: el => {
    const t = S.tasks.find(x => x.id === el.dataset.id); if (!t) return;
    const at = S.tasks.indexOf(t), hrec = { t: t.t, who: t.who, ok: el.dataset.v === '1' };
    (S.handled = S.handled || []).unshift(hrec);
    S.tasks = S.tasks.filter(x => x !== t);
    toast(`${el.dataset.v === '1' ? 'Approved' : 'Rejected'} · ${t.who} will be told`, () => { S.tasks.splice(at, 0, t); S.handled = S.handled.filter(x => x !== hrec); render(); if (stack.length) redraw(); toast('Decision undone'); });
    render(); if (stack.length) { if (stack[stack.length - 1][0] === 'task') closeDrawer(); else redraw(); }
  },
  undo: () => { const f = undoFn; undoFn = null; $('#toast').classList.remove('on'); f && f(); },
  requests: el => { closePop(); S.openReq = null; drawer('requests', el.dataset.id || S.wl || 'tasks'); },
  'qa-open': () => drawer('newreq'),
  form: el => { const id = el.dataset.id; if (F[id]?.__done) F[id] = null; drawer('form', id); },
  formAgain: el => { F[el.dataset.id] = null; stack.pop(); drawer('form', el.dataset.id); },
  fset: el => { const id = stack[stack.length - 1][1]; F[id][el.dataset.k] = el.dataset.v; F[id].__err = null; redraw(); },
  fday: el => { const id = stack[stack.length - 1][1], k = el.dataset.k, v = +el.dataset.v; let a = F[id][k] || []; a = el.dataset.single ? [v] : a.includes(v) ? a.filter(x => x !== v) : [...a, v]; F[id][k] = a; F[id].__err = null; redraw(); },
  fsubmit: el => {
    const id = el.dataset.id, v = F[id], err = formCheck(id);
    if (err) { v.__err = err; redraw(); return $('#drawer .err')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    v.__done = 1;
    if (!D.forms[id].instant) S.requests.unshift({ id: 'n' + Date.now(), t: formTitle(id, v), s: v.dates ? daysLabel(v.dates) : (v.to || v.city || ''), d: 'Just now', st: 'progress', lab: 'Ongoing', tl: [['Submitted', 'done'], [`${D.forms[id].to} review`, 'now'], ['Completed', '']] });
    render(); redraw();
  },
  svc: el => drawer('myspace', el.dataset.id),
  event: el => { S.evCal = null; drawer('event', el.dataset.id); },
  holiday: el => { S.evCal = null; drawer('holiday', el.dataset.id); },
  evcal: el => {
    const d = el.dataset; S.evCal = d.id;
    if (d.k === 'gocal') Object.assign(S.cal, { y: 2026, m: 11, view: 'day', sel: +d.d, ev: d.id });
    else Object.assign(S.cal, { y: +d.y, m: +d.m, view: 'month', sel: null, ev: null });
    redraw(1); setTimeout(() => { const c = $('#evcal'); c && c.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30);
  },
  evcalx: () => { S.evCal = null; redraw(1); },
  addcal: el => { S.added[el.dataset.id] = !S.added[el.dataset.id]; if (S.added[el.dataset.id]) toast('Added to your calendar'); redraw(); },
  calendar: () => { Object.assign(S.cal, { y: 2026, m: 11, view: 'day', sel: 8, ev: null, f: 'all' }); drawer('calendar'); },
  calday: el => { Object.assign(S.cal, { y: +el.dataset.y, m: +el.dataset.m, sel: +el.dataset.d, view: 'day', ev: el.dataset.ev || null }); calRefresh(); },
  calev: el => { S.cal.ev = el.dataset.id; calRefresh(); },
  calall: () => { S.cal.sel = null; calRefresh(); },
  gocal: el => { Object.assign(S.cal, { y: 2026, m: 11, view: 'day', sel: +el.dataset.d, ev: el.dataset.id || null }); calRefresh(); drawer('calendar'); },
  gomonth: el => { Object.assign(S.cal, { y: +el.dataset.y, m: +el.dataset.m, view: 'month', sel: null }); if (stack.length && stack[stack.length - 1][0] === 'calendar') calRefresh(); else drawer('calendar'); },
  calview: el => { const v = el.dataset.id; S.cal.view = v; if (v === 'day' && !S.cal.sel) S.cal.sel = S.cal.y === 2026 && S.cal.m === 11 ? 8 : 1; calRefresh(); },
  calf: el => { S.cal.f = el.dataset.f; calRefresh(); },
  mstep: el => { const k = +el.dataset.v, c = S.cal; if (c.view === 'day') { const d = new Date(c.y, c.m, (c.sel || 1) + k); Object.assign(c, { y: d.getFullYear(), m: d.getMonth(), sel: d.getDate(), ev: null }); } else if (c.view === 'year') c.y += k; else { let m = c.m + k, y = c.y; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } Object.assign(c, { m, y, sel: null }); } calRefresh(); },
  caltoday: () => { Object.assign(S.cal, { y: 2026, m: 11, sel: 8, ev: null }); calRefresh(); },
  agent: () => drawer('agent'),
  agentSay: el => agentSay(el.dataset.q),
  agentGo: el => { const g = el.dataset.id; if (g === 'checkin') { closeDrawer(); setTimeout(() => A.punch(), 300); } else drawer('form', g); },
  day: el => {
    const d = +el.dataset.d, c = S.cal;
    c.sel = d; calRefresh();
    const ev = monthEvents(c.y, c.m).filter(e => e.day === d);
    if (ev.length === 1) drawer(ev[0].kind === 'hol' ? 'holiday' : 'event', ev[0].id);
  },
  team: el => { S.delOpen = !!el.dataset.open; drawer('team', { tab: el.dataset.id }); },
  ttab: el => { S.delOpen = false; stack[stack.length - 1][1] = { tab: el.dataset.id }; redraw(); },
  deleg: () => { S.delOpen = !S.delOpen; redraw(); },
  contact: el => { const n = el.dataset.n || 'Danial Khan', p = el.dataset.p || '+966 55 214 7780'; toast(el.dataset.id === 'call' ? `Calling ${n} · ${p}` : `New message to ${n}`); },
  trip: el => { S.tripCf = null; drawer('trip', el.dataset.id); },
  tripCancel: el => { const id = el.dataset.id; if (S.tripCf !== id) { S.tripCf = id; redraw(); return; }
    const t = tripV(S.trips.find(x => x.id === id)); S.trips = S.trips.filter(x => x.id !== id); S.tripCf = null; closeDrawer(); render(); toast(`Trip to ${t.legs.map(l => l[0]).join(' · ')} cancelled`); },
  tripUpd: el => { const t = S.trips.find(x => x.id === el.dataset.id); S.tripCf = null; S.te = { id: t.id, sh: 0, add: false, L: t.legs.map((l, k) => ({ o: k, c: l[0], code: l[1], n: l[2] })) }; drawer('tripedit', t.id); },
  teN: el => { const l = S.te.L[+el.dataset.k]; l.n = Math.max(1, Math.min(14, l.n + +el.dataset.v)); redraw(); },
  teRm: el => { S.te.L.splice(+el.dataset.k, 1); redraw(); },
  teAddT: () => { S.te.add = !S.te.add; redraw(); },
  teAdd: el => { S.te.L.push({ o: null, c: el.dataset.c, code: el.dataset.code, n: 2 }); S.te.add = false; redraw(); },
  teSave: () => { const e = S.te, t = S.trips.find(x => x.id === e.id); if (!teDiff(t, e).length || !e.L.length) return;
    const S0 = new Date(t.st[0], t.st[1], t.st[2] + e.sh); t.st = [S0.getFullYear(), S0.getMonth(), S0.getDate()]; t.legs = e.L.map(l => [l.c, l.code, l.n]);
    const v = tripV(t); S.te = null; closeDrawer(); render(); toast(`Trip updated · ${v.t} · ${v.d}`); },
  editqa: () => { S.qaDraft = [...quickList()]; drawer('editqa'); },
  qaTg: el => { const k = el.dataset.id, d = S.qaDraft; if (d.includes(k)) S.qaDraft = d.filter(x => x !== k); else if (d.length < 6) d.push(k); else toast('You can pick up to 6'); redraw(); },
  qaReset: () => { S.qaDraft = [...D.quickOrder[S.persona === 'exec' ? 'exec' : 'default']]; redraw(); },
  qaSave: () => { S.quick = S.qaDraft; persist(); closeDrawer(); render(); toast('Quick actions updated'); },
  custTg: el => { const k = el.dataset.id; S.custDraft = S.custDraft || [...(S.hidden[S.persona] || [])]; S.custDraft = S.custDraft.includes(k) ? S.custDraft.filter(x => x !== k) : [...S.custDraft, k]; redraw(); },
  custReset: () => { S.custDraft = []; redraw(); },
  custSave: () => { S.hidden[S.persona] = S.custDraft || S.hidden[S.persona] || []; S.custDraft = null; persist(); closeDrawer(); render(); toast('Home updated'); },
  insights: () => drawer('insights'),
  content: () => { closeStory(); stack.length = 0; drawer('content'); },
  contentItem: el => drawer('contentItem', +el.dataset.i),
  cfilter: el => { S.cf = el.dataset.id; redraw(); },
  delContent: el => { S.content.splice(+el.dataset.i, 1); closeDrawer(); render(); toast('Draft deleted'); },
  compose: el => { const k = el.dataset.id; if (!C[k] || C[k].step === 4) C[k] = null; drawer('compose', k); },
  cset: el => { const c = cst(el.dataset.kind); c[el.dataset.k] = el.dataset.k === 'day' ? +el.dataset.v : el.dataset.v; redraw(); },
  ctg: el => { const c = cst(el.dataset.kind); c[el.dataset.k] = c[el.dataset.k] ? 0 : 1; redraw(); },
  addopt: () => { C.poll.opts.push(''); redraw(); },
  cstep: el => {
    const k = el.dataset.kind, c = cst(k), v = +el.dataset.v;
    if (v === 2 && c.step === 1) {
      const need = k === 'story' ? c.title : k === 'recog' ? c.msg : k === 'poll' ? (c.q && c.opts.filter(Boolean).length >= 2) : (c.name && c.loc);
      if (!need) { c.err = k === 'story' ? 'Add a headline to continue' : k === 'recog' ? 'Add a message to continue' : k === 'poll' ? 'Add a question and at least two options' : 'Add an event name and location'; redraw(); return $('#drawer .err')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      c.err = null;
    }
    c.step = v;
    if (v === 4) {
      const t = k === 'story' ? c.title : k === 'recog' ? `${c.badge}: ${c.person}` : k === 'poll' ? c.q : c.name;
      S.content.unshift({ st: c.when === 'Schedule' ? 'scheduled' : 'live', t, m: `${k === 'story' ? 'Story' : k === 'recog' ? 'Recognition' : k === 'poll' ? 'Poll' : 'Event'} · Published just now`, img: k === 'poll' ? null : k === 'recog' ? 'award' : c.cover });
      render();
    }
    redraw();
  },
  cdraft: el => { const k = el.dataset.kind, c = cst(k); S.content.push({ st: 'draft', t: (c.title || c.q || c.name || c.msg || KT[k]), m: `${k === 'story' ? 'Story' : k === 'recog' ? 'Recognition' : k === 'poll' ? 'Poll' : 'Event'} · Edited just now` }); C[k] = null; closeDrawer(); render(); toast('Saved to drafts'); },
  composeDone: el => { C[el.dataset.id] = null; closeDrawer(); },
  persona: el => { S.persona = el.dataset.id; S.wl = null; S.openReq = null; history.replaceState(null, '', '#' + S.persona); persist(); closePop(); closeDrawer(); render(); scrollTo({ top: 0 }); toast(`Viewing as ${D.personaLabel[S.persona]}`); },
  'persona-open': () => openPop('persona', $('.persona')),
  person: el => { if (el.dataset.id === 'me') return; S.orgOpen = el.dataset.id === 'fq'; drawer('person', el.dataset.id); },
  teamContact: () => drawer('teamContact'),
  org: () => { S.orgOpen = !S.orgOpen; redraw(); },
  copy: el => { navigator.clipboard?.writeText(el.dataset.v).catch(() => {}); toast('Copied ' + el.dataset.v); },
  srecent: el => { S.q = el.dataset.q; $('#q').value = S.q; $('#sres').innerHTML = searchResults(); },
  closepop: () => closePop(),
  stab: el => { S.stab = el.dataset.id; refreshPop(); },
  ntab: el => { S.ntab = el.dataset.id; refreshPop(); },
  readall: () => { S.nt.forEach(x => x.read = true); updBadge(); refreshPop(); },
  nclear: el => { const g = el.dataset.id, old = S.nt.slice(); S.nt = S.nt.filter(x => x.g !== g); updBadge(); refreshPop(); toast('Earlier notifications cleared', () => { S.nt = old; updBadge(); refreshPop(); }); },
  nopen: el => { const x = S.nt.find(z => z.id === +el.dataset.id); x.read = true; S.ntOpen = x.id; updBadge(); refreshPop(); $('#pop').scrollTop = 0; },
  nback: () => { S.ntOpen = null; refreshPop(); },
  nunread: el => { S.nt.find(z => z.id === +el.dataset.id).read = false; S.ntOpen = null; updBadge(); refreshPop(); },
  ndel: el => { const id = +el.dataset.id, at = S.nt.findIndex(z => z.id === id), x = S.nt[at]; S.nt.splice(at, 1); S.ntOpen = null; updBadge(); refreshPop(); toast('Notification deleted', () => { S.nt.splice(at, 0, x); updBadge(); refreshPop(); }); },
  nreject: el => { const x = S.nt.find(z => z.id === +el.dataset.id); S.nt = S.nt.filter(z => z !== x); S.ntOpen = null; updBadge(); refreshPop(); toast(`Rejected · ${x.what.split(' ·')[0]} will be told`); },
  napprove: el => { S.nt = S.nt.filter(z => z.id !== +el.dataset.id); S.ntOpen = null; updBadge(); refreshPop(); toast('Approved'); },
  nview: () => { S.ntOpen = null; closePop(); drawer('requests', 'req'); },
  setTg: el => { S.set[el.dataset.id] = S.set[el.dataset.id] ? 0 : 1; if (el.dataset.id === 'photo') setAvatar(); refreshPop(); },
  lang: el => { S.set.lang = el.dataset.id; refreshPop(); if (el.dataset.id === 'ar') toast('Arabic layout is part of the mobile prototype'); },
  dclose: () => closeDrawer(),
  dback: () => { stack.pop(); const [k, a] = stack.pop(); drawer(k, a); },
  dswap: el => { stack[stack.length - 1][1] = el.dataset.id; redraw(); },
  chtab: el => { S.chTab = el.dataset.id; redraw(); },
  toast: el => toast(el.dataset.msg),
  sclose: () => closeStory(), snext: () => step(1), sprev: () => step(-1),
  sjump: el => { SV.i = +el.dataset.i; SV.s = 0; renderStory(); },
  slike: () => { const id = D.stories[SV.i].id; S.liked[id] = !S.liked[id]; S.likes[id] += S.liked[id] ? 1 : -1; renderStory(); },
  sbm: () => { const id = D.stories[SV.i].id; S.bm[id] = !S.bm[id]; toast(S.bm[id] ? 'Saved to your bookmarks' : 'Removed from bookmarks'); renderStory(); },
  ssound: () => { SV.muted = !SV.muted; const v = $('#story video'); if (v) { v.muted = SV.muted; if (!SV.muted) v.play().catch(() => {}); } const b = $('#story .vsound'); b.classList.toggle('on', !SV.muted); b.setAttribute('aria-label', SV.muted ? 'Unmute' : 'Mute'); b.innerHTML = SND(SV.muted); },
  scta: () => { clearTimeout(SV.timer); storyCta(); },
  react: el => { const id = D.stories[SV.i].id, k = el.dataset.r; setReact(id, el.classList.contains('rx-btn') && S.react[id] ? null : k); renderStory(); clearTimeout(SV.timer); },
  rxlist: () => { clearTimeout(SV.timer); drawer('reactions', { id: D.stories[SV.i].id }); },
  rxtab: el => { stack[stack.length - 1][1] = { ...stack[stack.length - 1][1], tab: el.dataset.v }; redraw(); },
  rxremove: () => { const id = D.stories[SV.i].id, was = S.react[id]; setReact(id, null); renderStory(); redraw(); toast('Reaction removed', () => { setReact(id, was); renderStory(); if (stack.length) redraw(); }); },
  ofhow: el => { OF.how = el.dataset.v; OF.ok = 0; redraw(); },
  ofgo: () => { if (OF.ok) return closeDrawer(); OF.ok = 1; redraw(); },
  qago: el => { closePop(); drawer('form', el.dataset.id); },
  ofcopy: el => { try { navigator.clipboard.writeText(el.dataset.v); } catch (e) {} toast('Code copied'); },
  ofrate: el => { OF.st[el.dataset.id] = +el.dataset.v; redraw(); toast('Thanks for your feedback'); }
};
/* ---------- pages ---------- */
const go = pg => { if (pg !== S.page) S.prev = S.page; S.page = pg; if (pg !== 'worklist') S.wmode = null; closePop(); closeDrawer(); if ($('#story').classList.contains('on')) closeStory(); render(); scrollTo({ top: 0 }); };
const REC = (() => {
  const out = [], d = new Date(2026, 11, 8);
  while (out.length < 30) {
    if (d.getDay() !== 5 && d.getDay() !== 6) {
      const k = out.length, kind = k === 0 ? 'today' : [3, 14, 22].includes(k) ? 'remote' : [8, 9, 10].includes(k) ? 'leave' : k === 5 ? 'miss' : [2, 11, 19].includes(k) ? 'late' : 'ok';
      const m = (k * 7) % 12, i = kind === 'late' ? 8 * 60 + 18 + m : 7 * 60 + 48 + m, o = i + 8 * 60 + ((k * 13) % 40);
      out.push({ d: new Date(d), kind, i: kind === 'leave' ? null : i, o: kind === 'leave' || kind === 'miss' || kind === 'today' ? null : o });
    }
    d.setDate(d.getDate() - 1);
  }
  return out;
})();
const RK = { ok: ['On time', 'done'], late: ['Late', 'progress'], remote: ['Remote', 'info'], leave: ['Annual leave', 'auto'], miss: ['Missing check-out', 'rej'], today: ['Today', 'info'] };
const recRow = r => { const [l, c] = RK[r.kind], h = r.i != null && r.o != null ? r.o - r.i : null;
  return `<tr><td><b>${r.d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</b></td><td>${r.i != null ? hm(r.i) : '—'}</td><td>${r.o != null ? hm(r.o) : '—'}</td><td>${h != null ? `${Math.floor(h / 60)}h ${String(h % 60).padStart(2, '0')}m` : '—'}</td><td><span class="st ${c}">${l}</span></td><td class="r">${r.kind === 'miss' || r.kind === 'late' ? `<button class="lnk" data-act="form" data-id="adjust">Fix</button>` : ''}</td></tr>`; };
const recTable = rows => `<div class="tbl-w"><table class="tbl"><thead><tr><th>Date</th><th>Check-in</th><th>Check-out</th><th>Worked</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(recRow).join('')}</tbody></table></div>`;
const TMT = [['overview', 'Overview', 'home'], ['records', 'Attendance records', 'clock'], ['leave', 'Leave', 'sun'], ['remote', 'Remote work', 'laptop'], ['overtime', 'Overtime', 'chart'], ['services', 'Services', 'list']];
function timePage() {
  const a = S.att, n = nowMin(), A0 = D.attendance, L = D.leaveBal, tab = S.tmTab || 'overview';
  const w = a.st === 'out' ? 0 : (a.st === 'in' ? n : a.outAt) - a.inAt;
  const issues = REC.filter(r => r.kind === 'miss' || r.kind === 'late').length;
  const kpi = `<div class="kpis">${[['Worked today', a.st === 'out' ? '—' : `${Math.floor(w / 60)}h ${String(w % 60).padStart(2, '0')}m`, a.st === 'out' ? 'Not checked in' : a.st === 'in' ? 'Working now' : 'Checked out'], ['This week', A0.week, `of ${A0.weekOf}`], ['Leave balance', L.left, `of ${L.of} days`], ['Remote days left', A0.remote, `of ${A0.remoteOf} this month`]].map(([l, v, s0]) => `<div class="kpi"><small>${l}</small><b>${v}</b><span>${s0}</span></div>`).join('')}</div>`;
  let main = '';
  if (tab === 'overview') main = `${kpi}
    <div class="tm-2">
      <section class="card"><div class="ch"><h2>Today</h2>${S.persona === 'exec' ? '' : `<button class="btn-s" data-act="punch" ${a.st === 'done' ? 'disabled' : ''}>${a.st === 'out' ? 'Check in' : a.st === 'in' ? 'Check out' : 'Done for today'}</button>`}</div>
        <div class="tmp-bar"><i style="width:${a.st === 'out' ? 0 : Math.min(100, w / 480 * 100)}%"></i></div><div class="tmp-ax"><span>08:00</span><span>16:00</span></div>
        <div class="k3"><div><small>Check-in</small><b>${a.inAt ? hm(a.inAt) : '—'}</b></div><div><small>Check-out</small><b>${a.outAt ? hm(a.outAt) : '—'}</b></div><div><small>Remaining</small><b>${a.st === 'out' ? '—' : hm(Math.max(0, 480 - w))}</b></div></div></section>
      <section class="card"><div class="ch"><h2>This week</h2><span class="ch-m">${A0.week} of ${A0.weekOf}</span></div>
        <div class="wk">${D.week.map(([d, h]) => `<div class="${d === 'Tue' ? 'td' : ''}"><i><em style="height:${h / 9 * 100}%"></em></i>${d}</div>`).join('')}</div></section>
    </div>
    <section class="card"><div class="ch"><h2>Recent records</h2>${issues ? `<span class="st progress">${issues} to fix</span>` : ''}<button class="lnk ml" data-act="tmtab" data-id="records">All records ${ic('chevR')}</button></div>${recTable(REC.slice(0, 5))}</section>`;
  else if (tab === 'records') { const mo = S.tmMo || 11, rows = REC.filter(r => r.d.getMonth() === mo);
    main = `<section class="card"><div class="ch"><h2>Attendance records</h2><div class="wlseg sm">${[[11, 'December'], [10, 'November']].map(([m, l]) => `<button class="${mo === m ? 'on' : ''}" data-act="tmmo" data-id="${m}">${l}<em>${REC.filter(r => r.d.getMonth() === m).length}</em></button>`).join('')}</div></div>
      <div class="rec-sum">${Object.entries(RK).filter(([k]) => k !== 'today').map(([k, [l, c]]) => `<span><span class="st ${c}">${l}</span> ${rows.filter(r => r.kind === k).length}</span>`).join('')}</div>
      ${recTable(rows.slice(0, S.more['rec' + mo] ? 99 : 10))}${rows.length > 10 ? `<button class="sx-more" data-act="more" data-id="rec${mo}">${S.more['rec' + mo] ? 'Show less' : `Show all ${rows.length} days`}</button>` : ''}</section>`; }
  else if (tab === 'leave') main = `<section class="card"><div class="ch"><h2>Leave balances</h2><button class="btn-s" data-act="form" data-id="leave">${ic('plus')} Book leave</button></div>
      <div class="tbl-w"><table class="tbl"><thead><tr><th>Type</th><th>Entitled</th><th>Taken</th><th>Booked</th><th>Left</th></tr></thead><tbody>${[['Annual leave', L.of, L.taken, 3, L.left], ['Sick leave', 30, 2, 0, 28], ['Emergency leave', 5, 1, 0, 4], ['Overtime days', '—', '—', 0, L.ot], ['Hajj leave', 15, 0, 0, 15]].map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><b>${r[4]}</b></td></tr>`).join('')}</tbody></table></div></section>
    <section class="card"><div class="ch"><h2>Leave requests</h2></div><div class="tl-list">${[['Annual leave · 3 days', '22–24 Dec 2026', 'progress', 'Ongoing'], ['Annual leave · 2 days', '23–24 Nov 2026', 'done', 'Completed'], ['Sick leave · 1 day', '2 Oct 2026', 'done', 'Completed'], ['Annual leave · 5 days', '10–14 Aug 2026', 'done', 'Completed'], ['Emergency leave · 1 day', '19 Jun 2026', 'done', 'Completed']].map(([t, d, c, l]) => `<div class="tl-r"><span class="grow"><b>${t}</b><small>${d}</small></span><span class="st ${c}">${l}</span></div>`).join('')}</div></section>`;
  else if (tab === 'remote') main = `<section class="card"><div class="ch"><h2>Remote work</h2><button class="btn-s" data-act="form" data-id="remote">${ic('plus')} Request a day</button></div>
      <div class="rm-al"><b>${A0.remoteOf - A0.remote} of ${A0.remoteOf}</b><span>days used in December</span></div><div class="tmp-bar"><i style="width:${(A0.remoteOf - A0.remote) / A0.remoteOf * 100}%"></i></div>
      <div class="sub-h" style="margin-top:20px"><h3>Days worked remotely</h3></div><div class="tl-list">${REC.filter(r => r.kind === 'remote').map(r => `<div class="tl-r"><span class="grow"><b>${r.d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</b><small>${hm(r.i)} – ${hm(r.o)}</small></span><span class="st done">Approved</span></div>`).join('')}</div></section>`;
  else if (tab === 'overtime') main = `<section class="card"><div class="ch"><h2>Overtime</h2><button class="btn-s" data-act="form" data-id="overtime">${ic('plus')} Request overtime</button></div>
      <div class="kpis k3c">${[['This month', '6h', 'approved'], ['Waiting', '0h', 'for approval'], ['Overtime days', L.ot, 'to use as leave']].map(([l, v, s0]) => `<div class="kpi"><small>${l}</small><b>${v}</b><span>${s0}</span></div>`).join('')}</div>
      <div class="tl-list">${[['Release weekend support', '5–6 Dec · 6 hours', 'done', 'Approved'], ['Release support', '28 Nov · 4 hours', 'rej', 'Rejected'], ['Data migration', '14 Nov · 3 hours', 'done', 'Approved']].map(([t, d, c, l]) => `<div class="tl-r"><span class="grow"><b>${t}</b><small>${d}</small></span><span class="st ${c}">${l}</span></div>`).join('')}</div></section>`;
  else main = `<section class="card"><div class="ch"><h2>Services</h2></div><div class="tmp-sg">${D.services.map(([g, items]) => `<div><h3>${g.charAt(0) + g.slice(1).toLowerCase()}</h3><div class="svc">${items.map(x => `<button data-act="svc" data-id="${esc(x)}">${esc(x)}${ic('chevR')}</button>`).join('')}</div></div>`).join('')}</div></section>`;
  return `<div class="wrap tmp2">
    <nav class="card tm-nav" aria-label="Time management sections">${TMT.map(([k, l, i]) => `<button class="${tab === k ? 'on' : ''}" data-act="tmtab" data-id="${k}" aria-current="${tab === k ? 'page' : 'false'}">${ic(i)}<span>${l}</span>${k === 'records' && issues ? `<em>${issues}</em>` : ''}</button>`).join('')}</nav>
    <div class="tm-main">${main}</div>
  </div>`;
}
const AI_RECENT = [['Leave balance for December', 'Today', 'How much leave do I have?'], ['Salary certificate for Al Rajhi Bank', 'Yesterday', 'I need a salary certificate'], ['Free meeting rooms on Thursday', '5 Dec', 'Find a free room'], ['Approvals waiting for me', '3 Dec', 'Do I have approvals waiting?'], ['Checking in from home', '28 Nov', 'Check me in']];
function aiPage() {
  const welcome = S.chat.length < 2 && !S.typing, ACT = { leave: 'Book overtime leave', checkin: 'Check me in', letter: 'Request letter', room: 'Book a room' };
  return `<div class="wrap aip">
    <aside class="card aip-l" aria-label="Recent chats"><button class="btn" data-act="ainew">${ic('plus')} New chat</button><h3>Recent chats</h3>
      <div class="aip-rec">${AI_RECENT.map(([t, d], k) => `<button class="${S.aiCur === k ? 'on' : ''}" data-act="airec" data-i="${k}">${ic('chat')}<span><b>${esc(t)}</b><small>${d}</small></span></button>`).join('')}</div></aside>
    <section class="card aip-r"><div class="aip-chat" id="aiChat">${welcome ? `<div class="m-wel"><img src="${IMG('agent')}" alt=""><h2>What’s happening today?</h2><p>I’m MusaedAi, your virtual colleague. I can help with HR policy questions, show your personal information and submit service requests.</p>
        <div class="m-cards">${['How much leave do I have?', 'Check me in', 'I need a salary certificate', 'Find a free room'].map(q => `<button class="m-card" data-act="agentSay" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div></div>`
      : `<div id="chat">${S.chat.map(([w, t, g]) => `<div class="bub ${w}">${esc(t)}${g ? `<button class="bub-act" data-act="agentGo" data-id="${g}">${ACT[g]} ${ic('arrowR')}</button>` : ''}</div>`).join('')}${S.typing ? '<div class="bub them typing"><i></i><i></i><i></i></div>' : ''}</div>`}</div>
      <div class="m-foot"><form class="ask" id="askf"><input class="fld" id="askq" placeholder="Ask me anything…" aria-label="Message MusaedAi" autocomplete="off"><button class="btn m-send">Send</button></form><p class="m-disc">MusaedAi can make mistakes. Check important details with HR.</p></div></section>
  </div>`;
}
const aiRefresh = () => {
  if (S.page === 'ai') { render(); const c = $('#aiChat'); if (c) c.scrollTop = c.scrollHeight; $('#askq')?.focus({ preventScroll: true }); }
  else if (stack.length && stack[stack.length - 1][0] === 'agent') { redraw(); const db = $('#drawer .db'); if (db) db.scrollTop = db.scrollHeight; }
};
function aboutPage() {
  return `<div class="wrap"><section class="card ab-empty"><div class="ins"><div class="ring">${ic('info')}</div><h3>About us is on its way</h3><p class="muted">This page will introduce Jusur, our leadership and how the company is organised.</p><button class="btn sec" data-act="home">Back to home</button></div></section></div>`;
}
function aboutPageOld() {
  const lead = [D.orgChain[0], D.orgChain[1], D.orgChainHr[1]];
  return `<div class="wrap abp">
    <section class="card abp-hero"><div><h2>Building bridges across the Kingdom</h2><p>Jusur connects people, businesses and communities with digital services that just work. This is where our people find the news, tools and services they use every day.</p></div><img src="${IMG('city')}" alt=""></section>
    <div class="abp-3">${[['Our purpose', 'sparkle', 'Enable a connected, digital life for everyone in Saudi Arabia.'], ['Our values', 'heart', 'Customer first, one team, own it and keep learning.'], ['Our people', 'users', 'Colleagues in every region, working as one team.']].map(([t, i, d]) => `<section class="card"><span class="wr-ic lg">${ic(i)}</span><h3>${t}</h3><p>${d}</p></section>`).join('')}</div>
    <section class="card"><div class="ch"><h2>Leadership</h2></div><div class="abp-lead">${lead.map(([i, n, r, , img]) => `<div>${av({ ini: i, img }, 'xl')}<b>${esc(n)}</b><small>${esc(r)}</small></div>`).join('')}</div></section>
  </div>`;
}

/* ---------- prototype controls: view as, worklist data, team today ---------- */
const MANY = {
  req: [['Annual leave · 5 days', '28 Dec – 1 Jan', 'Today', 'progress', 'Ongoing'], ['Remote work · 2 days', '14–15 Dec', 'Yesterday', 'progress', 'Ongoing'], ['Experience letter', 'To the Ministry of Labour', '6 Dec', 'done', 'Completed'], ['Attendance adjustment', 'Thu 3 Dec · missed check-in', '4 Dec', 'done', 'Completed'], ['Business trip · Jeddah', '3–4 Feb 2027', '3 Dec', 'progress', 'Ongoing'], ['Overtime · 3 hours', '1 Dec · release support', '2 Dec', 'done', 'Completed'], ['Employment letter', 'To Saudi German Hospital', '29 Nov', 'done', 'Completed'], ['Business card', 'Reprint · new title', '27 Nov', 'rej', 'Rejected'], ['Remote work · 1 day', '24 Nov', '23 Nov', 'done', 'Completed'], ['Annual leave · 1 day', '17 Nov', '15 Nov', 'done', 'Completed']]
    .map(([t, s, d, st, lab], k) => ({ id: 'm' + k, t, s, d, st, lab, tl: st === 'progress' ? [['Submitted', 'done', d], ['Manager approval', 'now', 'In progress'], ['Completed', '', 'Next']] : st === 'rej' ? [['Submitted', 'done', d], ['Rejected by HR', 'rej', '']] : [['Submitted', 'done', d], ['Approved', 'done', ''], ['Completed', 'done', '']] })),
  tasks: [['Annual leave · 2 days', '29–30 Dec · balance 9 d', 'Hessa Al-Dosari', 'HD', 'Today'], ['Remote work · Monday', '2 of 8 days used', 'Fahad Al-Harbi', 'FH', 'Today'], ['Business trip · Bahrain', '12–14 Jan · partner visit', 'Reem Al-Mutairi', 'RM', 'Yesterday'], ['Overtime · 8 hours', 'Data migration, 4–5 Dec', 'Abdullah Al-Qahtani', 'AQ', 'Yesterday'], ['Attendance adjustment', 'Wed 2 Dec · missed check-in', 'Nawaf Al-Johani', 'NJ', '2 days ago'], ['Annual leave · 4 days', '4–7 Jan · balance 16 d', 'Sara Al-Otaibi', 'SA', '2 days ago'], ['Remote work · Thursday', '5 of 8 days used', 'Danial Khan', 'DK', '3 days ago'], ['Business trip · Cairo', '20–23 Jan · conference', 'Lina Al-Saud', 'LS', '4 days ago']]
    .map(([t, s0, who, ini, ago], k) => ({ id: 'mt' + k, t, s: s0, who, ini, ago }))
};
function applyWl() {
  const k = S.wlData, cp = a => a.map(x => ({ ...x }));
  S.requests = k === 'none' ? [] : k === 'many' ? cp([...D.requests, ...MANY.req]) : cp(D.requests);
  S.tasks = k === 'none' ? [] : k === 'many' ? cp([...D.tasks, ...MANY.tasks]) : cp(D.tasks);
  S.todos = k === 'none' ? [] : cp(D.todos);
  S.wsel = null; S.wmode = null;
}
const EXTRA_TRIPS = [
  { id: 'bt3', p: 'Partner workshop', ref: 'BT-20450', st: [2027, 1, 15], legs: [['Cairo', 'CAI', 2]] },
  { id: 'bt4', p: 'GCC regulators forum', ref: 'BT-20462', st: [2027, 2, 2], legs: [['Doha', 'DOH', 2], ['Kuwait City', 'KWI', 2]] },
  { id: 'bt5', p: 'Supplier review', ref: 'BT-20477', st: [2027, 2, 21], legs: [['Shanghai', 'PVG', 4]] }
];
const cpTrip = t => ({ ...t, st: [...t.st], legs: t.legs.map(l => [...l]) });
const applyTrips = k => { S.trips = (k === 'none' ? [] : k === 'one' ? [D.trips[1]] : k === 'many' ? [...D.trips, ...EXTRA_TRIPS] : D.trips).map(cpTrip); delete S.more.trips; };
const CT = [['Ramadan working hours FAQ', 'well'], ['Meet the new joiners', 'team'], ['Network Excellence Award', 'award'], ['Runners club: 600 members', 'run'], ['Academy intake for Q1', 'edu'], ['Town hall: save the date', 'meet'], ['Leap 2027 volunteers', 'stage'], ['New HQ wing tour', 'city'], ['VR day photo gallery', 'vr']];
const applyContent = k => {
  const many = Array.from({ length: 21 }, (_, i) => { const st = ['live', 'live', 'scheduled', 'draft'][i % 4], [t, img] = CT[i % CT.length];
    return { st, t: i >= CT.length ? `${t} · part ${Math.floor(i / CT.length) + 1}` : t, img: st === 'draft' && i % 2 ? null : img, m: st === 'live' ? `Story · Published ${i + 3} days ago` : st === 'scheduled' ? `Story · Goes live ${14 + i} Dec · 09:00` : `Story · Edited ${i + 1} days ago` }; });
  S.content = (k === 'none' ? [] : k === 'many' ? [...D.content, ...many] : D.content).map(c => ({ ...c }));
};
const dSeg = (lab, act, cur, opts) => `<section><h5>${lab}</h5><div class="cv-seg demo-seg">${opts.map(([k, l]) => `<button class="${cur === k ? 'on' : ''}" data-act="${act}" data-id="${k}">${l}</button>`).join('')}</div></section>`;
function renderDemo() {
  const el = $('#demo'); if (!el) return;
  const P0 = S.persona, nm = D.personas.find(x => x.id === P0).n;
  el.className = 'demo' + (S.demo ? ' open' : '');
  el.innerHTML = `${S.demo ? `<div class="demo-p" role="dialog" aria-label="Prototype controls">
      <div class="demo-h"><b>Prototype controls</b><button class="x" data-act="demo" aria-label="Close">${ic('x')}</button></div>
      <section><h5>View as</h5><div class="demo-ps">${D.personas.map(p => `<button class="${p.id === P0 ? 'on' : ''}" data-act="persona" data-id="${p.id}" aria-pressed="${p.id === P0}"><i></i><span><b>${esc(p.n)}</b><small>${esc(p.d)}</small></span></button>`).join('')}</div></section>
      ${dSeg('Worklist', 'wldata', S.wlData, [['none', 'Empty'], ['few', 'A few'], ['many', 'Many']])}
      ${dSeg('Notifications', 'ntdata', S.ntData, [['none', 'Empty'], ['few', 'A few'], ['many', 'Many']])}
      ${P0 === 'exec' ? dSeg('Business trips', 'tripset', S.tripData, [['none', 'None'], ['one', 'One'], ['few', 'A few'], ['many', 'Many']]) : ''}
      ${P0 === 'hr' ? dSeg('Studio content', 'ctset', S.ctData, [['none', 'Empty'], ['few', 'A few'], ['many', 'Many']]) : ''}
      ${P0 === 'manager' || P0 === 'exec' ? `<section><h5>Team today</h5><div class="demo-tm">${Object.entries(TEAMS).map(([k, [l, c]]) => `<button class="${S.team === k ? 'on' : ''}" data-act="teamset" data-id="${k}"><span class="demo-bar">${TS.map(t => c[t[0]] ? `<i style="flex:${c[t[0]]};background:${t[2]}"></i>` : '').join('')}</span><b>${l}</b></button>`).join('')}</div></section>` : ''}
    </div>` : ''}
    <button class="demo-pill" data-act="demo" aria-expanded="${!!S.demo}">${ic('users')}<span>Viewing as <b>${esc(nm)}</b></span>${ic('chevD', 'chev')}</button>`;
}
Object.assign(S, { page: 'home', seen: {}, chats: {}, wsel: null, wmode: null, wcm: '', wlData: 'few', team: 'mixed', demo: 0, aiCur: null, sx: {}, more: {}, hdr: 'a', tripData: 'few', ctData: 'few', stab: 'live', fpOk: 0 });
S.chat0 = S.chat[0];
DR.myspace = msg => ({ t: 'Opens in My jusur', b: `<div class="ins"><div class="ring">${ic('laptop')}</div><h3 style="font-weight:400;margin:0">${esc(msg || 'This service lives in My jusur')}</h3><p class="muted">This module lives outside the homepage scope, so it’s not designed yet.</p></div>`, f: `<button class="btn" data-act="dclose">Got it</button>` });
const DRch = DR.channels; DR.channels = () => ({ ...DRch(), t: 'My channels' });
DR.team = arg => {
  const R = roster(), tab = (arg && arg.tab) || 'office', list = R.filter(p => p.k === tab);
  const body = list.length ? list.map(p => { const dl = p.k === 'leave' || p.k === 'trip' ? delOf(p, R) : null, off = D.team.office.find(x => x[0] === p.ini);
      return `<div class="tdr"><div class="pr">${av(p, 'l')}<span class="t"><b>${esc(p.n)}</b><small>${esc(p.r)}</small></span>${p.k === 'office' ? `<span style="text-align:right;font-size:11px;color:var(--muted)">In at<br><b style="color:var(--brand);font-size:13px">${off ? off[3] : '08:0' + (p.n.length % 9)}</b></span>` : `<span class="tag ${p.k === 'remote' ? '' : AWT[p.k][1]}">${p.k === 'remote' ? 'Remote' : AWT[p.k][0]}</span>`}</div>${dl ? `<div class="deleg dl2 ${(S.dlOpen || {})[p.ini] ? 'open' : ''}"><div class="ov">Delegate</div><button class="pr dl-h" data-act="dlx" data-id="${p.ini}" aria-expanded="${!!(S.dlOpen || {})[p.ini]}">${av(dl)}<span class="t"><b>${esc(dl.n)}</b><small>${esc(dl.r)}</small></span>${ic('chevD')}</button>${(S.dlOpen || {})[p.ini] ? `<div class="fade-in">${kv(dl.rows)}<div class="dl-acts"><button class="btn sec" data-act="contact" data-id="call" data-n="${esc(dl.n)}" data-p="${esc(phoneOf(dl))}">${ic('phone')} Call</button><button class="btn" data-act="contact" data-id="msg" data-n="${esc(dl.n)}">${ic('chat')} Message ${esc(dl.n.split(' ')[0])}</button></div></div>` : ''}</div>` : ''}</div>`; }).join('')
    : '<p class="muted" style="text-align:center;padding:30px 0">No one in this group today.</p>';
  return { t: 'Team today', s: `${R.length} members · Digital Channels`, b: `<div class="ttabs fill">${TS.map(([k, l]) => `<button class="chip ${k === tab ? 'on' : ''}" data-act="ttab" data-id="${k}">${l} <em>${R.filter(p => p.k === k).length}</em></button>`).join('')}</div>${body}` };
};
Object.assign(A, {
  qdtg: el => { S.qdOpen = S.qdOpen === false; const d = el.closest('.qdock'); if (!d) return; d.classList.toggle('shut', !S.qdOpen); el.setAttribute('aria-expanded', S.qdOpen); d.querySelector('.qd-items').toggleAttribute('inert', !S.qdOpen); },
  dlx: el => { S.dlOpen = S.dlOpen || {}; S.dlOpen[el.dataset.id] = !S.dlOpen[el.dataset.id]; redraw(); },
  home: () => go('home'),
  time: () => go('time'),
  about: () => go('about'),
  ai: () => go('ai'),
  agent: () => go('ai'),
  myjusur: () => drawer('myspace', 'My jusur'),
  myspace: () => drawer('myspace', 'My jusur'),
  ainew: () => { S.aiCur = null; S.typing = false; S.chat = [S.chat0]; render(); $('#askq')?.focus(); },
  airec: el => { const k = +el.dataset.i; S.aiCur = k; S.chat = [S.chat0]; agentSay(AI_RECENT[k][2]); },
  wlpage: () => { S.wsel = null; go('worklist'); },
  tododone: el => doneTodo(el.dataset.id),
  ntf: el => { S.ntF = el.dataset.v; S.ntShow = 10; refreshPop(); },
  wlopen: el => {
    S.wl = el.dataset.k; S.wsel = { k: el.dataset.k, id: el.dataset.id }; S.wmode = null;
    if (S.page !== 'worklist') { go('worklist'); return; }
    const l = $('.wlp-list'), y = l ? l.scrollTop : 0; render(); const l2 = $('.wlp-list'); if (l2) l2.scrollTop = y;
    const w = $('.wlp'); if (w) { const t = w.getBoundingClientRect().top - 84; if (t > 4) scrollTo({ top: scrollY + t, behavior: 'smooth' }); }
  },
  requests: () => { closePop(); S.wsel = S.requests.length ? { k: 'req', id: S.requests[0].id } : null; go('worklist'); },
  rejask: el => { S.wl = 'tasks'; S.wsel = { k: 'tasks', id: el.dataset.id }; S.wmode = 'reject'; S.wcm = ''; go('worklist'); setTimeout(() => $('#wdCm')?.focus(), 40); },
  task: el => A.wlopen({ dataset: { k: 'tasks', id: el.dataset.id } }),
  wdok: el => decideTask(el.dataset.id, 'ok'),
  wdmode: el => { S.wmode = el.dataset.v; S.wcm = ''; render(); setTimeout(() => $('#wdCm')?.focus(), 30); },
  wdcancel: () => { S.wmode = null; render(); },
  wdsend: el => { if ((S.wcm || '').trim()) decideTask(el.dataset.id, S.wmode); },
  nok: el => { const n = S.nt.find(z => z.id === +el.dataset.id); n.read = true; A.decide({ dataset: { id: n.tid, v: '1' } }); refreshPop(); },
  nrej: el => { const n = S.nt.find(z => z.id === +el.dataset.id); n.read = true; updBadge(); closePop(); A.rejask({ dataset: { id: n.tid } }); },
  ngo: el => {
    const n = S.nt.find(z => z.id === +el.dataset.id); n.read = true; updBadge(); closePop();
    if (n.k === 'task' || n.k === 'req') { const k = n.k === 'task' ? 'tasks' : 'req'; S.wl = k; S.wsel = { k, id: n.tid || n.rid }; S.wmode = null; go('worklist'); }
    else if (n.k === 'news') openStory(n.story);
    else { OF.ok = 1; OF.how = 'code'; drawer('offer', n.offer); }
  },
  slike: () => { const id = D.stories[SV.i].id; S.liked[id] = !S.liked[id]; S.likes[id] += S.liked[id] ? 1 : -1; clearTimeout(SV.timer); renderStory(); },
  rxlist: () => { SV.rx = !SV.rx; clearTimeout(SV.timer); renderStory(); },
  ofhow: el => { OF.how = el.dataset.v; OF.ok = 1; redraw(); },
  demo: () => { S.demo = !S.demo; renderDemo(); },
  wldata: el => { S.wlData = el.dataset.id; applyWl(); render(); toast(`Worklist: ${el.textContent.toLowerCase()}`); },
  teamset: el => { S.team = el.dataset.id; render(); },
  persona: el => { S.persona = el.dataset.id; S.wl = null; S.wsel = null; S.wmode = null; history.replaceState(null, '', '#' + S.persona); persist(); closePop(); closeDrawer(); render(); toast(`Viewing as ${D.personaLabel[S.persona].toLowerCase()}`); }
});
document.addEventListener('input', e => { if (e.target.id === 'wdCm') { S.wcm = e.target.value; const b = $('[data-act=wdsend]'); if (b) b.disabled = !e.target.value.trim(); } });
document.addEventListener('submit', e => {
  if (e.target.id !== 'wdSay') return; e.preventDefault();
  const v = $('#wdIn').value.trim(), id = e.target.dataset.id; if (!v) return;
  (S.chats[id] = S.chats[id] || []).push(['You', 'FA', v, 'Now']); render(); $('#wdIn')?.focus({ preventScroll: true });
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && S.demo) { S.demo = 0; renderDemo(); }
  if (e.key === 'Enter' && e.target.matches?.('div.wr[data-act]')) A.wlopen(e.target);
  if (e.key === 'Enter' && e.target.matches?.('article.ntc2')) A.ngo(e.target);
});
document.addEventListener('click', e => { if (S.demo && !e.target.closest('#demo')) { S.demo = 0; renderDemo(); } });
Object.assign(A, {
  back: () => go(S.prev && S.prev !== S.page ? S.prev : 'home'),
  sx: el => { const k = el.dataset.id; S.sx[k] = !isOpen(k, el.dataset.d === '1'); el.closest('#drawer') ? redraw() : render(); },
  more: el => { const k = el.dataset.id; S.more[k] = !S.more[k]; el.closest('#drawer') ? redraw() : render(); },
  ntmore: () => { S.ntShow += 10; refreshPop(); },
  ntdata: el => { S.ntData = el.dataset.id; S.nt = ntBuild(S.ntData); S.ntShow = 10; updBadge(); renderDemo(); },
  hdrset: el => { S.hdr = el.dataset.id; render(); },
  tripset: el => { S.tripData = el.dataset.id; applyTrips(S.tripData); render(); },
  ctset: el => { S.ctData = el.dataset.id; applyContent(S.ctData); render(); },
  stab: el => { S.stab = el.dataset.id; render(); },
  tmtab: el => { S.tmTab = el.dataset.id; if (S.page !== 'time') go('time'); else { render(); scrollTo({ top: 0 }); } },
  tmmo: el => { S.tmMo = +el.dataset.id; render(); },
  time: () => { S.tmTab = 'overview'; go('time'); },
  rxpick: () => { SV.pick = !SV.pick; clearTimeout(SV.timer); renderStory(); },
  rxset: el => { const id = D.stories[SV.i].id; setReact(id, el.dataset.r); SV.pick = 0; renderStory(); },
  rxtab2: el => { SV.rxTab = el.dataset.v; renderStory(); },
  rxlist: () => { SV.rx = !SV.rx; SV.pick = 0; SV.rxTab = 'all'; clearTimeout(SV.timer); renderStory(); }
});
A.lead = el => { S.lead = (S.lead + +el.dataset.v + D.leaders.length) % D.leaders.length; render(); };

document.addEventListener('click', e => {
  const p = e.target.closest('[data-pop]');
  if (p) { e.preventDefault(); return popKind === p.dataset.pop ? closePop() : openPop(p.dataset.pop, p); }
  const a = e.target.closest('[data-act]');
  if (a && A[a.dataset.act]) { e.preventDefault(); e.stopPropagation(); return A[a.dataset.act](a, e); }
  if (popKind && !e.target.closest('#pop')) closePop();
});
$('#scrim').addEventListener('click', () => { closeDrawer(); closeStory(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if ($('#story').classList.contains('on')) closeStory(); else if (popKind) closePop(); else closeDrawer(); }
  if ($('#story').classList.contains('on') && document.activeElement?.id !== 'cinput') { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }
  if (e.key === 'Enter' && e.target.classList?.contains('task')) A.task(e.target);
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); openPop('search', $('[data-pop=search]')); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'q') { S.q = t.value; $('#sres').innerHTML = searchResults(); return; }
  if (t.id === 'cmtIn') { S.cmt = t.value; const b = $('#drawer [data-act=cmsend]'); if (b) b.disabled = !t.value.trim(); return; }
  if (t.dataset.k && stack.length && stack[stack.length - 1][0] === 'form') { F[stack[stack.length - 1][1]][t.dataset.k] = t.type === 'file' ? t.files[0]?.name : t.value; if (t.type === 'file') redraw(); return; }
  if (t.dataset.ck) { const c = cst(t.dataset.kind); c[t.dataset.ck] = t.value; const lab = t.closest('.sec')?.querySelector('.lab em'); if (lab && t.maxLength > 0) lab.textContent = `${t.value.length}/${t.maxLength}`; return; }
  if (t.dataset.opt) { C.poll.opts[+t.dataset.opt] = t.value; }
});
document.addEventListener('change', e => {
  const x = e.target; if (x.dataset && x.dataset.te && S.te && x.value) {
    const [y, m, d] = x.value.split('-').map(Number), v = new Date(y, m - 1, d), t = S.trips.find(z => z.id === S.te.id), S0 = new Date(t.st[0], t.st[1], t.st[2]);
    if (x.dataset.te === 'dep') S.te.sh = Math.round((v - S0) / 864e5);
    else { const Sd = addD(S0, S.te.sh), before = S.te.L.slice(0, -1).reduce((a, l) => a + l.n, 0), last = S.te.L[S.te.L.length - 1]; last.n = Math.max(1, Math.min(14, Math.round((v - addD(Sd, before)) / 864e5) + 1)); }
    redraw(); return;
  }
});
document.addEventListener('change', e => { const t = e.target; if (t.type === 'file' && t.dataset.k && stack.length) { F[stack[stack.length - 1][1]][t.dataset.k] = t.files[0]?.name; redraw(); } });
document.addEventListener('submit', e => {
  if (e.target.id === 'teCity') { e.preventDefault(); const v = $('#teCityIn').value.trim(); if (!v) return; S.te.L.push({ o: null, c: v, code: v.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase() || '---', n: 2 }); S.te.add = false; redraw(); return; }
  if (e.target.id === 'askf') { e.preventDefault(); const v = $('#askq').value.trim(); if (v) agentSay(v); return; }
  if (e.target.id !== 'cform') return; e.preventDefault();
  const v = $('#cinput').value.trim(); if (!v) return;
  cmList().push({ who: D.user.name, ini: 'FA', t: v, ago: 'now' });
  renderStory(); toast('Comment posted');
});
$('#story').addEventListener('mouseenter', () => clearTimeout(SV.timer));
$('#story').addEventListener('mouseleave', () => { if ($('#story').classList.contains('on')) { clearTimeout(SV.timer); SV.timer = setTimeout(() => step(1), 4000); } });
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (h in D.personaLabel && h !== S.persona) { S.persona = h; persist(); render(); } });

/* ===== app design layer (28 Dec 2026) — see app-home.js ===== */

const CARDS = ["<button class=\"story new rcs\" data-act=\"recap26\" aria-label=\"Your 2026 Journey\"><i class=\"cv rcv\" dir=\"ltr\" aria-hidden=\"true\"><b>20</b><b>26</b><u></u></i><span>Your 2026 Journey</span><em class=\"cap\" aria-hidden=\"true\">Your 2026 Journey</em></button>", "<button class=\"story new\" data-act=\"story\" data-i=\"0\"><svg class=\"cv ia\" viewBox=\"-34.3 -43.8 247.2 386.1\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><clipPath id=\"ia-n\"><path d=\"M0 0H178V92.8H0Z\"></path></clipPath><path class=\"fw\" d=\"M103.6 174.1 L82.9 116.3 C82.4 114.9 80.8 114.1 79.4 114.5 L79.4 114.5 C77.9 115 77 116.5 77.4 117.9 L89 165.6 L71.3 115.5 C70.8 114.1 69.2 113.3 67.8 113.7 C66.3 114.2 65.5 115.7 65.8 117.2 L78.6 168.7 L62.1 122.5 C61.5 121.1 60 120.3 58.6 120.8 L58.5 120.8 C57.1 121.2 56.2 122.7 56.6 124.2 L68.2 171.8 L56.8 142.6 C56.2 141.2 54.7 140.4 53.2 140.9 C51.7 141.3 50.8 142.8 51.2 144.3 L68.6 221.7 L115.7 220.8\"></path><path class=\"n ln\" d=\"M103.6 174.1 L82.9 116.3 C82.4 114.9 80.8 114.1 79.4 114.5 L79.4 114.5 C77.9 115 77 116.5 77.4 117.9 L89 165.6 L71.3 115.5 C70.8 114.1 69.2 113.3 67.8 113.7 C66.3 114.2 65.5 115.7 65.8 117.2 L78.6 168.7 L62.1 122.5 C61.5 121.1 60 120.3 58.6 120.8 L58.5 120.8 C57.1 121.2 56.2 122.7 56.6 124.2 L68.2 171.8 L56.8 142.6 C56.2 141.2 54.7 140.4 53.2 140.9 C51.7 141.3 50.8 142.8 51.2 144.3 L68.6 221.7 L115.7 220.8\"></path><g clip-path=\"url(#ia-n)\"><g class=\"n-sl\"><path class=\"fp ln\" d=\"M63.9 92.8 L115.7 92.8 L115.7 58 L63.9 58ZM63.9 92.8\"></path><path class=\"fk lk\" d=\"M63.9 66.8 L115.7 66.8 L115.7 16.7 L63.9 16.7ZM63.9 66.8\"></path></g></g><path class=\"fg ln\" d=\"M63.9 179.8 L115.7 179.8 L115.7 92.8 L63.9 92.8ZM63.9 179.8\"></path><path class=\"n ln\" d=\"M91.7 169.9 C91.7 170.8 91 171.5 90 171.5 C89.1 171.5 88.4 170.8 88.4 169.9 C88.4 168.9 89.1 168.2 90 168.2 C91 168.2 91.7 168.9 91.7 169.9ZM91.7 169.9\"></path><g class=\"n-fd\"><rect class=\"fw ln\" x=\"70\" y=\"125\" width=\"26\" height=\"18\"></rect><path class=\"n ln\" d=\"M70 139L78 131L84 137L89 133L96 139\"></path><path class=\"n ln\" d=\"M70 151H104M70 157H104M70 163H90\"></path></g><path class=\"fp\" d=\"M63.4 180.3 L63.4 183.9 L99.8 183.9 L104.8 180.3ZM63.4 180.3\"></path><path class=\"fp\" d=\"M107.6 181.1 C104.3 181.6 101 181.7 97.7 181.6 C96.4 183.3 95.6 185.4 95 187.8 C94 191.9 94.3 197 97.6 202.9 C97.6 202.9 101.2 201.8 101.5 202.3 L112.9 204.8 C112.9 204.8 109.9 189.6 107.6 181.1\"></path><path class=\"fw\" d=\"M98.2 202.8 C94.1 188.6 102.2 181.3 106.4 179.5 C108.3 178.6 109.5 176.7 109.4 174.5 L109.2 166.6 C109.1 162.5 111.6 158.7 115.5 157.3 L121.4 190.7 C122.1 194.6 121.9 198.6 120.8 202.5 L116.4 218.5\"></path><path class=\"n ln\" d=\"M98.2 202.8 C94.1 188.6 102.2 181.3 106.4 179.5 C108.3 178.6 109.5 176.7 109.4 174.5 L109.2 166.6 C109.1 162.5 111.6 158.7 115.5 157.3 L121.4 190.7 C122.1 194.6 121.9 198.6 120.8 202.5 L116.4 218.5\"></path><path class=\"fg\" d=\"M116.5 217.9 L67.9 217.9 L67.9 234.6 L116.5 234.6ZM116.5 217.9\"></path><path class=\"n ln\" d=\"M116.5 217.9 L67.9 217.9 L67.9 234.6 L116.5 234.6ZM116.5 217.9\"></path><path class=\"n ln\" d=\"M116 229.4 L108.1 222.4 L100.1 229.2 L92.2 222.2 L84.2 229.1 L76.3 222 L68.2 228.9\"></path><g class=\"n-b1\"><path class=\"fw\" d=\"M88.1 87.8 L88.1 112.8 L83.1 107.8 L54.7 107.8 L54.7 87.8ZM88.1 87.8\"></path><path class=\"n ln\" d=\"M88.1 87.8 L88.1 112.8 L83.1 107.8 L54.7 107.8 L54.7 87.8ZM88.1 87.8\"></path><g class=\"n-ty\"><path class=\"n ln\" d=\"M84.8 92.8 L58.1 92.8\"></path><path class=\"n ln\" d=\"M84.8 97.8 L58.1 97.8\"></path><path class=\"n ln\" d=\"M84.8 102.8 L58.1 102.8\"></path></g></g><g class=\"n-b2\"><path class=\"fp\" d=\"M102.1 118.6 L102.1 139 L108.9 133.1 L127.6 133.1 L127.6 118.6ZM102.1 118.6\"></path><path class=\"n ln\" d=\"M102.1 118.6 L102.1 139 L108.9 133.1 L127.6 133.1 L127.6 118.6ZM102.1 118.6\"></path><path class=\"n lw\" d=\"M109.7 125.8 L114 130.2 L122.7 121.5\"></path></g></svg><span>News</span><em class=\"cap\" aria-hidden=\"true\">News</em></button>", "<button class=\"story new\" data-act=\"story\" data-i=\"1\"><svg class=\"cv ia\" viewBox=\"-27.3 -44.7 247.2 386.1\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><clipPath id=\"ia-o\"><path d=\"M28 111H150V143H28Z\"></path></clipPath><path class=\"fw ln\" d=\"M29 112H149V142H29Z\"></path><g clip-path=\"url(#ia-o)\"><g class=\"o-fl\"><path class=\"fp ln\" d=\"M29 112H121V142H29Z\"></path></g></g><g class=\"o-mv\"><rect class=\"fk\" x=\"119\" y=\"112\" width=\"30\" height=\"30\"></rect><path class=\"fw\" d=\"M163.6 212.8 L163.6 169.7 C163.6 168.2 162.4 166.9 160.9 166.8 C159.2 166.6 157.8 167.9 157.7 169.5 L156.8 180 L156.3 170 C156.2 168 154.6 166.3 152.5 166.2 C150.3 166.1 148.4 167.8 148.2 170 L147.7 180 L147.2 169.5 C147.1 167.4 145.5 165.8 143.4 165.6 C141.2 165.5 139.2 167.2 139.1 169.5 L138.6 180 L136.5 139 C136.4 137.8 135.3 136.8 134.1 136.8 L134.1 136.8 C132.8 136.8 131.7 137.8 131.7 139 L128.9 187.5 L128.9 187.6 L123.3 177.4 C121.6 174.3 118.2 172.6 114.7 173.1 L129.6 212.9\"></path><path class=\"n ln\" d=\"M163.6 212.8 L163.6 169.7 C163.6 168.2 162.4 166.9 160.9 166.7 C159.2 166.6 157.8 167.9 157.7 169.5 L156.8 180 L156.3 170 C156.2 168 154.6 166.3 152.5 166.2 C150.3 166.1 148.4 167.8 148.2 170 L147.7 180 L147.2 169.5 C147.1 167.4 145.5 165.8 143.4 165.6 C141.2 165.5 139.2 167.2 139.1 169.5 L138.6 180 L136.5 139 C136.4 137.8 135.3 136.8 134.1 136.8 L134.1 136.8 C132.8 136.8 131.7 137.8 131.7 139 L128.9 187.5 L128.9 187.6 L123.3 177.4 C121.6 174.3 118.2 172.6 114.7 173.1 L129.6 212.9\"></path><path class=\"fg\" d=\"M129.5 212.8 L163.6 212.8 L163.6 225.4 L132.5 225.4 C130.9 225.4 129.5 224 129.5 222.3ZM129.5 212.8\"></path><path class=\"n ln\" d=\"M129.5 212.8 L163.6 212.8 L163.6 225.4 L132.5 225.4 C130.9 225.4 129.5 224 129.5 222.3ZM129.5 212.8\"></path><path class=\"n ln\" d=\"M163.5 220.5 L157.8 215.4 L152.1 220.5 L146.5 215.4 L140.8 220.5 L135.1 215.4 L129.4 220.5\"></path></g><g class=\"o-tg\"><path class=\"fw ln\" d=\"M62 42L76 24H102L116 42V98H62Z\"></path><circle class=\"n ln\" cx=\"79\" cy=\"62\" r=\"6.5\"></circle><circle class=\"n ln\" cx=\"99\" cy=\"80\" r=\"6.5\"></circle><path class=\"n ln\" d=\"M100 57L78 85\"></path><g class=\"o-on\"><path class=\"fp ln\" d=\"M62 42L76 24H102L116 42V98H62Z\"></path><circle class=\"n lw\" cx=\"79\" cy=\"62\" r=\"6.5\"></circle><circle class=\"n lw\" cx=\"99\" cy=\"80\" r=\"6.5\"></circle><path class=\"n lw\" d=\"M100 57L78 85\"></path></g><circle class=\"fw ln\" cx=\"89\" cy=\"38\" r=\"4.5\"></circle></g><g class=\"o-sp\"><path class=\"n lk\" d=\"M49.5 47.6L38.3 43.5\"></path><path class=\"n lk\" d=\"M47.0 62.0L35.0 62.0\"></path><path class=\"n lk\" d=\"M49.5 76.4L38.3 80.5\"></path><path class=\"n lk\" d=\"M128.5 47.6L139.7 43.5\"></path><path class=\"n lk\" d=\"M131.0 62.0L143.0 62.0\"></path><path class=\"n lk\" d=\"M128.5 76.4L139.7 80.5\"></path></g></svg><span>Offers</span><em class=\"cap\" aria-hidden=\"true\">Offers</em></button>", "<button class=\"story new\" data-act=\"story\" data-i=\"2\"><svg class=\"cv ia\" viewBox=\"-34.6 -56.4 247.2 386.1\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><path class=\"fw ln\" d=\"M20 22H158V104H56L36 124V104H20Z\"></path><path class=\"n ln\" d=\"M35 40H92M35 50H72\"></path><clipPath id=\"ia-c\"><path d=\"M35 62H143V89H35Z\"></path></clipPath><g clip-path=\"url(#ia-c)\"><g class=\"c-fl\"><path class=\"fp\" d=\"M35 62H117V89H35Z\"></path></g></g><g class=\"c-mv\"><rect class=\"fk\" x=\"116\" y=\"62\" width=\"27\" height=\"27\"></rect></g><g class=\"c-ln\"><path class=\"n ln ds\" d=\"M36 130V137M36 137H142V143M89 137V143M36 137V143\"></path></g><g class=\"c-a a1\"><circle class=\"fw ln\" cx=\"36\" cy=\"160\" r=\"10.5\"></circle><path class=\"fw ln\" d=\"M16 204V188Q16 176 28 176H44Q56 176 56 188V204Z\"></path><g class=\"c-on\"><circle class=\"fp ln\" cx=\"36\" cy=\"160\" r=\"10.5\"></circle><path class=\"fp ln\" d=\"M16 204V188Q16 176 28 176H44Q56 176 56 188V204Z\"></path></g></g><g class=\"c-a a2\"><circle class=\"fw ln\" cx=\"89\" cy=\"160\" r=\"10.5\"></circle><path class=\"fw ln\" d=\"M69 204V188Q69 176 81 176H97Q109 176 109 188V204Z\"></path><g class=\"c-on\"><circle class=\"fp ln\" cx=\"89\" cy=\"160\" r=\"10.5\"></circle><path class=\"fp ln\" d=\"M69 204V188Q69 176 81 176H97Q109 176 109 188V204Z\"></path></g></g><g class=\"c-a a3\"><circle class=\"fw ln\" cx=\"142\" cy=\"160\" r=\"10.5\"></circle><path class=\"fw ln\" d=\"M122 204V188Q122 176 134 176H150Q162 176 162 188V204Z\"></path><g class=\"c-on\"><circle class=\"fp ln\" cx=\"142\" cy=\"160\" r=\"10.5\"></circle><path class=\"fp ln\" d=\"M122 204V188Q122 176 134 176H150Q162 176 162 188V204Z\"></path></g></g></svg><span>Corporate communications</span><em class=\"cap\" aria-hidden=\"true\">Corporate communications</em></button>", "<button class=\"story new\" data-act=\"story\" data-i=\"3\"><svg class=\"cv ia\" viewBox=\"-32.0 -57.1 247.2 386.1\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><path class=\"fw ln\" d=\"M99.3 96.1 C99.3 96.1 94.8 94 92.9 89.7 C92.6 89.2 92.7 88.7 93.1 88.3 L94.3 87 C94.5 86.8 94.8 86.9 94.9 87.1 C95.4 88.1 97.1 90.5 100.9 92.7 C101 92.8 101.1 92.9 101 93.1ZM99.3 96.1\"></path><path class=\"n ln\" d=\"M95.6 91.6 C93.8 89.9 93.2 88.2 93.2 88.2\"></path><path class=\"n ln\" d=\"M96.4 90.9 C94.6 89.1 94 87.4 94 87.4\"></path><path class=\"fw ln\" d=\"M98.5 93.1 C96.9 92.4 97.4 90.6 97.5 90.2 C97.6 90.1 97.6 89.9 97.5 89.7 C97.5 89.6 97.3 89 97.3 89 C97 88.4 97.1 88 97.5 88 L99.1 90.1 L101.1 92.9\"></path><path class=\"fw\" d=\"M156 204.8 L160.8 197.9 L153.1 182.9 L159 181.7 L165.4 197.9 L166.1 199.6 C166.5 200.7 165.9 201.7 164.9 202 C163.8 202.3 162 203.7 161.5 204.3 C160.6 205.6 160.3 205.7 160.3 205.7ZM156 204.8\"></path><path class=\"n ln\" d=\"M156 204.8 L160.8 197.9 L153.1 182.9 L159 181.7 L165.4 197.9 L166.1 199.6 C166.5 200.7 165.9 201.7 164.9 202 C163.8 202.3 162 203.7 161.5 204.3 C160.6 205.6 160.3 205.7 160.3 205.7ZM156 204.8\"></path><path class=\"fw ln\" d=\"M162.1 203.1 L165.4 198.1\"></path><path class=\"fs\" d=\"M166.5 200 L162.2 202.7 C160.6 203.7 158.6 204.1 156.8 203.8 L156.6 203.8 L153.3 205.1 C152.7 205.4 152.9 206.2 153.5 206.2 C155.6 206.3 158.5 206.4 159.5 206.5 C161.3 206.5 161.4 204.4 163 203.1 C163.7 202.6 164.3 202.4 164.8 202.2 L163.1 206.4 L166.4 206.5ZM166.5 200\"></path><path class=\"fg\" d=\"M121.1 113.5 L134.2 163.2 L154.9 197.9 L164.4 193 L145.7 158.5 L141.5 131.2 C140.3 122.9 135.3 115.6 127.9 111.5ZM121.1 113.5\"></path><path class=\"n ln\" d=\"M121.1 113.5 L134.2 163.2 L154.9 197.9 L164.4 193 L145.7 158.5 L141.5 131.2 C140.3 122.9 135.3 115.6 127.9 111.5ZM121.1 113.5\"></path><path class=\"fw ln\" d=\"M132.2 89.6 L121.1 110.2 C119.2 113.9 114.4 115.1 110.9 112.8 L95.6 102.9 L101.1 92.9 L115.8 105.5 L124.9 88.9\"></path><path class=\"fw ln\" d=\"M108.3 99 L103.4 108\"></path><path class=\"n ln\" d=\"M118.8 76 C118.9 73.2 121.4 71.8 123.6 72.2 C125.9 72.6 126.9 75.7 126.4 78.5 L126.1 80.1 C125.6 82.3 123.8 83.7 121.8 83.4 C119.7 83 118.6 80.2 118.8 76ZM118.8 76\"></path><path class=\"fg ln\" d=\"M136 98.7 C136.6 97 136.4 93.1 134.4 89.7 C132.2 85.8 132.7 79.4 130.6 75.6 C129.5 73.6 128.1 72.3 125.6 71.8 C124.3 71.6 122.7 71.8 121.6 72.3 C121.6 72.3 125.5 76.5 122.8 83.5 C125.8 88.4 120.3 91.9 120.9 96.3ZM136 98.7\"></path><path class=\"fs\" d=\"M119.2 74.1 C119.2 74.1 121.8 74.4 123.7 76.9 C123.7 76.9 123.1 74.1 121.6 72.3 C121.6 72.3 120.2 72.5 119.2 74.1\"></path><path class=\"fs ln\" d=\"M116.6 125.5 L116.6 188.9 L126.3 188.9 L127.3 122.2ZM116.6 125.5\"></path><path class=\"fw\" d=\"M83 201.2 L89.6 195.9 L94.3 181.8 L100.3 182.3 L93.9 197.2 L94.2 199 C94.2 200.2 93.3 201 92.3 201 C91.1 201 89.1 201.8 88.4 202.3 C87.1 203.2 86.8 203.3 86.8 203.3ZM83 201.2\"></path><path class=\"n ln\" d=\"M83 201.2 L89.6 195.9 L94.3 181.8 L100.3 182.3 L93.9 197.2 L94.2 199 C94.2 200.2 93.3 201 92.3 201 C91.1 201 89.1 201.8 88.4 202.3 C87.1 203.2 86.8 203.3 86.8 203.3ZM83 201.2\"></path><path class=\"fw ln\" d=\"M89.3 201.3 L93.8 197.4\"></path><path class=\"fs\" d=\"M94.3 199.6 L89.5 200.9 C87.6 201.5 85.7 201.3 83.9 200.5 L83.8 200.4 L80.3 200.7 C79.7 200.8 79.6 201.6 80.1 201.8 C82.2 202.5 84.9 203.4 85.9 203.8 C87.5 204.3 88.3 202.3 90.2 201.5 C90.9 201.2 91.6 201.2 92.1 201.2 L89.3 204.7 L92.4 205.7ZM94.3 199.6\"></path><path class=\"fg ln\" d=\"M120.8 113.5 L101.4 154.5 L89.6 193.2 L100.1 195.6 L113 158.4 L128 137 C133.3 130.5 135.3 121.8 133.4 113.6ZM120.8 113.5\"></path><path class=\"fs ln\" d=\"M123.1 113.6 L120.8 113.5 C120.2 109.9 119.4 102 119.4 101.5 L124.1 99.6 L125.7 112.3 L123.5 113.5\"></path><path class=\"fw ln\" d=\"M170.9 189.1 C170.9 189.1 151.9 142 141 125.8 C136 118.5 133.5 116.3 133.5 111.9 C133.5 105.5 135.7 102.7 136.1 96.3 C136.3 92.1 134.2 89.4 132.5 88.3 C131.7 87.7 130.7 87.4 129.6 87.4 C127.9 87.4 126.3 88.2 125.3 89.6 L120.8 96.4 C119.2 98.8 119 101.8 120.2 104.4 L121.2 106.5 C121.2 106.5 124.7 112.7 124.4 127.8 C123.8 162.2 123.9 188.9 123.9 188.9ZM170.9 189.1\"></path><path class=\"n ln\" d=\"M125.3 89.6 C125.3 89.6 121.3 95.3 122.4 100.5 C123.3 105.2 127.3 109.6 127.6 119 C128.4 150.6 132.8 188.9 132.8 188.9\"></path><path class=\"fw ln\" d=\"M116.7 117.3 L111.3 118.2 C110.9 118.3 110.5 118.6 110.2 119 L109 120.7 C108.7 121.1 108.8 121.7 109.3 121.9 L110.9 122.8 C111 122.9 111.1 122.8 111.1 122.6 L111.1 122.4 C111.1 122.2 111 122 110.8 121.9 L112.1 121.1 C112.1 121.1 113.2 122.2 114.9 120.8 C115.5 120.2 115.7 120.3 115.7 120.3 L117.5 119.8ZM116.7 117.3\"></path><path class=\"fw ln\" d=\"M111.6 120.1 L110.7 121.5 C110.4 121.9 110.6 122.3 110.9 122.5 L112.3 123.2 C112.4 123.2 112.5 123 112.5 122.9 L112.5 122.8 C112.5 122.6 112.4 122.5 112.3 122.4 L111.8 122.1 C111.6 122 111.6 121.8 111.7 121.7 L112.1 121.1 C112.6 121.9 113.9 121.8 114.6 121.3 L115.7 120.3 L117.8 119.8\"></path><path class=\"n ln\" d=\"M110.9 119.7 L109.9 121.1 C109.6 121.4 109.8 121.9 110.1 122.1 L111.1 122.8\"></path><path class=\"fw ln\" d=\"M132.5 90.5 L142.2 111.8 C144 115.6 142.1 120.1 138.1 121.5 L119.4 128.3 L116.3 117.3 L135.2 113.2 L127.5 96\"></path><path class=\"fw ln\" d=\"M125.5 115.2 L128.3 125\"></path><path class=\"fs ln\" d=\"M127.9 96.8 L133.5 112.4 L133.6 109.6ZM127.9 96.8\"></path><path class=\"fs ln\" d=\"M150.1 189.8 C150.3 190.3 163.7 191.8 163.7 191.8 L162.1 189.1 L149.5 189ZM150.1 189.8\"></path><g class=\"p-bx\"><rect class=\"fk\" x=\"84\" y=\"63\" width=\"22\" height=\"22\"></rect></g><path class=\"fw\" d=\"M25.4 90.5 C23.3 87.2 25.1 82.4 30.3 83.8 C34.6 85 43.6 94.7 45.6 96.8 L65.3 96.7 L66.7 101.5 C66.7 101.5 50.4 106.8 42.5 104.8 C36.6 103.4 28.9 95.9 25.4 90.5\"></path><path class=\"n ln\" d=\"M25.4 90.5 C23.3 87.2 25.1 82.4 30.3 83.8 C34.6 85 43.6 94.7 45.6 96.8 L65.3 96.7 L66.7 101.5 C66.7 101.5 50.4 106.8 42.5 104.8 C36.6 103.4 28.9 95.9 25.4 90.5ZM25.4 90.5\"></path><path class=\"fg ln\" d=\"M60.2 102.1 C60.2 102.1 62.9 100.9 65.4 103.4 L67.9 103.4 C68.7 103.4 69.3 103.9 69.5 104.7 L65.4 105.8 L61.3 105.1 L59.3 104.5ZM60.2 102.1\"></path><path class=\"fg\" d=\"M25.1 203.3 C23.5 202.1 21.4 202 21.6 195.7 L22.6 174.3 L16.4 175.8 L15.6 202\"></path><path class=\"n ln\" d=\"M25.1 203.3 C23.5 202.1 21.4 202 21.6 195.7 L22.6 174.3 L16.4 175.8 L15.6 202\"></path><path class=\"fw\" d=\"M23.9 202.5 C19.4 203 18.1 201.2 17.4 200.4 C16.1 198.9 15.6 200.3 15.5 202.2 C15.5 202.8 15.5 203.7 15.5 204.5 C15.4 205.2 16 205.8 16.8 205.8 L27.2 205.8 C27.7 205.8 27.9 205.2 27.6 204.9ZM23.9 202.5\"></path><path class=\"n ln\" d=\"M23.9 202.5 C19.4 203 18.1 201.2 17.4 200.4 C16.1 198.9 15.6 200.3 15.5 202.2 C15.5 202.8 15.5 203.7 15.5 204.5 C15.4 205.2 16 205.8 16.8 205.8 L27.2 205.8 C27.7 205.8 27.9 205.2 27.6 204.9ZM23.9 202.5\"></path><path class=\"fg\" d=\"M59.1 203.3 C57.6 202.1 55.4 201 54.3 194.9 C53.2 188.8 50.2 173.1 50.2 173.1 L42.4 173.1 L49.5 202\"></path><path class=\"n ln\" d=\"M59.1 203.3 C57.6 202.1 55.4 201 54.3 194.9 C53.2 188.8 50.2 173.1 50.2 173.1 L42.4 173.1 L49.5 202\"></path><path class=\"fw\" d=\"M57.9 202.5 C53.5 203 52.1 201.2 51.4 200.4 C50.2 198.9 49 199.2 49.5 201.8 C49.5 202 49.8 203.8 50 204.9 C50.1 205.4 50.6 205.8 51.1 205.8 L61.3 205.8 C61.7 205.8 62 205.2 61.6 204.9ZM57.9 202.5\"></path><path class=\"n ln\" d=\"M57.9 202.5 C53.5 203 52.1 201.2 51.4 200.4 C50.2 198.9 49 199.2 49.5 201.8 C49.5 202 49.8 203.8 50 204.9 C50.1 205.4 50.6 205.8 51.1 205.8 L61.3 205.8 C61.7 205.8 62 205.2 61.6 204.9ZM57.9 202.5\"></path><path class=\"fw\" d=\"M40.6 109.9 C40.6 109.9 39 102.4 37.2 94 C36 87.9 31.4 83.3 27.6 82.8 C27.2 82.8 25.4 82.2 25 82.3 C17.9 83.1 16 86.1 15.3 96.9 L12.3 196 L57.2 196ZM40.6 109.9\"></path><path class=\"n ln\" d=\"M40.6 109.9 C40.6 109.9 39 102.4 37.2 94 C36 87.9 31.4 83.3 27.6 82.8 C27.2 82.8 25.4 82.2 25 82.3 C17.9 83.1 16 86.1 15.3 96.9 L12.3 196 L57.2 196ZM40.6 109.9\"></path><path class=\"fw ln\" d=\"M19.6 92.9 C23.1 98.5 29.6 105.5 35.1 107.4 C43.4 110.3 61.4 106.9 61.4 106.9 L60.5 101.9 L39.4 99.6 C37.5 97.9 32.6 93.5 29.4 89.2 C27.8 87.1 25.9 85.5 23.3 85.4\"></path><path class=\"fs\" d=\"M26.3 101.2 C26.3 101.2 32.9 110.4 40.6 110.6 L40.2 108.4 C40.2 108.4 34 108.8 26.3 101.2\"></path><path class=\"n ln\" d=\"M26.3 101.2 C26.3 101.2 32.9 110.4 40.6 110.6 L40.2 108.4 C40.2 108.4 34 108.8 26.3 101.2ZM26.3 101.2\"></path><path class=\"fs ln\" d=\"M15.9 197.8 L21.5 197.8 L21.5 196 L15.9 196ZM15.9 197.8\"></path><path class=\"fs\" d=\"M54.9 197.8 L48.8 197.8 L48.2 196 L54.4 196ZM54.9 197.8\"></path><path class=\"n ln\" d=\"M54.9 197.8 L48.8 197.8 L48.2 196 L54.4 196ZM54.9 197.8\"></path><path class=\"fs ln\" d=\"M14.4 206.3 L28.8 206.3 L28.8 204.6 L14.4 204.6ZM14.4 206.3\"></path><path class=\"fs\" d=\"M48.8 206.3 L63.2 206.3 L63.2 204.5 L48.8 204.5ZM48.8 206.3\"></path><path class=\"n ln\" d=\"M48.8 206.3 L63.2 206.3 L63.2 204.5 L48.8 204.5ZM48.8 206.3\"></path><path class=\"fw ln\" d=\"M29.4 83.4 C29.4 83.4 34.2 85.6 36.2 94.6\"></path><path class=\"fg ln\" d=\"M22.8 74 C21.8 70.2 22.3 66.6 25.9 65.7 C29.5 64.7 31 67.2 32.6 71.4 C33.7 74.5 33.8 77.2 31.3 78.6 C30.5 79.1 30.3 79.1 30.3 79.1 L29.5 83.4 L22.5 81.6\"></path><path class=\"fw\" d=\"M29.5 83.4 L23.1 82.1 L23.5 79.8 L29.9 81.1ZM29.5 83.4\"></path><path class=\"n ln\" d=\"M29.5 83.4 L23.1 82.1 L23.5 79.8 L29.9 81.1ZM29.5 83.4\"></path><path class=\"fw ln\" d=\"M19.2 71.3 C18.4 68.8 20.5 66 23.9 64.9 C27.2 63.8 30.6 64.9 31.4 67.4ZM19.2 71.3\"></path><path class=\"fs\" d=\"M33 76.9 C32.4 78.5 30.5 79.3 28.9 78.9 C27.3 78.5 26.1 77.1 25.6 75.5 C25.6 75.5 26 75.4 26 75.4 C26.5 76.8 27.5 78.1 29 78.5 C30.4 78.9 32.1 78.2 32.7 76.8 C32.7 76.8 33 76.9 33 76.9\"></path><path class=\"n ln\" d=\"M33.1 73.3 L31 73.4 L29.9 76.4\"></path><path class=\"n ln\" d=\"M31.4 67 L19 71\"></path><path class=\"fw ln\" d=\"M19.2 71.3 L16.4 79.3 C16.4 79.3 16.4 79.3 16.4 79.3 L29.9 67.7ZM19.2 71.3\"></path><path class=\"fw ln\" d=\"M21.8 85.7 L26.3 80.7 L23.2 73.6 L16.5 79.2 C16.3 79.4 16.3 79.6 16.5 79.8ZM21.8 85.7\"></path><path class=\"fw\" d=\"M15.5 95.5 L17 80.4 C17 80.3 20 83.6 20 83.6ZM15.5 95.5\"></path><path class=\"n ln\" d=\"M15.6 95.1 L17 80.4 C17 80.3 20.9 84.7 20.9 84.7ZM15.6 95.1\"></path><path class=\"fs\" d=\"M20.8 85 L15.7 94.9 C15.7 94.9 15.6 94.9 15.6 94.9 L19.9 84ZM20.8 85\"></path><path class=\"n ln\" d=\"M20.8 85 L15.7 94.9 C15.7 94.9 15.6 94.9 15.6 94.9 L19.9 84ZM20.8 85\"></path><path class=\"fs ln\" d=\"M23.4 84 L26.1 82.7 L24.8 82.4ZM23.4 84\"></path><g class=\"p-sm\"><path class=\"fw\" d=\"M125.3 18.1 L125.3 52.5 L119.2 46.5 L76.7 46.5 L76.7 18.1ZM125.3 18.1\"></path><path class=\"n ln\" d=\"M125.3 18.1 L125.3 52.5 L119.2 46.5 L76.7 46.5 L76.7 18.1ZM125.3 18.1\"></path><path class=\"n ln\" d=\"M119.2 24.2 L98.7 24.2\"></path><path class=\"n ln\" d=\"M119.2 32.3 L98.7 32.3\"></path><path class=\"fw\" d=\"M94.9 28.7 C94.9 32 92.2 34.7 88.8 34.7 C85.5 34.7 82.8 32 82.8 28.7 C82.8 25.3 85.5 22.6 88.8 22.6 C92.2 22.6 94.9 25.3 94.9 28.7\"></path><path class=\"n ln\" d=\"M94.9 28.7 C94.9 32 92.2 34.7 88.8 34.7 C85.5 34.7 82.8 32 82.8 28.7 C82.8 25.3 85.5 22.6 88.8 22.6 C92.2 22.6 94.9 25.3 94.9 28.7ZM94.9 28.7\"></path><path class=\"fw ln\" d=\"M92 30 C91.5 31.2 90.3 32.1 88.8 32.1 C87.5 32.1 86.4 31.4 85.8 30.3\"></path><path class=\"fp\" d=\"M87.3 27.8 C87.3 28.2 87 28.6 86.6 28.6 C86.1 28.6 85.8 28.2 85.8 27.8 C85.8 27.4 86.1 27 86.6 27 C87 27 87.3 27.4 87.3 27.8\"></path><path class=\"fp\" d=\"M91.9 27.8 C91.9 28.2 91.5 28.6 91.1 28.6 C90.7 28.6 90.3 28.2 90.3 27.8 C90.3 27.4 90.7 27 91.1 27 C91.5 27 91.9 27.4 91.9 27.8\"></path><path class=\"n ln\" d=\"M119.2 40.4 L82.8 40.4\"></path></g><g class=\"p-sp\"><path class=\"n lk\" d=\"M77.1 72.4L68.1 71.6\"></path><path class=\"n lk\" d=\"M80.3 63.7L72.9 58.5\"></path><path class=\"n lk\" d=\"M87.4 57.7L83.6 49.5\"></path></g></svg><span>People experience</span><em class=\"cap\" aria-hidden=\"true\">People experience</em></button>", "<button class=\"story new\" data-act=\"story\" data-i=\"4\"><svg class=\"cv ia\" viewBox=\"-34.6 -47.2 247.2 386.1\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><clipPath id=\"ia-s\"><path d=\"M0 0H178V176H0Z\"></path></clipPath><clipPath id=\"ia-r\"><path d=\"M14 160H164V216H14Z\"></path></clipPath><g clip-path=\"url(#ia-s)\"><g class=\"s-sl\"><rect class=\"fk\" x=\"75\" y=\"36\" width=\"28\" height=\"28\"></rect><rect class=\"fp\" x=\"75\" y=\"63.5\" width=\"28\" height=\"113\"></rect></g></g><path class=\"fw ln\" d=\"M170 167.2 L170 151.2 L168.8 151.2 L168.8 148.8 L167.6 148.8 L162.9 141.8 L158.2 148.8 L157 148.8 L157 151.2 L155.8 151.2 L155.8 166.2 L150.9 166.2 L150.9 159.5 L140.9 159.7 L140.9 172.8 L136 172.8 L136 175.4 L129.9 175.4 L129.9 159.9 C128.7 146.4 126.4 138.1 124.6 131.9 C121.9 123 121.9 118.5 121.9 118.5 C121.9 118.5 121.9 123 119.2 131.9 C116.9 139.7 114.4 144.7 113.1 159.9 L113.1 172.6 L106.5 172.6 L106.5 161.9 L105.5 161.9 C105.5 161.9 104.8 151.4 97.1 151.4 L97.1 149.5 C97.1 149.5 88.5 149.5 88.5 161.9 L87.5 161.9 L87.5 176 L82.4 176 L82.4 173.4 L77.2 173.4 L77.2 169.4 L74.8 166.5 L74.8 131.3 L62.7 131.3 L62.7 161.3 L57.6 161.3 L57.6 170.8 L48.4 170.8 L48.4 142.4 L44.3 134.3 L43.3 135.7 L43.3 131.3 L41.2 126.4 L37.9 105.4 L37.9 125.2 L36.1 138.5 L34.1 141.4 L34 165.3 L22.3 165.6 L22.3 175.3 L17.5 175.3 L17.5 159.7 L19.8 159.7 L19.8 158.5 L18.7 158.5 L18.7 156.1 L19.8 156.1 L19.8 154.9 L18.7 154.9 L18.7 152.6 C18.7 152.6 22.2 151.4 22.2 149 C22.2 146.7 18.7 145.5 18.7 145.5 L18.7 143.1 L16.3 143.1 L16.3 133.7 L13.9 133.7 L13.9 143.1 L11.6 143.1 L11.6 145.5 C11.6 145.5 8 146.7 8 149 C8 151.4 11.6 152.6 11.6 152.6 L11.6 154.9 L10.4 154.9 L10.4 156.1 L11.6 156.1 L11.6 158.5 L10.4 158.5 L10.4 159.7 L12.7 159.7 L12.7 170.5\"></path><path class=\"n ln\" d=\"M65.7 134.4 L71.8 134.4 C72.3 134.4 72.7 134.8 72.5 135.3 L69.5 146.8 C69.3 147.6 68.2 147.6 68 146.8 L64.9 135.3 C64.8 134.8 65.2 134.4 65.7 134.4ZM65.7 134.4\"></path><path class=\"n ln\" d=\"M121.9 136 C123.6 136 124.9 137.4 124.9 139 C124.9 140.7 123.6 142.1 121.9 142.1 C120.2 142.1 118.8 140.7 118.8 139 C118.8 137.4 120.2 136 121.9 136ZM121.9 136\"></path><path class=\"n ln\" d=\"M93.7 154.3 C94.4 154.3 95 154.9 95 155.6 C95 156.4 94.4 157 93.7 157 C92.9 157 92.3 156.4 92.3 155.6 C92.3 154.9 92.9 154.3 93.7 154.3ZM93.7 154.3\"></path><path class=\"fp\" d=\"M93.4 163.8 L94.8 163.8 L94.8 162.4 L93.4 162.4ZM93.4 163.8\"></path><path class=\"fp\" d=\"M97.6 163.8 L99.1 163.8 L99.1 162.4 L97.6 162.4ZM97.6 163.8\"></path><path class=\"fp\" d=\"M101.9 163.8 L103.3 163.8 L103.3 162.4 L101.9 162.4ZM101.9 163.8\"></path><path class=\"n ln\" d=\"M8 176H170\"></path><g class=\"s-sp\"><path class=\"n lk\" d=\"M67.7 44.3L58.1 41.7\"></path><path class=\"n lk\" d=\"M72.1 35.9L64.5 29.4\"></path><path class=\"n lk\" d=\"M105.9 35.9L113.5 29.4\"></path><path class=\"n lk\" d=\"M110.3 44.3L119.9 41.7\"></path></g><path class=\"n ln\" d=\"M14 215H164\"></path><g clip-path=\"url(#ia-r)\"><g class=\"s-cr\"><path class=\"fw\" d=\"M119.6 209.6 C119.6 212.2 117.5 214.4 114.9 214.4 C112.3 214.4 110.2 212.2 110.2 209.6 C110.2 207 112.3 204.9 114.9 204.9 C117.5 204.9 119.6 207 119.6 209.6\"></path><path class=\"fp\" d=\"M114.9 209.7 L116.9 204.5 L112.9 204.5ZM114.9 209.7\"></path><path class=\"fp\" d=\"M114.9 209.7 L120.5 210 L119.2 206.2ZM114.9 209.7\"></path><path class=\"fp\" d=\"M114.9 209.7 L116.4 215.1 L119.6 212.7ZM114.9 209.7\"></path><path class=\"fp\" d=\"M114.9 209.7 L110.3 212.8 L113.5 215.1ZM114.9 209.7\"></path><path class=\"fp\" d=\"M114.9 209.7 L110.6 206.2 L109.4 210ZM114.9 209.7\"></path><path class=\"n ln\" d=\"M119.6 209.6 C119.6 212.2 117.5 214.4 114.9 214.4 C112.3 214.4 110.2 212.2 110.2 209.6 C110.2 207 112.3 204.9 114.9 204.9 C117.5 204.9 119.6 207 119.6 209.6ZM119.6 209.6\"></path><path class=\"fw\" d=\"M73.4 209.6 C73.4 212.2 71.3 214.4 68.7 214.4 C66.1 214.4 63.9 212.2 63.9 209.6 C63.9 207 66.1 204.9 68.7 204.9 C71.3 204.9 73.4 207 73.4 209.6\"></path><path class=\"fp\" d=\"M68.7 209.7 L70.7 204.5 L66.7 204.5ZM68.7 209.7\"></path><path class=\"fp\" d=\"M68.7 209.7 L74.2 210 L73 206.2ZM68.7 209.7\"></path><path class=\"fp\" d=\"M68.7 209.7 L70.1 215.1 L73.3 212.7ZM68.7 209.7\"></path><path class=\"fp\" d=\"M68.7 209.7 L64 212.8 L67.2 215.1ZM68.7 209.7\"></path><path class=\"fp\" d=\"M68.7 209.7 L64.3 206.2 L63.1 210ZM68.7 209.7\"></path><path class=\"n ln\" d=\"M73.4 209.6 C73.4 212.2 71.3 214.4 68.7 214.4 C66.1 214.4 63.9 212.2 63.9 209.6 C63.9 207 66.1 204.9 68.7 204.9 C71.3 204.9 73.4 207 73.4 209.6ZM73.4 209.6\"></path><path class=\"n ln\" d=\"M123.6 204.9 L123.6 200.1 L109.3 195.4 L100.1 189.2 C96.8 187 93.1 185.9 89.2 185.9 L73.5 185.9 C70.3 185.9 67.2 186.8 64.6 188.6 L55.3 194.8 C55 195 55.2 195.4 55.5 195.4 L59.2 195.4 L54.4 200.1 L54.4 202.7 C54.4 204 55.2 205.3 56.4 205.9 L61.9 208.6 C62.4 205.3 65.3 202.8 68.7 202.8 C72.5 202.8 75.6 205.8 75.6 209.6 L108 209.6 C108 205.8 111.1 202.8 114.9 202.8 C118.7 202.8 121.8 205.8 121.8 209.6 L123.6 209.6 L125 208.2 C126.2 207 125.3 204.9 123.6 204.9ZM123.6 204.9\"></path><path class=\"n ln\" d=\"M78.1 185.9 C78.2 186.1 78.1 195.4 78.1 195.4\"></path><path class=\"n ln\" d=\"M64 189.2 L63.9 195.4 L109.1 195.4\"></path><path class=\"fp\" d=\"M55.2 195.4 C55.2 196.6 55.7 197.6 56.5 198.4 L59.2 195.4ZM55.2 195.4\"></path><path class=\"n ln\" d=\"M123.5 204.9 C122.2 204.9 121.2 203.8 121.2 202.5 C121.2 201.2 122.2 200.2 123.5 200.2\"></path><path class=\"n ln\" d=\"M54.6 202.8 L60.9 202.8\"></path><path class=\"n ln\" d=\"M92.8 186.6 L92.8 195.4\"></path></g></g></svg><span>Sector</span><em class=\"cap\" aria-hidden=\"true\">Sector</em></button>"];
const pad = n => String(n).padStart(2, '0');
const CHEV = '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
const CHEV2 = '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 17 5-5-5-5M13 17l5-5-5-5"/></svg>';
const CLOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
const _hero = hero;
const CK = () => { try { return (sessionStorage.getItem('ckpos') === 'top' ? 'top' : 'tm'); } catch (e) { return 'tm'; } };

/* stories row: the app's Highlights cards */
/* hover: the card under the mouse opens and shows what is inside, the others make room */
function stCw(){
  const row = document.querySelector('.hz .stories'); if (!row) return; const n = row.children.length, g = 12, w = row.clientWidth - g * (n - 1);
  const sh = Math.round(Math.min(340, Math.max(220, w / n * 1.45)));
  row.style.setProperty('--cw', Math.floor(w / (n - 1 + 1.7)) + 'px'); row.style.setProperty('--sh', sh + 'px'); row.style.setProperty('--rz', (sh / 150).toFixed(3));
}
const stPanel = (h, i) => {
  const st = i ? D.stories[i - 1] : null, sl = st ? st.slides || [] : [];
  const top = i ? esc(st.role || '') : 'Only you can see this', big = i ? esc((sl[0] && sl[0].big) || '') : 'A look back at your year with Channels', n = i ? sl.length : 7;
  const bars = Array.from({ length: n }, () => '<i></i>').join('');
  return h.replace(/<\/button>$/, `<div class="sxp" aria-hidden="true"><div class="sxb">${bars}</div><small>${top}</small><b>${big}</b><em>${n} ${n > 1 ? 'stories' : 'story'} · Watch ${CHEV}</em></div></button>`);
};
const storyRow = () => {
  const seen = D.stories.map(s => !!S.seen[s.id]);
  const c = CARDS.map((h, i) => i === 0 ? (S.rc26 ? h.replace('story new rcs', 'story new rcs seen') : h) : seen[i - 1] ? h.replace('class="story new"', 'class="story new seen"') : h).join('');
  return `<div class="az-st"><div class="screen s-v11 rd v24 v26"><div class="view"><div class="hero fold"><div class="row-scroll stories d1" role="list" aria-label="Highlights">${c}</div></div></div></div></div>`;
};

/* hold to check in: the app's bar */
const attBar = () => {
  const a = S.att, st = a.st, ok = S.fpOk;
  const lab = ok ? (st === 'in' ? 'You’re checked in' : 'You’re checked out') : st === 'out' ? 'Hold to check in' : st === 'in' ? 'Hold to check out' : `Checked out at ${hm(a.outAt)}`;
  return `<div class="hb-w"><button class="hb ${st} ${ok ? 'ok' : ''}" id="fpb" ${st === 'done' ? 'disabled' : ''} aria-label="${lab}, press and hold"><i class="hf"></i><span class="hi">${st === 'done' || ok ? ic('check') : FP}</span><s></s><b id="fpt" aria-live="polite">${lab}</b><span class="time" id="timer">${hms(worked())}</span></button></div>`;
};

/* check-in tab (option C): rises out of the white area; holding fills the whole tab with coral */
const ckTab = () => {
  const a = S.att, st = a.st, ok = S.fpOk, A0 = D.attendance;
  const lab = ok ? (st === 'in' ? 'You’re checked in' : 'You’re checked out') : st === 'out' ? 'Hold to check in' : st === 'in' ? 'Hold to check out' : `Checked out at ${hm(a.outAt)}`;
  const sub = st === 'out' ? `Shift ${A0.shift} – ${pad(A0.end)}:00` : st === 'in' ? `Checked in at ${hm(a.inAt)}` : 'See you tomorrow';
  return `<button class="ck-tab ${st} ${ok ? 'ok' : ''}" id="fpb" ${st === 'done' ? 'disabled' : ''} aria-label="${lab}, press and hold"><i class="ck-fill"></i><span class="ck-ic">${st === 'done' || ok ? ic('check') : FP}</span><b id="fpt" aria-live="polite">${lab}</b><span class="ck-time" id="timer">${hms(worked())}</span><small>${sub}</small></button>`;
};

/* admin only: quick actions with the admin services */
const adminDock = () => {
  const qo = S.qdOpen !== false;
  return `<nav class="qdock ${qo ? '' : 'shut'}" aria-label="Admin services"><div class="qd-items" id="qdItems" ${qo ? '' : 'inert'}>${D.adminQuick.map(([k, i, l, d], n) => `<button class="qd-b" data-act="compose" data-id="${k}" style="--d:${n * 50}ms"><span class="qd-ic">${ic(i)}</span><span class="qd-t"><b>${l}</b><small>${d}</small></span></button>`).join('')}</div><button class="qd-tg" data-act="qdtg" aria-expanded="${qo}" aria-controls="qdItems" aria-label="Admin services" title="Admin services">${ic('grid')}</button></nav>`;
};

hero = function () {
  if (S.page !== 'home') return _hero();
  const ph = S.set.photo, exec = S.persona === 'exec';
  return `<div class="canopy ap hz"><div class="wrap hero">
    <div class="ap-row"><button class="ap-greet" data-pop="profile" aria-label="Profile: ${esc(D.user.name)}"><span class="me" style="${ph ? `background-image:url(${IMG('me')})` : ''}">${ph ? '' : 'FA'}</span><span class="gw">${greetWord()}, ${esc(D.user.first)}</span><i class="sun" aria-hidden="true">☀️</i></button></div>
    ${exec || CK() !== 'top' ? '' : `<div class="ck-top">${attBar()}</div>`}
    ${isOn('moments') ? `<div class="hl-row"><button class="hl" data-act="channels">Highlights ${CHEV}</button>${S.persona === 'admin' ? adminDock() : ''}</div>${storyRow()}` : S.persona === 'admin' ? `<div class="hl-row">${adminDock()}</div>` : ''}
  </div></div>`;
};

/* Time Management: three figures with coloured lines, as in the app */
const timeMgmt = () => {
  const A0 = D.attendance, inTm = CK() === 'tm' && S.persona !== 'exec';
  const c = (k, n, u, l1) => `<div class="${k}"><b>${n}</b><em>${u}</em><span>${l1}</span></div>`;
  const figs = `<div class="tm24">${c('p', A0.week, `of ${A0.weekOf}`, 'Hours this week')}${c('c', '01', 'Day', 'Not adjusted · needs a fix')}${c('y', pad(A0.remote), 'Days', 'Remote work remaining')}${c('g', pad(A0.leave), 'Days', 'Annual leave balance')}</div>`;
  if (CK() === 'tab' && S.persona !== 'exec') return `<section class="ck-c" aria-label="Attendance">${ckTab()}<div class="ck-b"><div class="ck-h"><h2 class="ap-t">Time Management</h2><small>${esc(D.today.greg)}</small></div>${figs}<button class="more" data-act="time">More ${CHEV2}</button></div></section>`;
  if (inTm) return `<section class="ap-sec ov-sec"><h2 class="ap-t">Time Management</h2><div class="ap-ov ck">${attBar()}${figs}<button class="more" data-act="time">More ${CHEV2}</button></div></section>`;
  return `<section class="ap-ov" aria-label="Attendance overview"><div class="ov-h"><h2 class="ap-t">Time Management</h2><small>${esc(D.today.greg)}</small></div>
    ${figs}<button class="more" data-act="time">More ${CHEV2}</button></section>`;
};

/* Worklist cards, as in the app */
const ST = { progress: 'o', done: 'g', rej: 'r', auto: 'm' };
const wlCard = ([x, k], on) => {
  const task = k === 'tasks', tl = x.tl || [], dn = tl.filter(s => s[1] === 'done').length;
  const p = tl.length ? Math.max(12, Math.round(dn / tl.length * 100)) : 50;
  const lab = task ? (x.todo ? 'Waiting for you' : 'Pending') : x.lab, cls = task ? 'o' : ST[x.st] || 'o';
  const when = task ? (x.todo ? x.hint : x.ago) : x.d, ref = task ? taskRef(x) : x.ref;
  return `<div class="c24${on ? ' on' : ''}" role="button" tabindex="0" aria-current="${on ? 'true' : 'false'}" data-act="wlopen" data-k="${k}" data-id="${x.id}"><div class="c-top"><span class="wt ${task ? '' : 'q'}">${task ? 'Task' : 'Request'}</span><span>${esc(when || '')}</span></div><h3>${esc(x.t)}</h3><div class="prog"><i style="width:${p}%"></i></div><div class="stg"><span class="${cls}">${CLOCK}${esc(lab)}</span><bdi>${esc(ref || '')}</bdi></div></div>`;
};
/* Worklist page: same list and detail, the list rows become the app's cards */
wlRow = function (x, k, sel) { return wlCard([x, k], sel === x.id); };

worklist = function () {
  const all = wlAll(), n = all.length;
  return `<section class="ap-sec wl"><h2 class="ap-t">Worklist</h2><div class="gp">${n ? `<div class="wl-grid">${wlPick(3).map(wlCard).join('')}</div>` : wlEmpty()}<button class="more" data-act="wlpage">More ${CHEV2}</button></div></section>`;
};

/* Events: one list, as in the app */

const e24 = e => {
  const hol = e.kind === 'hol', wd = (e.full || '').split(',')[0];
  return `<button class="e24" data-act="${hol ? 'holiday' : 'event'}" data-id="${e.id}"><span class="dt"><b>${pad(e.day)}</b><small>${hol ? MON[e.mon].slice(0, 3) : 'Dec'}</small></span><span class="n"><b>${esc(e.t)}</b><small>${hol ? 'Holiday' : esc(e.loc)}</small></span><span class="dr"><b>${hol ? esc(wd.slice(0, 3)) : esc(e.time)}</b><small>${hol ? 'Nationwide' : esc(e.wd)}</small></span></button>`;
};
eventsCard = function () {
  const list = [...D.events.slice(0, 3).map(e => ({ ...e, kind: 'co' })), ...D.holidays.slice(0, 2).map(h => ({ ...h, kind: 'hol' }))];
  return `<section class="ap-sec evsec" id="events"><h2 class="ap-t">Events</h2><div class="gp">${list.map(e24).join('')}<button class="more" data-act="calendar">More ${CHEV2}</button></div></section>`;
};

render = function () {
  const p = S.persona, pg = S.page;
  let h = hero();
  if (pg === 'ai') h += aiPage();
  else if (pg === 'time') h += timePage();
  else if (pg === 'worklist') h += wlPage();
  else if (pg === 'about') h += aboutPage();
  else {
    const wide = (p === 'manager' || p === 'exec') && isOn('team') ? teamCard() : (p === 'hr' || p === 'admin') && isOn('studio') ? studioCard() : '';
    h += `<div class="secs ap-home"><div class="wrap">${isOn('attendance') || p === 'exec' ? timeMgmt() : ''}<div class="ap-grid"><div class="col">${worklist()}</div><div class="col">${isOn('calendar') ? eventsCard() : ''}</div>${p === 'exec' ? `<div class="ap-wide">${timeCard()}</div>` : ''}${wide ? `<div class="ap-wide">${wide}</div>` : ''}</div></div></div>`;
  }
  $('#app').innerHTML = h;
  document.body.classList.toggle('ap-on', pg === 'home');
  document.body.classList.toggle('ck-tabmode', CK() === 'tab' && p !== 'exec');
  fitStories();
  updBadge(); navOn(pageNav()); renderDemo(); hdrSync(); topSync();
  document.title = `Jusur | ${pg === 'home' ? 'Home' : PAGE_T[pg]}`;
};

/* Notifications: the redesign we did for the app (no tabs, no status; tinted icon tiles, section bands, full-width rows, coral dot, coral "Mark all as read") */
const NK = n => n.k === 'task' ? ['t', 'clock'] : n.k === 'news' ? ['n', 'mega'] : n.k === 'offer' ? ['n', 'gift'] : n.st === 'rej' || n.st === 'auto' ? ['r', 'x'] : n.st === 'done' ? ['g', 'check'] : ['p', 'file'];
POP.notifs = () => {
  const V0 = ntVis(), V = V0.slice(0, S.ntShow), un = unread(), groups = [];
  V.forEach(n => { const g = groups.find(z => z[0] === n.g); g ? g[1].push(n) : groups.push([n.g, [n]]); });
  return `<div class="ph"><h3>Notifications</h3><button class="link" data-act="readall" ${un ? '' : 'disabled'}>Mark all as read</button></div>
    ${groups.length ? groups.map(([g, xs], gi) => `<div class="jn-g"><div class="jn-h"><span>${esc(g)}</span>${gi === groups.length - 1 && groups.length > 1 && /earlier/i.test(g) ? `<button data-act="nclear" data-id="${esc(g)}">Clear</button>` : ''}</div>${xs.map(n => { const [c, i] = NK(n); return `<article class="jn ${n.read ? 'read' : ''}" data-act="ngo" data-id="${n.id}" role="button" tabindex="0"><span class="jn-ic ${c}">${ic(i)}</span><span class="jn-tx"><span class="jn-l1"><b>${esc(n.t)}</b>${n.read ? '' : '<i class="jn-dot" aria-label="Unread"></i>'}</span><small>${esc(n.what)}</small></span><time>${esc(n.tm)}</time></article>`; }).join('')}</div>`).join('')
    : `<div class="empty"><b>You’re all caught up</b>New notifications will appear here.</div>`}
    ${V0.length > V.length ? `<button class="sx-more nt-more" data-act="ntmore">Show older notifications · ${V0.length - V.length}</button>` : ''}`;
};

/* stories fill the row: six cards across the page width, never smaller than in the app (phones scroll) */
function fitStories() {
  const st = $('.az-st'); if (!st) return;
  if (st.closest('.hz')) { st.style.setProperty('--stz', '1'); return stCw(); }
  const row = st.querySelector('.stories'), last = row && row.lastElementChild; if (!last) return;
  st.style.setProperty('--stz', '1');
  const natural = last.offsetLeft + last.offsetWidth - row.firstElementChild.offsetLeft;
  const pe = st.parentElement, cs = getComputedStyle(pe), w = pe.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  st.style.setProperty('--stz', String(Math.max(1, Math.floor(w / natural * 1000) / 1000)));
}
addEventListener('resize', fitStories);

/* Your 2026 Journey: the seven stories rebuilt with HR's feedback, played as in the app */
const RCF = ['Story-01-Opening', 'Story-09-Training', 'Story-10-Annual-leave', 'Story-13-Newborn', 'Story-14-Graduation', 'Story-16-Promotion', 'Story-18-Closing'];
const RCD = 7000, RCE = 'cubic-bezier(.16,1,.3,1)', RCIO = 'cubic-bezier(.7,0,.18,1)';
A.recap26 = async () => {
  if ($('#rc26')) return;
  let svgs;
  try { svgs = await Promise.all(RCF.map(n => fetch('rcfix/' + n + '.svg').then(r => { if (!r.ok) throw 0; return r.text(); }).then(t => t.replace(/<\?xml[^>]*\?>/, '')))); }
  catch (e) { return toast('The story could not load. Try again.'); }
  svgs = svgs.map((t, k) => t.replace(/id="([^"]+)"/g, (m, a) => `id="s${k}-${a}"`).replace(/url\(#([^)]+)\)/g, (m, a) => `url(#s${k}-${a})`).replace(/href="#([^"]+)"/g, (m, a) => `href="#s${k}-${a}"`));
  const wrap = document.createElement('div'); wrap.id = 'rc26'; wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-label', 'Your 2026 Journey');
  wrap.innerHTML = `<div class="rc-frame"></div><button class="rc-x" aria-label="Close">${ic('x')}</button>`;
  const x = wrap.querySelector('.rc-frame');
  x.innerHTML = svgs.map(t => `<div class="rcf" style="position:absolute;inset:0;visibility:hidden">${t.replace('<svg ', '<svg preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%;display:block;overflow:hidden" ')}</div>`).join('')
    + `<div class="rcb" style="position:absolute;left:3.7%;right:3.7%;top:2.15%;display:flex;gap:3px;z-index:3;pointer-events:none">${RCF.map(() => '<span style="flex:1;height:2.5px;background:currentColor;opacity:.35;position:relative;overflow:hidden"><i style="position:absolute;inset:0;background:currentColor;transform-origin:left;transform:scaleX(0);display:block;opacity:1"></i></span>').join('')}</div>`;
  document.body.append(wrap); document.body.style.overflow = 'hidden';
  const pg = [...x.querySelectorAll('.rcf')], bars = [...x.querySelectorAll('.rcb i')], bw = x.querySelector('.rcb');
  pg.forEach(p => { const c = p.querySelector('[id$="-Story chrome"]'); if (c) c.querySelectorAll(':scope > rect').forEach(r => r.style.display = 'none'); });
  wrap.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 });
  let i = -1, an = [], t0 = 0, el = 0, paused = false, raf = 0, timers = [];
  const tb = e => { try { return e.getBBox(); } catch (_) { return { x: 0, y: 0, width: 0, height: 0 }; } };
  const Am = (e, kf, delay, dur, ease = RCE) => { e.style.transformBox = 'fill-box'; e.style.transformOrigin = '50% 50%'; const k = e.animate(kf, { delay, duration: dur, easing: ease, fill: 'both' }); an.push(k); return k; };
  const count = (e, delay, dur) => { const n = parseInt(e.textContent, 10), s0 = e.textContent; if (!(n > 1)) return; e.textContent = '0'; timers.push({ at: delay, dur, f: p => e.textContent = p >= 1 ? s0 : String(Math.max(0, Math.round(n * (1 - Math.pow(1 - p, 3))))) }); };
  const build = p => { an.forEach(k => k.cancel()); an = []; timers = []; const svg = p.querySelector('svg'), g = svg.querySelector('g[clip-path]'); const items = [];
    [...g.children].forEach(c => { const id = (c.id || '').replace(/^s\d+-/, ''); if (id === 'Background' || id === 'Story chrome' || (c.tagName === 'rect' && /url/.test(c.getAttribute('fill') || ''))) return;
      if (c.tagName === 'g' && !/logo|Buttons/.test(id)) [...c.children].forEach(k => items.push(k)); else items.push(c); });
    items.sort((a, b) => tb(a).y - tb(b).y); let d = 250;
    items.forEach(e => { const tag = e.tagName, fs = parseFloat(e.getAttribute('font-size') || 0), id = (e.id || '').replace(/^s\d+-/, '');
      if (tag === 'svg') { Am(e, [{ clipPath: 'inset(100% 0 0 0)', transform: 'translateY(24px)' }, { clipPath: 'inset(0 0 0 0)', transform: 'none' }], d, 1400, RCIO); d += 200; return; }
      if (id === 'Square') { Am(e, [{ transform: 'scale(0) rotate(-90deg)' }, { transform: 'none' }], d + 500, 900, RCIO); return; }
      if (id === 'Frame') { Am(e, [{ transform: 'scaleY(0)', transformOrigin: '50% 100%' }, { transform: 'none' }], d, 900, RCIO); d += 150; return; }
      if (tag === 'text' && fs >= 200) { const ghost = e.getAttribute('fill') === 'none'; Am(e, [{ opacity: 0, transform: `translateY(${ghost ? 120 : 60}px)` }, { opacity: 1, transform: 'none' }], d, ghost ? 1700 : 1300); if (!ghost && e.textContent.length <= 2 && !/^(20|26|27)$/.test(e.textContent)) count(e, d, 1300); d += 160; return; }
      if (e.getAttribute('transform')) { const k = e.animate([{ opacity: 0 }, { opacity: 1 }], { delay: d, duration: 900, easing: RCE, fill: 'both' }); an.push(k); d += 110; return; }
      Am(e, [{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], d, 900); d += 110; });
  };
  const ink = p => { const bg = p.querySelector('[id$="-Background"]'); const f = (bg && bg.getAttribute('fill') || '').toLowerCase(); return f === '#ffffff' ? '#4F008C' : '#FFFFFF'; };
  const show = k => { if (k < 0) k = 0; if (k >= pg.length) { close(); return; } const old = pg[i]; i = k; const p = pg[i]; p.style.visibility = 'visible'; p.style.zIndex = 2; build(p);
    p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' });
    if (old && old !== p) { old.style.zIndex = 1; old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: 'forwards' }).onfinish = () => { if (pg[i] !== old) { old.style.visibility = 'hidden'; old.getAnimations().forEach(a => a.cancel()); } }; }
    bw.style.color = ink(p); bars.forEach((b, j) => b.style.transform = `scaleX(${j < i ? 1 : 0})`); el = 0; t0 = performance.now(); if (paused) an.forEach(a => a.pause()); };
  const loop = now => { raf = requestAnimationFrame(loop); if (paused) { t0 = now - el; return; } el = now - t0; bars[i].style.transform = `scaleX(${Math.min(1, el / RCD)})`; timers.forEach(q => { const pr = (el - q.at) / q.dur; if (pr >= 0) q.f(Math.min(1, pr)); }); if (el >= RCD && i < pg.length - 1) show(i + 1); };
  const pause = v => { paused = v; an.forEach(a => v ? a.pause() : a.play()); };
  const close = () => { cancelAnimationFrame(raf); document.removeEventListener('keydown', key, true); S.rc26 = 1; x.animate([{ transform: 'none' }, { transform: 'translateX(106%)' }], { duration: 300, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' }); wrap.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).onfinish = () => { wrap.remove(); document.body.style.overflow = ''; if (S.page === 'home') render(); }; };
  const key = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } else if (e.key === 'ArrowRight') show(i + 1); else if (e.key === 'ArrowLeft') show(i - 1); else if (e.key === ' ') { e.preventDefault(); pause(!paused); } };
  document.addEventListener('keydown', key, true);
  wrap.querySelector('.rc-x').onclick = close;
  wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
  let pd = null;
  x.addEventListener('pointerdown', e => { pd = { x: e.clientX, y: e.clientY, h: setTimeout(() => { if (pd) { pd.held = true; pause(true); } }, 200) }; });
  x.addEventListener('pointerup', e => { if (!pd) return; const q = pd; pd = null; clearTimeout(q.h); const dx = e.clientX - q.x, r = x.getBoundingClientRect();
    if (q.held) { pause(false); return; } if (Math.abs(dx) > 44) { dx < 0 ? show(i + 1) : show(i - 1); return; }
    const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
    if (fy < .09 && fx > .9) { close(); return; } if (fy < .09 && fx > .82) { pause(!paused); return; }
    if (i === pg.length - 1 && fy > .77 && fy < .84) { if (fx < .5) show(0); else close(); return; }
    fx < .34 ? show(i - 1) : show(i + 1); });
  show(0); raf = requestAnimationFrame(loop);
};

/* 2. Check-in: the app's scatter. Fine lines and small squares leave the end of the bar; coral in, green out */
function scatterWeb(bar, out){
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  let box = document.getElementById('burst'); if (!box) { box = document.createElement('div'); box.id = 'burst'; document.body.append(box); }
  const tones = out ? ['#00c48c','#00c48c','#00c48c','#3fdcae','#a3efd6'] : ['#ff375e','#ff375e','#ff375e','#ff6b87','#ffa3b4'];
  const r = bar.getBoundingClientRect(), x0 = r.right, y0 = r.top, h = r.height, rnd = (a,b) => a + Math.random()*(b-a);
  for (let i = 0; i < 54; i++) {
    const e = document.createElement('i'), line = i%2, w = line ? 2 : [2,3,4,5][(i>>1)%4], l = line ? [7,10,13,16][(i>>1)%4] : w, back = i%4 ? rnd(10,250) : rnd(-14,30), up = rnd(30,170), fall = rnd(90,300), spin = rnd(-1,1)*220;
    e.style.cssText = `left:${x0 - rnd(0,14) - w/2}px;top:${y0 + rnd(0,h) - l/2}px;width:${w}px;height:${l}px;background:${tones[i%5]}`; box.append(e);
    e.animate([{transform:'translate(0,0) rotate(0) scale(.4)',opacity:1,easing:'cubic-bezier(.1,.7,.4,1)'},{transform:`translate(${-back*.7}px,${-up}px) rotate(${spin*.5}deg) scale(1)`,opacity:1,offset:.38,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:`translate(${-back}px,${fall-up}px) rotate(${spin}deg) scale(.7)`,opacity:0}],{duration:rnd(900,1500),delay:rnd(0,90),fill:'both'}).onfinish = () => e.remove();
  }
}
const _punch = A.punch;
A.punch = () => { const b = $('#fpb'), out = S.att.st === 'in'; if (b && S.att.st !== 'done') { b.classList.add('full'); scatterWeb(b, out); } _punch(); };



history.scrollRestoration = "manual";
render();
setTimeout(() => $('#splash').classList.add('out'), 700);
})();
