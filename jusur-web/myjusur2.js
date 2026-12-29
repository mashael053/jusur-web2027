/* Option 2 (user, 29 Dec 2026, 02:45): the app's sections in Home's layout and Home's own pieces, nothing new.
   Home (7): a row of purple cards with the coral edge, then a wide card beside a narrow one, then a grid of cards in three columns.
   My jusur: profile, then Loan and benefit as the purple row, Financial (wide) beside Performance (as Time Management), Policies as the grid.
   My channels: Employee voice as the purple row, Support services (wide, as the worklist rows) beside Maak, then the two big cards */
const hlRow = (h, items) => `<section class="m3h" aria-label="${h}"><h2>${h}</h2><div class="m3r">${items.map(x => `<button class="m3c" data-a="${x[2]}"><svg class="lx" viewBox="0 0 24 24" aria-hidden="true">${MJI[x[0]]}</svg><b>${x[1]}</b></button>`).join('')}</div></section>`;
const wide = (h, b, act) => `<section class="box cwl m3w"><div class="hd"><h2>${h}</h2></div>${b}${act ? oFoot(act, t('More','المزيد')) : ''}</section>`;
const narrow = (h, b, act) => `<section class="box otm m3n">${title(h)}${b}${act ? oFoot(act, t('More','المزيد')) : ''}</section>`;
const tile3 = (k, n, sub, a, right = '') => `<button class="box ce all m3e" data-a="${a}"><span class="dt">${mi(k)}</span><span class="cen"><b>${n}</b><small>${sub}</small></span>${right || chev()}</button>`;
const tmRow = (k, cls, big, unit, lab) => `<div class="oti"><span class="m3i">${mi(k)}</span><div class="tmc ${cls}"><p><b>${big}</b> <em>${unit}</em></p><span>${lab}</span></div></div>`;

function myPage2(){
 const hf = S.mjFin, hp = S.mjPerf, m = S.mjM, ft = MJ_FT[S.mjT], fv = ft.v(m);
 const loans = hlRow(t('Loan and benefit','القروض والمزايا'), [['house', t('Home loan','القرض السكني'), 'mjsvc:home'], ['car', t('Car loan','قرض السيارة'), 'mjsvc:car'], ['hand', t('Interest free','بدون فوائد'), 'mjsvc:free'], ['grad', t('Education allowance','بدل التعليم'), 'mjsvc:edu'], ['phone', t('Sharekaty','شركتي'), 'mjsvc:share'], ['card', t('Etisalaty Flex','اتصالاتي فلكس'), 'mjtab:2']]);
 const fin = wide(`${t('Financial','المالية')}${eyeB('fin', hf)}`, `<div class="m3f"><div class="mjmo2"><button data-a="mjmo:-1" ${m <= 0 ? 'disabled' : ''} aria-label="${t('Previous month','الشهر السابق')}">${chev()}</button><span>${mi('cal')}<b aria-live="polite">${T(MJ_MONTHS[m])}</b></span><button data-a="mjmo:1" ${m >= 2 ? 'disabled' : ''} aria-label="${t('Next month','الشهر التالي')}">${chev()}</button></div>
  <div class="mjfg" aria-live="polite">${ft.f.map((n, k) => `<div class="${'pgc'[k]}"><b dir="ltr">${hf ? '••••••' : fv[k].toLocaleString('en-US')}</b><span>${T(n)} · ${t('SAR','ريال')}</span></div>`).join('')}</div>
  <div class="mjft" role="tablist" aria-label="${t('Financial','المالية')}">${MJ_FT.map((x, k) => `<button role="tab" aria-selected="${k === S.mjT}" data-a="mjtab:${k}">${mi(x.i)}<span>${T(x.n)}</span></button>`).join('')}</div>
  <div class="mjfs">${[['cert', t('Salary certificate','شهادة راتب'), 'form:letter'], ['conf', t('Salary confirmation','تثبيت راتب'), 'mjsvc:conf'], ['bank', t('Manage bank accounts','إدارة الحسابات البنكية'), 'mjsvc:iban']].map(x => `<button data-a="${x[2]}">${sqi(x[0])}<span>${x[1]}</span></button>`).join('')}</div></div>`, 'mjsvc:fin');
 const perf = narrow(t('Performance','الأداء'), `<button class="hb m3hb" data-a="mjsvc:obj"><i class="hi">${mi('target')}</i><s></s><b>${t('Add objective','إضافة هدف')}</b><span class="tm">2026</span></button>
  <div class="tmv">${tmRow('target', 'c', hp ? '••' : '00', t('Objectives','أهداف'), t('Objective setting · Not submitted','تحديد الأهداف · لم يُقدّم'))}${tmRow('cal', 'y', hp ? '••' : t('Jul','يوليو'), '', t('Mid-year evaluation · Not started','تقييم منتصف العام · لم يبدأ'))}${tmRow('cal', 'g', hp ? '••' : t('Dec','ديسمبر'), '', t('End-year evaluation · Not started','تقييم نهاية العام · لم يبدأ'))}</div>`, 'mjsvc:team');
 const pols = [[t('Cybersecurity acceptable usage','الاستخدام المقبول للأمن السيبراني'), !S.mjPol], [t('Confidentiality','السرية')], [t('Fraud management','إدارة الاحتيال')], [t('Conflict of interest','تعارض المصالح')], [t('Code of ethics and business conduct','ميثاق الأخلاقيات والسلوك المهني')], [t('Contributing rules in social media','قواعد المشاركة في وسائل التواصل')]];
 const pol = `<section class="cev m3p"><h2>${t('Policies','السياسات')}</h2><div>${pols.map(p => tile3(p[1] ? 'alert' : 'ok', p[0], p[1] ? `<em class="no">${t('Needs your acknowledgement','تحتاج إقرارك')}</em>` : t('Acknowledged','تم الإقرار'), 'mjsvc:policy')).join('')}</div></section>`;
 return `${loans}<div class="og">${fin}${perf}</div>${pol}`;
}

