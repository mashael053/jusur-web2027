/* About us (user, 29 Dec 2026, 04:49): the old page's sections, in Current (7)'s pieces.
   About channels, Vision, the VR experience, channels group (a tab per country with the map) and the leadership (Board, Management) */
Object.assign(S, {abC: 0, abT: 0});
const ABI = {
 about:'<path class="ln" d="M40 30h56v150H40zM124 30h56v150h-56z"/><path class="ln" d="M40 44h56M124 44h56M60 37h16M144 37h16"/><path class="fl" d="M88 98h44v38H88z"/><path class="ln" d="M100 98v-8a10 10 0 0 1 20 0v8"/><path class="kk" d="M98 114h24M98 121h16"/><path class="ln" d="M56 70a7 7 0 1 1 14 0c0 6-7 12-7 12s-7-6-7-12zM150 120a7 7 0 1 1 14 0c0 6-7 12-7 12s-7-6-7-12z"/><path class="ln dl" d="M63 82c6 20 20 22 25 26M157 132c-6 10-18 12-25 0"/><path class="ln" d="M28 180h164"/>',
 vision:'<path class="kf" d="M44 96h70v90H44z"/><path class="fl" d="M60 120l92-50 14 26-92 50z"/><path class="ln" d="M60 120l92-50 14 26-92 50zM40 132l20-12 14 26-20 12zM28 138l12-6 6 12-12 6z"/><path class="ln" d="M100 142l-18 44M100 142l20 44"/><circle class="fl" cx="100" cy="140" r="5"/><path class="ln" d="M104 50l44-26"/><path class="ar" d="M148 24l-10 1 5 8z"/><path class="ln dl" d="M120 128l40-22"/>',
 vr:'<path class="ln" d="M24 30h120v76H24z"/><path class="pf" d="M34 38h100v60H34z"/><path class="wl" d="M42 46h12v12H42zM58 46h12v12H58zM74 46h12v12H74zM42 62h12v12H42zM58 62h12v12H58zM74 62h12v12H74zM42 78h12v12H42zM58 78h12v12H58z"/><path class="wf" d="M96 46h30v40H96z"/><path class="ln" d="M100 70c8-12 14 8 22-8"/><path class="kf" d="M138 22h12v12h-12z"/><path class="fl" d="M88 140h64a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8h-18l-8-10h-12l-8 10H88a8 8 0 0 1-8-8v-16a8 8 0 0 1 8-8z"/><path class="ln" d="M88 140h64a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8h-18l-8-10h-12l-8 10H88a8 8 0 0 1-8-8v-16a8 8 0 0 1 8-8zM80 154H70M160 154h10"/><path class="kk" d="M96 152h12M132 152h12"/><path class="ln" d="M16 186h168"/>'};
const abArt = k => `<svg class="abi" viewBox="0 0 200 200" aria-hidden="true">${ABI[k]}</svg>`;
const CTRY = [[['Saudi Arabia','السعودية'],'sa',['Al-Morsalat Complex, Riyadh','مجمع المرسلات، الرياض']],[['Bahrain','البحرين'],'bh',['Manama','المنامة']],[['Kuwait','الكويت'],'kw',['Kuwait City','مدينة الكويت']],[['Oman','عُمان'],'om',['Muscat','مسقط']]];
const BOARD = [[['Faisal Alsaber','فيصل الصابر'],['Chairman of the Board of Directors','رئيس مجلس الإدارة']],[['Ahmad Alghamdi','أحمد الغامدي']],[['Omar Alshabibi','عمر الشبيبي']],[['Abdullah Alowini','عبدالله العويني']],[['Saud Alsulaiman','سعود السليمان']],[['Abduljabbar Alabduljabbar','عبدالجبار العبدالجبار']],[['Bader Al Aujan','بدر العوجان']]];
const ini = n => n.split(' ').filter(w => !/^al$/i.test(w)).map(w => w.replace(/^al(?=[A-Z])/i, '')[0]).slice(0, 2).join('').toUpperCase();
const abTabs = (k, list, cur) => `<div class="abtabs" role="tablist">${list.map((x, i) => `<button role="tab" aria-selected="${i === cur}" data-a="${k}:${i}">${T(x)}</button>`).join('')}</div>`;

