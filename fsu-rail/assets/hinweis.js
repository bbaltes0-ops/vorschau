/* Scroll-Hinweis: mitten im Bild, dezent und nur kurz. Kommt in jedem Bild einmal, verschwindet beim ersten Scrollen,
   meldet sich leise wieder, wenn laenger niemand scrollt. Antippen fuehrt zum naechsten Bild. */
(()=>{
const D=document,R=D.documentElement;if(matchMedia('(prefers-reduced-motion:reduce)').matches||!R.classList.contains('eb-an')&&!R.classList.contains('f3-an'))return;
const Z='<span>Scrollen</span><svg aria-hidden="true" viewBox="0 0 20 30" width="18" height="27"><g class="p" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M10 2V27M2 19L10 27L18 19"/></g></svg>';
const st=D.createElement('style');st.textContent=`
.shw{position:absolute;z-index:61;left:50%;bottom:clamp(34px,11%,100px);translate:-50% 0;display:flex;flex-direction:column;align-items:center;gap:7px;padding:12px 22px;border:0;background:none;color:#fff;font:600 20px/1 Barlow,Arial,sans-serif;letter-spacing:.01em;white-space:nowrap;cursor:pointer;text-shadow:0 0 16px rgb(10 12 16/.8),0 0 5px rgb(10 12 16/.7),0 1px 2px rgb(10 12 16/.5);opacity:0;visibility:hidden;transform:translate3d(0,-8px,0);transition:opacity .28s,transform .28s,visibility .28s;-webkit-tap-highlight-color:transparent}
.shw svg{flex:none;overflow:visible;filter:drop-shadow(0 0 4px rgb(10 12 16/.7))}
.shw.dkl{color:#14161a;text-shadow:0 0 12px rgb(255 255 255/.75),0 0 3px rgb(255 255 255/.5)}.shw.dkl svg{filter:drop-shadow(0 0 4px rgb(255 255 255/.6))}
.shw.da{opacity:.92;visibility:visible;transform:none;transition:opacity .55s,transform .8s cubic-bezier(.2,.7,.2,1),visibility .55s}
.shw:focus-visible{outline:2px solid currentColor;outline-offset:0}
.shw .p{animation:swP 1.7s cubic-bezier(.45,0,.35,1) infinite}@keyframes swP{0%,100%{transform:translateY(-4px)}50%{transform:translateY(5px)}}
.shw:not(.da) .p{animation-play-state:paused}
.lf .shw{left:62%}.lf .shw.letz{left:auto;right:clamp(14px,4vw,80px);translate:0}@media(max-width:860px) and (orientation:portrait){.lf .shw,.lf .shw.letz{left:auto;right:4px;bottom:0;translate:0;flex-direction:row;gap:9px;height:var(--C,56px);padding:0 14px}}
@media(min-width:861px) and (min-height:561px){.shw{font-size:21px;gap:8px}.shw svg{width:19px;height:28px}}
@media(max-height:560px){.shw{font-size:16px;padding:8px 18px;gap:5px}.shw svg{width:13px;height:20px}}
.intro .shw,.auftakt .shw{visibility:hidden!important}`;D.head.append(st);
/* o: Buehne, w: wo der Hinweis sitzt, n: Zahl der Bilder, i: welches Bild gerade steht (null = es bewegt sich noch) */
const B=[['.f3','.foto',b=>b.querySelectorAll('.sz').length,()=>{const r=window.FAHRT3?.r??-1,n=Math.round(r);return r>=0&&Math.abs(r-n)<.01?n:null}],['.fahrt2','.foto',b=>b.querySelectorAll('.sz').length,()=>{const r=window.FAHRT2?.r??0,n=Math.round(r);return Math.abs(r-n)<.01?n:null}],
['.hof','.pf',()=>3,b=>{const p=-b.getBoundingClientRect().top/(b.offsetHeight-b.lastElementChild.clientHeight||1)*2,n=Math.round(p);return Math.abs(p-n)<.12?n:null}],
['.lf','.fr',b=>b.querySelectorAll('.fe').length,b=>{const i=[...b.querySelectorAll('.fe')].findIndex(e=>e.classList.contains('on'));return i<0?null:i}]]
.map(([a,w,n,i])=>{const o=D.querySelector(a),h=o?.querySelector(w);if(!h)return;const e=D.createElement('button');e.type='button';e.className='shw';e.tabIndex=-1;e.setAttribute('aria-label','Nach unten scrollen');e.innerHTML=Z;h.append(e);return{o,e,n:n(o),i:()=>i(o),bild:-1,ab:0,bis:0,mal:0}}).filter(Boolean);
/* Wie hell ist das Bild hinter dem Wort? Danach steht die Schrift dunkel oder weiss */
const cv=D.createElement('canvas');cv.width=40;cv.height=28;const cx=cv.getContext('2d',{willReadFrequently:true});
const farbe=(b,n)=>{let h=0;try{const r=b.e.getBoundingClientRect(),kx=40/r.width,ky=28/r.height;let I=b.o.matches('.fahrt2,.f3')?[...b.o.querySelectorAll('.sz img.eb')].filter(i=>getComputedStyle(i).visibility=='visible'):b.o.matches('.hof')?[b.o.querySelectorAll('.hz')[n]]:[];if(!I.length)return b.e.classList.remove('dkl');
cx.fillStyle='#fff';cx.fillRect(0,0,40,28);for(const i of I){const q=i.getBoundingClientRect();if(i.naturalWidth)cx.drawImage(i,(q.left-r.left)*kx,(q.top-r.top)*ky,q.width*kx,q.height*ky)}
const d=cx.getImageData(0,0,40,28).data;for(let i=0;i<d.length;i+=4)h+=.3*d[i]+.59*d[i+1]+.11*d[i+2];h/=d.length/4}catch(e){h=0}b.e.classList.toggle('dkl',h>178)};
let ruh=performance.now(),letzt=scrollY,erst=true;
const weg=b=>{if(b.bis){b.bis=0;b.ab=performance.now()+7000}b.e.classList.remove('da')};
addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-letzt)<5)return;letzt=y;ruh=performance.now();erst=false;B.forEach(b=>b.bis&&weg(b))},{passive:true});
const pruef=()=>{const t=performance.now(),frei=!R.classList.contains('intro')&&!R.classList.contains('auftakt')&&!R.classList.contains('mo')&&!D.hidden;
for(const b of B){const r=b.o.getBoundingClientRect(),steht=r.top<=30&&r.bottom>=innerHeight-4;if(!steht||!frei){weg(b);if(!steht)b.bild=-1;continue}
 if(b.bis){if(t>b.bis)weg(b);continue}
 const i=b.i();if(i==null||t-ruh<380)continue;
 if(i!=b.bild){b.bild=i;b.ab=t+(erst?500:150)}
 if(t>=b.ab){b.bis=t+(erst?5200:2600);farbe(b,i);b.e.classList.toggle('letz',i==b.n-1);b.e.classList.add('da')}}};
setInterval(pruef,120);
/* Antippen: ein Bild weiter, nach dem letzten aus der Buehne hinaus */
B.forEach(b=>b.e.onclick=v=>{v.preventDefault();v.stopPropagation();const r=b.o.getBoundingClientRect(),i=(b.i()??0)+1;if(b.o.matches('.f3')){i<b.n?FAHRT3.zu(i):scrollTo({top:scrollY+r.bottom,behavior:'smooth'});return}const hp=b.o.querySelectorAll('.hp'),weit=r.height-innerHeight;
 let z=i>=b.n?r.bottom:getComputedStyle(hp[i]).display!='none'?r.top+hp[i].offsetTop:r.top+weit*(b.o.matches('.lf')?(i+.5)/b.n:i/(b.n-1));scrollTo({top:scrollY+z,behavior:'smooth'})});
})();
