/* The agreed version (user, 29 Dec 2026, 17:59). One version, no options.
   Home as is. About us = Option 2. My jusur: the profile card of today's jusur on purple, Financial as today's jusur, Performance at the
   end of the year with the year arrows, Loan and benefit on white with the art in purple and coral, Policies as Home's events.
   My channels: Employee voice of Option 2, Maak committee and Support services of Option 1, Document center and Applications of Option 2 without a title */
Object.assign(S, {fyr: 2026, fmo: false});
const F_FIN = () => [[t('Payments','المدفوعات'), 'pay', [['Net','الصافي'], ['Earning','الدخل'], ['Deduction','الخصم']], MJ_PAY[S.mjM]],
 [t('Installments','الأقساط'), 'inst', [['Total','الإجمالي'], ['Paid','المدفوع'], ['Remaining','المتبقي']], [214000, 130000, 84000]],
 [t('Etisalaty Flex','اتصالاتي فلكس'), 'flex', [['Compensation','التعويض'], ['Invoices','الفواتير'], ['Remaining','المتبقي']], [1000, 600, 400]]];
function fProfile(){
 const act = (k, n, a) => `<button data-a="${a}"><svg class="lx" viewBox="0 0 24 24" aria-hidden="true">${MJI[k]}</svg><span>${n}</span></button>`;
 return `<section class="box fpr"><div class="mjh"><h2>${t('My profile','ملفي الشخصي')}</h2><button class="more" data-a="mjsvc:profile">${t('More','المزيد')}${chev()}</button></div>
 <div class="fprb"><div class="fwho"><img src="img/employee.jpg" alt=""><div><b>${t('Faisal Al-Harbi','فيصل الحربي')}</b><span>${t('Senior product specialist','أخصائي منتجات أول')}</span></div><em>L5</em></div>
 <dl><div><dt>${t('Sector','القطاع')}</dt><dd>${t('Digital Channels','القنوات الرقمية')}</dd></div><div><dt>${t('Manager','المدير')}</dt><dd>${t('Faisal Al-Qahtani','فيصل القحطاني')}</dd></div></dl>
 <div class="facts">${act('card', t('Employee cards','بطاقات الموظف'), 'mjsvc:cards')}${act('bcard', t('Business card','بطاقة العمل'), 'mjsvc:bcard')}${act('org', t('Organization','الهيكل التنظيمي'), 'mjsvc:org')}${act('exit', t('Resignation','الاستقالة'), 'mjsvc:resign')}</div></div></section>`;
}
function fFinancial(){
 const hf = S.mjFin, n = v => hf ? '••••••' : v.toLocaleString('en-US');
 return `<section class="box mjc ffin"><div class="mjh"><h2>${t('Financial','المالية')}</h2>${eyeB('fin', hf)}<div class="fmo"><button class="fmob" data-a="fmo" aria-expanded="${S.fmo}">${mi('cal')}<span>${T(MJ_MONTHS[S.mjM])}</span>${ln(L.down)}</button>${S.fmo ? `<div class="fmol" role="listbox">${MJ_MONTHS.map((x, i) => `<button role="option" aria-selected="${i === S.mjM}" data-a="fmoi:${i}">${T(x)}</button>`).join('')}</div>` : ''}</div><button class="more" data-a="mjsvc:fin">${t('More','المزيد')}${chev()}</button></div>
 <div class="fcols">${F_FIN().map(c => `<div class="fcol"><dl>${c[2].map((l, i) => `<div><dt>${T(l)}</dt><dd class="${'pgc'[i]}"><small>${t('SAR','ريال')}</small><b dir="ltr">${n(c[3][i])}</b></dd></div>`).join('')}</dl><button class="ftab" data-a="mjsvc:${c[1]}">${c[0]}</button></div>`).join('')}</div>
 <div class="fsvc">${[['cert', t('Salary certificate','شهادة راتب'), 'form:letter'], ['conf', t('Salary confirmation','تثبيت راتب'), 'mjsvc:conf'], ['bank', t('Manage bank accounts','إدارة الحسابات البنكية'), 'mjsvc:iban']].map(x => `<button data-a="${x[2]}">${mi(x[0])}<span>${x[1]}</span></button>`).join('')}</div></section>`;
}
function fPerf(){
 const h = pfSec(S.mjPerf);
 const cv = d => `<svg class="lx" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`, toS = cv('M15 5.500 8.500 12l6.500 6.500'), toE = cv('M9 5.500l6.500 6.500L9 18.500'); /* drawn per direction, so the arrow needs no flipping (it stays right in Figma too) */
 const yr = `<div class="fyr"><button data-a="fyr:-1" ${S.fyr <= 2024 ? 'disabled' : ''} aria-label="${t('Previous year','السنة السابقة')}">${ar() ? toE : toS}</button><span aria-live="polite">${S.fyr}</span><button data-a="fyr:1" ${S.fyr >= 2026 ? 'disabled' : ''} aria-label="${t('Next year','السنة التالية')}">${ar() ? toS : toE}</button></div>`;
 return h.replace(/<button class="mjmo2 pfy"[\s\S]*?<\/button>/, yr).replace(/<div class="mjmo one">[\s\S]*?<\/div>/, '');
}
function myPageF(){
 const loans = loanRow([['home', t('Home loan','القرض السكني'), 'mjsvc:home'], ['car', t('Car loan','قرض السيارة'), 'mjsvc:car'], ['free', t('Interest free','بدون فوائد'), 'mjsvc:free'], ['edu', t('Education allowance','بدل التعليم'), 'mjsvc:edu'], ['share', t('Sharekaty','شركتي'), 'mjsvc:share'], ['flex', t('Etisalaty Flex','اتصالاتي فلكس'), 'mjsvc:flex']]).replace('class="m3h"', 'class="m3h fln"');
 const pol = (myPage2().match(/<section id="pol"[\s\S]*?<\/section>/) || [''])[0];
 return `<div class="fpg">${fProfile()}${fFinancial()}${fPerf()}${loans}${pol}</div>`;
}
function chPageF(){
 const voice = (chPage2().match(/<section class="m3h"[\s\S]*?<\/section>/) || [''])[0];
 const one = chPage();
 /* Maak committee copied from today's jusur, nothing changed (user, 07:15): the title, the logo card with More, the objectives card */
 const goals = [['health', t('Improve health level.','تحسين المستوى الصحي.')], ['prod', t('Increase productivity efficiency.','رفع الإنتاجية والكفاءة.')], ['heart', t('Improv work environment.','تحسين بيئة العمل.')], ['safety', t('Provide safety means.','توفير وسائل السلامة.')], ['train', t('Develop training programs.','تطوير البرامج التدريبية.')], ['culture', t('Improve cultural & social level.','تحسين المستوى الثقافي والاجتماعي.')]];
 const maak = `<section class="fmk"><h2>${t('MAAK Committee','لجنة معك')}</h2><div class="fmkg"><div class="box fmkl"><b class="maak" dir="rtl">معك<i></i></b><button class="fmkm" data-a="mjsvc:maak">${t('More','المزيد')}</button></div>
  <div class="box fmkr"><fieldset><legend>${t('Committee Objective','أهداف اللجنة')}</legend>${goals.map(g => `<div>${mi(g[0])}<span>${g[1]}</span></div>`).join('')}</fieldset></div></div></section>`;
 const sup = (one.match(/<section class="box mjc"><div class="mjh"><h2>[^<]*<\/h2>[\s\S]*?<div class="mjsup">[\s\S]*?<\/div><\/section>/) || [''])[0];
 const res = (chPage2().match(/<section class="cev m3p">[\s\S]*?<\/section>/) || [''])[0].replace(/<h2>[^<]*<\/h2>/, '');
 return `<div class="fpg">${voice}${maak}${sup}${res}</div>`;
}
Object.assign(A, {
 fmo(){ S.fmo = !S.fmo; draw(); $('.fmob')?.focus({preventScroll:true}); },
 fmoi(i){ S.mjM = +i; S.fmo = false; draw(); $('.fmob')?.focus({preventScroll:true}); },
 fyr(d){ S.fyr = Math.max(2024, Math.min(2026, S.fyr + +d)); draw(); $(`[data-a="fyr:${d}"]`)?.focus({preventScroll:true}); }
});
if (S.page === 'my' || S.page === 'ch' || S.page === 'about') draw();
