/* The welcome screen of jusur (user, 26 Dec, 22:43). jusur means bridges, so:
   the three squares of the channels symbol build a bridge, the coral one crosses it with the slider colours behind it,
   the slider wipes the jusur logo in, the coral square becomes its dot, then flies to the check-in button on Home.
   draw(ctx,W,H,t,o) paints one moment, t in seconds. o: {rtl, hi (greeting), to:{x,y,s} (check-in square) or null} */
const WELCOME = (() => {
 const C = '#ff375e', L = '#a54ee1', D = '#6d1dbd', N = 10;
 const LOGOP = [...LOGO.matchAll(/ d="([^"]+)"/g)].map(m=>new Path2D(m[1]));
 const T = {build:.65, cross:1.2, down:1.96, wipe:2.29, dot:2.84, rest:3.39, go:3.9, end:4.45}; /* steps are .5475 s apart */
 const cl = x => Math.max(0,Math.min(1,x)), p = (t,a,b) => cl((t-a)/(b-a)), mix = (a,b,k) => a+(b-a)*k;
 const out = x => 1-Math.pow(1-x,3), io = x => x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, back = x => 1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2);
 const STEP = [0,1,2,3,3,3,3,2,1,0];
 function draw(c,W,H,t,o){
  const w = W/N, cy = H*.47, my = x => o.rtl ? W-x : x;
  /* r: a box whose x is measured along the direction of reading */
  const r = (x,y,a,b,f) => { if(a<=0||b<=0) return; c.fillStyle = f; c.fillRect(o.rtl?W-x-a:x,y,a,b); };
  const go = io(p(t,T.go,T.end)), bg = 1-out(p(t,T.go,T.go+.42));
  c.clearRect(0,0,W,H); c.globalAlpha = bg; const g = c.createLinearGradient(0,0,0,H); g.addColorStop(0,'#5d0eaf'); g.addColorStop(1,'#270649'); c.fillStyle = g; c.fillRect(0,0,W,H); c.globalAlpha = 1;
  /* channels symbol: coral above, white at the side, white below */
  const q = 34, sx = W/2-q, sy = cy-q*1.5, SY = [[sx+q,sy],[sx,sy+q],[sx+q,sy+q*2]];
  const arch = i => cy+w*.6-STEP[i]*w/2, band = 76, by = cy-band/2;
  const LW = 190, k = LW/82, lx = (W-LW)/2, ly = cy-13*k, ds = 3.44*k;
  if(t<T.build){ [2,1,0].forEach((n,j)=>{ const a = back(p(t,.05+j*.09,.3+j*.09)), s = q*Math.max(0,a), [x,y] = SY[n]; if(p(t,.05+j*.09,.3+j*.09)>0){ c.fillStyle = n?'#fff':C; c.fillRect(x+(q-s)/2,y+(q-s)/2,s,s); } }); return; }
  const cr = p(t,T.cross,T.down-.08), pos = (N-1)*(cr<.5?2*cr*cr:1-2*(1-cr)*(1-cr)), dn = io(p(t,T.down,T.wipe));
  if(t<T.wipe){
   /* the bridge grows out of the two white squares */
   for(let i=0;i<N;i++){ const left = i<N/2, from = left?SY[1]:SY[2], far = left?N/2-1-i:i-N/2, a = out(p(t,T.build+far*.035,T.build+.34+far*.035)), fx = o.rtl?W-from[0]-q:from[0];
    const x = mix(fx,i*w,a), y = mix(mix(from[1],arch(i),a),by,dn), s = mix(q,w,a), h = mix(s,band,dn), d = pos-i;
    const lit = cr<=0 ? null : d>=3.5 ? L : d>=.35 ? '#fff' : null; r(x,y,s+(a>.98?.6:0),h,lit||D); if(!lit&&a<1){ c.globalAlpha = 1-a; r(x,y,s,h,'#fff'); c.globalAlpha = 1; } }
   /* the coral square: to the start of the bridge, over it, then into the last place */
   const a = io(p(t,T.build,T.cross)), fx = o.rtl?W-SY[0][0]-q:SY[0][0], i = Math.min(N-2,Math.floor(pos)), f = pos-i, s = mix(q,w,a), top = mix(arch(i),arch(i+1),io(f))-w-Math.sin(Math.PI*f)*w*.32*(cr>0&&cr<1?1:0);
   const bx = mix(fx,0,a), byy = mix(SY[0][1],arch(0)-w,a)-Math.sin(Math.PI*a)*w*1.6;
   if(cr<=0) r(bx,byy,s,s,C); else r(pos*w,mix(top,by,dn),w+.6,mix(w,band,dn),C);
   return; }
  /* the slider moves on and leaves the logo behind it */
  const wp = p(t,T.wipe,T.dot), e = io(wp), a = mix(0,W-w,e), b = mix(w*6,W-w,io(cl(wp*1.12))), c9 = W-w, up = out(p(t,T.go,T.go+.3));
  c.save(); if(wp<1){ c.beginPath(); c.rect(o.rtl?W-a:0,0,a,H); c.clip(); } c.globalAlpha = 1-up; c.translate(lx,ly-up*14); c.scale(k,k); c.fillStyle = '#fff'; LOGOP.slice(0,-1).forEach(x=>c.fill(x)); c.restore();
  if(wp<1){ r(a,by,Math.max(0,b-a),band,L); r(Math.max(a,b),by,c9-Math.max(a,b),band,'#fff'); }
  const hi = out(p(t,T.dot-.12,T.rest));
  if(hi>0){ c.save(); const gy = cy+13*k+54; c.beginPath(); c.rect(0,gy-30,W,44); c.clip(); c.globalAlpha = hi*(1-up); c.fillStyle = '#efe4f8'; c.font = '400 24px "STC Forward",sans-serif'; c.textAlign = 'center'; c.direction = o.rtl?'rtl':'ltr'; c.fillText(o.hi,W/2,gy+(1-hi)*30-up*14); c.restore(); }
  /* the coral square: slider end, dot of the j, check-in button */
  const m = p(t,T.dot,T.rest), h = io(m), X0 = o.rtl?0:W-w, dx = lx+.01*k, dy = ly+.08*k;
  let x = mix(X0,dx,h), y = mix(cy-w/2,dy,h)-Math.sin(Math.PI*h)*74, s = mix(w,ds,out(m)), sh = m>0?s:mix(band,w,io(p(t,T.dot-.14,T.dot)));
  if(m<=0) y = cy-sh/2;
  if(go>0){ if(o.to){ x = mix(dx,o.to.x,go); y = mix(dy,o.to.y,go)-Math.sin(Math.PI*go)*46; s = sh = mix(ds,o.to.s,go); c.fillStyle = C; c.beginPath(); c.roundRect(x,y,s,s,(o.to.r||0)*go); c.fill(); return; } c.globalAlpha = 1-up; y -= up*14; }
  c.fillStyle = C; c.fillRect(x,y,s,sh); c.globalAlpha = 1;
 }
 return {draw,T};
})();

