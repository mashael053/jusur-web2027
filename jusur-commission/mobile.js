/* mobile view: under 761px the web turns app-like, with a bottom tab bar like the jusur app */
const MTABS = [['home','navHome',['Home','الرئيسية']],['my','navMe',['My jusur','جسوري']],['ch','navTeam',['My channels','قنواتي']],['about','lWeb',['About us','من نحن']]];
function mTabs(){ let n = document.getElementById('mtab'); if(!n){ n = document.createElement('nav'); n.id='mtab'; n.className='mtab'; document.body.appendChild(n); }
 const cur = S.page==='my'||S.page==='ch'||S.page==='about' ? S.page : 'home';
 n.setAttribute('aria-label', t('Main','الرئيسية'));
 n.innerHTML = MTABS.map(x=>`<button data-a="nav:${x[0]}" ${x[0]===cur?'aria-current="page"':''}>${ic(x[1])}<span>${T(x[2])}</span></button>`).join(''); }
const mDraw = draw; draw = function(){ const r = mDraw.apply(this, arguments); mTabs(); return r; };
document.addEventListener('click', e => { const b = e.target.closest('#mtab [data-a]'); if(!b) return; e.stopPropagation(); const n = b.dataset.a.split(':')[1]; if(n==='home'){ S.page='home'; S.ai=false; if(typeof pageUrl==='function') pageUrl(true); draw(); scrollTo(0,0); } else A.nav(n); }, true);
mTabs();
