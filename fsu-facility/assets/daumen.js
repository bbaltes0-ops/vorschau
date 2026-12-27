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
let raus=null,yv=scrollY;addEventListener('scroll',()=>{const y=scrollY,d=y-yv;yv=y;if(!raus||!d)return;const r=raus.getBoundingClientRect(),u=innerHeight-r.bottom,o=r.top;if(u>innerHeight*.55||o>innerHeight*.55||u>30&&d<-1||o>30&&d>1){raus=null;R.classList.remove('ohnerast')}},{passive:true});
D.querySelectorAll('.fahrt2,.hof,.lf').forEach(b=>{let x0=0,y0=0,art=0,fertig=0;
 b.addEventListener('touchstart',e=>{const t=e.touches[0];x0=t.clientX;y0=t.clientY;art=e.touches.length>1?2:0;fertig=0},{passive:true});
 b.addEventListener('touchmove',e=>{if(e.touches.length>1)art=2;if(art==2)return;const t=e.touches[0],dy=y0-t.clientY,dx=x0-t.clientX;
  if(!art){if(!dx&&!dy)return;/* 1: wir uebernehmen, 2: der Browser rollt selbst */
   art=e.cancelable&&Math.abs(dy)>=Math.abs(dx)&&steht(b)&&!R.classList.contains('mo')&&!R.classList.contains('intro')&&naechste(b,Math.sign(dy))!=null?1:2;if(art==2){if(steht(b)&&naechste(b,Math.sign(dy))==null){R.classList.add('ohnerast');raus=b}return}R.classList.remove('ohnerast')}
  e.preventDefault();if(fertig||Math.abs(dy)<22)return;const z=naechste(b,Math.sign(dy));fertig=1;if(z!=null)scrollTo({top:z,behavior:'instant'})},{passive:false})});
return{punkte,steht}})();
