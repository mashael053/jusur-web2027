/* Competition & Direct Commission: only for the few employees who have it (sales). Review link. */
const COMM = [
 {code:'DICO-9', kind:'comm', st:'end', n:['Q4 direct commission','العمولة المباشرة للربع الرابع'], s:'25 Dec 2026', e:'25 Dec 2026'},
 {code:'COMP-19', kind:'comp', st:'end', n:['Postpaid lines competition','مسابقة الخطوط المفوترة'], s:'22 Dec 2026', e:'22 Dec 2026'},
 {code:'COMP-18', kind:'comp', st:'end', n:['5G home router competition, result request','مسابقة راوتر 5G المنزلي، طلب النتيجة'], s:'20 Dec 2026', e:'21 Dec 2026', pay:'27 Dec 2026'}
];
const AR_M = {Dec:'ديسمبر'}; const dAr = d => ar() ? d.replace(/(\d+) (\w+) (\d+)/,(m,a,b,c)=>`${a} ${AR_M[b]||b} ${c}`) : d;
const ST = {end:['End','منتهية'], live:['Active','قائمة'], soon:['Upcoming','قادمة']};
function commCard(c){
 return `<article class="cmc box"><div class="cmt"><span class="cmk">${c.code}</span><span class="cms ${c.st}">${T(ST[c.st])}</span></div>
 <div class="cmh"><h3>${T(c.n)}</h3><button class="cmb" data-a="mjsvc:${c.code}">${c.kind==='comm'?t('View commission','عرض العمولة'):t('View competition','عرض المسابقة')}${chev()}</button></div>
 <div class="cmf"><div class="cmd"><div><small>${t('Start date','تاريخ البداية')}</small><b>${dAr(c.s)}</b></div><div><small>${t('End date','تاريخ النهاية')}</small><b>${dAr(c.e)}</b></div></div>
 ${c.pay?`<div class="cmp">${mi('cal')}<small>${t('Expected payment date','تاريخ الصرف المتوقع')}</small><b>${dAr(c.pay)}</b></div>`:''}</div></article>`;
}
function commSec(){
 return `<section class="box mjc cmx" aria-label="${t('Competition & Direct Commission','المسابقات والعمولة المباشرة')}"><div class="mjh"><h2>${t('Competition & Direct Commission','المسابقات والعمولة المباشرة')}</h2><button class="more" data-a="mjsvc:comm">${t('More','المزيد')}${chev()}</button></div>
 <div class="cmg">${COMM.map(commCard).join('')}</div></section>`;
}
const _myPageF = myPageF;
myPageF = function(){ return _myPageF().replace(/(<section class="m3h fln)/, commSec()+'$1'); };
if (S.page==='my') draw();
