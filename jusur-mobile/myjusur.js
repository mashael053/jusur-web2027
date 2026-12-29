/* My jusur and My channels (user, 29 Dec 2026). The structure of today's jusur web, kept as it is, with the light touches of the app's
   Version 25 Dec V1.1: brand colours, white cards with rounded corners and a soft shadow, icons in lilac squares, the coral square, STC Forward */
const MJI = { /* line icons, 24 px, purple with a coral detail */
 card:'<path d="M3.500 6h17v12h-17z"/><path class="k" d="M7 10h3.500v4H7z"/><path d="M13 10.500h4.500M13 13.500h3"/>',
 bcard:'<path d="M4 5.500h16v13H4z"/><path d="M7.500 15c.6-1.700 1.700-2.500 3-2.500s2.400.8 3 2.500"/><circle cx="10.500" cy="9.800" r="1.700"/><path class="k" d="M15.500 9.500h1.500"/>',
 org:'<path d="M9.500 3.500h5v4h-5zM3.500 16.500h5v4h-5zM15.500 16.500h5v4h-5z"/><path class="k" d="M12 7.500v4.500M6 16.500v-2.500h12v2.500"/>',
 exit:'<path d="M14 4H5v16h9"/><path class="k" d="M10 12h10M16.500 8.500 20 12l-3.500 3.500"/>',
 cert:'<path d="M5.500 3.500h10l3 3v14h-13z"/><path d="M8.500 9h7M8.500 12h7"/><path class="k" d="M8.500 15.500h4"/>',
 conf:'<path d="M6 4.500h12v16H6z"/><path d="M9 3.500h6v2.500H9z"/><path class="k" d="m9.500 13 2 2 3.500-4"/>',
 bank:'<path d="M3.500 9.500 12 4.500l8.500 5zM5 20h14M6.500 11v6.500M10 11v6.500M14 11v6.500M17.500 11v6.500"/><path class="k" d="M3.500 20h17"/>',
 phone:'<path d="M7.500 3h9v18h-9z"/><path class="k" d="M11 18h2"/>',
 cal:'<path d="M4 6h16v14H4zM4 10h16M8 3.500v4M16 3.500v4"/><path class="k" d="M8 13.200v.1M12 13.200v.1M16 13.200v.1"/>',
 target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path class="k" d="M12 2.500v4M12 17.500v4M2.500 12h4M17.500 12h4"/>',
 eye:'<path d="M2.500 12C5 7.500 8.300 5.500 12 5.500s7 2 9.500 6.500c-2.500 4.500-5.800 6.500-9.500 6.500S5 16.500 2.500 12z"/><circle class="k" cx="12" cy="12" r="3"/>',
 eyeoff:'<path d="M2.500 12C5 7.500 8.300 5.500 12 5.500s7 2 9.500 6.500c-2.500 4.500-5.800 6.500-9.500 6.500S5 16.500 2.500 12z"/><path class="k" d="M4 4l16 16"/>',
 house:'<path d="M4 11 12 4l8 7"/><path d="M6 9.500V20h12V9.500"/><path class="k" d="M10 20v-5.500h4V20"/>',
 hand:'<path d="M3 13.500h3.500V20H3z"/><path d="M6.500 14.500h4.200c1 0 1.800.8 1.800 1.800H9.500M12.500 16.300l5-2c1-.4 2 .4 2 1.400L13 19.500H6.500"/><path class="k" d="M12 4h8v6.500h-8z"/>',
 car:'<path d="M4 15.500V12l2-5h12l2 5v3.500zM4 12h16"/><circle cx="7.500" cy="17.500" r="1.500"/><circle cx="16.500" cy="17.500" r="1.500"/><path class="k" d="M9.500 9.500h5"/>',
 grad:'<path d="M2.500 9.500 12 5l9.500 4.500L12 14z"/><path d="M6.500 11.500V16c3 2.500 8 2.500 11 0v-4.500"/><path class="k" d="M21.500 9.500v5"/>',
 baby:'<path d="M5 6.500h7v7H5zM12 6.500h4.500l2-3"/><path d="M5 13.500c0 2 1.500 3.500 3.500 3.500h4c2 0 3.500-1.500 3.500-3.500V6.500"/><circle class="k" cx="7.500" cy="19" r="1.500"/><circle class="k" cx="14.500" cy="19" r="1.500"/>',
 gift:'<path d="M4 9h16v4H4zM5.500 13h13v7.500h-13zM12 9v11.500"/><path class="k" d="M12 9c-1-3-5-4-5-1.500S11 9 12 9zm0 0c1-3 5-4 5-1.500S13 9 12 9z"/>',
 ceo:'<path d="M3.500 4.500h17v12h-10l-4 3.500v-3.500h-3z"/><path class="k" d="M7.500 12.500v-4h2M7.500 10.500h1.500M11.500 8.500v4M13.500 8.500h2.500v4h-2.500z"/>',
 touch:'<path d="M3.500 4.500h17v12h-10l-4 3.500v-3.500h-3z"/><path class="k" d="M7.500 9h3v3h-3zM13.500 10.500a1.500 1.500 0 1 0 3 0 1.500 1.500 0 1 0-3 0"/>',
 idea:'<path d="M3.500 4.500h17v12h-10l-4 3.500v-3.500h-3z"/><path class="k" d="M12 7.500a2.500 2.500 0 0 1 1.500 4.500v1h-3v-1A2.500 2.500 0 0 1 12 7.500z"/>',
 griev:'<path d="M3.500 4.500h17v12h-10l-4 3.500v-3.500h-3z"/><path class="k" d="M9.500 12.500c1.500-1.500 3.500-1.500 5 0M9.500 9h.1M14.500 9h.1"/>',
 inq:'<path d="M3.500 4.500h17v12h-10l-4 3.500v-3.500h-3z"/><path class="k" d="M10 8.500a2 2 0 1 1 2.500 2c-.5.2-.5.6-.5 1.200M12 13.800v.1"/>',
 comm:'<path d="M3.500 4.500h17v12h-10l-4 3.500v-3.500h-3z"/><path class="k" d="M7.500 8h9v5h-9zM7.500 13l9-5"/>',
 itissue:'<path d="M3.500 4.500h17v12h-10l-4 3.500v-3.500h-3z"/><path class="k" d="M12 7.500l3.500 6h-7zM12 10v1.500"/>',
 members:'<circle cx="12" cy="7.500" r="2.500"/><circle cx="5.500" cy="9.500" r="2"/><circle cx="18.500" cy="9.500" r="2"/><path d="M7.500 18.500c0-3 2-5 4.500-5s4.500 2 4.500 5zM2.500 17.500c0-2 1.300-3.500 3-3.500M21.500 17.500c0-2-1.300-3.500-3-3.500"/>',
 apply:'<path d="M18 13.500V20H4V6h6.500"/><path class="k" d="M9 15l.8-3.300 7.500-7.500 2.500 2.500-7.500 7.500z"/>',
 health:'<path d="M3.500 20h17M6 20v-5M10 20v-7M14 20v-4M18 20V9.500"/><circle class="k" cx="7" cy="7" r="3"/><path class="k" d="m5.800 7 .9.9 1.600-1.700"/>',
 prod:'<path d="M6 3.500h9l3 3v14H6z"/><path d="M9 9h6M9 12h6M9 15h3"/><path class="k" d="m13.500 16.500 1.500 1.500 3-3"/>',
 heart:'<path class="k" d="M12 20s-8-4.500-8-10.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500C20 15.500 12 20 12 20z"/>',
 safety:'<path d="M4 11h3.500v9H4zM7.500 12l3-6c1.500 0 2.500 1 2 3l-.5 2h5c1 0 1.800 1 1.500 2l-1.500 6c-.2.700-.8 1-1.500 1h-8"/><path class="k" d="M15 3.500h5v4h-5z"/>',
 train:'<path d="M6 3.500h9l3 3v14H6z"/><path d="M9 8.500h6M9 11.500h4"/><circle class="k" cx="13.500" cy="15.500" r="2"/><path class="k" d="m12.500 17.200-.5 3 1.500-1 1.500 1-.5-3"/>',
 culture:'<circle cx="6" cy="6.500" r="1.800"/><circle cx="12" cy="6.500" r="1.800"/><circle cx="18" cy="6.500" r="1.800"/><path d="M4 20v-8.500h4V20M10 20v-8.500h4V20M16 20v-8.500h4V20"/><path class="k" d="M3 20h18"/>',
 it:'<path d="M3.500 5h12v9h-12zM7 17.500h5M9.500 14v3.500"/><path class="k" d="M17.500 8h3v11h-3z"/>',
 legal:'<path d="M12 4v15M7 19h10M5 7h14"/><path d="M7 7l-3 6.500c0 1.400 1.300 2.500 3 2.500s3-1.100 3-2.500L7 7ZM17 7l-3 6.500c0 1.400 1.300 2.500 3 2.500s3-1.100 3-2.500L17 7Z"/><path class="k" d="M4 13.500h6M14 13.500h6"/>', facility:'<path d="M5 20V9l5-3v14M10 20V4h6v16M16 20v-9h3.500v9"/><path class="k" d="M3 20h18"/>',
 hr:'<circle cx="6.500" cy="7.500" r="2"/><circle cx="12" cy="6.500" r="2"/><circle cx="17.500" cy="7.500" r="2"/><path d="M3.500 14c0-1.700 1.300-3 3-3s3 1.300 3 3M14.500 14c0-1.700 1.300-3 3-3s3 1.300 3 3"/><path class="k" d="M9 20c0-2 1.300-3.500 3-3.500s3 1.500 3 3.500"/>',
 sales:'<path d="M4 4.500h16v10H4zM12 14.500V18M8 20.500l4-2.500 4 2.500"/><path class="k" d="M8 11.500l2.500-2.500 2 1.500L16 7.500"/>',
 admin:'<path d="M6 4.500h12v16H6z"/><path d="M9 3.500h6v2.500H9zM9 10h6M9 13h6"/><path class="k" d="M9 16h3.500"/>',
 docs:'<path d="M4 7h16v12.500H4zM4 10.500h16"/><path d="M7.500 7V4.500h9V7"/><path class="k" d="M9.500 14h5"/>',
 apps:'<path d="M4 4h6.500v6.500H4zM13.500 4H20v6.500h-6.500zM4 13.500h6.500V20H4z"/><path class="k" d="M13.500 13.500H20V20h-6.500z"/>',
 alert:'<circle cx="12" cy="12" r="8.500"/><path class="k" d="M12 7.500v5.500M12 16v.1"/>',
 ok:'<circle cx="12" cy="12" r="8.500"/><path d="m8.500 12.200 2.400 2.300 4.600-4.700"/>'
};
const mi = (k, c='') => `<svg class="lx mji ${c}" viewBox="0 0 24 24" aria-hidden="true">${MJI[k]}</svg>`;
const sqi = k => `<i class="mjq">${mi(k)}</i>`;
const SAR = n => t(`${n} SAR`,`${n} ريال`);
const hideN = (on, v) => on ? '<span class="mjdots" aria-label="hidden">••••••</span>' : v;
const MJ_MONTHS = [['October 2026','أكتوبر 2026'],['November 2026','نوفمبر 2026'],['December 2026','ديسمبر 2026']];
const MJ_PAY = [[37300,42100,4800],[37300,41800,4500],[38100,42900,4800]];
Object.assign(S, {mjM: 2, mjT: 0, mjFin: false, mjPerf: false, pfR: 'auto'});
/* Performance as the app now has it (user, 29 Dec 17:18, HRIS): the year, then the 2026 result. Before Your 2026 Journey is watched the
   result waits behind it; after, the rating and what it means, with Grievance while the window is open. The demo bar can set each state */
