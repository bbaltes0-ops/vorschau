/* Trockenbauwand in 3D: gerenderte Bildfolge, der Finger zieht die Schichten auseinander */
(()=>{const D=document,R=D.documentElement,b=D.querySelector('.wd3'),A=window.WAND;
const an=[...D.querySelectorAll('.ak')];
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&an.length){R.classList.add('ak-an');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.5){e.target.closest('.ak').classList.add('da');io.unobserve(e.target)}}),{threshold:.55});an.forEach((a,i)=>{a.style.setProperty('--v',innerWidth>860?i*.28+'s':'.1s');io.observe(a.querySelector('.ab'))})}
if(!b||!A||!R.classList.contains('eb-an'))return;
const N=48,pf=b.querySelector('.pf'),cv=b.querySelector('canvas'),x=cv.getContext('2d'),li=[...b.querySelectorAll('.wl li')],pt=[...b.querySelectorAll('.pt')],tipp=matchMedia('(pointer:coarse)').matches,L=(v,a=0,z=1)=>Math.min(z,Math.max(a,v)),ss=v=>v*v*(3-2*v);
/* RU: am Rechner ist die Wand schon vor dem Ende der Strecke ganz offen und bleibt dann stehen */
const RU=tipp?1:.82,zug=FSUZug(.45);let ziel=0;b.FF=FSUHalt.zug(()=>Math.max(0,c),()=>ziel,2,k=>{const r=b.getBoundingClientRect();return r.top+scrollY+(k<1?k*RU:1)*(r.height-b.lastElementChild.clientHeight)});
let f='',I=[],c=-1,W=0,H=0,dp=1,lad=0,neu=0;
const url=(k,i)=>`assets/w/${k}-${String(i).padStart(2,'0')}.webp`;
/* erst jedes vierte Bild, dann die dazwischen: so laesst sich die Wand sofort bewegen */
const laden=()=>{if(lad)return;lad=1;const k=f,r=[0,47];for(const s of[8,4,2,1])for(let i=0;i<N;i+=s)r.includes(i)||r.push(i);let n=0;const weiter=()=>{if(k!=f||n>=r.length)return;const i=r[n++],m=new Image;let v=0;m.onload=()=>{I[i]=m;neu=1;weiter()};m.onerror=()=>{if(v++<4)setTimeout(()=>{m.src=url(k,i)+'?'+v},400*v);else weiter()};m.src=url(k,i)};for(let i=0;i<5;i++)weiter()};
const mass=()=>{const g=pf.clientWidth/pf.clientHeight<1?'h':'q';W=pf.clientWidth;H=pf.clientHeight;dp=Math.min(2,devicePixelRatio||1);cv.width=W*dp;cv.height=H*dp;if(g!=f){const war=lad;f=g;I=[];lad=0;if(war)laden()}c=-1};
const nah=i=>{for(let d=0;d<N;d++){if(I[i-d])return I[i-d];if(I[i+d])return I[i+d]}};
/* Schilder: alle Lagen (Reihe unten/oben, Text rechts/links der Linie) durchrechnen und die ohne Beruehrung nehmen */
const IX=[0,2,3,4,5],schild=(X,Y,w,h)=>{const P=IX.map(n=>A[f][N-1][n]),px=P.map(p=>X+p[0]*w),py=P.map(p=>Y+p[1]*h),top=Math.min(...py),sp=li.map(e=>e.querySelector('span')),br=sp.map(e=>e.offsetWidth),th=sp[0].offsetHeight,g=D.createRange();g.selectNodeContents(b.querySelector('h2'));const o=pf.getBoundingClientRect(),q=[...g.getClientRects()].map(e=>[e.left-o.left,e.right-o.left,e.top-o.top,e.bottom-o.top]),fuss=H<520?14:f=='h'?20:36;const LU=W<500?15:26,RH=H<600?W<340?7:11:14;let best=1e9,wahl=0;
 for(let m=0;m<1024;m++){let k=0;const T=li.map((_,n)=>{const v=m>>(2*n)&3,re=v&1,ho=v>>1,a=re?px[n]-br[n]+2:px[n];k+=ho*3+re;return{a,e:a+br[n],ho,u:top-fuss-6-ho*(th+RH)}});
  for(let i=0;i<5&&k<best;i++){const s=T[i];if(s.a<10||s.e>W-10||s.u-th<6)k+=500;for(const z of q)if(s.a<z[1]+8&&s.e>z[0]-8&&s.u-th<z[3]&&s.u>z[2])k+=500;
   for(let j=0;j<5;j++){if(j==i)continue;const d=T[j];if(d.ho==s.ho&&j>i&&s.a<d.e+LU&&d.a<s.e+LU)k+=400;if(d.ho&&!s.ho&&px[j]>s.a-6&&px[j]<s.e+2)k+=300}}
  if(k<best){best=k;wahl=T}}
 li.forEach((e,n)=>{const s=wahl[n];e.style.setProperty('--l',(py[n]-6-s.u-5).toFixed(1)+'px');e.classList.toggle('li',s.a<px[n]-3)});b.dataset.schild=best};
