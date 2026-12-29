/* 6 · Original (user, 29 Dec 2026, 00:33): the shape of the current jusur web. A tall purple header with one large search in the middle, in the order
   of today's header: menu and logo, search, bookmarks, notifications, and the photo in place of settings (user, 01:26). The side menu starts under it */
const oSearch = () => `<div class="find ofd" role="search"><label for="q"><input id="q" type="text" aria-label="${t('Search for employee','ابحث عن موظف')}" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="found" placeholder="${t('Search for employee','ابحث عن موظف')}"></label><button data-a="ofind" aria-label="${t('Search','بحث')}">${ic('search')}</button><div id="found" class="pop found" hidden></div></div>`;
/* Original V1.2 (user, 29 Dec 2026, 02:06): the latest home. The side menu is a white card with the logo at its top; the header is a white card
   over the page with the photo and the greeting, a search on a line, bookmarks and notifications; a footer card closes the page */
const oHead = () => `<header class="box oh7"><button class="ome7" data-a="pop:me" aria-haspopup="dialog" aria-label="${t('Your profile and settings','ملفك وإعداداتك')}"><img src="img/employee.jpg" alt=""></button><div class="ohg"><span>${greetText()}</span><b>${t('Faisal','فيصل')}</b></div>
 ${oSearch()}
 <div class="tools">${savedBtn().replace(' gl bx','')}${bellHtml()}</div></header>`;
const oSide = () => { const mini = !S.side&&innerWidth>900, o = !!S.oAdm&&!mini;
 return `<i class="os-sh" data-a="oside"></i><aside class="os box" id="os"><div class="osl"><button class="rnd" data-a="oside" aria-expanded="${innerWidth>900?S.side:!!S.oNav}" aria-controls="os" aria-label="${t('Side menu','القائمة الجانبية')}">${ic('menu')}</button>${logo()}</div><nav class="nav" aria-label="${t('Main','التنقل')}">${navHtml(true)}<hr><button data-a="${mini?'pop:admin':'oadm'}" ${mini?'aria-haspopup="dialog"':`aria-expanded="${o}"`} aria-label="${t('Admin','الإدارة')}">${ic('lAdmin')}<span>${t('Admin','الإدارة')}</span>${ln(L.down)}</button>
 ${o?`<div class="osa">${ADMIN.map((x,i)=>`<button data-a="admin:${i}">${ic(ADM[x[0]])}<span>${T(x[1]).replace('|',' ')}</span></button>`).join('')}</div>`:''}</nav></aside>`; };
const SOC = {fb:'<path d="M12 2a10 10 0 0 0-1.560 19.880V14.890H7.900V12h2.540V9.800c0-2.500 1.490-3.890 3.780-3.890 1.090 0 2.240.2 2.240.2v2.460h-1.260c-1.240 0-1.630.770-1.630 1.560V12h2.780l-.440 2.890h-2.340v6.990A10 10 0 0 0 12 2z"/>',
 ig:'<path fill="none" stroke="currentColor" stroke-width="2" d="M7.500 3h9A4.500 4.500 0 0 1 21 7.500v9a4.500 4.500 0 0 1-4.500 4.500h-9A4.500 4.500 0 0 1 3 16.500v-9A4.500 4.500 0 0 1 7.500 3z"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.300" cy="6.700" r="1.200"/>',
 li:'<path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm2.300 6.800V18h2.600V9.800zm1.300-4a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zM10.700 9.800V18h2.600v-4.300c0-1.100.2-2.200 1.600-2.200s1.400 1.300 1.400 2.300V18h2.600v-4.800c0-2.300-.5-4-3.200-4-1.300 0-2.100.7-2.500 1.400V9.800z"/>',
 x:'<path d="M17.700 3h3.100l-6.800 7.800 8 10.200h-6.300l-4.900-6.400L5.200 21H2.100l7.300-8.300L1.800 3h6.400l4.400 5.900zm-1.100 16.200h1.700L7.300 4.700H5.500z"/>',
 sc:'<path fill="none" stroke="currentColor" stroke-width="1.800" stroke-linejoin="round" d="M12 3c3 0 5 2.300 5 5.300v2.200l1.800-.6c.6 0 .9.700.4 1.100-.9.600-2.300 1-2.300 1.600 0 .9 1.800 3.100 4 3.500-.2.800-1.700 1.100-2.700 1.200l-.4 1.300-2-.2c-1.300.1-2.200 1.700-3.800 1.700s-2.500-1.600-3.800-1.700l-2 .2-.4-1.300c-1-.1-2.500-.4-2.700-1.200 2.200-.4 4-2.600 4-3.500 0-.6-1.400-1-2.300-1.600-.5-.4-.2-1.100.4-1.100l1.800.6V8.300C7 5.300 9 3 12 3z"/>'};