const pfState = () => (S.fyr && S.fyr < 2026) ? 'closed' : (S.pfR === 'auto' || ['start','mid','end'].includes(S.pfR)) ? (isSeen(-1) ? 'open' : 'ready') : S.pfR;
/* through the year (user, 17:27): start = objective setting open, mid = mid-year evaluation open, end = end-year evaluation open, each earlier stage completed; after the year comes the result */
const PFST = ['start','mid','end'];
const pfLine = (st, hp) => { const k = PFST.indexOf(st); /* the first design of the link, unchanged (user, 17:31); only which stage is open moves */
 const step = (i, ic, n) => { const c = i < k ? 'done' : i === k ? 'on' : ''; return `<li class="${c}"><span class="mjsi">${mi(ic)}</span><b>${n}</b><i class="mjdot"></i><em>${hp ? '••••' : c === 'done' ? t('Completed','مكتمل') : c === 'on' ? t('Not submitted','لم يُقدّم') : t('Not started yet','لم يبدأ بعد')}</em>${c === 'done' ? `<button class="btn line sm" data-a="mjsvc:obj">${t('View','عرض')}</button>` : `<button class="btn line ${c ? 'co' : ''} sm" ${c ? 'data-a="mjsvc:obj"' : 'disabled'}>${t('Add','إضافة')}</button>`}</li>`; };
 return `<ol class="mjperf">${step(0, 'target', t('Objective setting','تحديد الأهداف'))}${step(1, 'cal', t('Mid-year evaluation','تقييم منتصف العام'))}${step(2, 'cal', t('End-year evaluation','تقييم نهاية العام'))}</ol>`; };