const SUP2 = [['it', ['IT support','الدعم التقني'], [['Applications access','صلاحيات التطبيقات'], ['Remote services','الخدمات عن بُعد'], ['Security services','خدمات الأمن'], ['Office automation','أتمتة المكاتب'], ['Email services','خدمات البريد']]],
 ['sales', ['Sales support','دعم المبيعات'], [['EBU discount','خصم قطاع الأعمال'], ['Credit limit','الحد الائتماني'], ['COMIS','COMIS']]],
 ['admin', ['Administrative services','الخدمات الإدارية'], []],
 ['facility', ['Facility management','إدارة المرافق'], [['Car request','طلب سيارة'], ['Mailing request','طلب إرسال بريد']]]];

function chPage2(){
 const voice = hlRow(t('Employee voice','صوت الموظف'), [['ceo', t('Contact CEO','تواصل مع الرئيس'), 'mjsvc:ceo'], ['touch', t('Keep in touch','خلك قريب'), 'mjsvc:touch'], ['idea', t('My suggestions','اقتراحاتي'), 'mjsvc:idea'], ['griev', t('Grievance','تظلّم'), 'mjsvc:griev'], ['inq', t('Inquiry','استفسار'), 'mjsvc:inq'], ['comm', t('Commission objection','اعتراض على العمولة'), 'mjsvc:comm']]);
 const sup = wide(t('Support services','خدمات الدعم'), `<div class="m3s">${SUP2.map(s => `<button class="cw" data-a="mjsvc:sup"><i>${mi(s[0])}</i><span class="cwt"><b>${T(s[1])}</b><small>${s[2].length ? s[2].map(x => T(x)).join(' · ') : t('Requests to the administration','طلبات للإدارة')}</small></span>${chev()}</button>`).join('')}</div>`);
 const maak = narrow(t('Maak committee','لجنة معك'), `<div class="m3mk"><b class="maak" dir="rtl">معك<i></i></b></div><div class="tmv m3mb"><button data-a="mjsvc:members">${sqi('members')}<b>${t('Members','الأعضاء')}</b>${chev()}</button><button data-a="mjsvc:maak">${sqi('apply')}<b>${t('Apply','قدّم طلب')}</b>${chev()}</button></div>`);
 const big = `<section class="cev m3p"><h2>${t('Resources','المصادر')}</h2><div>${tile3('docs', t('Document center','مركز المستندات'), t('Here you can find channels documents','هنا تجد مستندات قنوات'), 'mjsvc:docs')}${tile3('apps', t('Applications','التطبيقات'), t('Navigate all channels applications','تصفّح جميع تطبيقات قنوات'), 'mjsvc:apps')}</div></section>`;
 return `${voice}<div class="og">${sup}${maak}</div>${big}`;
}
