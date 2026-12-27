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
    this.e=d.e.map((l,k)=>{const i=new Image;i.className='eb';i.alt='';i.decoding='async';i.draggable=false;i.style.cssText=`left:${l.x}%;top:${l.y}%;width:${l.w}%;height:${l.h}%;z-index:${k*2}`;this.el.append(i);return{i,l,d:d.d[k],s:1,x:0,y:0}});
    if(this.wort&&d.w){this.wort.style.zIndex=d.w.z*2-1;this.wort.classList.toggle('zwei',!!d.w.zwei);this.em=0}}
  lade(){if(this.lad)return this.lad;return this.lad=Promise.all(this.e.map(x=>{x.i.src='assets/e/'+(x.l.kl?x.l.f.replace('.webp','-s.webp'):x.l.f);return x.i.decode().catch(()=>0)})).then(()=>{this.da=true;this.el.classList.add('fertig')})}
  mass(W,H,ueber=1.06){const d=this.d,a=d.a;this.VW=W;this.VH=H;let w=Math.max(W,H*a)*ueber,h=w/a;this.W=w;this.H=h;
    this.X=lim(W/2-w*d.m[0],W-w,0);this.Y=lim(H*d.m[2]-h*d.m[1],H-h,0);
    const s=this.el.style;s.width=w+'px';s.height=h+'px';s.left=this.X+'px';s.top=this.Y+'px';
    this.e.forEach(x=>{x.ox=(d.p[0]-x.l.x/100)*w;x.oy=(d.p[1]-x.l.y/100)*h;x.i.style.transformOrigin=`${x.ox}px ${x.oy}px`});
    if(this.wort&&d.w){const o=d.w;if(!this.em){this.wort.style.fontSize='100px';this.em=this.wort.offsetWidth/100}const f=Math.min(W*o.b/this.em,H*(o.mh??(o.zwei?.3:.42)));this.wort.style.fontSize=f+'px';this.wort.style.left=W*(o.x??.5)-this.X+'px';this.wort.style.top=Math.max(Math.max(H*(o.min??.1),o.min===0?0:innerWidth>1240?102:80)+f*(o.zwei?.74:.36),h*o.y+this.Y)-this.Y+'px'}}
  /* z: wie weit die Kamera hineingefahren ist, x/y: seitlich */
  cam(z,x=0,y=0){z+=GIB;for(const e of this.e){const s=1/(1-Math.min(.86,z*e.d));e.s=s;e.ty=-y*e.d*s*this.VH;e.i.style.transform=`translate3d(${(-x*e.d*s*this.VW).toFixed(2)}px,${e.ty.toFixed(2)}px,0) scale(${s.toFixed(5)})`}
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
    wl.forEach(w=>w.mass(B,H));wl[1].e[0].i.style.display='none';const b=bu.getBoundingClientRect();oben=b.top+scrollY;schritt=(b.height-buehne.clientHeight)/(N-1);
    for(const k in W){const e=W[k],w=+e.dataset.x,h=+e.dataset.y;if(k=='bohle'){const bw=Math.max(B*1.12,H*.9);e.style.width=bw+'px';e.style.height=bw*h/w+'px';e.gx=bw;e.gy=bw*h/w}else{const bh=H*1.03;e.style.height=bh+'px';e.style.width=bh*w/h+'px';e.gx=bh*w/h;e.gy=bh}}
    r=-1};
  const wisch=(k,x,y)=>{const e=W[k];e.style.visibility='visible';e.style.transform=`translate3d(${(x-e.gx/2).toFixed(1)}px,${(y-e.gy/2).toFixed(1)}px,0)`};
  const clip=(i,o,re,u,l)=>{els[i].style.clipPath=o||re||u||l?`inset(${o.toFixed(1)}px ${re.toFixed(1)}px ${u.toFixed(1)}px ${l.toFixed(1)}px)`:'none'};
  /* Fenster: die Kamera zieht sich aus der Baustelle durch das Fenster in das Buero zurueck */
  const fenster=t=>{const w=wl[1],a=wl[0],f=w.d.f,ww=(f[2]-f[0])*w.W,wh=(f[3]-f[1])*w.H,Zm=Math.max(B/ww,H/wh)*1.04,cx=w.X+(f[0]+f[2])/2*w.W,cy=w.Y+(f[1]+f[3])/2*w.H;
    const fx=(Zm*cx-B/2)/(Zm-1),fy=(Zm*cy-H/2)/(Zm-1),d=t*(Zm-1),n=1+d,Z=Zm/n,S=1/(1+d/(w.d.fern||2.2)),Se=1/(1+(Zm-1)/(w.d.fern||2.2)),gr=w.d.g,gy=Math.min(fy,(w.Y+gr[1]*w.H-14)/(1-Se)),gx=lim(fx,((w.X+gr[2]*w.W+14)-B*Se)/(1-Se),(w.X+gr[0]*w.W-14)/(1-Se));
    /* das Foto muss die Oeffnung immer ganz fuellen */
    const kl=lim(fx+(w.X+gr[0]*w.W-fx)*Z-6,0,B),kr=lim(fx+(w.X+gr[2]*w.W-fx)*Z+6,0,B),kt=lim(fy+(w.Y+gr[1]*w.H-fy)*Z-6,0,H),kb=lim(fy+(w.Y+gr[3]*w.H-fy)*Z+6,0,H),S2=Math.max(S,(kb-kt)/H,(kr-kl)/B),ax=lim(gx*(1-S2),kr-B*S2,kl),ay=lim(gy*(1-S2),kb-H*S2,kt);
    a.el.parentNode.style.transform=t?`translate3d(${ax.toFixed(2)}px,${ay.toFixed(2)}px,0) scale(${S2.toFixed(5)})`:'none';
    return{fx,fy,Z}};
  const raum=(o,z,x,y)=>{const w=wl[1];w.cam(z,x,y);if(o.Z<=1.0001)return;w.e.forEach((e,k)=>{if(!k)return;const s=Math.pow(o.Z,k==1?1:1+.55*e.d),px=o.fx-w.X-e.l.x/100*w.W,py=o.fy-w.Y-e.l.y/100*w.H;
      e.i.style.transform=`translate3d(${((px-e.ox)*(1-s)).toFixed(2)}px,${((py-e.oy)*(1-s)).toFixed(2)}px,0) scale(${s.toFixed(5)})`})};
  /* Container: senkt sich von oben vor die Kamera, dahinter liegt schon die naechste Szene */
  const container=(p)=>{const w=wl[2],k=w.d.last[0],c=w.d.last,e=w.e[k],cw=(c[3]-c[1])*w.W,ch=(c[4]-c[2])*w.H,Zc=B/cw*1.08,mxx=(c[1]+c[3])/2*w.W+w.X,myy=(c[2]+c[4])/2*w.H+w.Y;
      const ru=1/(1-RZ*e.d),px=w.d.p[0]*w.W+w.X,py=w.d.p[1]*w.H+w.Y,rx=px+(mxx-px)*ru,ry=py+(myy-py)*ru; /* Ruheort der Containermitte */
      const a=ss(st(p,0,.46)),b=sss(st(p,.42,1)),hz=ch*Zc,uy=H-hz*.46;
      const Z=Math.exp(mix(Math.log(Zc),Math.log(ru),b)),X=mix(B/2,rx,b),Y=mix(mix(-hz*.62,uy,a),ry,b);
      /* Punkt (mxx,myy) soll bei (X,Y) liegen */
      const tx=X-(px+(mxx-px)*Z),tyy=Y-(py+(myy-py)*Z);e.i.style.transform=`translate3d(${tx.toFixed(2)}px,${tyy.toFixed(2)}px,0) scale(${Z.toFixed(5)})`;
      return{y:Y,fertig:a>=1,b}};

  const TR=[
    (p)=>{const a=wl[0],b=wl[1],v=ss(st(p,.13,.47)),z=ss(st(p,.45,.9));a.cam(RZ+v*(ho?.8:.82),mix(0,ho?-.12:-.16,v),mix(0,-.03,v));a.steig(1-ss(st(p,.1,.3)));
      const o=fenster(z);b.zeig(z>0);raum(o,mix(0,RZ,ss(st(p,.86,1))),0,0);b.steig(sss(st(p,.78,1)))},
    (p)=>{const a=wl[1],b=wl[2],v=ss(st(p,.1,.62));wl[0].zeig(true);wl[0].cam(RZ+(ho?.8:.82),ho?-.12:-.16,-.03);fenster(1);a.cam(RZ+v*.2,0,0);a.steig(1-ss(st(p,.08,.26)));
      const u=st(p,.18,.92);b.zeig(u>0);b.cam(mix(0,RZ,st(p,.4,1)));const c=container(u);
      const l=c.y;b.e.forEach((e,k)=>{if(k<=b.d.last[0])return;const z=RZ+(1-c.b)*.9,s=1/(1-Math.min(.9,z*e.d));e.i.style.transform=`scale(${s.toFixed(5)})`});
      /* oberhalb der Containermitte liegt die neue Szene, unterhalb die alte */
      b.grenze=c.fertig?null:l;hinter(b,b.grenze);b.steig(sss(st(p,.74,1)))},
    (p)=>pfosten(2,3,p,'pfosten',-1,.12),
    (p)=>{const a=wl[3],b=wl[4],u=ss(st(p,.16,.84)),e=W.bohle,y=mix(-e.gy*.6,H+e.gy*.6,u);a.cam(RZ+.1*u,0,-.5*u);a.steig(1-ss(st(p,.08,.26)));b.zeig(u>0);b.cam(RZ,0,mix(.22,0,ss(st(p,.16,1))));clip(4,0,0,Math.max(0,H-y),0);wisch('bohle',B/2,y);b.steig(sss(st(p,.76,1)))},
    (p)=>pfosten(4,5,p,'wand',-1,.12),
    (p)=>pfosten(5,6,p,'zaun',1,.1)];
  /* nur die Ebenen hinter dem Container werden beschnitten, der Container selbst nicht */
  const hinter=(w,l)=>{w.e.forEach((e,k)=>{if(k==w.d.last[0])return;if(l==null){e.i.style.clipPath='none';e.i.style.visibility='';return}
      const py=w.Y+e.l.y/100*w.H+e.oy+(e.ty||0),bh=e.l.h/100*w.H,u=(l-py)/e.s+e.oy;if(k>w.d.last[0]){e.i.style.visibility='hidden';return}e.i.style.visibility=u<=0?'hidden':'';e.i.style.clipPath=`inset(0 -50px ${Math.max(0,bh-u).toFixed(1)}px -50px)`})};
  /* Gegenstand faehrt quer durchs Bild und nimmt die alte Szene mit */
  const pfosten=(i,j,p,k,ri,weg)=>{const a=wl[i],b=wl[j],e=W[k],u=ss(st(p,.14,.86)),x=ri<0?mix(B+e.gx*.6,-e.gx*.6,u):mix(-e.gx*.6,B+e.gx*.6,u);
      a.cam(RZ+.22*u,-ri*weg*2.2*u,0);a.steig(1-ss(st(p,.06,.24)));b.zeig(u>0);b.cam(RZ,ri*weg*(1-ss(st(p,.14,1)))*.9,0);
      ri<0?clip(j,0,0,0,lim(x,0,B)):clip(j,0,lim(B-x,0,B),0,0);wisch(k,x,H/2);b.steig(sss(st(p,.76,1)))};

  const mal=()=>{const i=Math.min(N-1,Math.floor(r+1e-6)),p=r-i;
    wl.forEach((w,k)=>w.zeig(k==i||(i==1&&k==0)));for(const k in W)W[k].style.visibility='hidden';
    els.forEach((e,k)=>{if(e.style.clipPath&&e.style.clipPath!='none')clip(k,0,0,0,0)});if(wl[2].grenze!=null){wl[2].grenze=null;hinter(wl[2],null)}
    if(i!=1)els[0].style.transform='none';
    if(i<N-1&&p>.0005)TR[i](p);else{const f=i==0?(window.FSUI??1):1;wl[i].cam(RZ*f,.2*(1-f));wl[i].steig(i==0?auftakt:1);if(i==1){wl[0].cam(RZ+(ho?.8:.82),ho?-.12:-.16,-.03);fenster(1)}}
    if(i==0&&p<=.0005||i==0&&auftakt<1)wl[0].steig(auftakt*(1-ss(st(p,.1,.3))));
    tk.forEach((e,k)=>{const o=1-ss(st(Math.abs(r-k),.1,.2));if(e.o!==o){e.o=o;e.style.setProperty('--o1',o.toFixed(3));e.style.visibility=o>.01?'visible':'hidden';e.inert=o<.5}});
    const n=Math.round(r);if(bu.n!==n){bu.n=n;kn.forEach((b,k)=>{b.classList.toggle('on',k==n);k==n?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')});laden(n)}};
  /* erst die Szene, die man sieht, dann die Nachbarn */
  const laden=n=>{Promise.race([wl[n]?wl[n].lade():0,new Promise(f=>setTimeout(f,4000))]).then(()=>[n+1,n-1,n+2].forEach((k,o)=>{const w=wl[k];if(w)setTimeout(()=>w.lade(),o*60)}))};

  /* Die Seite rollt frei (auf dem Handy rastet sie von allein). Das Bild wechselt erst hinter der Mitte und dann in einem Zug */
  let ruh=0;const stufe=FSUStufe(N,tipp?1350:1700);addEventListener('scroll',()=>{ruh=performance.now()},{passive:true});
  const zu=k=>scrollTo({top:bu.getBoundingClientRect().top+scrollY+k*schritt,behavior:'smooth'});
  kn.forEach((b,k)=>b.onclick=()=>zu(k));bu.zu=zu;
  if(!tipp)addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
  const uhr=t=>{requestAnimationFrame(uhr);const dt=Math.min(.05,(t-letzt)/1000);letzt=t;const y=-bu.getBoundingClientRect().top;/* Einstieg mitten auf der Seite: kein Auftakt, Kopf und Text sofort */if(auftakt<1&&!auf&&y>schritt*.5&&!R.classList.contains('intro')){auftakt=1;R.classList.remove('auftakt');setTimeout(()=>laden(0),1500)}
    if(y>schritt*(N-1)+innerHeight*1.1){stufe.reset();r=-1;return}
    let m=stufe.takt(t,y/schritt);const neu=stufe.r;GIB=.07*stufe.zug;
    if(!tipp){const a=mx,b=my;mx+=(tx-mx)*Math.min(1,dt*4);my+=(ty-my)*Math.min(1,dt*4);m=m||Math.abs(a-mx)+Math.abs(b-my)>.0002}
    if((window.FSUI??1)<1)m=true;if(auftakt<1&&wl[0].da&&t-t0>250&&!R.classList.contains('intro')){auftakt=auftakt||.0001;auf=auf||t;auftakt=sss(lim((t-auf)/1300));m=true;if(auftakt>=1)R.classList.remove('auftakt')}
    if(neu!==r||m){r=neu;mal();maus()}};
  let auf=0;
  /* leiser Versatz mit der Maus, nur in Ruhe */
  const maus=()=>{if(tipp)return;const i=Math.round(r),k=1-st(Math.abs(r-i),0,.12);foto.style.setProperty('--m',k);wl.forEach((w,n)=>{if(!w.an)return;w.e.forEach(e=>{e.i.style.translate=k&&n==i?`${(-mx*e.d*34*k).toFixed(2)}px ${(-my*e.d*16*k).toFixed(2)}px`:'none'});if(w.wort)w.wort.style.translate=k&&n==i?`${(mx*10*k).toFixed(2)}px ${(my*5*k).toFixed(2)}px`:'none'})};
  const hd=D.querySelector('.hd');addEventListener('scroll',()=>hd.classList.toggle('frei',bu.getBoundingClientRect().bottom>90),{passive:true});hd.classList.add('frei');
  /* Bauphasen: dieselbe Kamera, das naechste Foto waechst von unten nach oben ins Bild */
  const p2=D.querySelector('.ph2');if(p2){const pb=q('.pb',p2),pt=q('.pt',p2);let c=-1;const z=()=>{requestAnimationFrame(z);const b=p2.getBoundingClientRect(),h=p2.lastElementChild.clientHeight;if(b.top>innerHeight||b.bottom<0)return;const t=lim(-b.top/(b.height-h))*2;c=c<0?t:c+(t-c)*.16;if(Math.abs(t-c)<.0005)c=t;
      pb.forEach((e,i)=>{if(!i)return;const u=ss(st(c-(i-1),.16,.84));e.style.clipPath=`inset(${((1-u)*100).toFixed(2)}% 0 0 0)`;e.style.visibility=u>0?'visible':'hidden'});
      pt.forEach((e,i)=>{const o=1-ss(st(Math.abs(c-i),.2,.34));e.style.setProperty('--o1',o.toFixed(3));e.style.visibility=o>.01?'visible':'hidden'})};requestAnimationFrame(z)}
  R.classList.add('eb-an','auftakt');mass();let bw=innerWidth,bh=innerHeight;
  addEventListener('resize',()=>{if(tipp&&innerWidth==bw&&Math.abs(innerHeight-bh)<130)return;bw=innerWidth;bh=innerHeight;const n=Math.max(0,Math.round(r));mass();bu.n=-1;laden(n)});
  D.fonts.ready.then(()=>{wl.forEach(w=>w.em=0);mass()});setTimeout(()=>{if(auftakt<1&&!auf)R.classList.remove('auftakt')},16000);
  for(const k in W)W[k].src=W[k].dataset.src;
  requestAnimationFrame(uhr);window.FAHRT2={wl,get r(){return r},zu,mass};
}

/* ---------- Bilder im Rahmen: dieselbe Tiefe, sauber im Rahmen ---------- */
const rb=q('.rb').map(el=>{const w=new Welt(el.querySelector('.we'),el.dataset.szene);return{el,w}});
if(rb.length&&!calm){
  const mass=()=>rb.forEach(o=>{o.w.bau('q');o.w.mass(o.el.clientWidth,o.el.clientHeight,1.1)});
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){rb.find(o=>o.el==e.target).w.lade();io.unobserve(e.target)}}),{rootMargin:'120% 0px'});
  R.classList.add('rb-an');mass();rb.forEach(o=>io.observe(o.el));addEventListener('resize',mass);
  const z=()=>{requestAnimationFrame(z);for(const o of rb){const b=o.el.getBoundingClientRect();if(b.bottom<-200||b.top>innerHeight+200)continue;const p=(b.top+b.height/2-innerHeight/2)/innerHeight;if(o.p===p)continue;o.p=p;o.w.cam(.03+.26*lim(.6-p),0,lim(p,-1,1)*-.1)}};requestAnimationFrame(z);
}
})();