const pfSec = hp => { const st = pfState();
 const body = PFST.includes(st) ? pfLine(st, hp) : st === 'ready' ? `<div class="pfr"><i class="pf26" dir="ltr"><b>20</b><b>26</b><u></u></i><div><h3>${hp ? '••••••••' : t('Your 2026 result is ready','نتيجتك لعام 2026 جاهزة')}</h3><p>${hp ? '•••• •••• •••• ••••' : t('It is revealed only in Your 2026 Journey. Watch your year to see it.','استعرض نتيجة الأداء من خلال رحلتك لسنة 2026.')}</p></div><button class="btn pfb" data-a="recap"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5v9l7.5-4.5z" fill="currentColor"/></svg>${t('Watch my journey','شاهد رحلتي')}</button></div>`
  : `<div class="pfres"><h3>${hp ? '••••••' : t('Leading','رائد')}</h3><p>${hp ? '•••• •••• •••• ••••' : t('Proactive in taking advantage of opportunities, agile and flexible at work and open to challenges, inventive in finding better ways to carry out tasks, fresh and embracing change.','استباقي في اغتنام الفرص، مرن في العمل ويتقبل التحديات، مبتكر في إيجاد طرق أفضل لإنجاز المهام، متجدد ويتبنى التغيير.')}</p>${st === 'open' ? `<button class="btn pfb" data-a="mjsvc:griev">${t('Grievance','تظلّم')}</button>` : ''}</div>`;
 if (PFST.includes(st)) return `<section class="box mjc mjpfs">${mjHead(t('Performance','الأداء'), eyeB('perf', hp) + `<div class="mjmo one"><span>${mi('cal')}<b>2026</b></span></div>`, 'mjsvc:team', t('Team performance','أداء الفريق'))}${body}</section>`;
 return `<section class="box mjc mjpfs">${mjHead(t('Performance','الأداء'), eyeB('perf', hp), 'mjsvc:team', t('Team performance','أداء الفريق'))}<button class="mjmo2 pfy" data-a="mjsvc:year" aria-label="${t('Year 2026, choose another year','سنة 2026، اختر سنة أخرى')}"><span>${mi('cal')}<b>2026</b></span>${ln(L.down)}</button>${body}</section>`; };