/* Option 2, formal (user, 27 Dec, 01:20): one straight line, no jumps. The coral square draws a line, the line is the bridge;
   the jusur logo rises above it and takes the square as its dot, the greeting appears below, channels by stc signs the screen. */
const WELCOME2 = (() => {
 const C = '#ff375e', T = {sq:.15, line:.4, rise:1, hi:1.35, sign:1.55, rest:2.15, go:2.75, end:3.35};
 const LOGOP = [...LOGO.matchAll(/ d="([^"]+)"/g)].map(m=>new Path2D(m[1])), CH = [...DUO['logo-channels'][1].matchAll(/<path d="([^"]+)" fill="([^"]+)"/g)].map(m=>[new Path2D(m[1]),m[2]==='currentColor'?'#fff':C]);
 const p = (t,a,b) => Math.max(0,Math.min(1,(t-a)/(b-a))), mix = (a,b,k) => a+(b-a)*k, out = x => 1-Math.pow(1-x,3), io = x => x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
 function draw(c,W,H,t,o){
  const LW = 200, k = LW/82, lh = 26*k, lx = (W-LW)/2, ly0 = H*.45, base = ly0+30, ly = base-24-lh, ds = 3.44*k;
  const go = io(p(t,T.go,T.end)), off = 1-out(p(t,T.go,T.go+.35)), bg = 1-io(p(t,T.go+.05,T.go+.55));
  c.clearRect(0,0,W,H); c.globalAlpha = bg; const g = c.createLinearGradient(0,0,0,H); g.addColorStop(0,'#5d0eaf'); g.addColorStop(1,'#270649'); c.fillStyle = g; c.fillRect(0,0,W,H);
  const ln = io(p(t,T.line,T.rise+.05)), up = io(p(t,T.rise,T.rise+.75)), hi = out(p(t,T.hi,T.hi+.7)), sg = out(p(t,T.sign,T.rest)), calm = mix(1,.3,io(p(t,T.rise+.2,T.rest)));
  /* the line, always the width of the logo */
  c.globalAlpha = off*calm; c.fillStyle = '#fff'; c.fillRect(lx,base,LW*ln,1.5);
  /* the logo rises from behind it */
  const y = mix(base+6,ly,up);
  c.save(); c.beginPath(); c.rect(0,0,W,base); c.clip(); c.globalAlpha = off; c.translate(lx,y); c.scale(k,k); c.fillStyle = '#fff'; if(up>0) LOGOP.slice(0,-1).forEach(q=>c.fill(q)); c.restore();
  if(hi>0){ c.save(); c.globalAlpha = hi*off; c.fillStyle = '#fff'; c.font = '400 22px "STC Forward",sans-serif'; c.textAlign = 'center'; c.direction = o.rtl?'rtl':'ltr'; c.fillText(o.hi,W/2,base+44); c.restore(); }
  if(sg>0){ const s = 1.25; c.save(); c.globalAlpha = sg*off; c.translate((W-90*s)/2,H-58-26*s); c.scale(s,s); CH.forEach(([q,f])=>{ c.fillStyle = f; c.fill(q); }); c.restore(); }
  /* the coral square: start of the line, then the dot of the j, then straight to the check-in button */
  const dx = lx+.01*k, X = dx, Y = mix(base+.75-ds/2,ly+.08*k,up); c.fillStyle = C;
  if(go>0&&o.to){ const s = mix(ds,o.to.s,go); c.globalAlpha = 1; c.beginPath(); c.roundRect(mix(dx,o.to.x,go),mix(Y,o.to.y,go),s,s,(o.to.r||0)*go); c.fill(); }
  else { c.globalAlpha = out(p(t,T.sq,T.line))*off; c.fillRect(X,Y,ds,ds); }
  c.globalAlpha = 1;
 }
 return {draw,T};
})();

