/* simple check-in feedback: one soft ring and a small pop on the icon, in the colour of the new state
   (Working = purple, Day complete = green, Failed = coral). Skipped for reduced motion. */
const ATT_C = {work:'#4F008C', done:'#00C48C', failed:'#FF375E'};
let _att = S.att;
function attPulse(st){
 if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 const ic = document.querySelector('.hb .hi'); if (!ic) return; const col = ATT_C[st]; if (!col) return;
 const r = ic.getBoundingClientRect(), d = document.createElement('i'); d.setAttribute('aria-hidden','true');
 d.style.cssText = `position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:10px;pointer-events:none;z-index:60;box-shadow:0 0 0 0 ${col}66`;
 document.body.appendChild(d);
 d.animate([{boxShadow:`0 0 0 0 ${col}59`},{boxShadow:`0 0 0 14px ${col}00`}],{duration:700,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish = () => d.remove();
 ic.animate([{transform:'scale(1)'},{transform:'scale(.9)'},{transform:'scale(1.06)'},{transform:'scale(1)'}],{duration:450,easing:'ease-out'});
}
const _drawA = draw; draw = function(){ const r = _drawA.apply(this, arguments); if (S.att !== _att){ const st = S.att; _att = st; requestAnimationFrame(() => attPulse(st)); } return r; };