A.pfR = v => { S.pfR = v; draw(); };
/* the app's financial card: the three tabs share the month bar, the figures follow the tab (as in the app, V1.1) */
const MJ_FT = [{n:['Payments','المدفوعات'], i:'card', f:[['Net','الصافي'],['Earning','الدخل'],['Deduction','الخصم']], v:m => MJ_PAY[m]},
 {n:['Installment','الأقساط'], i:'bank', f:[['Paid','المدفوع'],['Total','الإجمالي'],['Remaining','المتبقي']], v:m => [130000 + 2000*(m-2), 214000, 84000 - 2000*(m-2)]},
 {n:['Etisalaty Flex','اتصالاتي فلكس'], i:'phone', f:[['Compensation','التعويض'],['Total','الإجمالي'],['Invoices','الفواتير']], v:m => [1000, [1550,1480,1600][m], [550,480,600][m]]}];
const eyeB = (k, on) => `<button class="mjeye" data-a="mjeye:${k}" aria-pressed="${on}" aria-label="${on ? t('Show figures','إظهار الأرقام') : t('Hide figures','إخفاء الأرقام')}">${mi(on ? 'eyeoff' : 'eye')}</button>`;
const mjHead = (h, extra = '', act = '', label = '') => `<div class="mjh"><h2>${h}</h2>${extra}${act ? `<button class="more" data-a="${act}">${label || t('More','المزيد')}${chev()}</button>` : ''}</div>`;
const mjAct = (k, n, a) => `<button class="mjact" data-a="${a}">${sqi(k)}<span>${n}</span></button>`;

