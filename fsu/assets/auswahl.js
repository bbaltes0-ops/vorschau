(()=>{const D=document,R=D.documentElement,m=D.querySelector('main'),F=[...D.querySelectorAll('.fe')],z=D.querySelector('.zg'),ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches,warte=t=>new Promise(r=>setTimeout(r,t));
if(ruhig)return;
/* Tiefe: Bild, Wort und Vordergrund folgen der Maus verschieden weit */
let x=0,y=0,a=0,b=0,l=0,maus=0,ruhe=0;
const g=()=>{a+=(x-a)*.07;b+=(y-b)*.07;m.style.setProperty('--x',a.toFixed(3));m.style.setProperty('--y',b.toFixed(3));l=Math.abs(x-a)+Math.abs(y-b)>.002?requestAnimationFrame(g):0};
addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;maus=performance.now();weg();x=e.clientX/innerWidth*2-1;y=e.clientY/innerHeight*2-1;if(!l)l=requestAnimationFrame(g)},{passive:true});
addEventListener('touchstart',()=>{ruhe=performance.now();weg()},{passive:true});
/* Die Hand geht von Fenster zu Fenster und tippt auf den Knopf. Sobald jemand selbst Maus oder Finger benutzt, verschwindet sie. */
let nr=0,lauf=0,px,py;
const weg=()=>{nr++;z.classList.remove('da','dr');F.forEach(f=>f.classList.remove('an','dr'))};
const frei=()=>!R.classList.contains('intro')&&!R.classList.contains('flug')&&!D.querySelector('.io')&&!R.classList.contains('auf')&&!D.hidden&&performance.now()-maus>(maus?9000:0)&&performance.now()-ruhe>(ruhe?3500:0)&&!m.contains(D.activeElement);
const ziel=f=>{const k=f.querySelector('.kn').getBoundingClientRect(),o=m.getBoundingClientRect();return k.top>0&&k.bottom<innerHeight?[k.left+k.width*(k.width>260?.8:.6)-o.left,k.top+k.height*(k.width>260?.55:.72)-o.top]:null};
const hin=(p,t)=>{const v=px==null?[p[0]+110,p[1]+130]:[px,py];[px,py]=p;return z.animate([{transform:`translate(${v[0]}px,${v[1]}px)`},{transform:`translate(${(v[0]+p[0])/2}px,${(v[1]+p[1])/2+26}px)`,offset:.5},{transform:`translate(${p[0]}px,${p[1]}px)`}],{duration:t,easing:'cubic-bezier(.45,0,.2,1)',fill:'forwards'}).finished};
const runde=async()=>{if(lauf)return;lauf=1;const n=nr,gut=()=>n==nr&&frei();
for(const f of F){if(!gut())break;const p=ziel(f);if(!p)continue;const neu=!z.classList.contains('da');if(neu)px=null;const w=hin(p,neu?700:950);z.classList.add('da');await w;if(!gut())break;
f.classList.add('an');await warte(420);if(!gut())break;z.classList.add('dr');f.classList.add('dr');await warte(210);f.classList.remove('dr');await warte(560);z.classList.remove('dr');if(!gut())break;await warte(480);f.classList.remove('an')}
if(n==nr){weg();await warte(1900)}px=null;lauf=0};
setInterval(()=>{if(frei())runde()},300);
/* Klick: das Fenster kommt auf einen zu, dann oeffnet die Webseite */
F.forEach(f=>f.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();weg();const r=f.getBoundingClientRect(),s=Math.max(innerWidth/r.width,innerHeight/r.height)*1.02;f.style.setProperty('--auf',`translate(${innerWidth/2-r.left-r.width/2}px,${innerHeight/2-r.top-r.height/2}px) scale(${s})`);f.classList.add('los');R.classList.add('auf');setTimeout(()=>location.href=f.href,430)}));
addEventListener('pageshow',e=>{if(e.persisted){R.classList.remove('auf');F.forEach(f=>f.classList.remove('los'));D.activeElement?.blur()}})})();
