(()=>{const D=document,R=D.documentElement,m=D.querySelector('main'),F=[...D.querySelectorAll('.fe')],z=D.querySelector('.zg'),warte=t=>new Promise(r=>setTimeout(r,t));
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
/* Der Zeiger geht von Karte zu Karte und klickt. Dabei blaettert die kleine Webseite weiter. Sobald jemand selbst Maus oder Finger benutzt, verschwindet er. */
const mausda=matchMedia('(hover:hover)').matches,X=mausda?.62:.93,Y=mausda?.6:.82;let nr=0,lauf=0,px,py,maus=0,ruhe=0;
const weg=()=>{nr++;z.classList.remove('da','dr');F.forEach(f=>f.classList.remove('an','dr'))};
addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;maus=performance.now();if(z.classList.contains('da')||lauf)weg()},{passive:true});
addEventListener('touchstart',()=>{ruhe=performance.now();weg()},{passive:true});
const frei=()=>!R.classList.contains('intro')&&!R.classList.contains('flug')&&!D.querySelector('.io')&&!R.classList.contains('auf')&&!D.hidden&&performance.now()-maus>(maus?9000:0)&&performance.now()-ruhe>(ruhe?3000:0)&&!m.contains(D.activeElement);
const ziel=f=>{const q=f.querySelector('.kn'),k=q.getBoundingClientRect(),b=f.querySelector('.bi').getBoundingClientRect();return k.top>0&&k.bottom<innerHeight-8&&b.top<innerHeight-24?[f.offsetLeft+q.offsetLeft+q.offsetWidth*X,f.offsetTop+q.offsetTop+q.offsetHeight*Y]:null};
const hin=(p,t)=>{const v=px==null?[p[0]+(mausda?90:-36),p[1]+110]:[px,py];[px,py]=p;return z.animate([{transform:`translate(${v[0]}px,${v[1]}px)`},{transform:`translate(${p[0]}px,${p[1]}px)`}],{duration:t,easing:'cubic-bezier(.6,0,.15,1)',fill:'forwards'}).finished};
const runde=async()=>{if(lauf)return;lauf=1;const n=nr,gut=()=>n==nr&&frei();await warte(300);await Promise.allSettled(F.flatMap(f=>f.getAnimations()).map(a=>a.finished));await warte(350);
for(const f of F){if(!gut())break;const p=ziel(f);if(!p)continue;const neu=!z.classList.contains('da');if(neu)px=null;const w=hin(p,neu?900:1150);z.classList.add('da');await w;if(!gut())break;
f.classList.add('an');await warte(380);if(!gut())break;z.classList.add('dr');f.classList.add('dr');await warte(190);z.classList.remove('dr');f.classList.remove('dr');await warte(1900);if(!gut())break;f.classList.remove('an')}
if(n==nr){weg();await warte(2600)}px=null;lauf=0};
setInterval(()=>{if(frei())runde()},300);
/* Klick: die anderen treten zurueck, dann oeffnet die Webseite */
F.forEach(f=>f.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();weg();F.forEach(g=>g.style.setProperty('--v','0s'));f.classList.add('los');R.classList.add('auf');setTimeout(()=>location.href=f.href,380)}));
addEventListener('pageshow',e=>{if(e.persisted){R.classList.remove('auf');F.forEach(f=>f.classList.remove('los'));D.activeElement?.blur()}})})();
