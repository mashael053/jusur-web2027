/* Behaviour shared by the four options */
const NAMES = {1:['Pulse','نبض'],2:['Focus','تركيز'],3:['Journey','رحلة'],4:['Brief','موجز'],5:['Glance','لمحة'],6:['Original','أوريجينال'],7:['Current','الحالي']};
/* only Current is open (user, 29 Dec 2026, 16:04). The other six stay in the code: add their numbers here to open them again, and the option bar and the versions come back.
   The first number is what the plain link opens */
const LIVE = [7], pickOpt = v => LIVE.includes(+v)?+v:LIVE[0];
/* earlier versions are kept whole in their own folder */
const VER = '1.1', VERS = [['1.0','V1.0 27 Dec','v10/'],['1.1','V1.1 28 Dec','./']];
const THEMES = [['light',['Light','فاتح']],['purple',['Purple','بنفسجي']],['black',['Black','أسود']]];
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const P = new URLSearchParams(location.search); const pageOf = q => /^(ai|cal|my|ch|about)$/.test(q.get('page'))?q.get('page'):null; S.page = pageOf(P);
try{ const o = JSON.parse(localStorage.getItem('jusur-web')||'{}'); delete o.opt; Object.assign(S,o); }catch{} 
S.opt = pickOpt(P.get('opt')); if(P.has('opt')&&S.opt!==+P.get('opt')){ const u = new URL(location.href); u.searchParams.delete('opt'); history.replaceState(null,'',u); } if(S.page==='my'||S.page==='ch'||S.page==='about') S.opt = 7; S.mv = P.get('mv')==='2'?2:1; /* the two pages live in Current */ if(/^(ar|en)$/.test(P.get('lang'))) S.lang = P.get('lang'); if(THEMES.some(x=>x[0]===P.get('theme'))) S.theme = P.get('theme'); if(P.has('clean')) S.clean = true;
const keep = () => { try{ localStorage.setItem('jusur-web', JSON.stringify({lang:S.lang,theme:S.theme,side:S.side,dv:S.dv})); }catch{} };
let over = null, back = null; /* what is open on top, and where focus returns */

function draw(){
 EVENTS = S.opt===7?EV7:EV24; HOLS = EVENTS.filter(e=>e.hol);
 const h = document.documentElement, y = scrollY, f = document.activeElement, fa = f?.dataset?.a, fid = f?.id;
 h.lang = S.lang; h.dir = ar()?'rtl':'ltr'; h.dataset.theme = S.theme; h.dataset.opt = S.opt; h.classList.toggle('clean',!!S.clean);
 document.title = 'jusur Web Prototype';
 h.classList.toggle('aip-on',S.page==='ai'); $('#app').innerHTML = S.page==='ai' ? aiPage() : S.page==='cal' ? calPage() : (S.page==='my'||S.page==='ch'||S.page==='about')&&typeof mjShell!=='undefined' ? mjShell() : OPTS[S.opt](); fab(); demo(); $$('#app .gl').forEach(e=>glass(e)); onScroll(); oSync('new'); scrollTo(0,y);
 if(f&&!f.isConnected&&!over){ const n = (fid&&document.getElementById(fid)) || (fa&&$(`[data-a="${fa}"]`)); n?.focus({preventScroll:true}); }
 const lg = $('#log'); if(lg) lg.scrollTop = lg.scrollHeight;
}
/* Pulse: Musaed floats as Liquid Glass. It lives outside #app, so a redraw of the page never touches the glass */
let fabH = '';
function fab(){ const e = $('#fab'), on = (S.opt===1||S.opt===6)&&S.page!=='ai'; if(!on) S.ai = false;
 if(!on){ e.innerHTML = fabH = ''; return; }
 let b = $('#fabB'); if(!b){ e.innerHTML = '<button class="lq fb" id="fabB" data-a="ai" aria-haspopup="dialog"></button>'; b = $('#fabB'); glass(b); fabH = ''; }
 const o = !!S.ai, h = o+S.lang+!!S.aiNew+D.chat.length+JSON.stringify(D.chat); if(h===fabH) return; fabH = h;
 b.setAttribute('aria-expanded',o); b.setAttribute('aria-label',o?t('Close Musaed AI','إغلاق مساعد'):t('Ask Musaed AI','اسأل مساعد'));
 b.innerHTML = o ? ic('close') : `<img src="img/ai-cut.png" alt="">${S.aiNew===false?'':'<u></u>'}<span class="ftip" aria-hidden="true">${t('Ask Musaed AI','اسأل مساعد')}</span>`;
 let p = $('#fabP'); if(!o){ p?.remove(); return; }
 if(!p){ p = document.createElement('section'); p.id = 'fabP'; p.className = 'lq fp'; p.setAttribute('role','dialog'); e.prepend(p); glass(p); }
 p.setAttribute('aria-label',t('Musaed AI','مساعد'));
 p.innerHTML = `<header><img src="img/ai-cut.png" alt=""><div><b>${t('Musaed AI','مساعد')}</b><small>${t('Your assistant in jusur','مساعدك في جسور')}</small></div><button class="rnd" data-a="aiFull" aria-label="${t('Open full screen','افتح بملء الشاشة')}" title="${t('Full screen','ملء الشاشة')}">${ln(MI.full)}</button></header>${D.chat.length?`<div class="log" aria-live="polite">${D.chat.map(m=>`<p class="${m[0]}">${esc(msg(m[1]))}</p>${m[2]?`<button class="btn line sm" data-a="${m[2][1]}">${T(m[2][0])}</button>`:''}`).join('')}</div>`:`<h2>${t("What's happening today?",'كيف أساعدك اليوم؟')}</h2><div class="fq">${QS.map((q,i)=>`<button data-a="q:${i}">${T(q)}${chev()}</button>`).join('')}</div>`}${askForm()}`;
 const l = $('.log',p); if(l) l.scrollTop = 1e6; }
/* the demo bar floats; its centre is kept as a share of the window, so it stays in view at any size */
function dmPlace(){ const e = $('#dm'); if(!e||S.clean) return; const W = document.documentElement.clientWidth, H = innerHeight, far = S.opt===2||S.opt===4||S.opt===5||S.opt===7||S.page==='ai'||W<=760, k = $('.dmb',e), m = $('#dmp');
 const p = S.dv||{x:far!==ar()?1:0,y:S.opt===6&&W>900&&S.page!=='ai'?.75:S.opt===1&&W>760||S.page==='ai'?(VER==='1.0'?.56:.5):.42}, w = k.offsetWidth/2+5, h = k.offsetHeight/2+10, y = Math.max(h,Math.min(H-h,p.y*H)), x = Math.max(w,Math.min(W-w,p.x*W)); e.style.left = x+'px'; e.style.top = y+'px';
 /* the panel opens beside the bar, towards the middle of the page */
 const l = x>W/2; e.classList.toggle('lft',l); m.style.maxWidth = (l?x:W-x)-w-14+'px'; m.style.maxHeight = H-24+'px'; if(S.dmo) m.style.top = Math.max(12,Math.min(H-12-m.offsetHeight,y-m.offsetHeight/2))-y+'px'; }