const oFootBar = () => `<footer class="box of7"><nav aria-label="${t('Legal','الروابط القانونية')}"><button data-a="later">${t('Copyright','حقوق النشر')}</button><button data-a="later">${t('Privacy policy','سياسة الخصوصية')}</button></nav><div class="soc">${[['fb','Facebook'],['ig','Instagram'],['li','LinkedIn'],['x','X'],['sc','Snapchat']].map(x=>`<a href="#" data-a="later" aria-label="${x[1]}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${SOC[x[0]]}</svg></a>`).join('')}</div></footer>`;
const oShell = main => `<div class="o6 o7 ${S.side?'':'mini6'} ${S.oNav?'nv':''}"><div class="ob">${oSide()}<div class="o7c">${oHead()}<main class="om">${main}</main>${oFootBar()}</div></div></div>`;
/* the greeting stands at the left of the stories, over the word Highlights in place of the name (user, 29 Dec 2026, 00:52) */
/* the five holidays of the app's Events, each card holds one of its rows (user, 29 Dec 2026, 00:58 and 01:19) */
const oCard = e => evRow(e).replace('class="ev"','class="box oec ev"');
const oEvents = () => `<section id="ev" class="oev7"><h2 class="oh2">${t('Events','الفعاليات')}</h2><div class="oeg">${HOLS.map(oCard).join('')}<button class="box oec ev all" data-a="calYear"><span class="dt">${ic('lCal')}</span><span class="n"><b>${t('Open calendar','فتح التقويم')}</b><small>${HOLS.length} ${t('events','فعاليات')}</small></span>${chev()}</button></div></section>`;
/* the worklist as rows, as in the picture: the icon, the tag over the title, the number, the state at the end */
const WLI = {t:'<path d="M9 5.500h14l4 4v19H9z"/><path d="M13 13h6M13 17h10M13 21h10M13 25h5"/><path class="k" d="m21 10.500 1.500 1.500 3-3"/>',
 q:'<path d="M7 9.500h13.500V28H7z"/><path d="M10.500 15h5M10.500 19h4M10.500 23h7"/><path class="k" d="M17.500 21l1-4 9-9 3 3-9 9z"/>'};
const oWl = () => { const l = [...open_('tasks'),...open_('reqs')].slice(0,4); return `<section class="box owl7" id="wl"><h2 class="oh2">${TITLES.wl()}</h2>${S.wl==='err'?`<div class="wrl n">${errW()}</div>`:l.length?`<div class="owr">${l.map(c=>{ const q = kindOf(c)==='reqs'; return `<button class="ow" data-a="item:${c.id}" ${c.wait?'disabled':''}><svg class="owi ${q?'q':''}" viewBox="0 0 36 36" aria-hidden="true">${WLI[q?'q':'t']}</svg><span class="owt">${tag(c)}<b>${esc(T(c.n))}</b><bdi>${c.id}</bdi></span>${stHtml(c)}</button>`; }).join('')}</div>`:`<div class="wrl n">${emptyW()}</div>`}${oFoot('panel:list',t('More','المزيد'))}</section>`; };
/* an icon at the left of each line, after the cup in the user's picture: square purple strokes with a coral detail (29 Dec 2026, 00:55) */
const OI = {c:'<path d="M8 12.500h32V40H8zM8 20h32M16 8v8M32 8v8"/><path class="k" d="M19.500 25.500l9 9M28.500 25.500l-9 9"/>',
 y:'<path d="M5.500 23.500L24 8l18.500 15.500M11.500 20v20h25V20"/><path class="k" d="M18.500 25h11v7.500h-11zM15.500 36h17"/>',
 g:'<path d="M7 25a17 17 0 0 1 34 0zM24 25v15M7 41h34M24 8V4.500"/><path class="k" d="M17 25c0-8 3-14 7-17c4 3 7 9 7 17"/>'};
const oTm = () => TM.map(s=>`<div class="oti"><svg viewBox="0 0 48 48" aria-hidden="true">${OI[s[0]]}</svg><div class="tmc ${s[0]}"><p><b>${two(s[1])}</b> <em>${dayW(s[1])}</em></p><span>${T(s[2])}</span></div></div>`).join('');
/* More stands at the foot of both cards, as in Events on Pulse (user, 29 Dec 2026, 00:57) */
const oFoot = (act,x) => `<button class="secf" data-a="${act}">${x}${chev()}</button>`;
OPTS[6] = () => oShell(`<section class="ohs7" aria-label="${TITLES.hl()}"><h2 class="oh2">${TITLES.hl()}</h2>${accHtml()}</section>
 <div class="og7">${oWl()}<section class="box otm" id="tm"><h2 class="oh2">${TITLES.tm()}</h2>${hold()}${failMsg()}<div class="tmv">${oTm()}</div>${oFoot('panel:time',t('More','المزيد'))}</section></div>${oEvents()}`);

/* the event cards move a full view at a time; one dot for each view */
let oX = 0;
function oSync(e){ const b = $('#oes'); if(!b) return; if(e==='new') b.scrollLeft = oX; oX = b.scrollLeft; const x = Math.abs(oX), end = x+b.clientWidth>=b.scrollWidth-4, n = Math.max(1,Math.ceil((b.scrollWidth-8)/b.clientWidth)), i = end?n-1:Math.min(n-1,Math.round(x/b.clientWidth));
 $('#oed').innerHTML = n>1?Array.from({length:n},(_,j)=>`<i class="${j===i?'on':''}"></i>`).join(''):''; $('[data-a="oev:-1"]').disabled = x<4; $('[data-a="oev:1"]').disabled = end; }
document.addEventListener('scroll',e=>{ if(e.target.id==='oes') oSync(); },true); addEventListener('resize',()=>oSync());