function aboutPage(){
 const c = CTRY[S.abC], m = GMAP;
 const map = `<svg class="abmap" viewBox="60 40 430 400" role="img" aria-label="${t('Map of the channels group countries','خريطة دول مجموعة قنوات')}">${['iq','jo','ye','ae','qa','kw','bh','om','sa'].map(k => `<path d="${m[k]}" class="${CTRY.some(x => x[1] === k) ? 'ch' : ''} ${k === c[1] ? 'on' : ''}" ${CTRY.some(x => x[1] === k) ? `data-a="abc:${CTRY.findIndex(x => x[1] === k)}"` : ''}/>`).join('')}${['bh','kw'].includes(c[1]) ? `<circle class="pin" cx="${m[c[1] + '_c'][0]}" cy="${m[c[1] + '_c'][1]}" r="9"/>` : ''}</svg>`;
 const lead = S.abT === 0 ? `<div class="abboard"><div class="box abch"><span class="abav">${ini(BOARD[0][0][0])}</span><span><b>${T(BOARD[0][0])}</b><small>${T(BOARD[0][1])}</small></span></div><div class="abgrid">${BOARD.slice(1).map(p => `<div class="box abm"><span class="abav">${ini(p[0][0])}</span><b>${T(p[0])}</b><small>${t('Board Member','عضو مجلس الإدارة')}</small></div>`).join('')}</div></div>`
  : `<div class="box abempty">${mi('members')}<b>${t('Management teams','فرق الإدارة')}</b><small>${t('The names come from the current page','الأسماء تُنقل من الصفحة الحالية')}</small></div>`;
 return `<h1 class="mjt">${t('About us','من نحن')}</h1><div class="abp">
 <section class="box abc ab1"><div><h2 class="oh2">${t('About channels','عن قنوات')}</h2><p>${t('channels is the sales and distribution arm of stc group and one of the leading companies in sales and distribution in the telecommunications sector in the Middle East. It operates in the GCC (Saudi Arabia, Bahrain, Oman and Kuwait) and is the first partner for the major telecom companies in the region, with a diversified portfolio of consumer electronics, services and solutions.','قنوات هي ذراع المبيعات والتوزيع لمجموعة stc، ومن الشركات الرائدة في مبيعات وتوزيع قطاع الاتصالات في الشرق الأوسط. تعمل في دول الخليج (السعودية والبحرين وعُمان والكويت)، وهي الشريك الأول لكبرى شركات الاتصالات في المنطقة بمحفظة متنوعة من الإلكترونيات الاستهلاكية والخدمات والحلول.')}</p></div>${abArt('about')}</section>
 <div class="og abg"><section class="box abc ab2"><div><h2 class="oh2">${t('Virtual Reality (VR) experience at channels','تجربة الواقع الافتراضي في قنوات')}</h2><p>${t('A virtual reality experience of channels Riyadh HQ: take an interactive 3D tour through VR glasses or the channels website.','تجربة واقع افتراضي لمقر قنوات في الرياض: جولة تفاعلية ثلاثية الأبعاد بنظارات الواقع الافتراضي أو عبر موقع قنوات.')}</p></div>${abArt('vr')}</section>
 <section class="box abc ab3">${abArt('vision')}<div><h2 class="oh2">${t('Our vision','رؤيتنا')}</h2><p>${t('Become a leading force in digital and physical retail, delivering a best-in-class experience and driving sustained, profitable growth.','أن نكون قوة رائدة في البيع الرقمي والمباشر، نقدّم أفضل تجربة ونقود نموًا مستدامًا ومربحًا.')}</p></div></section></div>
 <section class="box abgrp"><div class="hd"><h2>${t('channels group','مجموعة قنوات')}</h2></div>${abTabs('abc', CTRY.map(x => x[0]), S.abC)}<div class="abgb"><div class="abrows">
  <div class="cw"><i>${mi('pin')}</i><span class="cwt"><b>${t('Headquarter','المقر الرئيسي')}</b><small>${T(c[2])}</small></span></div>
  <div class="cw"><i>${mi('tel')}</i><span class="cwt"><b>${t('Phone','الهاتف')}</b></span></div>
  <a class="cw" href="mailto:Employeescare@channels.com.sa"><i>${mi('mail')}</i><span class="cwt"><b>${t('Email','البريد الإلكتروني')}</b><small>Employeescare@channels.com.sa</small></span>${chev()}</a></div>${map}</div></section>
 <section class="abld"><h2 class="oh2">${t('Leadership','القيادة')}</h2>${abTabs('abt', [['Board members','أعضاء مجلس الإدارة'], ['Management teams','فرق الإدارة']], S.abT)}${lead}</section></div>`;
}
Object.assign(MJI, {
 pin:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
 tel:'<path d="M6.500 3.500h3l1.500 4-2 1.300a11 11 0 0 0 6.200 6.200l1.300-2 4 1.500v3a2 2 0 0 1-2.100 2A17 17 0 0 1 4.500 5.600a2 2 0 0 1 2-2.100z"/>',
 mail:'<path d="M3.5 6h17v12h-17z"/><path d="m3.5 6.5 8.5 7 8.5-7"/>'});
Object.assign(A, {
 abc(i){ S.abC = +i; draw(); $(`.abtabs [data-a="abc:${i}"]`)?.focus({preventScroll:true}); },
 abt(i){ S.abT = +i; draw(); $(`.abtabs [data-a="abt:${i}"]`)?.focus({preventScroll:true}); }
});
if (S.page === 'about') draw();