/* Option 3, from channels to jusur (user, 27 Dec, 01:26): the channels by stc logo, its three squares line up on the grid and open
   into the brand slider. The slider covers the channels name, then draws back and leaves jusur in its place; its coral end becomes the dot. */
const WELCOME3 = (() => {
 const C = '#ff375e', T = {show:.1, row:.95, open:1.4, back:1.95, dot:2.5, rest:2.95, go:3.45, end:4};
 const LOGOP = [...LOGO.matchAll(/ d="([^"]+)"/g)].map(m=>new Path2D(m[1])), CH = [...DUO['logo-channels'][1].matchAll(/<path d="([^"]+)" fill="([^"]+)"/g)].slice(0,-3).map(m=>new Path2D(m[1]));
 const p = (t,a,b) => Math.max(0,Math.min(1,(t-a)/(b-a))), mix = (a,b,k) => a+(b-a)*k, out = x => 1-Math.pow(1-x,3), io = x => x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
 const purple = k => `rgb(${[165,78,225].map(v=>Math.round(mix(255,v,k))).join()})`;
 function draw(c,W,H,t,o){
  const cy = H*.47, k = 200/82, lx = (W-200)/2, ly = cy-13*k, ds = 3.44*k, j = 200/90, jx = (W-200)/2, jy = cy-13*j, q = 4.955*j, band = 78;
  const go = io(p(t,T.go,T.end)), off = 1-out(p(t,T.go,T.go+.35)), bg = 1-io(p(t,T.go+.05,T.go+.55)), box = (x,y,a,b,f) => { if(a>0&&b>0){ c.fillStyle = f; c.fillRect(x,y,a,b); } };
  c.clearRect(0,0,W,H); c.globalAlpha = bg; const g = c.createLinearGradient(0,0,0,H); g.addColorStop(0,'#5d0eaf'); g.addColorStop(1,'#270649'); c.fillStyle = g; c.fillRect(0,0,W,H); c.globalAlpha = 1;
  const e = io(p(t,T.open,T.back-.05)), w = io(p(t,T.back,T.dot)), cx = mix(jx+q,W*.1,e), xr = mix(mix(jx+3*q,W,e),W*.1,w);
  if(t<T.back){ /* channels by stc, until the slider has covered it */
   c.save(); c.beginPath(); if(t>=T.open) c.rect(xr,0,W-xr,H); else c.rect(0,0,W,H); c.clip(); c.globalAlpha = out(p(t,T.show,T.show+.45)); c.translate(jx,jy); c.scale(j,j); c.fillStyle = '#fff'; CH.forEach(x=>c.fill(x)); c.restore(); }
  if(t<T.open){ /* the squares move one step at a time on the grid of the logo: into a row, coral first */
   const a = io(p(t,T.row,T.row+.22)), b = io(p(t,T.row+.2,T.open)); c.globalAlpha = out(p(t,T.show,T.show+.45));
   box(mix(jx,jx+q,b),jy+q,q+.3,q,'#fff'); box(mix(jx+q,jx+2*q,a),mix(jy+2*q,jy+q,b),q,q,purple(b)); box(mix(jx+q,jx,a),mix(jy,jy+q,b),q+.3,q,C); c.globalAlpha = 1; return; }
  if(t>=T.back){ /* jusur, in the same place */
   c.save(); if(w<1){ c.beginPath(); c.rect(xr,0,W-xr,H); c.clip(); } c.globalAlpha = off; c.translate(lx,ly); c.scale(k,k); c.fillStyle = '#fff'; LOGOP.slice(0,-1).forEach(x=>c.fill(x)); c.restore(); }
  if(w<1){ const h = mix(q,band,e), y = mix(jy+q,cy-band/2,e), wx = Math.min(xr,mix(mix(jx+2*q,W*.4,e),W*.1,io(Math.min(1,p(t,T.back,T.dot)*1.15)))), x0 = mix(jx,0,e);
   box(wx,y,xr-wx,h,purple(1)); box(cx,y,wx-cx,h,'#fff'); box(x0,y,cx-x0+.3,h,C); return; }
  const hi = out(p(t,T.dot,T.rest+.1)); c.save(); c.globalAlpha = hi*off; c.fillStyle = '#fff'; c.font = '400 22px "STC Forward",sans-serif'; c.textAlign = 'center'; c.direction = o.rtl?'rtl':'ltr'; c.fillText(o.hi,W/2,cy+13*k+46); c.restore();
  const m = io(p(t,T.dot,T.rest)), dx = lx+.01*k, dy = ly+.08*k; let x = mix(0,dx,m), y = mix(cy-band/2,dy,m), s = mix(W*.1,ds,m), h = mix(band,ds,m); c.fillStyle = C;
  if(go>0&&o.to){ x = mix(dx,o.to.x,go); y = mix(dy,o.to.y,go); s = mix(ds,o.to.s,go); c.beginPath(); c.roundRect(x,y,s,s,(o.to.r||0)*go); c.fill(); }
  else { c.globalAlpha = off; c.fillRect(x,y,s,h); }
  c.globalAlpha = 1;
 }
 return {draw,T};
})();

