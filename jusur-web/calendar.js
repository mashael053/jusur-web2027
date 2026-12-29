/* Calendar, opened by "See all" under Events (user's picture, 28 Dec 2026, 16:20). Content and rules follow the app's calendar,
   Version 27 Dec: Day, Month and Year, 2026 and 2027. The wide page adds the list of events beside it.
   Months count from January 2026, so 11 is December 2026 and 13 is February 2027 */
const TODAY = {m:11,d:8}, isToday = (m,d) => m===TODAY.m&&d===TODAY.d, yOf = m => m>11?2027:2026;
Object.assign(S,{calV:'year',calM:13,calD:22});
const CI = {day:'<path d="M4 6h16v14H4zM4 10h16M8 3.500v4M16 3.500v4"/><path class="k" d="M10 13h4v4h-4z"/>', month:'<path d="M4 6h16v14H4zM4 10h16M8 3.500v4M16 3.500v4"/><path class="k" d="M8 13.200v.1M12 13.200v.1M16 13.200v.1M8 16.700v.1M12 16.700v.1M16 16.700v.1"/>', year:'<path d="M4 4h6.500v6.500H4zM13.500 4H20v6.500h-6.500zM4 13.500h6.500V20H4z"/><path class="k" d="M13.500 13.500H20V20h-6.500z"/>'};
const evOn = (m,d) => EVENTS.filter(e=>e.m===m&&(d==null||(d>=e.d&&d<e.d+(e.off||1))));
const mName = m => T(MONTHS[m%12]), first = m => new Date(2026,m,1).getDay(), days = m => new Date(2026,m+1,0).getDate();
const evTime = e => e.hol ? t('All day','طوال اليوم') : `<bdi dir="ltr">${hm(e.h*60)}</bdi>`;
const wkNames = () => DAYS.map(d=>`<small>${ar()?d[1]:d[0].slice(0,3)}</small>`).join('');
const dayLabel = (m,d) => { const v = evOn(m,d); return `${evDate({m,d})}${isToday(m,d)?t(', today','، اليوم'):''}${v.length?t(': ','، ')+v.map(e=>T(e.n)).join(t(', ','، ')):''}`; };
const CAL = {
 year(){ const y = S.calM>11?12:0;
  return `<div class="cy">${MONTHS.map((_,j)=>{ const m = y+j, c = evOn(m).length; return `<button data-a="calMonth:${m}" class="${m===TODAY.m?'cur':''}" aria-label="${mName(m)}${c?t(`, ${c} event${c>1?'s':''}`,`، الفعاليات: ${c}`):''}"><b>${mName(m)}</b><span aria-hidden="true">${'<i></i>'.repeat(first(m))}${Array.from({length:days(m)},(_,i)=>{ const v = evOn(m,i+1); return `<i class="${isToday(m,i+1)?'t':v.length?'h':''}" ${v.length?`title="${T(v[0].n)}"`:''}>${i+1}</i>`; }).join('')}</span></button>`; }).join('')}</div>`; },
 month(){ const m = S.calM, f = first(m), n = days(m);
  return `<div class="cm"><div class="cmh" aria-hidden="true">${wkNames()}</div><div class="cmg">${Array.from({length:Math.ceil((f+n)/7)*7},(_,i)=>{ const d = i-f+1; if(d<1||d>n) return '<span></span>'; const v = evOn(m,d);
   return `<button data-a="calDay:${m}:${d}" aria-pressed="${d===S.calD}" class="${isToday(m,d)?'t':''} ${i%7>4?'off':''}" aria-label="${dayLabel(m,d)}"><b>${d}</b>${v.slice(0,2).map(e=>`<em class="${e.hol?'h':''}">${T(e.n)}</em>`).join('')}</button>`; }).join('')}</div></div>`; },
 day(){ const m = S.calM, s = S.calD-new Date(2026,m,S.calD).getDay(), v = evOn(m,S.calD), H = 52, now = nowMin()/60, on = isToday(m,S.calD)&&now>=7&&now<18;
  return `<div class="cd"><div class="cdw">${Array.from({length:7},(_,i)=>{ const x = new Date(2026,m,s+i), mm = (x.getFullYear()-2026)*12+x.getMonth(), d = x.getDate(); if(mm<0||mm>23) return '<span></span>';
   return `<button data-a="calDay:${mm}:${d}" aria-pressed="${mm===m&&d===S.calD}" class="${isToday(mm,d)?'t':''} ${i>4?'off':''}" aria-label="${dayLabel(mm,d)}"><small>${ar()?DAYS[i][1]:DAYS[i][0].slice(0,3)}</small><b>${d}</b><u class="${evOn(mm,d).length?'':'n'}"></u></button>`; }).join('')}</div>
  <p class="cdd"><b>${evDate({m,d:S.calD})}</b><span>${hijri({m,d:S.calD})}</span></p>
  ${v.filter(e=>e.hol).map(e=>`<button class="cda" data-a="event:${EVENTS.indexOf(e)}"><b>${T(e.n)}</b><span>${t('All day','طوال اليوم')}</span></button>`).join('')}${v.length?'':`<p class="nil">${t('Nothing scheduled','لا يوجد شيء مجدول')}</p>`}
  <div class="cdh">${Array.from({length:12},(_,i)=>`<div><span dir="ltr" ${on&&Math.abs(now-i-7)<.35?'style="visibility:hidden"':''}>${hm((i+7)*60)}</span></div>`).join('')}${v.filter(e=>!e.hol).map(e=>`<button style="top:${(e.h-7)*H+1}px" data-a="event:${EVENTS.indexOf(e)}"><b>${T(e.n)}</b>${T(e.w)}</button>`).join('')}${on?`<i style="top:${(now-7)*H}px"><em dir="ltr">${hm(nowMin())}</em></i>`:''}</div></div>`; }
};
/* a row in the side list: holidays show their days off, work events their time */
const calRow = e => e.hol ? evRow(e) : `<button class="ev" data-a="event:${EVENTS.indexOf(e)}"><span class="dt"><b>${two(e.d)}</b><small>${evShort(e)}</small></span><span class="n"><b>${T(e.n)}</b><small>${T(e.w)}</small></span><span class="of"><b>${evTime(e)}</b></span></button>`;
function calSide(){ const v = S.calV, m = S.calM, y = yOf(m), none = x => `<p class="nil">${x}</p>`;
 const sec = (n,l,x) => `<h2>${n}</h2><div class="evs">${l.length?l.map(calRow).join(''):none(x)}</div>`;
 if(v==='year') return sec(t(`Events in ${y}`,`فعاليات ${y}`),EVENTS.filter(e=>yOf(e.m)===y),t('No events this year','لا توجد فعاليات هذه السنة'));
 if(v==='month'){ const here = evOn(m,S.calD), rest = evOn(m).filter(e=>!here.includes(e)); return `<div class="csd"><h2>${evDate({m,d:S.calD})}</h2><small>${hijri({m,d:S.calD})}</small></div><div class="evs">${here.map(calRow).join('')||none(t('Nothing scheduled','لا يوجد شيء مجدول'))}</div>${rest.length?sec(t('Also this month','أيضًا هذا الشهر'),rest):''}`; }
 return sec(t('Coming up','القادم'),EVENTS.filter(e=>e.m>m||(e.m===m&&e.d>S.calD)).slice(0,5),t('No more events in 2027','لا توجد فعاليات أخرى في 2027')); }