/* erst messen, wenn die echte Schrift da ist, sonst stimmen die Breiten nicht */
let gs='',schrift=!D.fonts;D.fonts&&Promise.all([D.fonts.load('600 20px Barlow'),D.fonts.load('500 60px BarlowC')]).catch(()=>0).then(()=>{schrift=true;gs='';neu=1});
const mal=t=>{const i=Math.round(L(t)*(N-1)),m=nah(i);if(!m)return;const h=f=='h',iw=h?900:1600,ih=h?1100:900,k=h?Math.min(W/iw*.97,(H-120)/(ih*.93))*(H<720?.94:1):Math.min(W/iw,H/ih)*(H<520?.98:.95),X=(W-iw*k)/2+(h?0:W*(H<520?.09:.115)),Y=h?H-ih*k*.99:(H-ih*k)/2+H*.035;
 x.setTransform(dp,0,0,dp,0,0);x.fillStyle='#fff';x.fillRect(0,0,W,H);x.drawImage(m,X,Y,iw*k,ih*k);
 /* der Schatten laeuft am Bildrand weich ins Weiss */
 for(const[a,b2,c1,d]of[[0,1,0,.88],[0,0,.03,0],[1,0,.97,0]]){const w=iw*k,q=ih*k,g=b2?x.createLinearGradient(0,Y+q*d,0,Y+q*.985):x.createLinearGradient(X+w*c1,0,X+w*a,0);g.addColorStop(0,'#fff0');g.addColorStop(1,'#fff');x.fillStyle=g;b2?x.fillRect(X-1,Y+q*d,w+2,q*(1-d)+2):x.fillRect(a?X+w*c1:X-1,Y-1,w*.03+2,q+2)}
 const nk=[f,W,H].join();if(gs!=nk&&schrift){gs=nk;schild(X,Y,iw*k,ih*k)}
 /* Schilder erst, wenn die Wand offen steht: vorher liegen die Lagen noch zu eng */
 const P=A[f][i];b.classList.toggle('offen',t>(b.classList.contains('offen')?.88:.95));li.forEach((e,n)=>{const p=P[IX[n]];e.style.transform=`translate3d(${(X+p[0]*iw*k).toFixed(1)}px,${(Y+p[1]*ih*k).toFixed(1)}px,0)`})};
const z=()=>{requestAnimationFrame(z);const r=b.getBoundingClientRect(),h=b.lastElementChild.clientHeight;if(r.top<innerHeight*3&&r.bottom>-innerHeight*2)laden();if(r.top>innerHeight||r.bottom<0)return;if(pf.clientWidth!=W||pf.clientHeight!=H)mass();
 const t=L(-r.top/(r.height-h)/RU);const v=c;ziel=t;c=zug(c,t);b.dataset.steht=c==t?1:0;if(c===v&&!neu)return;neu=0;mal(c);
 pt.forEach((e,i)=>{const o=1-ss(L((Math.abs(c-i)-.18)/.2));e.style.setProperty('--o1',o.toFixed(3));e.style.visibility=o>.01?'visible':'hidden';e.inert=o<.5})};
b.classList.add('an');mass();addEventListener('resize',()=>{c=-1});requestAnimationFrame(z)})();
