/* GM comments (30 Dec 2026), as in Abdulaziz's Figma "jusur 27 WEB":
   My jusur: profile = three purple blocks (person, level/sector/manager, four action tiles with an arrow); Loan and benefit shows one row and More opens the next rows below; Policies in two columns with bigger icons.
   My channels: Employee voice as purple cards with a line illustration and an arrow; Support services as white cards with a coral chevron after the name */
const GCH = '<svg class="gch2" viewBox="0 0 20 20" aria-hidden="true"><path d="M8 5l5 5-5 5"/></svg>';
const GARR = '<svg class="garr" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 16 16 8M9.500 8H16v6.500"/></svg>';
function fProfile(){
 const tile = (k, n, a) => `<button class="gact" data-a="${a}"><svg class="lx" viewBox="0 0 24 24" aria-hidden="true">${MJI[k]}</svg><i class="gln1" aria-hidden="true"></i><span>${n}${GCH}</span></button>`;
 return `<section class="gprs"><h2 class="gh"><button data-a="mjsvc:profile">${t('My profile','ملفي الشخصي')}${chev()}</button></h2><div class="gpr">
 <div class="gwho"><img src="img/employee.jpg" alt=""><div><b>${t('Faisal Al-Harbi','فيصل الحربي')}</b><span>${t('Senior product specialist','أخصائي منتجات أول')}</span></div><i class="gbar" aria-hidden="true"><u></u></i></div>
 <dl class="ginfo"><div><dt>${t('Level','المستوى')}</dt><dd>L5</dd></div><div><dt>${t('Sector','القطاع')}</dt><dd>${t('Digital Channels','القنوات الرقمية')}</dd></div><div><dt>${t('Manager','المدير')}</dt><dd>${t('Faisal Al-Qahtani','فيصل القحطاني')}</dd></div></dl>
 <div class="gacts">${tile('card', t('Employee cards','بطاقات الموظف'), 'mjsvc:cards')}${tile('bcard', t('Business card','بطاقة العمل'), 'mjsvc:bcard')}${tile('org', t('Organization','الهيكل التنظيمي'), 'mjsvc:org')}${tile('exit', t('Resignation','الاستقالة'), 'mjsvc:resign')}</div></div></section>`;
}
A.lnMore = () => { S.lnMore = !S.lnMore; draw(); };
/* Employee voice illustrations: white lines with a coral accent */
const GV = {
 ceo:'<path d="M44 20a4 4 0 1 0 0 .1M40 26h8l2 30h-12zM41 56l-2 12M47 56l1 12M48 30l8 6"/><rect class="c" x="55" y="31" width="7" height="7"/><path d="M66 18h26v15H74l-4 4v-4h-4z"/><path d="M71 23h16M71 28h10"/>',
 kit:'<path d="M38 18h22v13H44l-4 4v-4h-2z"/><path d="M43 23h12M43 27h8"/><path class="c" d="M66 18h22v13h-2v4l-4-4H66z"/><path d="M40 52l10-10 8 3 8-3 12 12-14 14-7-5-7 5z"/><path d="M50 42l9 9M58 45l-6 6 4 4 6-6"/>',
 idea:'<path d="M40 22h20v12H46l-4 4v-4h-2z"/><path d="M45 27h10"/><path d="M70 22a3.500 3.500 0 1 0 0 .1M67 28h7l1 18h-9zM68 46l-2 20M73 46l2 20M74 31l6-8"/><path class="c" d="M80 13v10l7-3-7-3"/>',
 griev:'<path d="M46 22a3.500 3.500 0 1 0 0 .1M43 28h7l2 18h-11zM44 46l-3 20M49 46l2 20M50 31l8 2"/><path d="M60 20a3.500 3.500 0 1 0 0 .1M57 26h7l1 18h-9zM58 44l-2 22M63 44l2 22"/><path d="M68 22h24v14H68z"/><path class="c" d="M70 24h20v4H70z"/><path d="M71 32h14"/>',
 inq:'<path d="M52 16h16v32H52z"/><path d="M57 20h6M58 44h4"/><path d="M48 40l6-4 6 6-4 6v14h-8V48"/><rect class="c" x="66" y="24" width="14" height="12" rx="1"/><path class="w" d="M71 28a2 2 0 1 1 3 1.700V31M73 33.500v.1"/>',
 comm:'<path d="M48 20a3.500 3.500 0 1 0 0 .1M45 26h7l1 18h-9zM46 44l-2 22M51 44l2 22M52 29l7-7"/><path class="c" d="M59 14v8h5v-8z"/><path d="M66 32h24v16H66z"/><path d="M70 37h7M70 42h4"/><rect class="c" x="81" y="36" width="6" height="4"/>'
};
const GVL = [['ceo','ceo',['Contact CEO','تواصل مع الرئيس']],['touch','kit',['Keep in touch','خلك قريب']],['idea','idea',['My suggestions','اقتراحاتي']],['griev','griev',['Grievance','تظلّم']],['inq','inq',['Inquiry','استفسار']],['comm','comm',['Commission objection','اعتراض على العمولة']]];
const _chPageF = chPageF;
chPageF = function(){
 const voice = `<section class="gvo" aria-label="${t('Employee voice','صوت الموظف')}"><h2>${t('Employee voice','صوت الموظف')}</h2><div class="gvr">${GVL.map(v => `<button data-a="mjsvc:${v[0]}"><span class="gvi"><img src="img/voice/${v[0]}.png" alt=""></span><b>${T(v[2])}${GCH}</b></button>`).join('')}</div></section>`;
 return _chPageF().replace(/<section class="m3h"[\s\S]*?<\/section>/, voice).replace(/(<button class="mjv"[^>]*>[\s\S]*?<span>[^<]*)(<\/span>)/g, '$1<svg class="gch" viewBox="0 0 20 20" aria-hidden="true"><path d="M8 5l5 5-5 5"/></svg>$2');
};
/* Performance: the year arrows sit in the header line, between the title and Team performance */
const _fPerf = fPerf;
fPerf = function(){ const h = _fPerf(), y = (h.match(/<div class="fyr">[\s\S]*?<\/button><\/div>/) || [''])[0]; if (!y) return h;
 return h.replace(y, '').replace(/(<button class="more")/, y + '$1'); };
if (S.page === 'my' || S.page === 'ch') draw();
