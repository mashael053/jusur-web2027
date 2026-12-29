/* Shared pieces of all four home options */
const $ = (s,e=document) => e.querySelector(s), $$ = (s,e=document) => [...e.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let S = {opt:6, lang:'en', theme:'light', att:'ready', min:0, inAt:null, tod:'auto', sel:null, side:true, wl:'both', notif:'few'}, D = freshData();
const EVENTS = EV24, HOLS = EV24.filter(e => e.hol);
const ar = () => S.lang === 'ar';
const RY = '\u20c1', ryl = x => { if(typeof x!=='string'||!/SAR|ريال|ر\.س/.test(x)) return x; const a = (m,n)=>`\u2066${RY}\u00a0${n}\u2069`; return x.replace(/\bSAR (\d[\d,.]*\d|\d)/g,a).replace(/(\d[\d,.]*\d|\d) (?:SAR\b|ريال|ر\.س)/g,a).replace(/\bSAR\b|ريال|ر\.س/g,RY); };
const t = (en, a) => ryl(ar() ? a : en), T = p => ryl(Array.isArray(p) ? p[ar()?1:0] : p);
const ic = (n,c='') => `<svg class="ic ${c}" viewBox="${ICONS[n][0]}" aria-hidden="true">${ICONS[n][1]}</svg>`;
const ln = (d,c='') => `<svg class="lx ${c}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const L = {chev:'<path d="M9 5.500l6.500 6.500L9 18.500"/>', down:'<path d="M5.500 9l6.500 6.500L18.500 9"/>', bolt:'<path d="M4 6.500h16M4 12h16M4 17.500h16"/><path class="c" d="M8 4.500v4M15 10v4M10 15.500v4"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path class="c" d="M12 3.200C7 8.500 7 15.500 12 20.800C17 15.500 17 8.500 12 3.200z"/>', moon:'<path d="M20.500 14.500A9 9 0 0 1 9.500 3.500a9 9 0 1 0 11 11z"/><circle class="c" cx="17" cy="6.500" r="2"/>', sun:'<path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800"/><circle class="c" cx="12" cy="12" r="4"/>',
 bell:'<path d="M6 16.500V10.500a6 6 0 0 1 12 0v6M3.500 16.500h17M12 4.500V2.500"/><path class="c" d="M9.500 20h5"/>', face:'<path d="M3.500 8V3.500H8M16 3.500h4.500V8M20.500 16v4.500H16M8 20.500H3.500V16"/><path class="c" d="M9 8.500v2M15 8.500v2M12.200 8.500v4.500h-1.200M8.500 15.500c2 1.700 5 1.700 7 0"/>', pin:'<path d="M12 21.500C16.800 16.500 19 13 19 9.700a7 7 0 0 0-14 0C5 13 7.200 16.500 12 21.500z"/><circle class="c" cx="12" cy="9.700" r="2.500"/>', head:'<path d="M4 13.500V11.500a8 8 0 0 1 16 0v2M4 13h3.500v6H4zM20 13h-3.500v6H20z"/><path class="c" d="M18.300 19v2.500H13.500"/><circle class="c" cx="12" cy="21.300" r="1.200"/>',
 save:'<path d="M6.500 3.500h11v17L12 16.300l-5.500 4.200z"/>', send:'<path d="M4 12h15M13 6l6 6-6 6"/>', side:'<path d="M3.500 4.500h17v15h-17zM9 4.500v15"/>', pause:'<path d="M8.500 5v14M15.500 5v14"/>', play:'<path d="M7.500 5l11 7-11 7z"/>', clock:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5h4"/>'};
const chev = (c='') => ln(L.chev,'fl '+c);
const two = n => String(n).padStart(2,'0'), hm = m => two(Math.floor(m/60))+':'+two(m%60), hmd = m => hm((m%1440+1440)%1440);

/* time and greeting: the real time in Riyadh, as in the app */
const START = 472, HOLD = {am:START,pm:780,eve:1065}, riyadh = () => (Math.floor(Date.now()/6e4)+180)%1440, nowMin = () => HOLD[S.tod] ?? riyadh();
const part = () => { const m = nowMin(); return m>=sunsetAt()||m<240?'eve':m>=720?'pm':'am'; };
const greetText = () => ({eve:t('Good evening','مساء الخير'),pm:t('Good afternoon','مساء الخير'),am:t('Good morning','صباح الخير')})[part()];
const greet = (cls='') => `<h1 class="greet ${cls}">${greetText()} <i aria-hidden="true">${part()==='eve'?'🌙':'☀️'}</i></h1>`;
const isIn = () => S.att==='work', inAt = () => S.inAt ?? nowMin();

/* header pieces */
const NAV = [['home','navHome',['Home','الرئيسية']],['my','navMe',['My jusur','جسوري']],['ch','navTeam',['My channels','قنواتي']]];
const ABOUT = ['about','lWeb',['About us','من نحن']];
const navHtml = about => [...NAV,...about?[ABOUT]:[]].map(n=>`<button data-a="nav:${n[0]}" aria-label="${T(n[2])}" ${n[0]==='home'?'aria-current="page"':''}>${ic(n[1])}<span>${T(n[2])}</span></button>`).join('');
const unread = () => S.notif==='none' ? 0 : D.notes.filter(n=>n.un).length+(S.notif==='many'?20:0);
const searchHtml = () => `<div class="find" role="search">${ic('search')}<input id="q" type="text" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="found" placeholder="${t('Search people','ابحث عن الأشخاص')}" aria-label="${t('Search people','ابحث عن الأشخاص')}"><kbd aria-hidden="true">/</kbd><div id="found" class="pop found" hidden></div></div>`;
const bellHtml = () => `<button class="rnd" data-a="pop:notes" aria-haspopup="dialog" aria-label="${t('Notifications','الإشعارات')}, ${unread()}">${ic('bell')}${unread()?`<em>${unread()}</em>`:''}</button>`;
const savedBtn = () => `<button class="rnd gl bx" data-a="pop:saved" aria-haspopup="dialog" aria-label="${t('Bookmarks','المحفوظات')}" title="${t('Bookmarks','المحفوظات')}">${ic('lSave')}</button>`;
const meHtml = () => `<button class="me" data-a="pop:me" aria-haspopup="dialog" aria-label="${t('Your profile','ملفك الشخصي')}"><img src="img/employee.jpg" alt=""></button>`;
const quickBtn = () => `<button class="qk" data-a="pop:quick" aria-haspopup="menu">${ic('menu')}<span>${t('Quick actions','إجراءات سريعة')}</span></button>`;
const aiBtn = () => `<button class="ai" data-a="panel:ai"><img src="img/ai-cut.png" alt=""><span>${t('Musaed AI','مساعد')}</span></button>`;
/* admin: the six areas of the current web menu (user's picture, 28 Dec 2026). The bar opens sideways, as on jusur-desktop.vercel.app */
/* the team's own icons; their library has no padlock alone, so Access has the locked folder */
const ADM = {service:'lService', access:'lAccess', content:'lForm', ops:'lSettings', notif:'lBell'};
const ADMIN = [['service',['Service|Management','إدارة|الخدمات']],['access',['Access|Management','إدارة|الصلاحيات']],['content',['Content|Management','إدارة|المحتوى']],['ops',['Operations|Management','إدارة|العمليات']],['notif',['Notifications|Management','إدارة|الإشعارات']]];
/* the button's icon follows jusur-desktop.vercel.app, in a thinner line (user, 28 Dec 2026, 17:01) */
ICONS.adminGrid = ['0 0 24 24','<g fill="none" stroke="currentColor" stroke-width=".85"><rect x="4" y="4.200" width="6.700" height="6.700" rx="1.300"/><rect x="4" y="13.300" width="6.700" height="6.700" rx="1.300"/><rect x="13.300" y="13.300" width="6.700" height="6.700" rx="1.300"/><rect x="13.700" y="4.600" width="5.900" height="5.900" rx="1.150" transform="rotate(45 16.650 7.550)"/></g>'];
const admin = () => `<div class="adm gl ${S.adm?'open':''}" role="group" aria-label="${t('Admin','الإدارة')}"><div class="adml" ${S.adm?'':'inert'}><div>${ADMIN.map((x,i)=>`<button data-a="admin:${i}" style="--i:${ADMIN.length-i}"><i>${ic(ADM[x[0]])}</i><span>${T(x[1]).replace('|','<br>')}</span></button>`).join('')}</div></div><button class="admb" data-a="adm" aria-expanded="${!!S.adm}" aria-label="${t('Admin','الإدارة')}" title="${t('Admin','الإدارة')}">${ic('adminGrid')}</button></div>`;
const QUICK = ['leave','room','adjust','letter'];
const icq = i => ic(i==='finger'?'finger':i);

/* check-in: one press-and-hold button, mouse, touch, Space or Enter */
function hold(cls=''){
 const done = S.att==='done', on = isIn(), tx = done?t('Day complete','اكتمل اليوم'):on?t('Hold to check out','اضغط مطولًا للخروج'):t('Hold to check in','اضغط مطولًا للدخول');
 return `<${done?'div':'button type="button" data-hold'} class="hb ${done?'done':on?'on':''} ${cls}" id="hb"><i class="hf" aria-hidden="true"></i><span class="hi">${ic(done?'done':'finger')}</span><s></s><b>${tx}</b><b class="hw" aria-hidden="true">${t('Keep holding','استمر بالضغط')}</b><span class="tm" dir="ltr" data-min>${hm(done||on?S.min:0)}</span></${done?'div':'button'}>`;
}
const failMsg = () => S.att==='failed'?`<div class="alert" role="alert">${ic('warning')}<div><b>${t('Check-in not recorded','لم يُسجَّل دخولك')}</b><span>${t("We couldn't reach the attendance system. Try again.",'تعذّر الوصول إلى نظام الحضور. حاول مرة أخرى.')}</span></div><button class="btn sm" data-a="retry">${t('Retry','إعادة')}</button></div>`:'';

/* time management */
const TM = [['c',1,['Not Adjusted Absent','غياب غير معدّل']],['y',3,['Remote Work Remaining','المتبقي من العمل عن بُعد']],['g',13,['Annual Leave Balance','رصيد الإجازة السنوية']]];
const dayW = n => t(n===1?'Day':'Days',n>10||n===1?'يوم':'أيام');
const tmCells = () => TM.map(s=>`<div class="tmc ${s[0]}"><p><b>${two(s[1])}</b> <em>${dayW(s[1])}</em></p><span>${T(s[2])}</span></div>`).join('');
const more = (act,label) => `<button class="more" data-a="${act}">${label||t('More','المزيد')}${chev()}</button>`;
const title = (n,act) => `<div class="hd"><h2>${n}</h2>${act?more(act):''}</div>`;

/* worklist */
/* the demo panel can show one kind only, nothing, or a failed load */
const kindOn = k => S.wl==='both'||S.wl===k, open_ = k => kindOn(k) ? D.work[k].filter(c=>!c.gone) : [], kindOf = c => D.work.tasks.includes(c)?'tasks':'reqs', byId = id => [...D.work.tasks,...D.work.reqs].find(c=>c.id===id);
const mix = () => { const a = open_('tasks'), b = open_('reqs'), o = []; for(let i=0;i<Math.max(a.length,b.length);i++){ if(a[i]) o.push(a[i]); if(b[i]) o.push(b[i]); } return o; };
const state = c => { const k = kindOf(c); return c.wait?['w',t('In Progress','قيد المعالجة')]:c.st==='rej'?['r',t('Rejected','مرفوض')]:c.st==='done'?['g',t('Completed','مكتمل')]:k==='reqs'?['w',t('In Progress','قيد المعالجة')]:['w',t('Pending','بانتظارك')]; };
const tag = c => kindOf(c)==='reqs'?`<span class="tag q">${t('Request','طلب')}</span>`:`<span class="tag">${t('Task','مهمة')}</span>`;
const when = c => T(kindOf(c)==='reqs'||c.st&&!c.wait?c.d:c.when||c.d);
const stHtml = c => { const s = state(c); return `<span class="stt ${s[0]}">${s[0]==='g'?ic('done'):s[0]==='r'?ic('close'):ln(L.clock)}${s[1]}</span>`; };
const card = c => `<button class="wc ${c.wait||c.st?'dim':''} ${c.st==='done'&&!c.wait?'fin':c.st==='rej'&&!c.wait?'rej':''}" data-a="item:${c.id}" ${c.wait?'disabled':''}><span class="wt">${tag(c)}<small>${when(c)}</small></span><b>${esc(T(c.n))}</b><i class="pg"></i><span class="wb">${stHtml(c)}<bdi>${c.id}</bdi></span></button>`;
const doneW = () => [...D.work.tasks,...D.work.reqs].filter(c=>c.st&&!c.wait).length;
const emptyW = () => `<div class="none"><i>${ic('done')}</i><b>${t('Nothing here yet','لا يوجد شيء حتى الآن')}</b><p>${t('You have no tasks or requests.','ليس لديك مهام أو طلبات.')}</p></div>`;
const errW = () => `<div class="none er" role="alert"><i>${ic('warning')}</i><b>${t("Couldn't load your worklist",'تعذّر تحميل قائمة العمل')}</b><p>${t('Check your connection and try again.','تحقق من الاتصال وأعد المحاولة.')}</p><button class="btn sm" data-a="retryWl">${t('Retry','إعادة المحاولة')}</button></div>`;
const skel = n => `<div class="skw" aria-busy="true" aria-label="${t('Loading','جاري التحميل')}">${'<i class="skc"><s></s><s></s><s></s></i>'.repeat(n)}</div>`;
/* what stands in for the cards when there are none to show */
const wlNote = n => S.wl==='load' ? skel(n) : S.wl==='err' ? errW() : mix().length ? '' : emptyW();
const wlGrid = () => { const m = wlNote(6); return m ? `<div class="wn ${S.wl}">${m}${S.wl==='err'||S.wl==='load'||!doneW()?'':allTile()}</div>` : `<div class="wg">${mix().slice(0,5).map(card).join('')+allTile()}</div>`; };
const facts = c => { const l = []; if(c.who) l.push([t('Requested by','مقدّم الطلب'),T(c.who)]); l.push([t('Details','التفاصيل'),T(c.d)]); if(c.when&&!c.st) l.push([c.ask?t('Received','وصلت'):t('Due','موعد الإنجاز'),T(c.when)]); if(c.by&&!c.st) l.push([t('Now with','حاليًا لدى'),T(c.by)]); return `<dl class="facts">${l.map(x=>`<div><dt>${x[0]}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl>`; };
const acts = (c,k) => c.st||kindOf(c)==='reqs'?'':c.ask?`<button class="btn line co" data-a="ask:rej:${c.id}">${t('Reject','رفض')}${k?'<kbd>R</kbd>':''}</button><button class="btn" data-a="ask:ok:${c.id}">${t('Approve','اعتماد')}${k?'<kbd>A</kbd>':''}</button>`:`<button class="btn" data-a="done:${c.id}">${t('Mark as done','تحديد كمنجزة')}${k?'<kbd>A</kbd>':''}</button>`;

/* events */
const evM = e => MONTHS[e.m%12], evShort = e => ar()?evM(e)[1]:evM(e)[0].slice(0,3), offs = n => t(n>1?'Days':'Day',n>1?'أيام':'يوم');
const evDate = e => `${T(DAYS[new Date(2026,e.m,e.d).getDay()])}${t(',','،')} ${e.d} ${T(evM(e))} ${e.m>11?2027:2026}`;
const hijri = e => { try{ return new Intl.DateTimeFormat((ar()?'ar':'en-GB')+'-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'long',year:'numeric'}).format(new Date(2026,e.m,e.d)); }catch{ return ''; } };
const evRow = e => `<button class="ev" data-a="event:${EVENTS.indexOf(e)}"><span class="dt"><b>${two(e.d)}</b><small>${evShort(e)}</small></span><span class="n"><b>${T(e.n)}</b><small>${t('Holiday','إجازة')}</small></span><span class="of"><b>${two(e.off)}</b><small>${offs(e.off)}</small></span></button>`;

/* Pulse V1.1: the worklist as rows, after the user's picture (28 Dec 2026, 15:41). Tasks first, then requests */
const WI = {doc:'lTask', cal:'lCal', trip:'lTrip', pc:'lPc', cert:'lCert', policy:'lPolicy'};
const wlTotal = () => ['tasks','reqs'].filter(k=>!mix().length||kindOn(k)).reduce((s,k)=>s+D.work[k].length,0);
const wlRow = c => { const q = kindOf(c)==='reqs', s = state(c), end = q||c.st||c.wait;
 return `<button class="wr" data-a="item:${c.id}" ${c.wait?'disabled':''}><i class="wri">${ic(WI[c.i]||WI.doc)}</i><span class="wrk ${q?'q':''}">${q?t('Ongoing request','طلب جارٍ'):c.st||c.wait?t('Task','مهمة'):t('Pending task','مهمة بانتظارك')}</span><span class="wrt"><b>${esc(T(c.n))}</b><small>${q?`<bdi>${c.id}</bdi> · ${T(c.d)}`:`${c.who?T(c.who)+' · ':''}${T(c.d)}`}</small></span>${end?`<span class="wrs ${s[0]}">${s[0]==='w'?t('Ongoing','جارٍ'):s[1]}</span>`:chev()}</button>`; };
const wlRows = () => S.wl==='load' ? `<div class="wrl" aria-busy="true" aria-label="${t('Loading','جاري التحميل')}">${'<i class="wr skc"><s></s><s></s></i>'.repeat(4)}</div>` : S.wl==='err' ? `<div class="wrl n">${errW()}</div>` : mix().length ? `<div class="wrl">${[...open_('tasks'),...open_('reqs')].slice(0,4).map(wlRow).join('')}</div>` : `<div class="wrl n">${emptyW()}</div>`;

/* highlights: cover -1 is Your 2026 Journey, 0 to 4 are the channels */
const RCT = ['Your 2026 Journey','قصتك في 2026'], ALLS = [-1,0,1,2,3,4];
const sName = i => i<0?T(RCT):T(STORIES[i].n), isSeen = i => !!D.seen[i];
const art = i => i<0?`<i class="rcv" dir="ltr"><b>20</b><b>${isSeen(-1)?27:26}</b><u></u></i>`:`<svg class="ia" style="--t:${-(i*2.8)}s" viewBox="${VB[STORIES[i].img]}" preserveAspectRatio="xMidYMid slice">${ART[STORIES[i].img]}</svg>`;
const cover = (i,x='') => `<button class="cv ${isSeen(i)?'seen':''}" data-a="${i<0?'recap':'story:'+i}" data-i="${i}" ${isSeen(i)?`aria-label="${sName(i)}, ${t('watched','تمت مشاهدتها')}"`:''}><span class="ar" aria-hidden="true">${art(i)}</span>${x}<span class="nm">${sName(i)}</span></button>`;
const headline = (i,k=0) => i<0?'':T(STORIES[i].p[k].h).replace(/\|/g,' ');
const allTile = () => { const e = !mix().length, n = e ? doneW() : ['tasks','reqs'].filter(kindOn).reduce((s,k)=>s+D.work[k].length,0); return `<button class="wc all" data-a="panel:list"><i>${ic('menu')}</i><b>${t('See all','عرض الكل')}</b><small>${n} ${e?t('finished','منتهية'):t('items','عناصر')}</small></button>`; };
/* hours this week: Sunday and Monday, plus what is worked today */
const weekMin = () => 1008+(isIn()||S.att==='done'?S.min:0);
/* Half Day Leave replaced Hours this week in the card (user, 28 Dec 2026, 16:51). The balance, 12, is from the user's picture */
const halfCell = () => `<div class="tmc p"><p><b>12</b> <em>${t('Left','متبقية')}</em></p><span>${t('Half Day Leave','إجازة نصف يوم')}</span></div>`;