function demo(){
 const b = (a,on,x,l='') => `<button data-a="${a}" aria-pressed="${on}" ${l?`aria-label="${l}"`:''}>${x}</button>`;
 const pick = (k,l) => l.map(x=>b(k+':'+x[0],S[k]===x[0],T(x[1]).replace('&','&amp;'))).join(''), y0 = $('#dmp')?.scrollTop;
 const grp = (n,h) => `<div class="dmg"><span>${n}</span><div role="group" aria-label="${n}">${h}</div></div>`;
 $('#demo').innerHTML = `<div class="dm ${S.dmo?'open':''}" id="dm"><div class="dmp" id="dmp" ${S.dmo?'':'hidden'}>${LIVE.length<2?'':grp(t('Version','النسخة'),VERS.map(v=>b('ver:'+v[0],v[0]===VER,v[1])).join(''))}${grp(t('Attendance','الحضور'),[['ready',['Not in','قبل الدخول']],['work',['Working','على رأس العمل']],['done',['Day complete','اكتمل اليوم']],['failed',['Failed','تعذّر']]].map(x=>b('att:'+x[0],S.att===x[0],T(x[1]))).join(''))}${grp(t('Time of day','وقت اليوم'),pick('tod',[['auto',['Riyadh time now','وقت الرياض الآن']],['am',['Morning','الصباح']],['pm',['Noon','الظهر']],['eve',['Sunset','الغروب']]]))}${(S.page==='my')?grp(t('Performance result','نتيجة الأداء'),pick('pfR',[['auto',['From the journey','حسب الرحلة']],['start',['Start of year','بداية السنة']],['mid',['Mid-year','منتصف السنة']],['end',['End of year','نهاية السنة']],['ready',['Not watched','قبل المشاهدة']],['open',['Grievance open','التظلم مفتوح']],['closed',['Grievance closed','التظلم مغلق']]])):''}${grp(t('Worklist','قائمة العمل'),pick('wl',[['both',['Tasks & requests','مهام وطلبات']],['tasks',['Tasks only','مهام فقط']],['reqs',['Requests only','طلبات فقط']],['empty',['Empty','فارغة']],['err',['Error','تعذّر التحميل']]]))}${grp(t('Notifications','الإشعارات'),pick('notif',[['none',['Empty','لا يوجد']],['few',['A few','قليلة']],['many',['Many','كثيرة']]]))}${grp(t('Theme','المظهر'),THEMES.map(x=>b('theme:'+x[0],S.theme===x[0],T(x[1]))).join(''))}${grp(t('Language','اللغة'),`<button data-a="lang" aria-pressed="${!ar()}">English</button><button data-a="lang" aria-pressed="${ar()}">العربية</button>`)}<div class="dme"><button data-a="reset">${t('Reset','إعادة ضبط')}</button><button data-a="clean">${t('Hide this bar','إخفاء الشريط')}</button></div></div>
 <div class="dmb"><button class="dmh" id="dmh" aria-label="${t('Move the bar: drag, or use the arrow keys','حرّك الشريط: اسحبه أو استخدم الأسهم')}" title="${t('Drag to move','اسحب للتحريك')}"><svg viewBox="0 0 10 16" aria-hidden="true"><path d="M2 2h2v2H2zM6 2h2v2H6zM2 7h2v2H2zM6 7h2v2H6zM2 12h2v2H2zM6 12h2v2H6z"/></svg></button><div role="group" aria-label="Option">${[1,2].map(k=>b('mv:'+k,S.mv==k,`<i>${k}</i><span>Option</span>`,`Option ${k}`)).join('')}</div>${LIVE.length<2?'':`<div role="group" aria-label="${t('Option','الخيار')}">${LIVE.map(k=>b('opt:'+k,S.opt==k,`<i>${k}</i><span>${T(NAMES[k])}</span>`,`${k} ${T(NAMES[k])}`)).join('')}</div>`}<button class="dms" data-a="dmo" aria-expanded="${!!S.dmo}" aria-controls="dmp" aria-label="${t('More controls','أدوات أكثر')}">${ln('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>')}</button></div></div><button class="dmx" data-a="clean">${t('Controls','أدوات العرض')}</button>`; dmPlace(); if(y0) $('#dmp').scrollTop = y0;
}
/* Pulse: the header floats. Over the white cards its text turns purple */
/* scrolled, the header is one small bar with the five pages; it stays as it is while search or a menu is open */
function onScroll(){ const c = document.documentElement.classList, m = $('.pls #tm'), n = $('.pls .top .nav'), on = !!m&&scrollY>24;
 if(on!==c.contains('scr')&&!(m&&(over?.[0]==='pop'||document.activeElement?.closest?.('.find')))){ const a = n?.getBoundingClientRect(); c.toggle('scr',on);
  if(n&&a.width&&!calm()){ const b = n.getBoundingClientRect(); n.animate([{transform:`translate(${(a.left+a.right-b.left-b.right)/2}px,${a.top-b.top}px)`},{transform:'none'}],{duration:380,easing:'cubic-bezier(.22,.8,.3,1)'}); } }
 c.toggle('osc',!!$('.o6')&&scrollY>24); c.toggle('hlt',!!m&&m.getBoundingClientRect().top<40); }
addEventListener('scroll',onScroll,{passive:true}); document.addEventListener('focusout',e=>{ if(e.target.closest?.('.find')) setTimeout(onScroll,150); });
let toastT; const toast = m => { const e = $('#toast'); e.textContent = m; e.className = 'on'; clearTimeout(toastT); toastT = setTimeout(()=>e.className='',3200); };