/* Option 4, from the channels symbol to jusur (user, 27 Dec, 01:35). Every part of the symbol becomes its own part of the logo and keeps
   its colour: the coral square is the dot of the j, the two white squares open into two bars and draw off, leaving the white letters.
   Straight moves only; the logo itself is never bent, tinted or cut once it is complete (jusur guidelines 01.4). */
const WELCOME4 = (() => {
 const C = '#ff375e', T = {show:.1, move:1, full:1.65, carve:1.75, rest:2.55, go:3.2, end:3.75};
 const LOGOP = [...LOGO.matchAll(/ d="([^"]+)"/g)].map(m=>new Path2D(m[1]));
 const p = (t,a,b) => Math.max(0,Math.min(1,(t-a)/(b-a))), mix = (a,b,k) => a+(b-a)*k, out = x => 1-Math.pow(1-x,3), io = x => x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
 function draw(c,W,H,t,o){
  const LW = 200, k = LW/82, cy = H*.47, lx = (W-LW)/2, ly = cy-13*k, ds = 3.44*k, dx = lx+.01*k, dy = ly+.08*k, u = 42, y1 = dy+ds, h = (26*k-(y1-ly)+1)/2;
  const go = io(p(t,T.go,T.end)), off = 1-out(p(t,T.go,T.go+.35)), bg = 1-io(p(t,T.go+.05,T.go+.55));
  c.clearRect(0,0,W,H); c.globalAlpha = bg; const g = c.createLinearGradient(0,0,0,H); g.addColorStop(0,'#5d0eaf'); g.addColorStop(1,'#270649'); c.fillStyle = g; c.fillRect(0,0,W,H); c.globalAlpha = 1;
  /* the two white squares: [column,row] in the symbol, then a bar each. Once both are gone the logo is drawn in one piece */
  if(t>=T.rest){ c.save(); c.globalAlpha = off; c.translate(lx,ly); c.scale(k,k); c.fillStyle = '#fff'; LOGOP.slice(0,-1).forEach(q=>c.fill(q)); c.restore(); }
  else [[0,1],[1,2]].forEach(([a,b],i)=>{
   const m = io(p(t,T.move+i*.08,T.full-.08+i*.08)), r = io(p(t,T.carve+i*.1,T.rest-.15+i*.1)), y = mix(cy+(b-1.5)*u,y1+i*h,m), x = mix(W/2+(a-1)*u,lx,m), w = mix(u,LW,m), e = x+w*r, hh = mix(u,h,m);
   if(r>0){ c.save(); c.beginPath(); c.rect(lx-1,y,e-lx+1.5,hh+(i?2:0)); c.clip(); c.globalAlpha = off; c.translate(lx,ly); c.scale(k,k); c.fillStyle = '#fff'; LOGOP.slice(0,-1).forEach(q=>c.fill(q)); c.restore(); }
   if(r<1){ c.globalAlpha = out(p(t,T.show+i*.1,T.show+.4+i*.1)); c.fillStyle = '#fff'; c.fillRect(e,y,x+w-e,hh+(i||m<1?0:.4)); c.globalAlpha = 1; } });
  const hi = out(p(t,T.rest-.3,T.rest+.3)); if(hi>0){ c.save(); c.globalAlpha = hi*off; c.fillStyle = '#fff'; c.font = '400 22px "STC Forward",sans-serif'; c.textAlign = 'center'; c.direction = o.rtl?'rtl':'ltr'; c.fillText(o.hi,W/2,cy+13*k+46); c.restore(); }
  /* the coral square */
  const m = io(p(t,T.move,T.full-.05)); let x = mix(W/2,dx,m), y = mix(cy-1.5*u,dy,m), s = mix(u,ds,m); c.fillStyle = C;
  if(go>0&&o.to){ x = mix(dx,o.to.x,go); y = mix(dy,o.to.y,go); s = mix(ds,o.to.s,go); c.beginPath(); c.roundRect(x,y,s,s,(o.to.r||0)*go); c.fill(); }
  else { c.globalAlpha = out(p(t,T.show+.2,T.show+.6))*off; c.fillRect(x,y,s,s); }
  c.globalAlpha = 1;
 }
 return {draw,T};
})();

