/* 6 · Original (user, 29 Dec 2026, 00:33): the shape of the current jusur web. A tall purple header with one large search in the middle, in the order
   of today's header: menu and logo, search, bookmarks, notifications, and the photo in place of settings (user, 01:26). The side menu starts under it */
const oSearch = () => `<div class="find ofd" role="search"><label for="q"><input id="q" type="text" aria-label="${t('Search for employee','ابحث عن موظف')}" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="found" placeholder="${t('Search for employee','ابحث عن موظف')}"></label><button data-a="ofind" aria-label="${t('Search','بحث')}">${ic('search')}</button><div id="found" class="pop found" hidden></div></div>`;
const oHead = () => `<header class="oh"><div class="ohl"><button class="rnd" data-a="oside" aria-expanded="${innerWidth>900?S.side:!!S.oNav}" aria-controls="os" aria-label="${t('Side menu','القائمة الجانبية')}">${ic('menu')}</button>${logo()}</div>
 ${oSearch()}
 <div class="tools">${savedBtn().replace(' gl bx','')}${bellHtml()}<button class="rnd ome" data-a="pop:me" aria-haspopup="dialog" aria-label="${t('Your profile and settings','ملفك وإعداداتك')}"><img src="img/employee.jpg" alt=""></button></div></header>`;
const oSide = () => { const mini = !S.side&&innerWidth>900, o = !!S.oAdm&&!mini;
 return `<i class="os-sh" data-a="oside"></i><aside class="os" id="os"><nav class="nav" aria-label="${t('Main','التنقل')}">${navHtml(true)}<hr><button data-a="${mini?'pop:admin':'oadm'}" ${mini?'aria-haspopup="dialog"':`aria-expanded="${o}"`} aria-label="${t('Admin','الإدارة')}">${ic('lAdmin')}<span>${t('Admin','الإدارة')}</span>${ln(L.down)}</button>
 ${o?`<div class="osa">${ADMIN.map((x,i)=>`<button data-a="admin:${i}">${ic(ADM[x[0]])}<span>${T(x[1]).replace('|',' ')}</span></button>`).join('')}</div>`:''}</nav></aside>`; };
const oShell = main => `<div class="o6 ${S.side?'':'mini6'} ${S.oNav?'nv':''}">${oHead()}<div class="ob">${oSide()}<main class="om">${main}</main></div></div>`;
/* the greeting stands at the left of the stories, over the word Highlights in place of the name (user, 29 Dec 2026, 00:52) */
/* the five holidays of the app's Events, each card holds one of its rows (user, 29 Dec 2026, 00:58 and 01:19) */
const oCard = e => evRow(e).replace('class="ev"','class="box oec ev"');
const oEvents = () => `<section id="ev" class="oev"><div class="hd"><h2>${t('Upcoming events','الفعاليات القادمة')}</h2><div class="tools"><button class="rnd pv" data-a="oev:-1" aria-label="${t('Previous events','الفعاليات السابقة')}">${chev()}</button><button class="rnd" data-a="oev:1" aria-label="${t('Next events','الفعاليات التالية')}">${chev()}</button>${more('calYear',t('Calendar','التقويم'))}</div></div>
 <div class="oes" id="oes">${HOLS.map(oCard).join('')}<button class="box oec ev all" data-a="calYear"><span class="dt">${ic('lCal')}</span><span class="n"><b>${t('Open calendar','فتح التقويم')}</b><small>${HOLS.length} ${t('events','فعاليات')}</small></span>${chev()}</button></div><div class="oed" id="oed" aria-hidden="true"></div></section>`;
/* an icon at the left of each line, after the cup in the user's picture: square purple strokes with a coral detail (29 Dec 2026, 00:55) */
const OI = {c:'<path d="M8 12.500h32V40H8zM8 20h32M16 8v8M32 8v8"/><path class="k" d="M19.500 25.500l9 9M28.500 25.500l-9 9"/>',
 y:'<path d="M5.500 23.500L24 8l18.500 15.500M11.500 20v20h25V20"/><path class="k" d="M18.500 25h11v7.500h-11zM15.500 36h17"/>',
 g:'<path d="M7 25a17 17 0 0 1 34 0zM24 25v15M7 41h34M24 8V4.500"/><path class="k" d="M17 25c0-8 3-14 7-17c4 3 7 9 7 17"/>'};
const oTm = () => TM.map(s=>`<div class="oti"><svg viewBox="0 0 48 48" aria-hidden="true">${OI[s[0]]}</svg><div class="tmc ${s[0]}"><p><b>${two(s[1])}</b> <em>${dayW(s[1])}</em></p><span>${T(s[2])}</span></div></div>`).join('');
/* More stands at the foot of both cards, as in Events on Pulse (user, 29 Dec 2026, 00:57) */
const oFoot = (act,x) => `<button class="secf" data-a="${act}">${x}${chev()}</button>`;
OPTS[6] = () => oShell(`<section class="o1s ohs" aria-label="${TITLES.hl()}"><div class="oht">${greet()}<h2>${TITLES.hl()}</h2></div>${accHtml()}</section>
 <div class="og">${wlSplit(oFoot('panel:list',`${t('See all','عرض الكل')} ${wlTotal()}`))}<section class="box otm" id="tm">${title(TITLES.tm())}${hold()}${failMsg()}<div class="tmv">${oTm()}</div>${oFoot('panel:time',t('More','المزيد'))}</section></div>${oEvents()}`);

/* the event cards move a full view at a time; one dot for each view */
let oX = 0;
function oSync(e){ const b = $('#oes'); if(!b) return; if(e==='new') b.scrollLeft = oX; oX = b.scrollLeft; const x = Math.abs(oX), end = x+b.clientWidth>=b.scrollWidth-4, n = Math.max(1,Math.ceil((b.scrollWidth-8)/b.clientWidth)), i = end?n-1:Math.min(n-1,Math.round(x/b.clientWidth));
 $('#oed').innerHTML = n>1?Array.from({length:n},(_,j)=>`<i class="${j===i?'on':''}"></i>`).join(''):''; $('[data-a="oev:-1"]').disabled = x<4; $('[data-a="oev:1"]').disabled = end; }
document.addEventListener('scroll',e=>{ if(e.target.id==='oes') oSync(); },true); addEventListener('resize',()=>oSync());