/* ---------- things that open on top ---------- */
const X = () => `<button class="rnd xx" data-a="close" aria-label="${t('Close','إغلاق')}">${ic('close')}</button>`;
let filt = 'all', ltab = 'tasks', chips = {};
const PANELS = {
 item(id){ const c = byId(id); return [T(c.n),`<div class="wdh">${tag(c)}<bdi>${c.id}</bdi></div>${stHtml(c)}<i class="pg"></i>${facts(c)}`,acts(c)]; },
 list(){ if(S.wl==='err'||S.wl==='load') return [TITLES.wl(),wlNote(3)]; const ks = ['tasks','reqs'].filter(k=>S.wl==='empty'||kindOn(k)); if(!ks.includes(ltab)) ltab = ks[0]; const l = D.work[ltab], a = l.filter(c=>!c.st||c.wait), f = l.filter(c=>c.st&&!c.wait), g = (n,x) => x.length?`<h3>${n}</h3>${x.map(card).join('')}`:'';
  if(S.wl==='empty') return [TITLES.wl(),`<p class="nil">${t('You have no tasks or requests.','ليس لديك مهام أو طلبات.')}</p><div class="stack">${g(t('Finished','منتهية'),[...D.work.tasks,...D.work.reqs].filter(c=>c.st&&!c.wait))}</div>`];
  return [TITLES.wl(),`<div class="tabs" role="tablist">${[['tasks',t('Tasks','المهام')],['reqs',t('Requests','الطلبات')]].filter(x=>ks.includes(x[0])).map(x=>`<button role="tab" aria-selected="${ltab===x[0]}" data-a="ltab:${x[0]}">${x[1]} <em>${D.work[x[0]].filter(c=>!c.st).length}</em></button>`).join('')}</div><div class="stack">${g(t('In progress','قيد المعالجة'),a)}${g(t('Finished','منتهية'),f)}</div>`]; },
 time(){ const out = S.att==='ready'||S.att==='failed', m = out?0:S.min; return [TITLES.tm(),`<div class="box tmh">${tmCells()}</div><h3>${t('Today','اليوم')}</h3><div class="g2">${[[t('Check-in','الدخول'),out?'–':hmd(inAt())],[t('Check-out','الخروج'),S.att==='done'?hmd(inAt()+S.min):'–'],[t('Remaining','المتبقي'),hm(Math.max(0,480-m))],[t('Weekly working hours','ساعات العمل الأسبوعية'),hm(weekMin())+' / 40']].map(x=>`<div><b dir="ltr">${x[1]}</b><span>${x[0]}</span></div>`).join('')}</div><h3>${t('Services','الخدمات')}</h3>${['adjust','remote','leave'].map(k=>row(k)).join('')}`]; },
 events(){ return [TITLES.ev(),`<div class="box evs">${HOLS.map(e=>`<button class="ev" data-a="event:${EVENTS.indexOf(e)}"><span class="dt"><b>${two(e.d)}</b><small>${evShort(e)}</small></span><span class="n"><b>${T(e.n)}</b><small>${evDate(e)}</small><small>${hijri(e)}</small></span><span class="of"><b>${two(e.off)}</b><small>${offs(e.off)}</small></span></button>`).join('')}</div>`]; },
 event(i){ const e = EVENTS[i]; return [T(e.n),`<dl class="facts"><div><dt>${t('Date','التاريخ')}</dt><dd>${evDate(e)}</dd></div><div><dt>${t('Hijri','الهجري')}</dt><dd>${hijri(e)}</dd></div><div><dt>${t('Time','الوقت')}</dt><dd>${daysOffT(e)}</dd></div><div><dt>${t('Location','المكان')}</dt><dd>${T(e.w)}</dd></div></dl>`,S.page==='cal'&&S.calV==='day'&&S.calM===e.m&&S.calD===e.d?'':`<button class="btn" data-a="viewCal:${i}">${t('View in calendar','عرض في التقويم')}</button>`]; },
 form(k){ const f = FORMS[k]; return [T(f.n),`<form id="form" data-f="form:${k}">${f.f.map((q,i)=>q[0]==='chips'?`<fieldset class="fld"><legend>${T(q[1])}</legend><div class="chips">${q[2].map((o,j)=>`<button type="button" aria-pressed="${(chips[i]||0)===j}" data-a="chip:${i}:${j}">${T(o)}</button>`).join('')}</div></fieldset>`:`<label class="fld"><span>${T(q[1])}</span>${q[0]==='area'?'<textarea rows="4"></textarea>':`<input type="${q[0]}" value="${q[2]?esc(T(q[2])):''}">`}</label>`).join('')}</form>`,`<button class="btn" type="submit" form="form">${t('Submit request','إرسال الطلب')}</button>`]; },
 ai(){ return [t('Musaed AI','مساعد'),`<div class="log" id="log" aria-live="polite">${chatLog()}</div>`,askForm(),'aip']; }
};
const row = k => `<button class="rw" data-a="form:${k}"><i>${icq(FORMS[k].i)}</i><span><b>${T(FORMS[k].n)}</b><small>${t('New request','طلب جديد')}</small></span>${chev()}</button>`;
const note = n => { if(n.k!=='task') return [n.k==='news'?['New weekly edition','العدد الأسبوعي الجديد']:n.n,n.d,n.p,n.c]; const c = D.work.tasks[0]; return [c.n,[0,1].map(i=>c.who[i]+' · '+c.d[i]),c.st==='rej'?['Rejected','مرفوض']:c.st?['Approved','معتمد']:n.p,c.st==='rej'?'r':c.st?'h':n.c]; };
const POPS = {
 notes(){ const l = S.notif==='none'?[]:D.notes.filter(n=>filt==='all'||n.k===filt); return `<div class="pph"><h2>${t('Notifications','الإشعارات')}</h2><button class="lk" data-a="readAll" ${unread()?'':'disabled'}>${t('Mark all as read','تعليم الكل كمقروء')}</button></div><div class="tabs" role="tablist">${[['all',t('All','الكل')],['task',t('Tasks','المهام')],['req',t('Requests','الطلبات')],['news',t('News','الأخبار')]].map(x=>`<button role="tab" aria-selected="${filt===x[0]}" data-a="filt:${x[0]}">${x[1]}</button>`).join('')}</div><div class="nts">${l.map(n=>{ const x = note(n); return `<button class="nt ${n.un?'un':''}" data-a="note:${D.notes.indexOf(n)}"><i>${ic(n.i)}</i><span><b>${T(x[0])}</b><small>${T(x[1])}</small></span><em class="pl ${x[3]}">${T(x[2])}</em></button>`; }).join('')||`<p class="nil">${t("You're all caught up.",'لا توجد إشعارات جديدة.')}</p>`}</div>`; },
 set(){ return POPS.me(); },
 me(){ return `<div class="mh"><img src="img/employee.jpg" alt=""><div><b>${S.opt===7?cName():t('Faisal Al-Harbi','فيصل الحربي')}</b><small>${t('Senior product specialist, Digital Channels','أخصائي منتجات أول، القنوات الرقمية')}</small></div></div><div class="ms">${[['globe',t('Language','اللغة'),t('English','العربية'),'lang'],['bell',t('Notifications','الإشعارات'),S.nOff?t('Off','متوقف'):t('Enabled','مفعّل'),'pref:nOff'],['face',t('Face ID','بصمة الوجه'),S.face?t('On','مفعّل'):t('Off','متوقف'),'pref:face'],['pin',t('Location','الموقع'),S.loc?t('On','مفعّل'):t('Off','متوقف'),'pref:loc'],[S.theme==='light'?'sun':'moon',t('Theme','المظهر'),T(THEMES.find(x=>x[0]===S.theme)[1]),'nextTheme'],['head',t('Team contact','تواصل مع الفريق'),'','later']].map(x=>`<button data-a="${x[3]}">${ln(L[x[0]])}<span>${x[1]}</span><small>${x[2]}</small></button>`).join('')}</div><button class="btn line full" data-a="logout">${t('Log out','تسجيل الخروج')}</button>`; },
 saved(){ const l = Object.keys(D.saved).filter(k=>D.saved[k]); return `<div class="pph"><h2>${t('Bookmarks','المحفوظات')}</h2></div>${l.length?`<div class="svl">${l.map(k=>{ const [i,j] = k.split('-').map(Number); return `<button class="rw" data-a="savedGo:${i}:${j}"><i>${ic('lSave')}</i><span><b>${headline(i,j)}</b><small>${sName(i)}</small></span>${chev()}</button>`; }).join('')}</div>`:`<div class="none"><i>${ic('lSave')}</i><b>${t('No bookmarks yet','لا توجد محفوظات بعد')}</b><p>${t('Open a story in Highlights and tap the bookmark to keep it here.','افتح قصة من المختارات واضغط علامة الحفظ لتجدها هنا.')}</p></div>`}`; },
 admin(){ return `<div class="pph"><h2>${t('Admin','الإدارة')}</h2></div>${ADMIN.map((x,i)=>`<button class="rw" data-a="admin:${i}"><i>${ic(ADM[x[0]])}</i><span><b>${T(x[1]).replace('|',' ')}</b></span>${chev()}</button>`).join('')}`; },
 quick(){ return `<div role="menu">${QUICK.map(k=>`<button role="menuitem" class="rw" data-a="form:${k}"><i>${icq(FORMS[k].i)}</i><span><b>${T(FORMS[k].n)}</b></span>${chev()}</button>`).join('')}</div>`; }
};
const DLG = {
 ask([st,id]){ const c = byId(id), no = st==='rej'; return `<h2 id="dt">${no?t('Reject this request?','رفض هذا الطلب؟'):t('Approve this request?','اعتماد هذا الطلب؟')}</h2><p>${no?t(`${T(c.who)} will be told, with your reason.`,`سيصل إشعار إلى ${T(c.who)} مع السبب.`):t(`${T(c.who)} will be told right away.`,`سيصل إشعار إلى ${T(c.who)} مباشرة.`)}</p><div class="rq"><b>${T(c.n)}</b><span>${T(c.who)}، ${T(c.d)}</span><bdi>${c.id}</bdi></div>${no?`<label class="fld"><span>${t('Reason','السبب')}</span><textarea id="why" rows="3" placeholder="${t('So they can fix it and resubmit','ليتمكن من التعديل وإعادة التقديم')}"></textarea></label>`:''}<div class="da"><button class="btn line" data-a="close">${t('Cancel','إلغاء')}</button><button class="btn ${no?'coral':''}" ${no?'id="rejGo" disabled':'autofocus'} data-a="go2:${st}:${id}">${no?t('Reject','رفض'):t('Approve','اعتماد')}</button></div>`.replace('،',ar()?'،':','); },
 early(){ const l = 480-S.min; return `<h2 id="dt">${t('Check out early?','تسجيل خروج مبكر؟')}</h2><p>${t(`You're ${Math.floor(l/60)}h ${two(l%60)}m short of today's 8 hours. Leaving before the shift ends may need a shortage exception.`,`متبقٍ ${Math.floor(l/60)} س ${l%60} د على إكمال 8 ساعات. قد تحتاج إلى طلب استثناء نقص ساعات.`)}</p><div class="da"><button class="btn line" data-a="out">${t('Check out now','تسجيل الخروج الآن')}</button><button class="btn" data-a="close" autofocus>${t('Keep working','متابعة العمل')}</button></div>`; }
};
function openOver(kind,...a){ if(!over) back = document.activeElement?.dataset?.a || document.activeElement?.id; over = [kind,...a]; drawOver(true); }
function drawOver(first){
 const o = $('#over'); if(!over){ o.innerHTML = ''; o.className = ''; $('#app').inert = false; onScroll(); return; }
 const [k,n,...a] = over, y = $('.pnb',o)?.scrollTop; $('#app').inert = k!=='pop'; o.className = k+(first?' in':'');
 if(k==='panel'){ const p = PANELS[n](...a); o.innerHTML = `<i class="sh" data-a="close"></i><section class="pn ${p[3]||''}" role="dialog" aria-modal="true" aria-label="${esc(p[0])}" tabindex="-1"><header><h2>${p[0]}</h2>${X()}</header><div class="pnb">${p[1]}</div>${p[2]?`<footer>${p[2]}</footer>`:''}</section>`; if(y) $('.pnb',o).scrollTop = y; }
 if(k==='dlg'){ o.innerHTML = `<i class="sh" data-a="close"></i><section class="dl" role="dialog" aria-modal="true" aria-labelledby="dt" tabindex="-1">${DLG[n](a)}</section>`; }
 if(k==='pop'){ const b = $(`[data-a="pop:${n}"]`)?.getBoundingClientRect(); o.innerHTML = `<i class="sh" data-a="close"></i><section class="pop p-${n}" role="dialog" tabindex="-1">${POPS[n]()}</section>`; if(b){ const e = $('.pop',o), w = e.offsetWidth; e.style.top = b.bottom+10+'px'; e.style.left = Math.max(12,Math.min(innerWidth-w-12, (b.left+b.right<innerWidth)?b.left:b.right-w))+'px'; e.style.maxHeight = innerHeight-b.bottom-24+'px'; if(b.top>innerHeight/2){ e.style.top = 'auto'; e.style.bottom = innerHeight-b.top+10+'px'; e.style.maxHeight = b.top-24+'px'; } } }
 if(first) ($('#why',o)||$('[autofocus]',o)||$('.log ~ footer input',o)||$('[tabindex="-1"]',o))?.focus({preventScroll:true});
 const lg = $('#log',o); if(lg) lg.scrollTop = 1e6;
}
function close(){ if(sv) return svClose(); over = null; drawOver(); const b = back; back = null; if(b) ($(`[data-a="${b}"]`)||document.getElementById(b))?.focus({preventScroll:true}); }

