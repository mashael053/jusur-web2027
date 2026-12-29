/* The home layouts. Same content in each, a different way to use a wide screen */
const TITLES = {tm:()=>t('Time Management','إدارة الوقت'),wl:()=>t('Worklist','قائمة العمل'),ev:()=>t('Events','الفعاليات'),hl:()=>t('Highlights','المختارات')};
const logo = () => `<a class="lg" href="#" data-a="nav:home" aria-label="jusur">${LOGO}</a>`;
/* Pulse, V1.1: no quick actions and no photo in the header; the admin button stands under the bell */
const topbar = (cls='',ai=true) => `<header class="top ${cls}">${logo()}<nav class="nav ${ai?'':'gl'}" aria-label="${t('Main','التنقل')}">${navHtml(!ai)}${ai?aiBtn():`<button class="nva" data-a="pop:admin" aria-haspopup="dialog" aria-label="${t('Admin','الإدارة')}">${ic('adminGrid')}<span>${t('Admin','الإدارة')}</span></button>`}</nav><div class="tools">${ai?searchHtml():searchHtml().replace('class="find','class="gl find')}${ai?quickBtn():savedBtn()}${ai?bellHtml():bellHtml().replace('class="rnd','class="rnd gl')}${ai?meHtml():''}</div></header>`;

const pend = () => open_('tasks').filter(c=>!c.st).length, going = () => open_('reqs').filter(c=>!c.st).length;
const nTasks = n => !n ? t('no tasks','لا مهام') : ar() ? (n===1?'مهمة واحدة':n===2?'مهمتان':`${n} مهام`) : `${n} ${n===1?'task':'tasks'}`;
const nReqs = n => !n ? t('no requests','لا طلبات') : ar() ? (n===1?'طلب واحد':n===2?'طلبان':`${n} طلبات`) : `${n} ${n===1?'request':'requests'}`;