function myPage(){
 const m = S.mjM, hf = S.mjFin, hp = S.mjPerf, ft = MJ_FT[S.mjT], fv = ft.v(m);
 const fig = (n, v, c) => `<div><dt>${n}</dt><dd class="${c}">${hideN(hf, SAR(v.toLocaleString('en-US')))}</dd></div>`;
 const col = (rows, name, act) => `<div class="mjcol"><dl>${rows}</dl><button class="mjtab" data-a="${act}">${name}</button></div>`;
 const step = (k, n, st, cls, btn) => `<li class="${cls}"><span class="mjsi">${mi(k)}</span><b>${n}</b><i class="mjdot"></i><em>${hp ? '••••' : st}</em>${btn}</li>`;
 const loan = (k, n, b, a) => `<div class="mjtile">${sqi(k)}<b>${n}</b><button class="btn line co sm" data-a="${a}">${b}</button></div>`;
 const pol = (n, need) => `<button class="mjpol ${need ? 'no' : ''}" data-a="mjsvc:policy">${mi(need ? 'alert' : 'ok', need ? 'red' : 'grn')}<span><b>${n}</b>${need ? `<small>${t('Needs your acknowledgement','تحتاج إقرارك')}</small>` : ''}</span>${chev()}</button>`;
 return `<div class="mjp">
 <section class="box mjc mjprof">${mjHead(t('My profile','ملفي الشخصي'), '', 'mjsvc:profile')}
  <div class="mjpr"><div class="mjwho"><img src="img/employee.jpg" alt=""><div><b>${t('Faisal Al-Harbi','فيصل الحربي')} <em>L5</em></b><span>${t('Senior product specialist, Digital Channels','أخصائي منتجات أول، القنوات الرقمية')}</span></div></div>
  <dl class="mjinfo"><div><dt>${t('Sector','القطاع')}</dt><dd>${t('Digital Channels','القنوات الرقمية')}</dd></div><div><dt>${t('Manager','المدير')}</dt><dd>${t('Faisal Al-Qahtani','فيصل القحطاني')}</dd></div></dl>
  <div class="mjacts">${mjAct('card', t('Employee cards','بطاقات الموظف'), 'mjsvc:cards')}${mjAct('bcard', t('Business card','بطاقة العمل'), 'mjsvc:bcard')}${mjAct('org', t('Organization','الهيكل التنظيمي'), 'mjsvc:org')}${mjAct('exit', t('Resignation','الاستقالة'), 'mjsvc:resign')}</div></div></section>
 <section class="box mjc mjfc">${mjHead(t('Financial','المالية'), eyeB('fin', hf), 'mjsvc:fin', t('Details','التفاصيل'))}
  <div class="mjmo2"><button data-a="mjmo:-1" ${m <= 0 ? 'disabled' : ''} aria-label="${t('Previous month','الشهر السابق')}">${chev()}</button><span>${mi('cal')}<b aria-live="polite">${T(MJ_MONTHS[m])}</b></span><button data-a="mjmo:1" ${m >= 2 ? 'disabled' : ''} aria-label="${t('Next month','الشهر التالي')}">${chev()}</button></div>
  <div class="mjfg" aria-live="polite">${ft.f.map((n, k) => `<div class="${'pgc'[k]}"><b dir="ltr">${hf ? '••••••' : fv[k].toLocaleString('en-US')}</b><span>${T(n)} · ${t('SAR','ريال')}</span></div>`).join('')}</div>
  <div class="mjft" role="tablist" aria-label="${t('Financial','المالية')}">${MJ_FT.map((x, k) => `<button role="tab" aria-selected="${k === S.mjT}" data-a="mjtab:${k}" ${k === S.mjT ? '' : `aria-label="${T(x.n)}"`}>${mi(x.i)}<span>${T(x.n)}</span></button>`).join('')}</div>
  <div class="mjfs">${[['cert', t('Salary certificate','شهادة راتب'), 'form:letter'], ['conf', t('Salary confirmation','تثبيت راتب'), 'mjsvc:conf'], ['bank', t('Manage bank accounts','إدارة الحسابات البنكية'), 'mjsvc:iban']].map(x => `<button data-a="${x[2]}">${sqi(x[0])}<span>${x[1]}</span></button>`).join('')}</div></section>
 ${pfSec(hp)}
 <div class="mjg2"><section class="box mjc">${mjHead(t('Loan and benefit','القروض والمزايا'))}
  <div class="mjtiles">${loan('house', t('Home loan','القرض السكني'), t('Apply','تقديم'), 'mjsvc:home')}${loan('hand', t('Interest-free loan','قرض بدون فوائد'), t('Apply','تقديم'), 'mjsvc:free')}${loan('car', t('Car loan','قرض السيارة'), t('Apply','تقديم'), 'mjsvc:car')}${loan('grad', t('Education allowance','بدل التعليم'), t('Apply','تقديم'), 'mjsvc:edu')}${loan('baby', t('Nursery allowance','بدل الحضانة'), t('Register','تسجيل'), 'mjsvc:nursery')}${loan('gift', t('Marriage gift','هدية الزواج'), t('Register','تسجيل'), 'mjsvc:marriage')}</div></section>
 <section class="box mjc">${mjHead(t('Policies','السياسات'))}
  <div class="mjpols">${pol(t('Cybersecurity Acceptable Usage','الاستخدام المقبول للأمن السيبراني'), !S.mjPol)}${pol(t('Code of Ethics and Business Conduct','مدونة الأخلاق وقواعد السلوك المهني'))}${pol(t('Conflict of Interest and Related Parties Transactions','تعارض المصالح وتعاملات الأطراف ذات العلاقة'))}${pol(t('Anti-fraud, Corruption and Bribery','مكافحة الاحتيال والفساد والرشوة'))}${pol(t('Whistle Blowing','الإبلاغ عن المخالفات'))}${pol(t('Data Privacy','خصوصية البيانات'))}</div></section></div>
 </div>`;
}