/* ---------- worklist ---------- */
function decide(id,st){ const c = byId(id); c.st = st; if(c.ask){ c.wait = true; c.rej = st==='rej'; } if(c===D.work.tasks[0]) D.notes[0].un = false; const wasSel = S.sel===id&&!c.ask;
 over = null; drawOver(); draw(); toast(st==='rej'?t(`${T(c.n)} rejected`,`تم رفض: ${T(c.n)}`):c.ask?t(`${T(c.n)} approved`,`تم اعتماد: ${T(c.n)}`):t(`${T(c.n)} done`,`تم إنجاز: ${T(c.n)}`));
 if(!c.wait) setTimeout(()=>{ c.gone = true; if(wasSel) S.sel = null; if(!sv) draw(); if(over?.[1]==='list') drawOver(); },1600); }
function addReq(n){ const id = 'AM - '+D.seq++; if(S.wl!=='both'&&S.wl!=='reqs') S.wl = 'both'; D.work.reqs.unshift({id,n,d:['8 Dec 2026','8 ديسمبر 2026'],by:['Faisal Al-Qahtani','فيصل القحطاني']}); return id; }
function ask(id,st){ const c = byId(id); if(!c||c.st) return; c.ask ? openOver('dlg','ask',st,id) : st==='ok' && decide(id,'done'); }

