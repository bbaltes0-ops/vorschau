/* Stufe: Die Seite rollt frei, das Bild entscheidet erst hinter der Mitte und faehrt dann in EINEM Zug zur naechsten Station.
   Halb gescrollt heisst: nichts springt. Nie wird die Seite selbst verschoben. nach = wie weit das Bild dem Finger vorher leicht nachgibt */
window.FSUStufe=(n,T,nach=0)=>{let s=null,r=0,a=0,v=0,t0=0,d=T,pk=0,lt=0,ruhig=true;const L=(x,p,q)=>Math.min(q,Math.max(p,x));
return{get s(){return s},get r(){return L(r+nach*pk,0,n-1)},get zug(){return pk},reset(){s=null},
/* roh: Ort auf der Rollstrecke in Stationen; Antwort: true, solange sich etwas bewegt */
takt(t,roh){roh=L(roh,0,n-1);const dt=Math.min(60,t-lt||16);lt=t;if(s==null){s=Math.round(roh);r=a=s;v=0;t0=t-d;pk=0;ruhig=true}
let z=s;while(roh>z+.53)z++;while(roh<z-.53)z--;
if(z!=s){const u=L((t-t0)/d,0,1);v=u<1?(a*(6*u*u-6*u)+v*d*(3*u*u-4*u+1)+s*(6*u-6*u*u))/d:0;a=r+nach*pk;if(nach)pk=0;s=z;t0=t;d=T*(1+.35*(Math.max(1,Math.abs(s-a))-1))*(Math.abs(s-a)<.5?.8:1);ruhig=false}
const u=L((t-t0)/d,0,1),q=u*u;r=u>=1?s:L(a*(2*q*u-3*q+1)+v*d*(q*u-2*q+u)+s*(3*q-2*q*u),0,n-1);
if(u>=1&&Math.abs(roh-s)<.03)ruhig=true;
const p=ruhig?roh-s:0,e=p-pk;pk=Math.abs(e)<.002?p:pk+e*(1-Math.exp(-dt/(ruhig?90:380)));return u<1||pk!=p||!ruhig}}};
/* Kamerafahrt: Jede Szene ist EIN Foto, zerlegt in einzelne Ebenen. Eine gedachte Kamera bewegt sich davor,
   nahe Ebenen bewegen sich staerker als ferne. Zwischen zwei Szenen faehrt immer ein Gegenstand durchs Bild. */