function chPage(){
 const voice = [['ceo', t('Contact CEO','تواصل مع الرئيس'), 'ceo'], ['touch', t('Let’s keep in touch','خلك قريب'), 'touch'], ['idea', t('My suggestions','اقتراحاتي'), 'idea'], ['griev', t('Grievance','تظلّم'), 'griev'], ['inq', t('Inquiries','استفسارات'), 'inq'], ['comm', t('Commission objection','اعتراض على العمولة'), 'comm'], ['itissue', t('IT issue','مشكلة تقنية'), 'itissue']];
 const goals = [['health', t('Improve health level','تحسين المستوى الصحي')], ['prod', t('Increase productivity and efficiency','رفع الإنتاجية والكفاءة')], ['heart', t('Improve the work environment','تحسين بيئة العمل')], ['safety', t('Provide safety means','توفير وسائل السلامة')], ['train', t('Develop training programs','تطوير البرامج التدريبية')], ['culture', t('Improve the cultural and social level','تحسين المستوى الثقافي والاجتماعي')]];
 const sup = [['it', t('IT support','الدعم التقني')], ['facility', t('Facility management','إدارة المرافق')], ['hr', t('HR support','دعم الموارد البشرية')], ['sales', t('Sales support','دعم المبيعات')], ['legal', t('Legal services','الخدمات القانونية')]];
 return `<div class="mjp">
 <section class="box mjc mjvo">${mjHead(t('Employee voice','صوت الموظف'))}<div class="mjvoice">${voice.map(v => `<button class="mjv" data-a="mjsvc:${v[2]}">${sqi(v[0])}<span>${v[1]}</span></button>`).join('')}</div></section>
 <section class="box mjc mjmk">${mjHead(t('Maak committee','لجنة معك'))}<div class="mjmaak"><div class="mjlogo"><b class="maak" dir="rtl">معك<i></i></b><div class="mjmb"><button data-a="mjsvc:members">${mi('members')}<span>${t('Members','الأعضاء')}</span>${chev()}</button><button data-a="mjsvc:maak">${mi('apply')}<span>${t('Apply','قدّم طلب')}</span>${chev()}</button></div></div>
  <fieldset class="mjgoals"><legend>${t('Committee objectives','أهداف اللجنة')}</legend>${goals.map(g => `<div>${sqi(g[0])}<span>${g[1]}</span></div>`).join('')}</fieldset></div></section>
 <section class="box mjc">${mjHead(t('Support services','خدمات الدعم'))}<div class="mjsup">${sup.map(s => `<button class="mjv" data-a="mjsvc:sup">${sqi(s[0])}<span>${s[1]}</span></button>`).join('')}</div></section>
 <div class="mjg2 mjbig">${[['docs', t('Document center','مركز المستندات'), t('Here you can find channels documents','هنا تجد مستندات قنوات')], ['apps', t('Applications','التطبيقات'), t('Navigate all channels applications','تصفّح جميع تطبيقات قنوات')]].map(b => `<button class="box mjbt" data-a="mjsvc:${b[0]}"><i>${mi(b[0])}</i><span><b>${b[1]}</b><small>${b[2]}</small></span>${chev()}</button>`).join('')}</div>
 </div>`;
}