/* Highlights that open sideways under the pointer: Pulse, Glance and Original */
const accHtml = () => { const s = S.hl ?? -1; return `<div class="acc" id="acc">${ALLS.map(i=>cover(i,`<span class="ex"><strong>${i<0?t('Your year in jusur, told as a story','عامك في جسور على شكل قصة'):headline(i)}</strong><small>${i<0?t('17 short stories','17 قصة قصيرة'):T(STORIES[i].p[0].s)}</small></span>`).replace('class="cv',`class="cv ${i===s?'op':''}`)).join('')}</div>`; };
/* Pulse and Glance share everything except where Time Management sits and the size of the check-in button */
const pano = wide => { return `<div class="o1 ${wide?'pls':''}"><div class="hero">${topbar('on',!wide)}<div class="o1h">${wide?admin():''}<div class="o1g">${wide?`<div class="who"><button class="wp" data-a="pop:me" aria-haspopup="dialog" aria-label="${t('Your profile and settings','ملفك وإعداداتك')}"><img src="img/employee.jpg" alt=""><i>${ic('lSettings')}</i></button><div>${greet()}<b>${t('Faisal Al-Harbi','فيصل الحربي')}</b></div></div>`:`${greet()}<p class="ro">${t('Faisal Al-Harbi','فيصل الحربي')}<br>${t('Senior product specialist, Digital Channels','أخصائي منتجات أول، القنوات الرقمية')}</p>${hold()}${failMsg()}`}</div>
 <section class="o1s" aria-label="${TITLES.hl()}">${wide?`<div class="hd hda"><h2>${TITLES.hl()}</h2></div>`:title(TITLES.hl(),'highlights')}${accHtml()}</section></div></div>
${wide?`<section class="tmw box" id="tm">${title(TITLES.tm(),'panel:time')}<div class="tmb">${hold()}<div class="tmr">${halfCell()}${tmCells()}</div></div>${failMsg()}</section>`:''}
 <main class="o1m">${wide?'':`<section id="tm">${title(TITLES.tm(),'panel:time')}<div class="box tmv">${tmCells()}</div></section>`}
 ${wide?`<section class="box sec" id="wl"><h2>${TITLES.wl()}</h2>${wlRows()}<button class="secf" data-a="panel:list">${t('See all','عرض الكل')} ${wlTotal()}${chev()}</button></section>
 <section class="box sec" id="ev"><h2>${TITLES.ev()}</h2><div class="evs">${HOLS.map(evRow).join('')}</div><button class="secf" data-a="calYear">${t('See all','عرض الكل')} ${HOLS.length}${chev()}</button></section>`:`<section id="wl">${title(TITLES.wl(),'panel:list')}${wlGrid()}</section>
 <section id="ev">${title(TITLES.ev(),'panel:events')}<div class="box evs">${HOLS.map(evRow).join('')}</div></section>`}</main></div>`; };

/* the worklist opens beside its list: Focus and Original */
const wlSplit = (foot='') => { const l = mix(), c = l.find(x=>x.id===S.sel) || l.find(x=>!x.wait&&!x.st) || l[0]; S.sel = c?.id;
 return wlNote(4)?`<section id="wl" class="box wse">${title(TITLES.wl(),foot?'':'panel:list')}${wlNote(4)}${foot}</section>`:`<section id="wl" class="box wsp"><div class="wsl"><div class="hd"><h2>${TITLES.wl()}</h2>${foot?'':more('panel:list')}</div><div role="listbox" aria-label="${TITLES.wl()}" id="wsl" tabindex="0" aria-activedescendant="w-${l.indexOf(c)}">${l.map((x,i)=>`<div role="option" id="w-${i}" class="wr ${x.wait||x.st?'dim':''}" aria-selected="${x===c}" data-a="sel:${x.id}"><i class="k ${kindOf(x)==='reqs'?'q':''}"></i><span><b>${esc(T(x.n))}</b><small>${kindOf(x)==='reqs'?t('Request','طلب'):t('Task','مهمة')}</small></span><small>${when(x)}</small></div>`).join('')}</div><p class="keys"><kbd>↑</kbd><kbd>↓</kbd> ${t('to move through the list','للتنقل في القائمة')}</p></div>
 <article class="wsd" aria-live="polite">${c?`<div class="wdh">${tag(c)}<bdi>${c.id}</bdi></div><h3>${esc(T(c.n))}</h3>${stHtml(c)}<i class="pg"></i>${facts(c)}<div class="wda">${c.wait?`<p>${c.rej?t('Your rejection is being processed.','جارٍ تنفيذ الرفض.'):t('Your approval is being processed.','جارٍ تنفيذ الاعتماد.')}</p>`:acts(c,1)||`<p>${t("Nothing needed from you. You'll be told when it changes.",'لا يلزمك أي إجراء. سيصلك إشعار عند أي تحديث.')}</p>`}</div>`:emptyW()}</article>${foot}</section>`; };

const OPTS = {
/* 1 · Pulse: Time Management in one wide card across the edge of the purple. Highlights open sideways under the pointer */
1:() => pano(true),

/* 5 · Glance: the same, with Time Management beside the worklist, so the whole home is on one screen */
5:() => pano(false),

/* 2 · Focus: a side menu, and the worklist opens beside its list, so nothing covers the page */
2(){ return `<div class="o2 ${S.side?'':'mini'}"><aside class="sd"><div class="sdh">${logo()}<button class="rnd" data-a="side" aria-expanded="${S.side}" aria-label="${t('Side menu','القائمة الجانبية')}">${ln(L.side,'fl')}</button></div><nav class="nav" aria-label="${t('Main','التنقل')}">${navHtml()}</nav>
 <div class="sdq"><h2>${t('Quick actions','إجراءات سريعة')}</h2>${QUICK.map(k=>`<button data-a="form:${k}" title="${T(FORMS[k].n)}">${icq(FORMS[k].i)}<span>${T(FORMS[k].n)}</span></button>`).join('')}</div>${aiBtn()}</aside>
 <div class="o2b"><header class="o2t">${greet()}<div class="tools">${searchHtml()}${bellHtml()}${meHtml()}</div></header>${failMsg()}
 <div class="o2s"><section class="dots" aria-label="${TITLES.hl()}">${ALLS.map(i=>cover(i)).join('')}</section>${hold()}</div>
 <main class="o2m">${wlSplit()}
 <div class="o2r"><section id="tm">${title(TITLES.tm(),'panel:time')}<div class="box tmh">${tmCells()}</div></section><section id="ev">${title(TITLES.ev(),'panel:events')}<div class="box evs">${HOLS.map(evRow).join('')}</div></section></div></main></div></div>`; },

/* 3 · Journey: the working day is a bridge that the coral square crosses. The figures stand in its openings */
3(){ const on = S.att==='work'||S.att==='done', p = on?Math.min(1,S.min/480):0, a = inAt();
 const lane = (n,l,sub,rows) => `<div class="lane"><h3>${n}<small>${sub}</small></h3>${l.length?rows?`<div class="box rws">${l.map(c=>`<button class="rq1" data-a="item:${c.id}"><span><b>${esc(T(c.n))}</b><small>${T(c.by)}</small></span><small>${T(c.d)}</small></button>`).join('')}</div>`:l.map(card).join(''):`<p class="nil">${t('Nothing left here','لا يوجد شيء هنا')}</p>`}</div>`;
 const ts = open_('tasks'), today = ts.filter(c=>c.when[0]==='Today'), later = ts.filter(c=>c.when[0]!=='Today');
 const y0 = new Date(2026,11,1), pos = e => (new Date(2026,e.m,e.d)-y0)/864e5/304*100;
 return `<div class="o3"><div class="hero">${topbar('on')}<div class="o3h"><div>${greet('big')}<p class="ro">${t('Tuesday, 8 December','الثلاثاء، 8 ديسمبر')}</p></div><div>${hold()}${failMsg()}</div></div>
 <div class="dk ${on?'go':''} ${S.att==='done'?'end':''}" style="--p:${p}"><span class="f1">${on?`<b dir="ltr">${hmd(a)}</b>${t('Checked in','تسجيل الدخول')}`:`<b>${t('Not checked in','لم تسجّل الدخول')}</b>${t('Your day starts here','يومك يبدأ من هنا')}`}</span><span class="f2">${S.att==='done'?`<b dir="ltr">${hmd(a+S.min)}</b>${t('Checked out','تسجيل الخروج')}`:on?`<b dir="ltr">${hmd(a+480)}</b>${t('8 hours complete','إكمال 8 ساعات')}`:`<b>${t('8 hours','8 ساعات')}</b>${t('Full day','يوم كامل')}`}</span><i class="rd"></i><i class="ps"></i><i class="sq"></i></div></div>
 <section class="br" id="tm" aria-label="${TITLES.tm()}"><i class="pi"></i>${TM.map(s=>`<div class="sp"><div class="tmc ${s[0]}"><p><b>${two(s[1])}</b> <em>${dayW(s[1])}</em></p><span>${T(s[2])}</span></div></div><i class="pi"></i>`).join('')}</section>
 <main class="o3m"><section id="wl">${title(TITLES.wl(),'panel:list')}${wlNote(3)?`<div class="wn one">${wlNote(3)}</div>`:`<div class="lanes">${lane(t('Today','اليوم'),today,t('Waiting for you','بانتظارك'))}${lane(t('By 17 December','قبل 17 ديسمبر'),later,t('Waiting for you','بانتظارك'))}${lane(t('With others','لدى الآخرين'),open_('reqs'),t('Your requests','طلباتك'),1)}</div>`}</section>
 <section class="o3s">${title(TITLES.hl(),'highlights')}<div class="g6">${ALLS.map(i=>cover(i)).join('')}</div></section></main>
 <section class="yr" id="ev">${title(TITLES.ev(),'panel:events')}<div class="road box"><div class="mo">${Array.from({length:10},(_,i)=>`<span>${ar()?MONTHS[(11+i)%12][1]:MONTHS[(11+i)%12][0].slice(0,3)}${i<2?` <small>${2026+i}</small>`:''}</span>`).join('')}</div><i class="rl"></i>${HOLS.map((e,i)=>`<button class="hol ${i%2?'dn':'up'} ${pos(e)>90?'en':''}" style="--x:${pos(e).toFixed(2)}" data-a="event:${EVENTS.indexOf(e)}"><span class="bl" aria-hidden="true">${'<i></i>'.repeat(e.off)}</span><span class="tx"><b>${T(e.n)}</b><small>${e.d} ${evShort(e)}${t(', ','، ')}${daysOffT(e)}</small></span></button>`).join('')}</div></section></div>`; },

/* 4 · Brief: the day in one sentence, with the assistant beside it. Each part of the sentence opens its section */
4(){ const p = pend(), g = going(), h = HOLS[0], w = (k,x) => `<button class="golink" data-a="go:${k}">${x}</button>`;
 return `<div class="o4"><aside class="bf"><div class="bfh">${logo()}<nav class="nav" aria-label="${t('Main','التنقل')}">${navHtml()}</nav></div>
 <div class="bfs">${greet()}<p class="brief">${ar()
  ? `${S.wl==='err'?`تعذّر تحميل ${w('wl','قائمة العمل')}`:S.wl==='load'?`جارٍ تحميل ${w('wl','قائمة العمل')}`:!p&&!g?`ليس لديك ${w('wl','مهام أو طلبات')}`:!p?`لديك ${w('wl',nReqs(g))} قيد المعالجة`:!g?`لديك ${w('wl',nTasks(p))} بانتظارك`:`لديك ${w('wl',nTasks(p))} بانتظارك و${w('wl',nReqs(g))} قيد المعالجة`}. رصيد إجازتك <span class="nb0">${w('tm','13 يومًا')}،</span> وأقرب إجازة ${w('ev',T(h.n))} في ${h.d} ${T(evM(h))}.`
  : `${S.wl==='err'?`Your ${w('wl','worklist')} couldn't load`:S.wl==='load'?`Loading your ${w('wl','worklist')}`:!p&&!g?`You have ${w('wl','no tasks or requests')}`:!p?`You have ${w('wl',nReqs(g))} in progress`:!g?`You have ${w('wl',nTasks(p))} waiting`:`You have ${w('wl',nTasks(p))} waiting and ${w('wl',nReqs(g))} in progress`}. Your leave balance is <span class="nb0">${w('tm','13 days')},</span> and the next holiday is ${w('ev',T(h.n))} on ${h.d} ${T(evM(h))}.`}</p>${hold()}${failMsg()}</div>
 <div class="bfc"><div class="log" id="log" aria-live="polite">${chatLog()}</div>${askForm()}</div></aside>
 <div class="o4b"><header class="o4t">${searchHtml()}<div class="tools">${quickBtn()}${bellHtml()}${meHtml()}</div></header>
 <main class="o4m"><section>${title(TITLES.hl(),'highlights')}<div class="mos">${ALLS.map(i=>cover(i)).join('')}</div></section>
 <section id="wl">${title(TITLES.wl(),'panel:list')}${wlGrid()}</section>
 <div class="o4r"><section id="tm">${title(TITLES.tm(),'panel:time')}<div class="box tmv">${tmCells()}</div></section><section id="ev">${title(TITLES.ev(),'panel:events')}<div class="box evs">${HOLS.map(evRow).join('')}</div></section></div></main></div></div>`; }
};
const daysOffT = e => t(e.off>1?`${e.off} days off`:'1 day off',e.off>1?`إجازة ${e.off} أيام`:'إجازة يوم واحد');
const msg = x => Array.isArray(x)?T(x):x;
const chatLog = () => D.chat.length ? D.chat.map(m=>`<p class="${m[0]}">${esc(msg(m[1]))}</p>`).join('') : `<div class="hey"><img src="img/ai-cut.png" alt=""><b>${t("What's happening today?",'كيف أساعدك اليوم؟')}</b></div><div class="qs">${QS.map((q,i)=>`<button data-a="q:${i}">${T(q)}</button>`).join('')}</div>`;
const askForm = () => `<form class="askf" data-f="ask"><input name="q" autocomplete="off" aria-label="${t('Ask Musaed AI','اسأل مساعد')}" placeholder="${t('Ask Musaed AI','اسأل مساعد')}"><button aria-label="${t('Send','إرسال')}">${ln(L.send,'fl')}</button></form>`;