/* Option 5, the symbol settles into the j (user, 27 Dec, 10:40: like option 4, without the two white bars, the letters formal and smooth).
   The three squares keep their colour and glide into the logo at its own size: coral is the dot, the two white ones are the head and the foot
   of the j. The j is drawn between them, then u s u r come up one after another. */
const WELCOME5 = (() => {
 const C = "#ff375e", T = {show:.1, move:1, set:1.75, j:1.62, word:1.8, rest:2.8, go:3.35, end:3.9};
 const LOGOP = [...LOGO.matchAll(/ d="([^"]+)"/g)].map(m=>new Path2D(m[1])), U = 3.45, COL = [[14.9,31],[33.7,49.1],[52.3,68.4],[71.6,82.4]];
 const p = (t,a,b) => Math.max(0,Math.min(1,(t-a)/(b-a))), mix = (a,b,k) => a+(b-a)*k, out = x => 1-Math.pow(1-x,3), soft = x => 1-Math.pow(1-x,4), io = x => x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, sine = x => (1-Math.cos(Math.PI*x))/2;
 function draw(c,W,H,t,o){
  const LW = 200, k = LW/82, cy = H*.47, lx = (W-LW)/2, ly = cy-13*k, u = 42, go = io(p(t,T.go,T.end)), off = 1-out(p(t,T.go,T.go+.35)), bg = 1-io(p(t,T.go+.05,T.go+.55));
  c.clearRect(0,0,W,H); c.globalAlpha = bg; const g = c.createLinearGradient(0,0,0,H); g.addColorStop(0,'#5d0eaf'); g.addColorStop(1,'#270649'); c.fillStyle = g; c.fillRect(0,0,W,H); c.globalAlpha = 1;
  const at = (x,y) => [lx+x*k,ly+y*k];
  /* the j, from its head to its foot */
  const a = sine(p(t,T.j,T.j+.2)), b = io(p(t,T.j+.12,T.j+.62));
  if(t>=T.j+.62){ c.save(); c.globalAlpha = off; c.translate(lx,ly); c.scale(k,k); c.fillStyle = '#fff'; c.fill(LOGOP[0]); c.restore(); }
  else if(a>0){ c.save(); c.translate(lx,ly); c.scale(k,k); c.beginPath(); c.rect(3.4,3.4,mix(3.5,7.6,a),mix(3.6,22.7,b)); if(b>.9) c.rect(0,22.3,mix(3.5,11,p(b,.9,1)),4); c.clip(); c.fillStyle = '#fff'; c.fill(LOGOP[0]); c.restore(); }
  /* u s u r */
  COL.forEach(([x0,x1],i)=>{ const q = p(t,T.word+i*.11,T.word+.64+i*.11); if(!q) return; c.save(); c.globalAlpha = sine(Math.min(1,q*1.25))*off; c.translate(lx,ly+(1-soft(q))*12); c.scale(k,k); c.beginPath(); c.rect(x0,-4,x1-x0,40); c.clip(); c.fillStyle = '#fff'; c.fill(LOGOP[1]); c.restore(); });
  const hi = sine(p(t,T.rest-.45,T.rest+.15)); if(hi>0){ c.save(); c.globalAlpha = hi*off; c.fillStyle = '#fff'; c.font = '400 22px "STC Forward",sans-serif'; c.textAlign = 'center'; c.direction = o.rtl?'rtl':'ltr'; c.fillText(o.hi,W/2,cy+13*k+46); c.restore(); }
  /* the three squares, one move, one curve */
  const m = io(p(t,T.move,T.set)), sq = (col,row,to,f,d) => { const [ex,ey] = at(...to), s = mix(u,U*k,m); c.globalAlpha = sine(p(t,T.show+d,T.show+.45+d))*off; c.fillStyle = f; c.fillRect(mix(W/2+(col-1)*u,ex,m),mix(cy+(row-1.5)*u,ey,m),s,s); c.globalAlpha = 1; };
  if(t<T.j+.62){ sq(0,1,[3.47,3.52],'#fff',0); sq(1,2,[.01,22.46],'#fff',.1); }
  if(go>0&&o.to){ const [dx,dy] = at(.01,.08), s = mix(3.44*k,o.to.s,go); c.fillStyle = C; c.beginPath(); c.roundRect(mix(dx,o.to.x,go),mix(dy,o.to.y,go),s,s,(o.to.r||0)*go); c.fill(); }
  else sq(1,0,[.01,.08],C,.2);
  c.globalAlpha = 1;
 }
 return {draw,T};
})();