(()=>{
const D=document,R=D.documentElement,q=(s,e=D)=>[...e.querySelectorAll(s)],SZ=window.SZENEN;
if(!SZ)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,tipp=matchMedia('(pointer:coarse)').matches;
const lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),st=(x,a,b)=>lim((x-a)/(b-a)),ss=x=>x*x*(3-2*x),sss=x=>x*x*x*(x*(6*x-15)+10),mix=(a,b,t)=>a+(b-a)*t;
const hoch=()=>innerWidth/innerHeight<.8;

class Welt{
  constructor(el,name){this.el=el;this.name=name;this.fmt='';this.e=[];this.da=false;this.wort=el.querySelector('.wo')}
  bau(fmt){if(this.fmt==fmt)return;this.fmt=fmt;this.e.forEach(x=>x.i.remove());this.da=false;this.lad=0;
    const d=this.d=SZ[this.name][fmt];
    this.e=d.e.map((l,k)=>{const i=new Image;i.className='eb';i.alt='';i.decoding='async';i.draggable=false;i.style.cssText=`left:${l.x}%;top:${l.y}%;width:${l.w}%;height:${l.h}%;z-index:${k*2}`;this.el.append(i);return{i,l,d:d.d[k],s:1,x:0,y:0}});
    if(this.wort&&d.w){this.wort.style.zIndex=d.w.z*2-1;this.wort.classList.toggle('zwei',!!d.w.zwei);this.em=0}}
  lade(){if(this.lad)return this.lad;return this.lad=Promise.all(this.e.map(x=>{x.i.src='assets/e/'+(x.l.kl?x.l.f.replace('.webp','-s.webp'):x.l.f);return x.i.decode().catch(()=>0)})).then(()=>{this.da=true;this.el.classList.add('fertig')})}
  mass(W,H,ueber=1.06){const d=this.d,a=d.a;this.VW=W;this.VH=H;let w=Math.max(W,H*a)*ueber,h=w/a;this.W=w;this.H=h;
    this.X=lim(W/2-w*d.m[0],W-w,0);this.Y=lim(H*d.m[2]-h*d.m[1],H-h,0);
    const s=this.el.style;s.width=w+'px';s.height=h+'px';s.left=this.X+'px';s.top=this.Y+'px';
    this.e.forEach((x,k)=>{const p=d.zg&&d.zg.e==k?d.zg.p:d.p;x.ox=(p[0]-x.l.x/100)*w;x.oy=(p[1]-x.l.y/100)*h;x.i.style.transformOrigin=`${x.ox}px ${x.oy}px`});
    if(this.wort&&d.w){const o=d.w;if(!this.em){this.wort.style.fontSize='100px';this.em=this.wort.offsetWidth/100}const f=Math.min(W*o.b/this.em,H*(o.mh??(o.zwei?.3:.42)));this.wort.style.fontSize=f+'px';this.wort.style.left=W*(o.x??.5)-this.X+'px';this.wort.style.top=Math.max(o.min===0?H*.014+f*.44:Math.max(H*(o.min??.1),innerWidth>1240?102:80)+f*(o.zwei?.74:.36),h*o.y+this.Y)-this.Y+'px'}}
  /* z: wie weit die Kamera hineingefahren ist, x/y: seitlich */
  stell(e){e.i.style.transform=`translate3d(${e.tx.toFixed(2)}px,${e.ty.toFixed(2)}px,0) scale(${(e.s*(e.q||1)).toFixed(5)})`}
  cam(z,x=0,y=0){for(const e of this.e){const s=1/(1-Math.min(.86,z*e.d));e.s=s;e.ty=-y*e.d*s*this.VH;e.tx=-x*e.d*s*this.VW;this.stell(e)}
    if(this.wort){const s=1+z*.05;this.wort.style.transform=`translate(-50%,-50%) translate3d(${(-x*.05*this.VW).toFixed(2)}px,${(-y*.05*this.VH).toFixed(2)}px,0) scale(${s.toFixed(4)})`}}
  zeig(v){if(this.an!==v){this.an=v;this.el.parentNode.style.visibility=v?'visible':'hidden'}}
  /* Wort steigt hinter der Kante hoch (0 unten, 1 oben) */
  steig(v){if(!this.wort)return;if(this.wv!==v){this.wv=v;this.wort.firstElementChild.style.transform=`translate3d(0,${((1-v)*128).toFixed(2)}%,0)`;this.wort.style.visibility=v>.002?'visible':'hidden'}}
}

const bu=D.querySelector('.f3');if(!bu||calm)return;
const buehne=bu.querySelector('.bb'),foto=bu.querySelector('.foto'),els=q('.sz',bu),wl=els.map(e=>new Welt(e.querySelector('.we'),e.dataset.szene)),tk=q('.tk',bu),kn=q('.pk button',bu),W=Object.fromEntries(q('.wi',bu).map(e=>[e.dataset.w,e])),weg=bu.dataset.weg.split(','),N=wl.length,RZ=.05,ZG=.09;
let B,H,fmt,r=-1,mx=0,my=0,tx=0,ty=0,schritt,letzt=0,auftakt=0,nah=false;
const lage=()=>-bu.getBoundingClientRect().top;
const mass=()=>{const neu=hoch()?'h':'q';B=foto.clientWidth;H=foto.clientHeight;if(neu!=fmt){fmt=neu;wl.forEach(w=>w.bau(fmt))}
  wl.forEach(w=>w.mass(B,H));schritt=(bu.offsetHeight-buehne.clientHeight)/(N-1);
  for(const k in W){const e=W[k],w=+e.dataset.x,h=+e.dataset.y,bh=H*(+e.dataset.g||1.03);e.style.height=bh+'px';e.style.width=bh*w/h+'px';e.gx=bh*w/h;e.gy=bh}r=-1};
const wisch=(k,x,y)=>{const e=W[k];e.style.visibility='visible';e.style.transform=`translate3d(${(x-e.gx/2).toFixed(1)}px,${(y-e.gy/2).toFixed(1)}px,0)`};
const clip=(i,re,l)=>{els[i].style.clipPath=re||l?`inset(0 ${re.toFixed(1)}px 0 ${l.toFixed(1)}px)`:'none'};
/* Gegenstand faehrt quer durchs Bild und nimmt die alte Szene mit */
const wechsel=(i,p)=>{const j=i+1,a=wl[i],b=wl[j],k=weg[i],ri=i%2?1:-1,e=W[k],u=ss(st(p,.12,.88)),x=ri<0?mix(B+e.gx*.56,-e.gx*.56,u):mix(-e.gx*.56,B+e.gx*.56,u);
  a.cam(RZ+ZG*stufe.zug+.3*u,-ri*.3*u,0);a.steig(1-ss(st(p,.06,.24)));b.zeig(u>0);b.cam(RZ+ZG*stufe.zug+.1*(1-ss(st(p,.3,1))),ri*.14*(1-ss(st(p,.14,1))),0);
  ri<0?clip(j,0,lim(x,0,B)):clip(j,lim(B-x,0,B),0);wisch(k,x,H/2);b.steig(sss(st(p,.76,1)))};
const mal=()=>{const i=Math.min(N-1,Math.floor(r+1e-6)),p=r-i;wl.forEach((w,k)=>w.zeig(k==i));for(const k in W)W[k].style.visibility='hidden';els.forEach((e,k)=>{if(e.style.clipPath&&e.style.clipPath!='none')clip(k,0,0)});
  if(i<N-1&&p>.0005)wechsel(i,p);else{wl[i].cam(RZ+ZG*stufe.zug);wl[i].steig(i?1:auftakt)}
  if(!i&&auftakt<1&&p>.0005)wl[0].steig(auftakt*(1-ss(st(p,.06,.24))));
  tk.forEach((e,k)=>{const o=1-ss(st(Math.abs(r-k),.1,.2));if(e.o!==o){e.o=o;e.style.setProperty('--o1',o.toFixed(3));e.style.visibility=o>.01?'visible':'hidden';e.inert=o<.5}});
  const n=Math.round(r);if(bu.n!==n){bu.n=n;kn.forEach((b,k)=>{b.classList.toggle('on',k==n);k==n?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')});if(nah)laden(n)}};
const laden=n=>{[n,n+1,n-1,n+2].forEach((k,o)=>{const w=wl[k];if(w)setTimeout(()=>w.lade(),o*60)})};
/* Die Seite rollt frei (auf dem Handy rastet sie von allein). Das Bild wechselt erst hinter der Mitte und dann in einem Zug */
let ruh=0;const stufe=FSUStufe(N,tipp?1000:1250);
addEventListener('scroll',()=>{ruh=performance.now()},{passive:true});
const zu=k=>scrollTo({top:scrollY-lage()+k*schritt,behavior:'smooth'});kn.forEach((b,k)=>b.onclick=()=>zu(k));
if(!tipp)addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
const uhr=t=>{requestAnimationFrame(uhr);letzt=t;const y=lage(),dr=y>-8&&y<schritt*(N-1)+8;if(dr!==inn){inn=dr;R.classList.toggle('f3-in',dr)}if(y>schritt*(N-1)+innerHeight*1.1||y<-innerHeight*1.1){da(false);stufe.reset();r=-1;return}
  let m=stufe.takt(t,y/schritt);const neu=stufe.r;
  if(!tipp){const a=mx,b=my;mx+=(tx-mx)*.06;my+=(ty-my)*.06;m=m||Math.abs(a-mx)+Math.abs(b-my)>.0002}
  if(auftakt<1&&wl[0].da&&y>-innerHeight*.3){auf=auf||t;auftakt=sss(lim((t-auf)/1000));m=true}
  if(neu!==r||m){r=neu;mal();maus()}zuege(t);hinweis(t,y)};
/* Zuege fahren wirklich: gleichmaessig auf dem Gleis zum Fluchtpunkt hin oder von dort her */
const zuege=t=>{wl.forEach(w=>{const g=w.d&&w.d.zg;if(!g)return;if(!w.an||!w.da){w.z0=0;return}if(!w.z0)w.z0=t;const u=lim((t-w.z0)/g.t),e=w.e[g.e];
  const k=g.v+(g.b-g.v)*(g.b<g.v?1-(1-u)**1.7:u**1.35);e.q=1/k;if(e.qa!==e.q||m1){e.qa=e.q;w.stell(e)}});m1=false};let m1=true;
let auf=0,inn;
/* leiser Versatz mit der Maus, nur in Ruhe */
const maus=()=>{if(tipp)return;const i=Math.round(r),k=1-st(Math.abs(r-i),0,.12);wl.forEach((w,n)=>{if(!w.an)return;w.e.forEach(e=>{e.i.style.translate=k&&n==i?`${(-mx*e.d*34*k).toFixed(2)}px ${(-my*e.d*16*k).toFixed(2)}px`:'none'});if(w.wort)w.wort.style.translate=k&&n==i?`${(mx*10*k).toFixed(2)}px ${(my*5*k).toFixed(2)}px`:'none'})};
/* Scroll-Hinweis an jeder Station, wenn kurz niemand scrollt */
let hw=null;const da=v=>hw&&hw.v!==v&&(hw.v=v,hw.classList.toggle('da',v));
const hinweis=(t,y)=>{if(!hw){const v=D.querySelector('.scw');if(!v)return;hw=v.cloneNode(true);hw.className='scw neben';hw.onclick=()=>{const n=Math.round(r)+1;n<N?zu(n):scrollTo({top:scrollY+bu.getBoundingClientRect().bottom,behavior:'smooth'})};buehne.append(hw)}
  const n=Math.round(r);hw.classList.toggle('li',tk[n]?.classList.contains('r'));da(t-ruh>1500&&y>-6&&y<schritt*(N-1)+30&&Math.abs(r-n)<.01&&!R.classList.contains('mo'))};
R.classList.add('f3-an');mass();let bw=innerWidth,bh=innerHeight;
addEventListener('resize',()=>{if(tipp&&innerWidth==bw&&Math.abs(innerHeight-bh)<130)return;bw=innerWidth;bh=innerHeight;mass();if(nah)laden(Math.round(lim(lage()/schritt,0,N-1)))});
D.fonts.ready.then(()=>{wl.forEach(w=>w.em=0);mass()});
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();nah=true;for(const k in W)W[k].src=W[k].dataset.src;laden(Math.round(lim(lage()/schritt,0,N-1)))},{rootMargin:'250% 0px'}).observe(bu);
requestAnimationFrame(uhr);window.FAHRT3={wl,get r(){return r},zu};
})();