/* a simple request panel for each service, as in the app's request forms */
const MJ_SVC = {ceo:['Contact CEO','تواصل مع الرئيس'], touch:['Let’s keep in touch','خلك قريب'], idea:['My suggestions','اقتراحاتي'], griev:['Grievance','تظلّم'], inq:['Inquiry','استفسار'], comm:['Commission objection','اعتراض على العمولة'], itissue:['IT issue','مشكلة تقنية'], maak:['Maak committee request','طلب لجنة معك'], sup:['Support request','طلب دعم'], conf:['Salary confirmation','تثبيت راتب'], iban:['IBAN update','تحديث الآيبان'], stcpay:['stc pay account','حساب stc pay'], home:['Home loan','القرض السكني'], free:['Interest-free loan','قرض بدون فوائد'], car:['Car loan','قرض السيارة'], edu:['Education allowance','بدل التعليم'], nursery:['Nursery allowance','بدل الحضانة'], marriage:['Marriage gift','هدية الزواج'], obj:['Objective setting','تحديد الأهداف'], resign:['Resignation','الاستقالة']};
PANELS.mjsvc = k => { const n = MJ_SVC[k]; return [T(n), `<form id="form" data-f="mjform:${k}"><label class="fld"><span>${t('Details','التفاصيل')}</span><textarea rows="5"></textarea></label><label class="fld"><span>${t('Attachment (optional)','مرفق (اختياري)')}</span><input type="text" value="${t('No file chosen','لم يتم اختيار ملف')}"></label></form>`, `<button class="btn" type="submit" form="form">${t('Submit request','إرسال الطلب')}</button>`]; };
document.addEventListener('submit', e => { const f = e.target; if (!f.dataset.f?.startsWith('mjform:')) return; e.stopImmediatePropagation(); e.preventDefault(); const k = f.dataset.f.split(':')[1], id = addReq(MJ_SVC[k]); over = null; drawOver(); draw(); toast(t(`Request ${id} submitted`,`تم إرسال الطلب ${id}`)); }, true);

Object.assign(A, {
 mjeye(k){ if (k === 'fin') S.mjFin = !S.mjFin; else S.mjPerf = !S.mjPerf; draw(); $(`[data-a="mjeye:${k}"]`)?.focus({preventScroll:true}); },
 mjtab(k){ S.mjT = +k; draw(); $(`[data-a="mjtab:${k}"]`)?.focus({preventScroll:true}); },
 mv(n){ S.mv = +n; const u = new URL(location.href); u.searchParams.delete('opt'); S.mv === 2 ? u.searchParams.set('mv', 2) : u.searchParams.delete('mv'); history.replaceState(null, '', u); draw(); },
 mjmo(d){ S.mjM = Math.max(0, Math.min(2, S.mjM + +d)); draw(); },
 mjsvc(k){ if (MJ_SVC[k]) return openOver('panel','mjsvc',k); if (k === 'policy') { S.mjPol = true; draw(); return toast(t('Policy acknowledged','تم الإقرار بالسياسة')); }
  toast(t('This page comes in the next sprint','هذه الصفحة في السبرنت القادم')); }
});

/* the side menu opens the two pages; Home goes back */
const mjNav = A.nav;
A.nav = n => { if (n === 'my' || n === 'ch' || n === 'about') { S.page = n; S.ai = false; pageUrl(true); draw(); scrollTo(0,0); if (!calm()) $('#app').animate([{opacity:.2},{opacity:1}],{duration:240}); return; }
 if (n === 'home' && (S.page === 'my' || S.page === 'ch' || S.page === 'about')) { S.page = null; pageUrl(true); draw(); scrollTo(0,0); return; } mjNav(n); };
