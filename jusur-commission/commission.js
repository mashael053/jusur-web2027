/* Competition & Direct Commission: only for the few employees who have it (sales). Review link. */
const COMM = [
 {code:'DICO-9', kind:'comm', st:'end', n:['Q4 direct commission','العمولة المباشرة للربع الرابع'], s:'25 Dec 2026', e:'25 Dec 2026'},
 {code:'COMP-19', kind:'comp', st:'end', n:['Postpaid lines competition','مسابقة الخطوط المفوترة'], s:'22 Dec 2026', e:'22 Dec 2026'},
 {code:'COMP-18', kind:'comp', st:'end', n:['5G home router competition, result request','مسابقة راوتر 5G المنزلي، طلب النتيجة'], s:'20 Dec 2026', e:'21 Dec 2026', pay:'27 Dec 2026'}
];
const AR_M = {Dec:'ديسمبر'}; const dAr = d => ar() ? d.replace(/(\d+) (\w+) (\d+)/,(m,a,b,c)=>`${a} ${AR_M[b]||b} ${c}`) : d;
const ST = {end:['End','منتهية'], live:['Active','قائمة'], soon:['Upcoming','قادمة']};
const rng = c => { if (c.s===c.e) return dAr(c.s); const [a,b]=[c.s.split(' '),c.e.split(' ')]; return a[1]===b[1]&&a[2]===b[2] ? (ar()?`${a[0]}–${b[0]} ${AR_M[a[1]]||a[1]} ${a[2]}`:`${a[0]}–${b[0]} ${a[1]} ${a[2]}`) : `${dAr(c.s)} – ${dAr(c.e)}`; };
function commCard(c){
 return `<button class="cmr" data-a="mjsvc:${c.code}" aria-label="${T(c.n)}, ${c.kind==='comm'?t('View commission','عرض العمولة'):t('View competition','عرض المسابقة')}">
 <span class="cmi ${c.kind}">${mi(c.kind==='comm'?'sales':'target')}</span>
 <span class="cmn"><b>${T(c.n)}</b><small>${c.kind==='comm'?t('Direct commission','عمولة مباشرة'):t('Competition','مسابقة')} · ${c.code}</small></span>
 <span class="cmd"><small>${t('Period','الفترة')}</small><b>${rng(c)}</b></span>
 <span class="cmd">${c.pay?`<small>${t('Expected payment','الصرف المتوقع')}</small><b class="py">${dAr(c.pay)}</b>`:`<small>${t('Expected payment','الصرف المتوقع')}</small><b class="na">—</b>`}</span>
 <span class="cms ${c.st}">${T(ST[c.st])}</span>${chev()}</button>`;
}
function commSec(){
 return `<section class="box mjc cmx" aria-label="${t('Competition & Direct Commission','المسابقات والعمولة المباشرة')}"><div class="mjh"><h2>${t('Competition & Direct Commission','المسابقات والعمولة المباشرة')}</h2><button class="more" data-a="mjsvc:comm">${t('More','المزيد')}${chev()}</button></div>
 <div class="cml">${COMM.map(commCard).join('')}</div></section>`;
}
const _myPageF = myPageF;
myPageF = function(){ return _myPageF().replace(/(<section class="m3h fln)/, commSec()+'$1'); };
if (S.page==='my') draw();