/* Option 6, every letter is drawn like the j (user, 27 Dec, 10:44; chosen 10:52, plays on both links). The symbol settles into the j as in option 5, then one pen movement
   per letter: from its head, along its middle line, to its end, each letter starting just after the one before it.
   PEN holds the middle line of each stroke; a stroke that grows along it uncovers the real letter, so the logo keeps its exact shape. */
const WELCOME6 = (() => {
 const C = '#ff375e', T = {show:.1, move:1, set:1.75, pen:1.62, rest:2.9, go:3.45, end:4};
 const LOGOP = [...LOGO.matchAll(/ d="([^"]+)"/g)].map(m=>new Path2D(m[1])), U = 3.45, START = [0,.2,.32,.44,.56], DUR = [.62,.72,.72,.72,.66];
 /* [line, from, to] with from and to as parts of the letter's time */
 const PEN = [
  [['M3.47 5.25H8.87V21.4Q8.87 24.19 6 24.19H0',0,1]],
  [['M17.28 3.52V12.8Q17.28 18.2 21.9 18.2Q28.56 18.2 28.56 11V3.52',0,.9],['M28.56 13V19.63',.55,1]],
  [['M48.3 8.6Q46 4.9 41.4 4.9Q36.4 4.9 36.4 8.1Q36.4 10.7 41.4 11.3Q46.9 12 46.9 15.1Q46.9 18.4 41.6 18.4Q36.4 18.4 34 14.4',0,1]],
  [['M54.68 3.52V12.8Q54.68 18.2 59.3 18.2Q65.96 18.2 65.96 11V3.52',0,.9],['M65.96 13V19.63',.55,1]],
  [['M73.9 3.52V19.63',0,.7],['M73.9 12Q73.9 5.3 82.2 5.3',.4,1]]
 ].map(l=>l.map(([d,a,b])=>{ const e = document.createElementNS('http://www.w3.org/2000/svg','path'); e.setAttribute('d',d); return [new Path2D(d),e.getTotalLength(),a,b]; }));
 const p = (t,a,b) => Math.max(0,Math.min(1,(t-a)/(b-a))), mix = (a,b,k) => a+(b-a)*k, out = x => 1-Math.pow(1-x,3), io = x => x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, sine = x => (1-Math.cos(Math.PI*x))/2;
 let pad = null;
 function draw(c,W,H,t,o){
  const LW = 200, k = LW/82, cy = H*.47, lx = (W-LW)/2, ly = cy-13*k, u = 42, go = io(p(t,T.go,T.end)), off = 1-out(p(t,T.go,T.go+.35)), bg = 1-io(p(t,T.go+.05,T.go+.55));
  c.clearRect(0,0,W,H); c.globalAlpha = bg; const g = c.createLinearGradient(0,0,0,H); g.addColorStop(0,'#5d0eaf'); g.addColorStop(1,'#270649'); c.fillStyle = g; c.fillRect(0,0,W,H); c.globalAlpha = 1;
  const full = t>=T.rest, m = io(p(t,T.move,T.set));
  const sq = (col,row,[ex,ey],f,d) => { const s = mix(u,U*k,m); c.globalAlpha = sine(p(t,T.show+d,T.show+.45+d))*off; c.fillStyle = f; c.fillRect(mix(W/2+(col-1)*u,lx+ex*k,m),mix(cy+(row-1.5)*u,ly+ey*k,m),s,s); c.globalAlpha = 1; };
  if(full){ c.save(); c.globalAlpha = off; c.translate(lx,ly); c.scale(k,k); c.fillStyle = '#fff'; LOGOP.slice(0,-1).forEach(q=>c.fill(q)); c.restore(); }
  else {
   if(t>T.pen){ const r = c.getTransform().a*k; pad ||= document.createElement('canvas'); const w = Math.ceil(84*r), h = Math.ceil(28*r); if(pad.width!==w||pad.height!==h){ pad.width = w; pad.height = h; }
    const q = pad.getContext('2d'); q.setTransform(1,0,0,1,0,0); q.clearRect(0,0,w,h); q.setTransform(r,0,0,r,r,r); q.lineWidth = 5.4; q.strokeStyle = '#fff';
    PEN.forEach((l,i)=>l.forEach(([d,len,a,b])=>{ const v = sine(p(p(t,T.pen+START[i],T.pen+START[i]+DUR[i]),a,b)); if(v>0){ q.setLineDash([len*v+.01,999]); q.stroke(d); } }));
    q.globalCompositeOperation = 'source-in'; q.fillStyle = '#fff'; const all = new Path2D(); LOGOP.slice(0,-1).forEach(x=>all.addPath(x)); q.fill(all); q.globalCompositeOperation = 'source-over';
    c.drawImage(pad,lx-k,ly-k,84*k,28*k); }
   if(t<T.pen+DUR[0]){ sq(0,1,[3.47,3.52],'#fff',0); sq(1,2,[.01,22.46],'#fff',.1); } }
  const hi = sine(p(t,T.rest-.45,T.rest+.15)); if(hi>0){ c.save(); c.globalAlpha = hi*off; c.fillStyle = '#fff'; c.font = '400 22px "STC Forward",sans-serif'; c.textAlign = 'center'; c.direction = o.rtl?'rtl':'ltr'; c.fillText(o.hi,W/2,cy+13*k+46); c.restore(); }
  if(go>0&&o.to){ const dx = lx+.01*k, dy = ly+.08*k, s = mix(3.44*k,o.to.s,go); c.fillStyle = C; c.beginPath(); c.roundRect(mix(dx,o.to.x,go),mix(dy,o.to.y,go),s,s,(o.to.r||0)*go); c.fill(); }
  else sq(1,0,[.01,.08],C,.2);
  c.globalAlpha = 1;
 }
 return {draw,T};
})();
