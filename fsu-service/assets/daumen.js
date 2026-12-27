/* Handy: Ein Daumenwisch ist genau ein Bild, egal ob kurz oder lang. Solange eine Buehne steht, sieht man das Rollen der Seite nicht;
   deshalb wird hier nur der Ort auf der Rollstrecke weitergesetzt und das Bild faehrt in einem Zug zur naechsten Station.
   Vor dem ersten und nach dem letzten Bild rollt die Seite ganz normal. */
window.FSUDaumen=(()=>{const D=document,R=D.documentElement,L=[];
const ort=(b,h)=>b.getBoundingClientRect().top+scrollY+h.offsetTop+(-parseFloat(getComputedStyle(h).scrollMarginTop)||0);
const punkte=b=>[...b.querySelectorAll('.hp')].filter(h=>getComputedStyle(h).display!='none').map(h=>ort(b,h));
const steht=b=>{const r=b.getBoundingClientRect();return r.top<=2&&r.bottom>=innerHeight-2};
/* naechste Station in Richtung d, oder null, wenn dort die normale Seite weitergeht */
const naechste=(b,d)=>{const P=punkte(b);if(P.length<2)return null;const w=P[1]-P[0],i=Math.max(0,Math.min(P.length-1,Math.round((scrollY-P[0])/w)))+d;return i<0||i>=P.length?null:P[i]};
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return{punkte,steht};
/* Verlaesst jemand die Buehne, zieht kein Rastpunkt zurueck. Erst wenn sie weit genug weg ist oder er umkehrt, gilt das Einrasten wieder */
/* Bremse: Schwung aus einer Buehne heraus endet spaetestens am ersten Bild der naechsten (rueckwaerts: am letzten der vorigen) */
let halt=null,by=0,bm=0;const B=[...D.querySelectorAll('.fahrt2,.wd3,.hof,.lf')],bremse=d=>{const y=scrollY,Z=B.map(b=>{const P=punkte(b);return P.length&&!steht(b)?d>0?P[0]:P[P.length-1]:null}).filter(z=>z!=null&&(z-y)*d>40);halt=Z.length?{z:d>0?Math.min(...Z):Math.max(...Z),d}:null};
addEventListener('touchstart',e=>{halt=null;bm=e.touches.length>1;by=e.touches[0].clientY},{passive:true,capture:true});
addEventListener('touchmove',e=>{const d=by-e.touches[0].clientY;if(bm||!d)return;bm=1;if(e.touches.length<2&&!R.classList.contains('mo')&&!R.classList.contains('intro'))bremse(Math.sign(d))},{passive:true,capture:true});
addEventListener('scroll',()=>{if(!halt||(scrollY-halt.z)*halt.d<=1)return;const h=halt,t=performance.now();if(h.t&&t-h.t>900){halt=null;return}
 if(!h.t){h.t=t;R.style.overflow='hidden';setTimeout(()=>{R.style.overflow=''},60)}scrollTo({top:h.z,behavior:'instant'})},{passive:true});
/* Rad und Trackpad: Solange ein Bild wechselt, wartet die Seite. So rauscht kein Schwung an einem Bild vorbei. Steht das Bild, geht es frei weiter */
let radt=-1e4,radd=0,radb=null,ein=null;
/* Kommt der Schwung von draussen, haelt er am ersten Bild (rueckwaerts am letzten), hoechstens 0,9 s lang */
const anfang=(b,d,neu)=>{if(neu)ein={b};if(b&&ein&&ein.b!==b){ein.b=b;ein.bis=performance.now()+900;ein.k=b}};
const gr=(b,d)=>{const g=b.FF.grenze(d);if(ein&&ein.k===b&&performance.now()<ein.bis){const a=d>0?0:b.FF.n-1;return d>0?Math.min(g,a):Math.max(g,a)}return g};const zuviel=(y,z,d)=>(y-z)*d>1;
addEventListener('wheel',e=>{if(e.ctrlKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY)||R.classList.contains('mo')||R.classList.contains('intro'))return;const d=Math.sign(e.deltaY),b=B.find(b=>b.FF&&steht(b));anfang(b,d,performance.now()-radt>180||d!=radd);radt=performance.now();radd=d;radb=b||(radb&&radb.FF.grenze(d)*d<1/0?radb:null);if(!b||!e.cancelable)return;
 const g=gr(b,d);if(!isFinite(g))return;e.preventDefault();const z=b.FF.ort(g),y=scrollY+e.deltaY*[1,32,innerHeight][e.deltaMode];scrollTo({top:zuviel(y,z,d)?zuviel(scrollY,z,d)?scrollY:z:y,behavior:'instant'})},{passive:false});
addEventListener('scroll',()=>{if(performance.now()-radt>220)return;const b=B.find(b=>b.FF&&steht(b))||radb;if(!b)return;radb=b;anfang(steht(b)?b:null,radd,0);const g=gr(b,radd);if(!isFinite(g)){return}const z=b.FF.ort(g);if(zuviel(scrollY,z,radd)&&Math.abs(scrollY-z)<innerHeight*.8)scrollTo({top:z,behavior:'instant'})},{passive:true});
/* Ein Wisch, waehrend das Bild noch faehrt, geht nicht verloren: Er kommt dran, sobald das Bild fast steht */
let merk=null;const nah=b=>!b.FF||b.FF.nah(),dran=()=>{if(!merk)return;if(!steht(merk.b)){merk=null;return}if(!nah(merk.b))return setTimeout(dran,40);const z=naechste(merk.b,merk.d);merk=null;if(z!=null)scrollTo({top:z,behavior:'instant'})};
let raus=null,yv=scrollY;addEventListener('scroll',()=>{const y=scrollY,d=y-yv;yv=y;if(!raus||!d)return;const r=raus.getBoundingClientRect(),u=innerHeight-r.bottom,o=r.top;if(u>innerHeight*.55||o>innerHeight*.55||u>30&&d<-1||o>30&&d>1){raus=null;R.classList.remove('ohnerast')}},{passive:true});
D.querySelectorAll('.fahrt2,.wd3,.hof,.lf').forEach(b=>{let x0=0,y0=0,art=0,fertig=0;
 b.addEventListener('touchstart',e=>{const t=e.touches[0];x0=t.clientX;y0=t.clientY;art=e.touches.length>1?2:0;fertig=0},{passive:true});
 b.addEventListener('touchmove',e=>{if(e.touches.length>1)art=2;if(art==2)return;const t=e.touches[0],dy=y0-t.clientY,dx=x0-t.clientX;
  if(!art){if(!dx&&!dy)return;/* 1: wir uebernehmen, 2: der Browser rollt selbst */
   art=e.cancelable&&Math.abs(dy)>=Math.abs(dx)&&steht(b)&&!R.classList.contains('mo')&&!R.classList.contains('intro')&&(naechste(b,Math.sign(dy))!=null||!nah(b))?1:2;if(art==2){if(steht(b)&&naechste(b,Math.sign(dy))==null){R.classList.add('ohnerast');raus=b}return}R.classList.remove('ohnerast')}
  e.preventDefault();if(fertig||Math.abs(dy)<22)return;const z=naechste(b,Math.sign(dy));fertig=1;if(!nah(b)&&dy*(b.d||1)>0){if(!merk){merk={b,d:Math.sign(dy)};dran()}return}merk=null;b.d=Math.sign(dy);if(z!=null)scrollTo({top:z,behavior:'instant'})},{passive:false})});
return{punkte,steht}})();
