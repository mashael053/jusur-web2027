/* confetti burst when the employee checks in (brand colours). Skipped when the user asks for reduced motion. */
function confetti(from){
 if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 const r = from ? from.getBoundingClientRect() : {left:innerWidth/2,top:innerHeight/2,width:0,height:0};
 const x0 = r.left + r.width/2, y0 = r.top + r.height/2;
 const c = document.createElement('canvas'); c.setAttribute('aria-hidden','true');
 c.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999';
 const dpr = Math.min(devicePixelRatio||1, 2); c.width = innerWidth*dpr; c.height = innerHeight*dpr; document.body.appendChild(c);
 const g = c.getContext('2d'); g.scale(dpr,dpr);
 const COL = ['#4F008C','#FF375E','#00C48C','#A54EE1','#FFC2CE','#FFD166'];
 const P = Array.from({length:140}, () => { const a = -Math.PI/2 + (Math.random()-.5)*Math.PI*1.1, v = 7 + Math.random()*9;
  return {x:x0, y:y0, vx:Math.cos(a)*v, vy:Math.sin(a)*v, w:6+Math.random()*6, h:4+Math.random()*5, r:Math.random()*6, vr:(Math.random()-.5)*.35, c:COL[Math.random()*COL.length|0], s:Math.random()<.3}; });
 const t0 = performance.now(), D = 2200;
 (function f(now){ const k = (now - t0)/D; g.clearRect(0,0,innerWidth,innerHeight);
  for (const p of P){ p.vy += .32; p.vx *= .985; p.vy *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
   g.save(); g.globalAlpha = Math.max(0, 1 - Math.max(0, k - .6)/.4); g.translate(p.x,p.y); g.rotate(p.r); g.fillStyle = p.c;
   if (p.s){ g.beginPath(); g.arc(0,0,p.h/1.6,0,7); g.fill(); } else g.fillRect(-p.w/2,-p.h/2,p.w,p.h*Math.abs(Math.cos(p.r*2))+1);
   g.restore(); }
  if (k < 1) requestAnimationFrame(f); else c.remove(); })(t0);
}
const _hEnd = hEnd;
hEnd = function(){ const was = isIn(); const r = _hEnd.apply(this, arguments); if (!was && isIn()) requestAnimationFrame(() => confetti(document.querySelector('.hb .hi') || document.querySelector('.hb'))); return r; };