/* ---------- assistant: the app's own demo answers ---------- */
function reply(q){ const l = q.toLowerCase(), r = (en,a,x) => { listChat(q); D.chat.push(['me',q],['ai',t(en,a),x]); };
 if(/policy|سياسة/.test(l)) r('You get 25 annual leave days and have 13 left. The full policy text is not in this demo.','لديك 25 يوم إجازة سنوية، والمتبقي 13 يومًا. نص السياسة الكامل غير موجود في هذا النموذج.',[['Request leave','اطلب إجازة'],'form:leave']);
 else if(/remote|عن بُعد|عن بعد/.test(l)) r('You have 3 remote work days left. Choose the date and I will submit the request.','المتبقي لك 3 أيام عمل عن بُعد. اختر التاريخ وأقدّم الطلب.',[['Open the request','افتح الطلب'],'form:remote']);
 else if(/personal|معلوماتي/.test(l)) r('You are Faisal Al-Harbi, senior product specialist in Digital Channels.','أنت فيصل الحربي، أخصائي منتجات أول في القنوات الرقمية.');
 else if(/leave|إجاز/.test(l)) r('You have 13 leave days left out of 25. Three are booked for 3–5 January.','لديك 13 يوم إجازة من أصل 25، منها 3 أيام محجوزة 3–5 يناير.');
 else if(/check me|سجّل|سجل/.test(l)) r('For your security, only you can check in. Press and hold the check-in button on Home.','لأمانك، تسجيل الدخول بيدك فقط. اضغط مطولًا على زر تسجيل الدخول في الرئيسية.');
 else if(/certif|letter|شهادة|خطاب/.test(l)){ addReq(['Salary Certificate','شهادة راتب']); r('Done. I submitted a salary certificate request for you. Find it under Requests.','تم. أرسلت طلب شهادة راتب، وتجده في الطلبات.'); }
 else if(/room|قاعة/.test(l)) r('Room 4B is free today at 13:00 and 15:00. Use Quick actions to book it.','قاعة 4B متاحة اليوم 13:00 و15:00. احجزها من الإجراءات السريعة.');
 else r('This demo only answers questions about leave, check-in, letters and rooms.','هذا النموذج يجيب فقط عن الإجازات وتسجيل الدخول والخطابات والقاعات.');
 draw(); if(over) drawOver(); ($('.askc textarea')||$('.askf input'))?.focus({preventScroll:true}); }