const calEnd = d => { const v = S.calV, m = S.calM; return v==='year' ? (d<0?m<12:m>11) : v==='month' ? (d<0?m<=0:m>=23) : (d<0?m<=0&&S.calD<8:m>=23&&S.calD>24); };
function calPage(){ const v = S.calV, m = S.calM, y = yOf(m), now = v==='year'?y===2026:v==='month'?m===TODAY.m:isToday(m,S.calD);
 const views = [['day',t('Day','يوم')],['month',t('Month','شهر')],['year',t('Year','سنة')]], step = d => `<button class="rnd gl ${d<0?'pv':''}" data-a="calMove:${d}" ${calEnd(d)?'disabled':''} aria-label="${d<0?t('Previous','السابق'):t('Next','التالي')}">${chev()}</button>`;
 const ch = `<div class="ch"><button class="rnd gl pv" data-a="calBack" aria-label="${t('Back to Home','العودة للرئيسية')}">${chev()}</button><h1>${t('Calendar','التقويم')}</h1>
 <div class="cseg gl" role="group" aria-label="${t('View','طريقة العرض')}">${views.map(x=>`<button data-a="calView:${x[0]}" aria-pressed="${v===x[0]}">${ln(CI[x[0]])}<span>${x[1]}</span></button>`).join('')}</div><button class="ctd gl" data-a="calToday" ${now?'disabled':''}>${t('Today','اليوم')}</button>${step(-1)}${step(1)}</div>`,
 main = `<section class="box cc" id="tm"><h2 aria-live="polite">${v==='year'?y:`${mName(m)} <span>${y}</span>`}</h2>${CAL[v]()}</section><aside class="box sec cs">${calSide()}</aside>`;
 if(S.opt===6||S.opt===7) return (S.opt===7?cShell:oShell)(ch.replace(/ gl\b/g,'')+`<div class="cg">${main}</div>`).replace('aria-current="page"','aria-current="true"');
 return `<div class="o1 pls calp"><div class="hero">${topbar('on',false).replace('aria-current="page"','aria-current="true"')}${ch}</div><main class="cg">${main}</main></div>`; }

const calSet = (m,d) => { S.calM = m; S.calD = Math.min(d,days(m)); };
/* a month opens on today, or on its first event */
const calTo = m => calSet(m, m===TODAY.m?TODAY.d:evOn(m)[0]?.d||1);
function calGo(on){ S.page = on?'cal':null; pageUrl(true); draw(); scrollTo(0,0);
 if(!calm()) $('#app').animate([{opacity:.2},{opacity:1}],{duration:240}); (on?$('[data-a=calBack]'):$('[data-a=calYear]'))?.focus({preventScroll:true}); }
