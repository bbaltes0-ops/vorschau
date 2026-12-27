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
/* Ebenen-Buehne: Jede Szene ist EIN Foto, zerlegt in einzelne Ebenen. Eine gedachte Kamera bewegt sich davor,
   nahe Ebenen bewegen sich staerker als ferne. Zwischen den Szenen wechselt nie eine Blende, immer ein Gegenstand. */
(()=>{
const D=document,R=D.documentElement,q=(s,e=D)=>[...e.querySelectorAll(s)],SZ=window.SZENEN;
if(!SZ)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,tipp=matchMedia('(pointer:coarse)').matches;
const lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),st=(x,a,b)=>lim((x-a)/(b-a)),ss=x=>x*x*(3-2*x),sss=x=>x*x*x*(x*(6*x-15)+10),mix=(a,b,t)=>a+(b-a)*t;
const hoch=()=>innerWidth/innerHeight<.8;

let GIB=0;/* so weit gibt das Bild dem Finger nach, bevor es wechselt */
class Welt{
  constructor(el,name){this.el=el;this.name=name;this.fmt='';this.e=[];this.da=false;this.wort=el.querySelector('.wo')}
  bau(fmt){if(this.fmt==fmt)return;this.fmt=fmt;this.e.forEach(x=>x.i.remove());this.da=false;this.lad=0;
    const d=this.d=SZ[this.name][fmt];
    this.e=d.e.map((l,k)=>{const i=l.licht?D.createElement('i'):new Image;i.className=l.licht?'eb rl':'eb';i.alt='';i.decoding='async';i.draggable=false;i.style.cssText=`left:${l.x}%;top:${l.y}%;width:${l.w}%;height:${l.h}%;z-index:${k*2}`;this.el.append(i);return{i,l,d:d.d[k],s:1,x:0,y:0}});
    if(this.wort&&d.w){this.wort.style.zIndex=d.w.z*2-1;this.wort.classList.toggle('zwei',!!d.w.zwei);this.em=0}}
  lade(){if(this.lad)return this.lad;return this.lad=Promise.all(this.e.map(x=>{if(x.l.licht)return;x.i.src='assets/e/'+(x.l.kl?x.l.f.replace('.webp','-s.webp'):x.l.f);return x.i.decode().catch(()=>0)})).then(()=>{this.da=true;this.el.classList.add('fertig')})}
  mass(W,H,ueber=1.06){const d=this.d,a=d.a;this.VW=W;this.VH=H;const ob=d.ob||0;let w=Math.max(W,H*a/(1-ob))*ueber,h=w/a;this.W=w;this.H=h;
    this.X=lim(W/2-w*d.m[0],W-w,0);const fl=W>H*1.8&&H<500,kz=W<500&&H<520;const tief=H/W<1.6&&H>W;this.Y=fl||kz||tief?-Math.max(ob,tief&&W>620?.1:0)*h:lim(H*d.m[2]-h*d.m[1],H-h,-ob*h);
    const s=this.el.style;s.width=w+'px';s.height=h+'px';s.left=this.X+'px';s.top=this.Y+'px';
    this.e.forEach(x=>{x.ox=(d.p[0]-x.l.x/100)*w;x.oy=(d.p[1]-x.l.y/100)*h;x.i.style.transformOrigin=`${x.ox}px ${x.oy}px`});
    if(this.wort&&d.w){const o=d.w;if(!this.em){this.wort.style.fontSize='100px';this.em=this.wort.offsetWidth/100}const f=fl?Math.min((W-250)*.94/this.em,H*.25):Math.min(W*o.b*(tief&&W>620?.76:1)/this.em,H*(kz&&o.zwei?.135:o.mh??(o.zwei?.3:.42)));this.wort.style.fontSize=f+'px';this.wort.style.left=(fl?W/2+42:W*(o.x??.5))-this.X+'px';this.wort.style.top=fl?14+f*.4-this.Y+'px':Math.max(Math.max(H*(o.min??.1),o.min===0?0:innerWidth>1240?102:kz?72:80)+f*(o.zwei?.74:.36),h*o.y+this.Y)-this.Y+'px'}}
  /* z: wie weit die Kamera hineingefahren ist, x/y: seitlich */
  cam(z,x=0,y=0){z+=GIB;for(const e of this.e){const s=1/(1-Math.min(.945,z*e.d));e.s=s;e.ty=-y*e.d*s*this.VH;e.i.style.transform=`translate3d(${(-x*e.d*s*this.VW).toFixed(2)}px,${e.ty.toFixed(2)}px,0) scale(${s.toFixed(5)})`}
    if(this.wort){const s=1+z*.05;this.wort.style.transform=`translate(-50%,-50%) translate3d(${(-x*.05*this.VW).toFixed(2)}px,${(-y*.05*this.VH).toFixed(2)}px,0) scale(${s.toFixed(4)})`}}
  zeig(v){if(this.an!==v){this.an=v;this.el.parentNode.style.visibility=v?'visible':'hidden'}}
  /* Wort steigt hinter der Kante hoch (0 unten, 1 oben) */
  steig(v){if(!this.wort)return;if(this.wv!==v){this.wv=v;this.wort.firstElementChild.style.transform=`translate3d(0,${((1-v)*128).toFixed(2)}%,0)`;this.wort.style.visibility=v>.002?'visible':'hidden'}}
}
window.Welt=Welt;

/* ---------- Startseite: eine lange Kamerafahrt ---------- */
const bu=D.querySelector('.fahrt2');
if(bu&&!calm){
  const buehne=bu.querySelector('.bb'),foto=bu.querySelector('.foto'),els=q('.sz',bu),wl=els.map(e=>new Welt(e.querySelector('.we'),e.dataset.szene)),tk=q('.tk',bu),kn=q('.pk button',bu),W=Object.fromEntries(q('.wi',bu).map(e=>[e.dataset.w,e])),N=wl.length;
  let B,H,ho,fmt,r=-1,mx=0,my=0,tx=0,ty=0,schritt,oben,letzt=0,auftakt=0,t0=performance.now();
  const RZ=.12;                                   /* Ruhelage der Kamera */
  const mass=()=>{const neu=hoch()?'h':'q';B=foto.clientWidth;H=foto.clientHeight;ho=neu=='h';if(neu!=fmt){fmt=neu;wl.forEach(w=>w.bau(fmt));}
    wl.forEach(w=>w.mass(B,H));const b=bu.getBoundingClientRect();oben=b.top+scrollY;schritt=(b.height-buehne.clientHeight)/(N-1);
    for(const k in W){const e=W[k],w=+e.dataset.x,h=+e.dataset.y,bh=H*1.03;e.style.height=bh+'px';e.style.width=bh*w/h+'px';e.gx=bh*w/h;e.gy=bh}
    heckmass();flocken.mass();
    r=-1};
  const wisch=(k,x,y)=>{const e=W[k];e.style.visibility='visible';e.style.transform=`translate3d(${(x-e.gx/2).toFixed(1)}px,${(y-e.gy/2).toFixed(1)}px,0)`};
  const clip=(i,o,re,u,l)=>{els[i].style.clipPath=o||re||u||l?`inset(${o.toFixed(1)}px ${re.toFixed(1)}px ${u.toFixed(1)}px ${l.toFixed(1)}px)`:'none'};
  /* Heckscheibe: die Kamera faehrt auf den Traktor zu, durch die Scheibe wird die Kabine sichtbar, die Scheibe waechst ueber das ganze Bild.
     heck = Umriss der Scheibe im Foto, S1 = Groesse, bei der sie das ganze Bild freigibt */
  let HK;const heckmass=()=>{const w=wl[0],d=w.d,P=d.p,tr=w.e[d.trag],S0=1/(1-RZ*tr.d),px=w.X+P[0]*w.W,py=w.Y+P[1]*w.H,V=d.heck.map(p=>[(p[0]-P[0])*w.W,(p[1]-P[1])*w.H]),c=new Path2D('M'+V.map(p=>p.join(' ')).join('L')+'Z'),x=D.createElement('canvas').getContext('2d');let S1=S0;for(let i=0;i<90;i++){S1*=1.05;if([[-1,-1],[1,-1],[-1,1],[1,1]].every(k=>x.isPointInPath(c,k[0]*(B/2+8)/S1,k[1]*(H/2+8)/S1)))break}HK={V,S0,S1,px,py,d:tr.d}};
  const heck=(v,g)=>{const a=wl[0],b=wl[1],h=HK,S=Math.exp(mix(Math.log(h.S0),Math.log(h.S1),v)),z=(1-1/S)/h.d,u=ss(st(v,0,.8)),sx=(B/2-h.px)*u,sy=(H/2-h.py)*u;
    a.cam(z,-sx/(h.d*S*a.VW),-sy/(h.d*S*a.VH));if(!g)return;
    const X=h.px+sx,Y=h.py+sy,Q=h.V.map(p=>[X+p[0]*S,Y+p[1]*S]),l=Math.max(0,Math.min(...Q.map(p=>p[0]))),r2=Math.min(B,Math.max(...Q.map(p=>p[0]))),o=Math.max(0,Math.min(...Q.map(p=>p[1]))),un=Math.min(H,Math.max(...Q.map(p=>p[1])));
    const k=Math.min(1,Math.pow(Math.max((r2-l)/B,(un-o)/H),.55)),f=b.d.blick||[.5,.5],fx=(b.X+f[0]*b.W),fy=(b.Y+f[1]*b.H),ox=lim(X-k*fx,r2-k*B,l),oy=lim(Y-k*fy,un-k*H,o),el=els[1];
    el.style.transform=`translate3d(${ox.toFixed(2)}px,${oy.toFixed(2)}px,0) scale(${k.toFixed(5)})`;el.style.clipPath=k>=1&&v>=1?'none':'polygon('+Q.map(p=>`${((p[0]-ox)/k).toFixed(1)}px ${((p[1]-oy)/k).toFixed(1)}px`).join(',')+')';el.style.opacity=g.toFixed(3)};
  /* Schnee: weiche Flocken vor der Szene, in der Kabine nur hinter der Scheibe */
  const flocken=(()=>{const vorn=D.createElement('canvas'),hint=D.createElement('canvas');vorn.className='sn';hint.className='sn h';foto.append(vorn);els[1].querySelector('.we').append(hint);const sp=D.createElement('canvas');sp.width=sp.height=32;{const x=sp.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.45,'rgba(252,253,255,.85)');g.addColorStop(1,'rgba(245,248,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32)}
    const AL=[1,0,1,1,.75,0];let F=[],w=0,h=0,t0=0;
    return{mass(){w=B;h=H;vorn.width=w;vorn.height=h;const q=wl[1];hint.width=Math.round(q.W/2);hint.height=Math.round(q.H/2);const n=Math.round(lim(w*h/8200,34,190));F=Array.from({length:n},(_,i)=>{const t=Math.pow(Math.random(),2.4);return{x:Math.random(),y:Math.random(),g:mix(1.7,6.5,t)*(w<700?.85:1),v:mix(.05,.15,t),s:Math.random()*6.3,a:mix(.55,.95,Math.random())}})},
    mal(t,r){const dt=Math.min(.05,(t-t0)/1000);t0=t;const i=Math.min(N-1,Math.floor(r)),p=r-i,a=i<N-1?mix(AL[i],AL[i+1],i==0?st(p,.25,.6):ss(st(p,.3,.7))):AL[i],k=wl[1].an?1:0;if(vorn.a!==a){vorn.a=a;vorn.style.opacity=a;vorn.style.visibility=a>.01?'visible':'hidden'}if(a<.01&&!k)return;
      const x=vorn.getContext('2d'),y=hint.getContext('2d');if(a>=.01)x.clearRect(0,0,w,h);if(k)y.clearRect(0,0,hint.width,hint.height);
      for(const f of F){f.y+=f.v*dt;f.x+=(Math.sin(t/1700+f.s)*.012+.014)*dt;if(f.y>1.03){f.y=-.03;f.x=Math.random()}if(f.x>1.02)f.x-=1.04;if(a>=.01){x.globalAlpha=f.a;x.drawImage(sp,f.x*w-f.g,f.y*h-f.g,f.g*2,f.g*2)}if(k){const g=f.g*.55;y.globalAlpha=f.a;y.drawImage(sp,f.x*hint.width-g,f.y*hint.height-g,g*2,g*2)}}}}})();

  const TR=[
    (p)=>{const a=wl[0],b=wl[1],v=sss(st(p,.06,.9));a.steig(1-ss(st(p,.05,.22)));const g=ss(st(v,.16,.52));b.zeig(g>0);b.cam(mix(-.1,RZ,ss(st(p,.35,1))));heck(v,g);b.steig(sss(st(p,.76,1)))},
    (p)=>pfosten(1,2,p,'schnee',1,.12),
    (p)=>pfosten(2,3,p,'stamm',-1,.12),
    (p)=>pfosten(3,4,p,'mauer',-1,.12),
    (p)=>pfosten(4,5,p,'hecke',-1,.12)];
  /* Gegenstand faehrt quer durchs Bild und nimmt die alte Szene mit */
  const pfosten=(i,j,p,k,ri,weg)=>{const a=wl[i],b=wl[j],e=W[k],u=ss(st(p,.14,.86)),x=ri<0?mix(B+e.gx*.6,-e.gx*.6,u):mix(-e.gx*.6,B+e.gx*.6,u);
      a.cam(RZ+.22*u,-ri*weg*2.2*u,0);a.steig(1-ss(st(p,.06,.24)));b.zeig(u>0);b.cam(RZ,ri*weg*(1-ss(st(p,.14,1)))*.9,0);
      ri<0?clip(j,0,0,0,lim(x,0,B)):clip(j,0,lim(B-x,0,B),0,0);wisch(k,x,H/2);b.steig(sss(st(p,.76,1)))};

  const mal=()=>{const i=Math.min(N-1,Math.floor(r+1e-6)),p=r-i;
    wl.forEach((w,k)=>w.zeig(k==i));for(const k in W)W[k].style.visibility='hidden';
    els.forEach((e,k)=>{if(e.style.clipPath&&e.style.clipPath!='none')clip(k,0,0,0,0)});if(els[1].style.transform){els[1].style.transform='';els[1].style.opacity=''}
    if(i<N-1&&p>.0005)TR[i](p);else{const f=i==0?(window.FSUI??1):1;wl[i].cam(RZ*f,.2*(1-f));wl[i].steig(i==0?auftakt:1)}
    if(i==0&&p<=.0005||i==0&&auftakt<1)wl[0].steig(auftakt*(1-ss(st(p,.1,.3))));
    tk.forEach((e,k)=>{const o=1-ss(st(Math.abs(r-k),.1,.2));if(e.o!==o){e.o=o;e.style.setProperty('--o1',o.toFixed(3));e.style.visibility=o>.01?'visible':'hidden';e.inert=o<.5}});
    const n=Math.round(r);if(bu.n!==n){bu.n=n;kn.forEach((b,k)=>{b.classList.toggle('on',k==n);k==n?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')});laden(n)}};
  /* erst die Szene, die man sieht, dann die Nachbarn */
  const laden=n=>{Promise.race([wl[n]?wl[n].lade():0,new Promise(f=>setTimeout(f,4000))]).then(()=>[n+1,n-1,n+2].forEach((k,o)=>{const w=wl[k];if(w)setTimeout(()=>w.lade(),o*60)}))};

  /* Die Seite rollt frei (auf dem Handy rastet sie von allein). Das Bild wechselt erst hinter der Mitte und dann in einem Zug */
  let ruh=0;const stufe=FSUStufe(N,tipp?1200:1700);addEventListener('scroll',()=>{ruh=performance.now()},{passive:true});
  const zu=k=>scrollTo({top:bu.getBoundingClientRect().top+scrollY+k*schritt,behavior:'smooth'});
  kn.forEach((b,k)=>b.onclick=()=>zu(k));bu.zu=zu;
  if(!tipp)addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
  const uhr=t=>{requestAnimationFrame(uhr);const dt=Math.min(.05,(t-letzt)/1000);letzt=t;const y=-bu.getBoundingClientRect().top;/* Einstieg mitten auf der Seite: kein Auftakt, Kopf und Text sofort */if(auftakt<1&&!auf&&y>schritt*.5&&!R.classList.contains('intro')){auftakt=1;R.classList.remove('auftakt');setTimeout(()=>laden(0),1500)}
    if(y>schritt*(N-1)+innerHeight*1.1){stufe.reset();r=-1;return}
    let m=stufe.takt(t,y/schritt);const neu=stufe.r;GIB=(tipp?.11:.07)*stufe.zug;
    if(!tipp){const a=mx,b=my;mx+=(tx-mx)*Math.min(1,dt*4);my+=(ty-my)*Math.min(1,dt*4);m=m||Math.abs(a-mx)+Math.abs(b-my)>.0002}
    if((window.FSUI??1)<1)m=true;if(auftakt<1&&wl[0].da&&t-t0>250&&!R.classList.contains('intro')){auftakt=auftakt||.0001;auf=auf||t;auftakt=sss(lim((t-auf)/1300));m=true;if(auftakt>=1)R.classList.remove('auftakt')}
    if(neu!==r||m){r=neu;mal();maus()}flocken.mal(t,r)};
  let auf=0;
  /* leiser Versatz mit der Maus, nur in Ruhe */
  const maus=()=>{if(tipp)return;const i=Math.round(r),k=1-st(Math.abs(r-i),0,.12);foto.style.setProperty('--m',k);wl.forEach((w,n)=>{if(!w.an)return;w.e.forEach(e=>{e.i.style.translate=k&&n==i?`${(-mx*e.d*34*k).toFixed(2)}px ${(-my*e.d*16*k).toFixed(2)}px`:'none'});if(w.wort)w.wort.style.translate=k&&n==i?`${(mx*10*k).toFixed(2)}px ${(my*5*k).toFixed(2)}px`:'none'})};
  const hd=D.querySelector('.hd');addEventListener('scroll',()=>hd.classList.toggle('frei',bu.getBoundingClientRect().bottom>90),{passive:true});hd.classList.add('frei');
  /* Hof: ein Foto in drei Zustaenden. Der Traktor faehrt durch, hinter seinem Schild ist geraeumt. Danach waechst das Fruehjahr von unten ins Bild */
  const hof=D.querySelector('.hof');if(hof){const A=window.HOF,bx=hof.querySelector('.hb'),fl=hof.querySelector('.pf'),im=q('.hz',hof),tr=hof.querySelector('.tr'),ra=q('.rad',hof),pt=q('.pt',hof);let c=-1,W1,H1,X0,vb=0,vh=0;
    const ma=()=>{vb=fl.clientWidth;vh=fl.clientHeight;W1=Math.max(vb,vh*A.a);H1=W1/A.a;X0=lim(vb/2-W1*A.m[0],vb-W1,0);const y=lim(vh*A.m[2]-H1*A.m[1],vh-H1,0);bx.style.cssText=`width:${W1}px;height:${H1}px;left:${X0}px;top:${y}px`};
    const T=A.t,z=()=>{requestAnimationFrame(z);const b=hof.getBoundingClientRect(),h=hof.lastElementChild.clientHeight;if(b.top>innerHeight||b.bottom<0)return;if(fl.clientWidth!=vb||fl.clientHeight!=vh){ma();c=-1}const t=lim(-b.top/(b.height-h))*2;const v=c;c=c<0?t:c+(tipp?lim((t-c)*.13,-.02,.02):(t-c)*.13);if(Math.abs(t-c)<.0005)c=t;if(c===v)return;
      /* Schildkante in Bildanteilen: links ausserhalb bis rechts ausserhalb des sichtbaren Ausschnitts */
      const l=-X0/W1,r=(vb-X0)/W1,u=st(c,.1,.93),k=mix(l-.09,r+T.l+.02,mix(u,ss(u),.55));
      im[1].style.clipPath=`inset(0 ${(100-lim(k)*100).toFixed(3)}% 0 0)`;tr.style.transform=`translate3d(${((k-T.k)*W1).toFixed(2)}px,0,0)`;tr.style.visibility=u>0&&u<1?'visible':'hidden';ra.forEach((e,i)=>e.style.transform=`rotate(${((k-T.k)*W1/(T.r[i][3]*W1)*57.296).toFixed(2)}deg)`);
      const f=ss(st(c,1.12,1.88));im[2].style.clipPath=`inset(${((1-f)*100).toFixed(2)}% 0 0 0)`;im[2].style.visibility=f>0?'visible':'hidden';
      pt.forEach((e,i)=>{const o=1-ss(st(Math.abs(c-i),.2,.34));e.style.setProperty('--o1',o.toFixed(3));e.style.visibility=o>.01?'visible':'hidden'})};requestAnimationFrame(z)}
  R.classList.add('eb-an','auftakt');mass();let bw=innerWidth,bh=innerHeight;
  addEventListener('resize',()=>{if(tipp&&innerWidth==bw&&Math.abs(innerHeight-bh)<130)return;bw=innerWidth;bh=innerHeight;const n=Math.max(0,Math.round(r));mass();bu.n=-1;laden(n)});
  D.fonts.ready.then(()=>{wl.forEach(w=>w.em=0);mass()});setTimeout(()=>{if(auftakt<1&&!auf)R.classList.remove('auftakt')},16000);
  for(const k in W)W[k].src=W[k].dataset.src;
  requestAnimationFrame(uhr);window.FAHRT2={wl,get r(){return r},zu,mass};
}

/* ---------- Bilder im Rahmen: dieselbe Tiefe, sauber im Rahmen ---------- */
const rb=q('.rb').map(el=>{const w=new Welt(el.querySelector('.we'),el.dataset.szene);return{el,w}});
if(rb.length&&!calm){window.FSURB=rb;
  const mass=()=>rb.forEach(o=>{o.w.bau('q');o.w.mass(o.el.clientWidth,o.el.clientHeight,1.1)});
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){rb.find(o=>o.el==e.target).w.lade();io.unobserve(e.target)}}),{rootMargin:'120% 0px'});
  R.classList.add('rb-an');mass();rb.forEach(o=>io.observe(o.el));addEventListener('resize',mass);
  const z=()=>{requestAnimationFrame(z);for(const o of rb){const b=o.el.getBoundingClientRect();if(b.bottom<-200||b.top>innerHeight+200)continue;const p=(b.top+b.height/2-innerHeight/2)/innerHeight;if(o.p===p)continue;o.p=p;o.w.cam(.03+.26*lim(.6-p),0,lim(p,-1,1)*-.1)}};requestAnimationFrame(z);
}
})();