/* ---------- press and hold ---------- */
let hT = 0;
function hStart(b){ if(hT) return; b.classList.add('hold'); hT = setTimeout(()=>{ hT = 0; b.classList.remove('hold'); b.classList.add('full'); scatter(b,isIn()); setTimeout(hEnd,calm()?120:560); },1150); }
function hStop(){ if(!hT) return; clearTimeout(hT); hT = 0; $('#hb')?.classList.remove('hold'); }
function hEnd(){ if(!isIn()){ S.inAt = nowMin(); S.min = 0; S.att = 'work'; draw(); toast(t('Checked in at ','تم تسجيل الدخول ')+hmd(S.inAt)); } else if(S.min<480){ draw(); openOver('dlg','early'); } else out(); }
function out(){ S.att = 'done'; over = null; drawOver(); draw(); toast(t('Checked out. See you tomorrow!','تم تسجيل الخروج. نراك غدًا!')); }
function scatter(b,end){ if(calm()) return; const r = b.getBoundingClientRect(), x = ar()?r.left:r.right, d = ar()?-1:1; for(let i=0;i<22;i++){ const e = document.createElement('i'), a = (Math.random()-.5)*2.4, v = 40+Math.random()*110, w = i%3?3+Math.random()*5:2; e.className = 'spk'; e.style.cssText = `left:${x}px;top:${r.top+r.height*Math.random()}px;width:${i%3?w:14}px;height:${w}px;background:${end?'#00c48c':'#ff375e'}`; document.body.append(e); e.animate([{transform:'none',opacity:1},{transform:`translate(${d*Math.cos(a)*v}px,${Math.sin(a)*v}px)`,opacity:0}],{duration:500+Math.random()*350,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish = () => e.remove(); } }
const stampIn = () => { S.inAt = S.att==='work'||S.att==='done' ? (S.tod==='am' ? START : (nowMin()-S.min+1440)%1440) : null; };
const setAtt = a => { S.att = a; S.min = {ready:0,work:224,done:501,failed:0}[a]; stampIn(); };

/* ---------- story viewer: arrows, space, Esc; neighbours stay in view on both sides ---------- */
const THUMB = '<svg class="th" viewBox="0 0 22 22" aria-hidden="true"><path d="M4.13 9.62h2.75v8.71H4.13zM6.88 9.62l3.2-6.14c.24-.33.57-.56.96-.66.38-.1.79-.07 1.16.08.36.16.66.45.84.8.19.35.24.76.16 1.15l-.82 3.39h4.58c.26 0 .53.05.77.16.24.11.46.27.63.47.18.2.31.44.38.7.07.25.09.52.05.78l-1.1 6.42c-.06.44-.29.83-.62 1.12-.34.29-.77.44-1.21.44H6.88z"/></svg>';
let sv = null; const SLIDE = 7000;
const order = i => (i+5)%5;
function svOpen(i,k=0){ if(!over) back = i<0?'recap':'story:'+i; over = ['story']; sv = {i:+i,k:+k,v:0,last:0}; $('#app').inert = true; svDraw(true); cancelAnimationFrame(sv.raf); const f = ts => { if(!sv) return; sv.raf = requestAnimationFrame(f); const d = sv.last?Math.min(64,ts-sv.last):0; sv.last = ts; if(sv.pause||sv.side||document.hidden) return; sv.v += d/SLIDE; const b = $('.svb i.now'); if(b) b.style.setProperty('--v',Math.min(1,sv.v)); if(sv.v>=1) svStep(1); }; sv.raf = requestAnimationFrame(f); }
function svDraw(first){ const c = STORIES[sv.i], s = c.p[sv.k], key = sv.i+'-'+sv.k, m = D.react[sv.i], n = c.rc?c.rc.reduce((a,b)=>a+b,0)+(m!=null?1:0):0, o = $('#over'); o.className = 'story'+(first?' in':'');
 const nb = d => { const j = order(sv.i+d); return `<button class="cv nb" data-a="chan:${d}" aria-label="${sName(j)}"><span class="ar" aria-hidden="true">${art(j)}</span><span class="nm">${sName(j)}</span></button>`; };
 o.innerHTML = `<i class="sh" data-a="close"></i><div class="svw" role="dialog" aria-modal="true" aria-label="${T(c.n)}" tabindex="-1">${nb(-1)}<button class="rnd ar1" data-a="step:-1" aria-label="${t('Previous','السابق')}">${chev()}</button>
 <article class="svc"><img src="img/${s.img||c.img}.jpg" alt=""><div class="svb">${c.p.map((_,j)=>`<i class="${j<sv.k?'was':j===sv.k?'now':''}" style="--v:${j===sv.k?sv.v:0}"></i>`).join('')}</div><header>${sv.i<4?`<img src="img/ch-${c.img}.svg" alt="">`:`<em>${c.ini}</em>`}<span><b>${T(c.n)}</b><small>${T(c.m)}</small></span><button data-a="svPause" aria-label="${sv.pause?t('Play','تشغيل'):t('Pause','إيقاف مؤقت')}">${ln(sv.pause?L.play:L.pause)}</button><button data-a="close" aria-label="${t('Close story','إغلاق القصة')}">${ic('close')}</button></header>
 <div class="svt"><h2>${T(s.h).split('|').join('<br>')}</h2><p>${T(s.s)}</p><button class="btn coral" data-a="cta">${s.cal?(D.cal?t('Added to calendar','أُضيفت للتقويم'):t('Add to calendar','أضف للتقويم')):T(s.cta)}</button></div>
 <footer>${c.rc?`<button class="lk1" data-a="like" aria-pressed="${m!=null}" aria-label="${t('Like','إعجاب')}, ${n}">${THUMB}<b>${n}</b></button>`:'<span></span>'}<button data-a="svSave" aria-pressed="${!!D.saved[key]}" aria-label="${t('Save','حفظ')}">${ln(L.save)}</button></footer></article>
 ${sv.side?`<aside class="svs">${svSide(c,s)}</aside>`:''}<button class="rnd ar2" data-a="step:1" aria-label="${t('Next','التالي')}">${chev()}</button>${nb(1)}</div>`;
 if(first) $('.svw').focus({preventScroll:true}); }
function svSide(c,s){ const h = `<header><h2>${s.offer!=null?T(OFFERS[s.offer].n):s.cm?t('Comments','التعليقات'):T(s.h).replace(/\|/g,' ')}</h2><button class="rnd" data-a="svSide" aria-label="${t('Close','إغلاق')}">${ic('close')}</button></header>`;
 if(s.offer!=null){ const o = OFFERS[s.offer]; return `${h}<div class="sb"><p>${T(o.b)}</p><dl class="facts"><div><dt>${t('Offered by','مقدّم العرض')}</dt><dd>${T(o.by)}</dd></div><div><dt>${t('Ends','ينتهي')}</dt><dd>${T(o.e)}</dd></div></dl><button class="code" data-a="copy:${o.c}"><bdi>${o.c}</bdi><span>${t('Copy code','نسخ الرمز')}</span></button></div>`; }
 const cm = D.comments[sv.i]; return `${h}<div class="sb">${s.b?`<p>${T(s.b)}</p><h3>${t('Comments','التعليقات')}</h3>`:''}${cm.map(x=>`<div class="cmt"><i>${x[0]}</i><div><b>${T(x[1])}</b><small>${T(x[3])}</small><p>${esc(T(x[2]))}</p></div></div>`).join('')||`<p class="nil">${t('No comments yet','لا توجد تعليقات بعد')}</p>`}</div><form class="askf" data-f="cm"><input name="q" autocomplete="off" placeholder="${t('Add a comment…','أضف تعليقًا…')}" aria-label="${t('Add a comment…','أضف تعليقًا…')}"><button aria-label="${t('Send','إرسال')}">${ln(L.send,'fl')}</button></form>`; }
function svDone(){ const p = (D.slides[sv.i] ||= {}); p[sv.k] = 1; if(STORIES[sv.i].p.every((_,j)=>p[j])) D.seen[sv.i] = 1; }
function svStep(d){ if(d>0) svDone(); const n = STORIES[sv.i].p.length; sv.side = false; sv.v = 0; if(sv.k+d>=0&&sv.k+d<n) sv.k += d; else if(d>0&&sv.i===4) return svClose(); else if(d<0&&sv.i===0) sv.k = 0; else { sv.i += d; sv.k = d>0?0:STORIES[sv.i].p.length-1; } svDraw(); }
function svClose(){ if(sv){ cancelAnimationFrame(sv.raf); sv = null; } over = null; drawOver(); draw(); const b = back; back = null; $(`[data-a="${b}"]`)?.focus({preventScroll:true}); }

/* ---------- Your 2026 Journey: the app's own player, in a phone-shaped window ---------- */
let rc = null, rcL = null, rcCss = '';
const rcLoad = () => rcL ||= (async()=>{ for(const f of ['content','data','engine','scenes','scenes27']) await new Promise((ok,no)=>{ const e = document.createElement('script'); e.src = `recap/${f}.js`; e.onload = ok; e.onerror = no; document.head.append(e); }); const J = window.J26; await Promise.all([J.loadFonts(),fetch('recap/recap.css').then(x=>{ if(!x.ok) throw 0; return x.text(); }).then(x=>rcCss=x)]); J.use(true); })().catch(e=>{ rcL = null; throw e; });
async function rcOpen(){
 back = 'recap'; try{ await rcLoad(); const J = window.J26, emp = {...J.employees[0],life:['newborn'],gender:'m'}; await J.loadIll(J.illFor(emp,J.sequence(emp).seq));
  over = ['recap']; $('#app').inert = true; const o = $('#over'); o.className = 'story in'; o.innerHTML = `<i class="sh" data-a="rcx"></i><div class="rcw"><div id="rcx"></div></div>`;
  const sh = $('#rcx').attachShadow({mode:'open'}); sh.innerHTML = `<style>:host{all:initial;position:absolute;inset:0}.rch{position:absolute;inset:0}button{font:inherit}${rcCss.replace(/url\((['"]?)(img|fonts)\//g,`url($1${new URL('recap/',location.href).href}$2/`)}</style><div class="rch"></div>`;
  rc = new J.Player({host:sh.querySelector('.rch'),emp,lang:S.lang,start:0,from:null,manual:true,reduced:calm(),onstate:v=>{ if(v.done) D.seen[-1] = 1; },onclose:q=>{ if(q.i===q.seq.length-1) D.seen[-1] = 1; rcClose(); }}); rc.start();
 }catch(e){ console.error(e); rcClose(); toast(t('The story could not load. Try again.','تعذّر تحميل القصة. حاول مرة أخرى.')); } }
function rcClose(){ if(rc){ const p = rc; rc = null; p.destroy(); } over = null; drawOver(); draw(); $('[data-a=recap]')?.focus({preventScroll:true}); }

/* ---------- people search ---------- */
let fx = -1;
function find(){ const i = $('#q'), o = $('#found'); if(!i) return; const q = i.value.trim().toLowerCase(), l = PEOPLE.filter(p=>!q||[...p[1],...p[2]].some(s=>s.toLowerCase().includes(q))); o.hidden = false; i.setAttribute('aria-expanded','true');
 o.innerHTML = l.length?l.map(p=>`<div class="per"><i>${p[0]}</i><span><b>${T(p[1])}</b><small>${T(p[2])}</small></span></div>`).join(''):`<p class="nil">${t('No people found. Try another name.','لا يوجد أشخاص بهذا الاسم. جرّب اسمًا آخر.')}</p>`; }
const unfind = () => { const o = $('#found'); if(o){ o.hidden = true; $('#q').setAttribute('aria-expanded','false'); } };

/* ---------- actions ---------- */
const A = {
 calYear(){ Object.assign(S,{calV:'year',calM:HOLS[0].m,calD:HOLS[0].d}); calGo(true); }, calBack(){ calGo(false); }, calView(v){ S.calV = v; draw(); }, calMonth(m){ S.calV = 'month'; calTo(+m); draw(); scrollTo(0,0); $('.cmg [aria-pressed=true]')?.focus({preventScroll:true}); }, calDay(m,d){ calSet(+m,+d); draw(); },
 calToday(){ calSet(TODAY.m,TODAY.d); draw(); $('[data-a="calView:'+S.calV+'"]').focus({preventScroll:true}); }, calMove(d){ d = +d; if(calEnd(d)) return; if(S.calV==='day'){ const x = new Date(2026,S.calM,S.calD+7*d); calSet((x.getFullYear()-2026)*12+x.getMonth(),x.getDate()); } else calTo(S.calM+(S.calV==='year'?12:1)*d); draw(); },
 viewCal(i){ const e = EVENTS[i]; over = null; drawOver(); Object.assign(S,{calV:'day',calM:e.m,calD:e.d}); calGo(true); },
 oside(){ if(innerWidth>900){ S.side = !S.side; keep(); } else S.oNav = !S.oNav; draw(); }, oadm(){ S.oAdm = !S.oAdm; draw(); }, ofind(){ $('#q').focus(); find(); }, oev(d){ const b = $('#oes'); b.scrollBy({left:d*b.clientWidth*(ar()?-1:1),behavior:calm()?'auto':'smooth'}); },
 adm(){ S.adm = !S.adm; const e = $('.adm'); e.classList.toggle('open',S.adm); $('.admb').setAttribute('aria-expanded',S.adm); $('.adml').inert = !S.adm; },
 admin(i){ toast(t(`${ADMIN[i][1][0].replace('|',' ')}: not designed yet`,`${ADMIN[i][1][1].replace('|',' ')}: لم تُصمم بعد`)); },
 ver(v){ if(v!==VER) location.href = VERS.find(x=>x[0]===v)[2]+location.search; },
 opt(n){ S.page = null; S.opt = +n; const u = new URL(location.href); u.searchParams.delete('page'); S.opt===LIVE[0] ? u.searchParams.delete('opt') : u.searchParams.set('opt',S.opt); history.replaceState(null,'',u); draw(); scrollTo(0,0); }, att(a){ setAtt(a); draw(); }, tod(v){ S.tod = v; stampIn(); draw(); }, wl(v){ S.wl = v; S.sel = null; draw(); }, notif(v){ S.notif = v; if(v!=='none') D.notes.forEach(n=>n.un=true); draw(); },
 retryWl(){ S.wl = 'load'; draw(); if(over) drawOver(); setTimeout(()=>{ if(S.wl==='load'){ S.wl = 'both'; draw(); if(over&&!sv&&!rc) drawOver(); } },1300); }, theme(x){ S.theme = x; keep(); draw(); }, lang(){ S.lang = ar()?'en':'ar'; keep(); draw(); if(over) drawOver(); }, clean(){ S.clean = !S.clean; S.dmo = false; draw(); }, dmo(){ S.dmo = !S.dmo; demo(); $('[data-a=dmo]').focus({preventScroll:true}); },
 reset(){ D = freshData(); Object.assign(S,{wl:'both',notif:'few',tod:'auto'}); setAtt('ready'); S.sel = null; S.hl = null; draw(); toast(t('Sample data restored','أُعيدت البيانات التجريبية')); },
 nav(n){ if(n==='about') return toast(t('About us: not designed yet','من نحن: لم تُصمم بعد')); if(n==='home'&&S.page==='ai') return aiGo(false); if(n==='home'&&S.page==='cal') return calGo(false); if(n==='home') return scrollTo({top:0,behavior:calm()?'auto':'smooth'}); toast(t(`${T(NAV.find(x=>x[0]===n)[2])} comes after you choose a home`,`${T(NAV.find(x=>x[0]===n)[2])} بعد اختيار تصميم الرئيسية`)); },
 pop(n){ filt = 'all'; openOver('pop',n); }, aiFull(){ aiGo(true); }, aiSmall(){ if(S.opt!==6&&LIVE.includes(1)) S.opt = 1; aiGo(false,true); }, newChat(){ D.chat = []; S.apNav = false; draw(); $('.askc textarea')?.focus(); }, openChat(i){ D.chat = D.chats[i].m; S.apNav = false; draw(); }, apMini(){ if(innerWidth<=900) return A.apNav(); S.apMini = !S.apMini; draw(); }, apNav(){ S.apNav = !S.apNav; draw(); },
 chatFind(){ S.cf = !S.cf; S.cq = ''; draw(); $('#cq')?.focus(); }, askq(k){ reply(T(ASKS.find(a=>a[0]===k)[1])); }, mic(){ toast(t('Voice input is not in this demo','الإدخال الصوتي غير موجود في هذا النموذج')); },
 ai(){ S.ai = !S.ai; S.aiNew = false; fab(); (S.ai?$('#fabP input'):$('#fabB')).focus({preventScroll:true}); },
 panel(n){ over = null; openOver('panel',n); }, item(id){ openOver('panel','item',id); }, event(i){ openOver('panel','event',+i); }, form(k){ chips = {}; openOver('panel','form',k); }, close,
 ltab(k){ ltab = k; drawOver(); }, filt(k){ filt = k; drawOver(); }, chip(i,j){ chips[i] = +j; $$(`[data-a^="chip:${i}:"]`).forEach((b,n)=>b.setAttribute('aria-pressed',n===+j)); },
 readAll(){ D.notes.forEach(n=>n.un=false); if(S.notif==='many') S.notif = 'few'; draw(); drawOver(); }, note(i){ const n = D.notes[i]; n.un = false; draw(); over = null; drawOver(); if(n.k==='news') return svOpen(0); if(n.k==='task') return A.item(D.work.tasks[0].id); ltab = 'reqs'; if(S.wl!=='reqs') S.wl = 'both'; draw(); A.panel('list'); },
 pref(k){ S[k] = !S[k]; drawOver(); }, nextTheme(){ const i = THEMES.findIndex(x=>x[0]===S.theme); A.theme(THEMES[(i+1)%3][0]); drawOver(); }, tap(){ const b = $('#hb'); if(b.classList.contains('full')) return; b.classList.add('full'); scatter(b,isIn()); setTimeout(hEnd,calm()?120:420); }, cLink(){ toast(t('Not linked in the prototype','غير مربوط في النموذج')); }, later(){ toast(t('Team contact: not designed yet','التواصل مع الفريق: لم يُصمم بعد')); }, logout(){ toast(t('This is a demo, so you stay signed in','هذا نموذج تجريبي، ستبقى مسجّلًا')); },
 ask(st,id){ over = null; ask(id,st); }, go2(st,id){ decide(id,st==='rej'?'rej':'done'); }, done(id){ decide(id,'done'); }, sel(id){ S.sel = id; draw(); $('#wsl')?.focus({preventScroll:true}); }, side(){ S.side = !S.side; keep(); draw(); },
 retry(){ S.att = 'ready'; draw(); $('#hb')?.focus(); }, out, q(i){ reply(T(QS[i])); },
 go(k){ const e = document.getElementById(k); e.scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'}); e.classList.remove('lit'); void e.offsetWidth; e.classList.add('lit'); },
 highlights(){ svOpen(0); }, story(i){ svOpen(i); }, savedGo(i,k){ over = null; drawOver(); svOpen(i,k); }, recap: rcOpen, rcx: rcClose, step(d){ svStep(+d); }, chan(d){ sv.i = order(sv.i+ +d); sv.k = 0; sv.v = 0; sv.side = false; svDraw(); }, svPause(){ sv.pause = !sv.pause; svDraw(); }, svSide(){ sv.side = false; svDraw(); }, svSave(){ const k = sv.i+'-'+sv.k; D.saved[k] = !D.saved[k]; svDraw(); }, like(){ D.react[sv.i] = D.react[sv.i]!=null?null:0; svDraw(); $('.lk1')?.focus({preventScroll:true}); },
 cta(){ const s = STORIES[sv.i].p[sv.k]; if(s.cal){ D.cal = true; svDraw(); return toast(t('Added to calendar','أُضيفت للتقويم')); } sv.side = true; svDone(); svDraw(); $('.svs input')?.focus({preventScroll:true}); },
 async copy(c){ try{ await navigator.clipboard.writeText(c); toast(t('Code copied','تم نسخ الرمز')); }catch{ toast(c); } }
};
document.addEventListener('click', e => { if(!e.target.closest('.find')) unfind(); const b = e.target.closest('[data-a]'); if(!b||b.disabled) return; if(b.tagName==='A') e.preventDefault(); const [a,...x] = b.dataset.a.split(':'); A[a]?.(...x); });
document.addEventListener('submit', e => { e.preventDefault(); const f = e.target, [k,x] = f.dataset.f.split(':'); if(k==='form'){ const n = x==='letter'||x==='leave'?FORMS[x].f[0][2][chips[0]||0]:FORMS[x].n, id = addReq(n); over = null; drawOver(); draw(); return toast(t(`Request ${id} submitted`,`تم إرسال الطلب ${id}`)); } const v = f.elements.q.value.trim(); if(!v) return; if(k==='ask') reply(v); else { D.comments[sv.i].push(['FH',['Faisal Al-Harbi','فيصل الحربي'],[v,v],['Now','الآن']]); svDraw(); $('.svs input')?.focus(); const b = $('.svs .sb'); b.scrollTop = b.scrollHeight; } });
document.addEventListener('input', e => { if(e.target.id==='cq'){ S.cq = e.target.value; const l = $$('.apn .api'), v = S.cq.trim().toLowerCase(); l.forEach(b=>b.hidden = !b.dataset.n.includes(v)); $('.apn .nil').hidden = l.some(b=>!b.hidden); } if(e.target.matches('.askc textarea')){ e.target.style.height = 'auto'; e.target.style.height = Math.min(160,e.target.scrollHeight)+'px'; } if(e.target.id==='q') find(); if(e.target.id==='why') $('#rejGo').disabled = !e.target.value.trim(); });
document.addEventListener('focusin', e => { if(e.target.id==='q') find(); const c = e.target.closest?.('.acc .cv'); if(c) hl(c); });
document.addEventListener('pointerover', e => { const c = e.target.closest?.('.acc .cv'); if(c&&e.pointerType==='mouse') hl(c); });
const hl = c => { S.hl = +c.dataset.i; $$('.acc .cv').forEach(n=>n.classList.toggle('op',n===c)); };
document.addEventListener('pointerdown', e => { const b = e.target.closest('[data-hold]'); if(b&&!e.button){ b.setPointerCapture?.(e.pointerId); hStart(b); } });
['pointerup','pointercancel','blur'].forEach(n=>addEventListener(n,hStop));
document.addEventListener('contextmenu', e => { if(e.target.closest('[data-hold]')) e.preventDefault(); });
document.addEventListener('keyup', e => { if(e.target.matches?.('[data-hold]')) hStop(); });
document.addEventListener('keydown', e => {
 const k = e.key, typing = /^(INPUT|TEXTAREA)$/.test(e.target.tagName), fw = ar()?'ArrowLeft':'ArrowRight', bw = ar()?'ArrowRight':'ArrowLeft';
 if(e.target.matches?.('[data-hold]')&&(k===' '||k==='Enter')){ e.preventDefault(); if(!e.repeat) hStart(e.target); return; }
 if(rc) return; if(k==='Enter'&&!e.shiftKey&&!e.isComposing&&e.target.matches?.('.askc textarea')){ e.preventDefault(); return e.target.form.requestSubmit(); } if(k==='Escape'){ if(sv?.side) return A.svSide(); if(over) return close(); if(S.ai) return A.ai(); if(S.adm&&$('.adm')?.contains(e.target)){ A.adm(); return $('.admb').focus(); } unfind(); return e.target.id==='q'&&e.target.blur(); }
 if(k==='Tab'&&over){ const f = $$('button:not(:disabled),input,textarea,[href]',$('#over')).filter(n=>n.offsetParent); if(f.length){ const a = f[0], z = f.at(-1); if(e.shiftKey&&(document.activeElement===a||!f.includes(document.activeElement))){ e.preventDefault(); z.focus(); } else if(!e.shiftKey&&document.activeElement===z){ e.preventDefault(); a.focus(); } } return; }
 if(typing||e.metaKey||e.ctrlKey||e.altKey) return;
 if(sv){ if(k===fw||k===bw){ e.preventDefault(); svStep(k===fw?1:-1); } else if(k===' '&&e.target.tagName!=='BUTTON'){ e.preventDefault(); A.svPause(); } return; }
 if(over) return;
 if(k==='/'){ e.preventDefault(); const c = document.documentElement.classList; if($('#q')&&c.contains('scr')){ c.remove('scr'); $('.pls .top .tools').style.transition = 'none'; } return $('#q')?.focus({preventScroll:true}); }
 if(S.opt===2||S.opt===6&&!S.page){ const l = mix(), i = l.findIndex(c=>c.id===S.sel); if((k==='ArrowDown'||k==='ArrowUp')&&e.target.id==='wsl'){ e.preventDefault(); const n = l[Math.max(0,Math.min(l.length-1,i+(k==='ArrowDown'?1:-1)))]; if(n) A.sel(n.id); } else if(e.code==='KeyA'){ e.preventDefault(); ask(S.sel,'ok'); } else if(e.code==='KeyR'&&byId(S.sel)?.ask){ e.preventDefault(); ask(S.sel,'rej'); } }
});
let dmD = null;
const dmMove = (x,y) => { S.dv = {x:Math.max(0,Math.min(1,x)),y:Math.max(0,Math.min(1,y))}; dmPlace(); };
document.addEventListener('pointerdown', e => { const h = e.target.closest('#dmh'); if(!h||e.button) return; e.preventDefault(); const r = $('#dm').getBoundingClientRect(), k = $('.dmb').getBoundingClientRect(); dmD = {dx:e.clientX-r.left-r.width/2,dy:e.clientY-k.top-k.height/2}; $('#dm').classList.add('drag'); });
document.addEventListener('pointermove', e => { if(dmD) dmMove((e.clientX-dmD.dx)/document.documentElement.clientWidth,(e.clientY-dmD.dy)/innerHeight); });
['pointerup','pointercancel'].forEach(n=>addEventListener(n,()=>{ if(dmD){ dmD = null; $('#dm')?.classList.remove('drag'); keep(); } }));
document.addEventListener('keydown', e => { if(e.target.id!=='dmh') return; const d = {ArrowLeft:[-.04,0],ArrowRight:[.04,0],ArrowUp:[0,-.06],ArrowDown:[0,.06]}[e.key]; if(!d) return; e.preventDefault(); const p = S.dv||{x:($('#dm').offsetLeft)/document.documentElement.clientWidth,y:($('#dm').offsetTop)/innerHeight}; dmMove(p.x+d[0],p.y+d[1]); keep(); });
document.addEventListener('click', e => { if(S.dmo&&!e.composedPath().includes($('#demo'))){ S.dmo = false; demo(); } });
addEventListener('popstate', () => { const q = new URLSearchParams(location.search); S.page = pageOf(q); S.opt = S.page==='my'||S.page==='ch'||S.page==='about'?7:pickOpt(q.get('opt')); S.mv = q.get('mv')==='2'?2:1; draw(); });
addEventListener('resize', () => { dmPlace(); if(over?.[0]==='pop') drawOver(); });
/* a minute passes: the greeting and the hours move with it */
setInterval(()=>{ if(isIn()) S.min++; if(!over&&!hT&&!/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)) draw(); },6e4);
draw();