function mjShell(){
 if (S.page === 'about') { const h = cShell(`<div class="mjz">${aboutPage2()}</div>`); return h.replace(/ aria-current="page"/g, '').replace('data-a="nav:about"', 'data-a="nav:about" aria-current="page"'); }
 const body = S.page === 'my' ? myPage() : chPage(), title = S.page === 'my' ? t('My jusur','جسوري') : t('My channels','قنواتي');
 const cur = h => h.replace(/ aria-current="page"/g, '').replace(`data-a="nav:${S.page}"`, `data-a="nav:${S.page}" aria-current="page"`);
 return cur(cShell(`<div class="mjz">${S.page === 'my' ? myPageF() : chPageF()}</div>`)); /* the agreed version, 29 Dec 17:59 */
 if (S.mv === 2) return cur(cShell(`<div class="mjz">${S.page === 'my' ? myPage2() : `<h1 class="mjt">${title}</h1>${chPage2()}`}</div>`)); /* Option 2: aligned with the app */
 return cur(cShell(`<div class="mjz">${S.page === 'my' ? v2(body) : `<h1 class="mjt">${title}</h1>${body}`}</div>`)); /* one version (user, 29 Dec 02:36): My jusur from Option 2, My channels from Option 1 */
}

/* Version 2 (user, 29 Dec): as in the app, the top of each page sits on purple. My jusur: the person on the purple and an
   overview card across its edge. My channels: Employee voice on the purple, Maak across the edge. Both inside Original 6 */
function v2(body){
 const top = s => `<div class="v2h">${s}</div><div class="v2r">`;
 if (S.page === 'my') {
  const tile = (k, n, a) => `<button data-a="${a}">${sqi(k)}<span>${n}</span></button>`;
  return top(`<div class="g5who"><button class="g5ph" data-a="mjsvc:photo" aria-label="${t('Change photo','تغيير الصورة')}"><img src="img/employee.jpg" alt=""></button><div><h1>${t('Faisal Al-Harbi','فيصل الحربي')} <em>L5</em></h1><p>${t('Senior product specialist','أخصائي منتجات أول')}</p></div></div>
  <section class="box g5ov" aria-label="${t('Overview','نظرة عامة')}"><dl><div><dt>${t('Sector','القطاع')}</dt><dd>${t('Digital Channels','القنوات الرقمية')}</dd></div><div><dt>${t('Manager','المدير')}</dt><dd>${t('Faisal Al-Qahtani','فيصل القحطاني')}</dd></div></dl>
  <div class="g5q">${tile('card', t('Employee cards','بطاقات الموظف'), 'mjsvc:cards')}${tile('bcard', t('Business card','بطاقة العمل'), 'mjsvc:bcard')}${tile('org', t('Organization','الهيكل التنظيمي'), 'mjsvc:org')}${tile('exit', t('Resignation','الاستقالة'), 'mjsvc:resign')}</div>
  <button class="g5more" data-a="mjsvc:profile">${t('My profile','ملفي الشخصي')}${chev()}</button></section>`) + body.replace(/<section class="box mjc mjprof">[\s\S]*?<\/section>/, '') + '</div>';
 }
 const voice = body.match(/<div class="mjvoice">[\s\S]*?<\/div><\/section>/)[0].replace('</section>', ''), maak = body.match(/<div class="mjmaak">[\s\S]*?<\/fieldset><\/div>/)[0];
 return `<h1 class="mjt">${t('My channels','قنواتي')}</h1>` + top(`  <section class="g5vo" aria-label="${t('Employee voice','صوت الموظف')}"><h2>${t('Employee voice','صوت الموظف')}</h2>${voice}</section>
  <section class="box g5mk">${mjHead(t('Maak committee','لجنة معك'))}${maak}</section>`).replace('class="v2h"', 'class="v2h ch"') + body.replace(/<section class="box mjc mjvo">[\s\S]*?<\/section>/, '').replace(/<section class="box mjc mjmk">[\s\S]*?<\/section>/, '') + '</div>';
}


