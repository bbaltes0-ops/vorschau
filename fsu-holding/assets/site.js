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
/* Filme: laden der Reihe nach vor, lange bevor man sie sieht, und stehen dann startbereit im ersten Bild */
window.FSUFilme=(()=>{const D=document,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,spar=navigator.connection?.saveData;const Q=[];let laeuft=false;
const warte=t=>new Promise(r=>setTimeout(r,t)),bereit=(v,t)=>new Promise(r=>{if(v.readyState>2)return r();const f=()=>{clearTimeout(z);v.removeEventListener('canplay',f);r()},z=setTimeout(f,t);v.addEventListener('canplay',f)});
/* Zwischen zwei Filmen liegt immer ein Atemzug: Stoppt einer und startet der naechste im selben Moment, faellt die ganze Seite auf halbe Bildrate */
const LUFT=120;let frei=0;const tor=(v,an)=>{v._will=true;if(!v.paused)return an();const t=performance.now(),w=Math.max(0,frei-t);frei=t+w+LUFT;return w<1?an():warte(w).then(()=>v._will?an():undefined)};
const eins=async v=>{if(v.readyState>2||!v.paused)return;v.preload='auto';if(v.networkState!=2)v.load();await bereit(v,1500);
/* iPhone laedt erst beim Abspielen: kurz stumm anspielen und sofort wieder anhalten */
if(v.readyState<3&&v.paused){v._vor=true;try{await v._play();await bereit(v,2500)}catch(e){}if(v._vor){v._vor=false;v.pause()}}};
const los=async()=>{if(laeuft)return;laeuft=true;while(Q.length){Q.sort((a,b)=>Math.abs(a.getBoundingClientRect().top)-Math.abs(b.getBoundingClientRect().top));await eins(Q.shift())}laeuft=false};
const an=()=>{D.querySelectorAll('video').forEach(v=>{if(!v._play){v.muted=true;const an=v.play.bind(v),aus=v.pause.bind(v);v._play=()=>tor(v,an);v.play=()=>{v._vor=false;return v._play()};v.pause=()=>{v._will=false;if(!v.paused)frei=Math.max(frei,performance.now()+LUFT);aus()}}});if(calm)return;
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);(e.target.matches('video')?[e.target]:[...e.target.querySelectorAll('video')]).forEach(v=>Q.push(v))});los()},{rootMargin:spar?'60% 0px':'450% 0px'});
const h=D.querySelector('video'),start=()=>[...new Set([...D.querySelectorAll('video')].map(v=>v.closest('section')||v))].forEach(s=>io.observe(s));
/* zuerst der Film, der schon zu sehen ist */
const oben=h&&h.getBoundingClientRect().top<innerHeight;if(oben){h.preload='auto';bereit(h,3500).then(start)}else start()};an();return{Q}})();
(()=>{
const D=document,R=D.documentElement,q=(s,e=D)=>[...e.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),weich=x=>x*x*(3-2*x),mix=(a,b,t)=>a+(b-a)*t;
if(calm)R.classList.add('calm');

/* Menü */
const hd=D.querySelector('.hd'),bg=D.querySelector('.bg');
const menu=o=>{R.classList.toggle('mo',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Menü schließen':'Menü öffnen');[D.querySelector('main'),D.querySelector('footer')].forEach(e=>e.inert=o)};
bg.onclick=()=>menu(!R.classList.contains('mo'));
D.querySelector('.mm').onclick=e=>{if(e.target.closest('a'))menu(false)};
addEventListener('keydown',e=>{if(e.key=='Escape'&&R.classList.contains('mo')){menu(false);bg.focus()}});
matchMedia('(min-width:1241px)').addEventListener('change',e=>{if(e.matches)menu(false)});

/* Einblenden */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
q('.rv,.tx,.og').forEach(e=>io.observe(e));

/* Welt: Texttafeln und Sprungmarken folgen dem Weg der Kamera */
const we=D.querySelector('.welt'),drei=()=>we&&R.classList.contains('w3'),TF=we?q('.tf',we):[],KN=we?q('.reg button',we):[];
const ZT=[[-1,.09],[.4,.78]],ZP=[.68],WS=we?we.querySelector('.weiss'):0;
const welt=()=>{if(!drei())return;const r=we.getBoundingClientRect(),h=we.firstElementChild.clientHeight;if(r.bottom<-50)return;const p=lim(-r.top/(r.height-h));
  TF.forEach((e,i)=>{const [a,b]=ZT[i],o=Math.min(a<0?1:lim((p-a)/.025),1-lim((p-b)/.025));e.style.opacity=o.toFixed(3);e.style.pointerEvents=o>.5?'auto':'none'});
  WS.style.opacity=lim((p-.8)/.16).toFixed(3);
  KN.forEach((b,i)=>{const [a,z]=ZT[i+1],on=p>=a-.02&&p<z+.03;b.classList.toggle('on',on);on?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current');b.style.setProperty('--f',lim((p-a+.02)/(z-a+.05)).toFixed(3))})};
KN.forEach((b,i)=>b.onclick=()=>{const r=we.getBoundingClientRect();scrollTo({top:scrollY+r.top+(r.height-innerHeight)*ZP[i],behavior:'smooth'})});

/* Ein Ort: ein Foto, vier Zustaende. Die Schrift steht dahinter, der Zug faehrt davor */
const or=D.querySelector('.ort');let ort=()=>{};
if(or&&!calm){R.classList.add('lv');
  const $=s=>or.querySelector(s),os=$('.os'),hi=$('.hi'),ow=q('.ow span',or),ta=q('.ta',or),H=['.h0','.h1','.h2','.h3'].map($),fg=q('.fg',or),vg=$('.vg'),zz=$('.zz'),ez=$('.ez'),eh=$('.ez h2'),eb=$('.eb0'),el=q('.el',or),cv=$('.fl');
  let W,Hh,ho,bw,bx,bh,K,hy,fs;
  const mass=()=>{W=os.clientWidth;Hh=os.clientHeight;ho=W/Hh<.8||(W<=820&&W/Hh<1.25);const S=os.style,rd=parseFloat(getComputedStyle(ta[0]).left)||24;
    bw=ho?Math.min(Math.max(W*1.5,Hh*.52*4/3),Hh*.88):Math.min(Hh*1.16,W*.92,W>820?(W-rd-Math.min(330,W*.24)-6)/.965:1e4);bh=bw*.75;bx=ho?W/2-bw*.6:W-bw*.965;const by=ho?Hh*.3:-Hh*.02;
    fs=ho?W*.228:Math.min(W*.2,Hh*.42);const vh=ho?Hh*.17:Hh*.27;
    S.setProperty('--bw',bw+'px');S.setProperty('--bx',bx+'px');S.setProperty('--by',by+'px');S.setProperty('--fs',fs+'px');S.setProperty('--vh',vh+'px');
    hy=Hh-by-bh*.735;const hv=ho?[-.42,.12,.2]:[-.18,.33,.33];/* Grundlinie der Schrift: Dachkante plus ein Stueck */
    const pad=parseFloat(getComputedStyle(ta[0]).left)||24;
    if(ho){const g=16,w=(W-2*pad-g)/2;K=[0,1,2,3].map(i=>({x:pad+(i%2)*(w+g),y:Hh*(.46+.29*(i>>1)),w:Math.min(w,Hh*.285)}))}else{const g=W*.025,w=(W-2*pad-3*g)/4;K=[0,1,2,3].map(i=>({x:pad+i*(w+g),y:Hh*.74,w}))}
    S.setProperty('--ew',K[0].w+'px');el.forEach((e,i)=>e.style.transform=`translate(${K[i].x}px,${K[i].y}px)`);
    ow.forEach((e,i)=>{e.style.top=Math.max(18,Math.min(hy+fs*(hv[i]-.8),ho?1e5:ta[i].offsetTop-fs*[.8,.96,.8][i]))+'px';e.style.fontSize=fs*[1,1.32,.9][i]+'px';e.style.lineHeight=fs*.8+'px'})};
  /* Schnee */
  const cx=cv.getContext('2d');let fl=[],sn=0,sl=0,sr=0;
  const snei=j=>{const dt=Math.min(.05,(j-sl)/1000);sl=j;const d=Math.min(2,devicePixelRatio||1);if(cv.width!=Math.round(W*d)||cv.height!=Math.round(Hh*d)){cv.width=Math.round(W*d);cv.height=Math.round(Hh*d)}cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,W,Hh);if(sn<=0){sr=0;return}
    if(!fl.length)fl=Array.from({length:ho?70:150},()=>({x:Math.random(),y:Math.random(),r:Math.random()}));
    for(const f of fl){f.y+=dt*(.05+.13*f.r);f.x+=Math.sin(j/1400+f.r*30)*.00025;if(f.y>1.03){f.y=-.03;f.x=Math.random()}cx.globalAlpha=sn*(.35+.5*f.r);cx.fillStyle=f.r>.8?'#fff':'#c3ccd8';cx.beginPath();cx.arc(f.x*W,f.y*Hh,1+f.r*f.r*3.6,0,7);cx.fill()}sr=requestAnimationFrame(snei)};
  const tip=(e,o)=>{e.style.opacity=o.toFixed(3);e.style.pointerEvents=o>.5?'auto':'none'},zeig=(e,o)=>{e.style.opacity=o.toFixed(3);e.style.visibility=o>.01?'visible':'hidden'},an=(p,a,b,r=.025)=>weich(Math.min(lim((p-a)/r),1-lim((p-b)/r)));
  /* m = wie weit das naechste Bild von links aufgedeckt ist */
  const mask=(e,auf,zu)=>{const v=auf<1?`linear-gradient(97deg,#000 ${(auf*116-16).toFixed(1)}%,transparent ${(auf*116).toFixed(1)}%)`:zu>0?`linear-gradient(97deg,transparent ${(zu*116-16).toFixed(1)}%,#000 ${(zu*116).toFixed(1)}%)`:'none';e.style.webkitMaskImage=e.style.maskImage=v;e.style.visibility=auf>0&&zu<1?'visible':'hidden'};
  const T=[[.235,.325],[.44,.52],[.60,.69]],OW=[[-1,.27],[.305,.6],[.638,.815]],TA=[[.045,.165],[.33,.585],[.67,.81]];
  ort=()=>{const r=or.getBoundingClientRect();if(r.top>Hh*1.2||r.bottom<-60){sn=0;return}const p=lim(-r.top/(r.height-Hh)),ein=lim(1-r.top/Hh),t=T.map(([a,b])=>lim((p-a)/(b-a))),x=weich(lim((p-.855)/.1));
    const f=1+.085*lim(p/.85);hi.style.transform=x>0?`scale(${(f+(1-f)*x).toFixed(4)})`:`translate3d(0,${((1-ein)*Hh*.16).toFixed(1)}px,0) scale(${f.toFixed(4)})`;
    H.forEach((e,i)=>{e.style.transform='';e.style.opacity=1;mask(e,i?t[i-1]:1,i<3?t[i]:0)});
    fg.forEach(e=>{const i=+e.className.match(/g(\d)/)[1];const o=Math.min(i?lim((t[i-1]-.75)/.25):1,i<3?1-lim(t[i]/.25):1)*(1-lim((p-.82)/.03));zeig(e,o);const fahr=e.className.includes('g3')?lim((p-.62)/.24):0;e.style.transform=fahr?`translate3d(${(-fahr*bw*.34).toFixed(1)}px,0,0)`:''});
    ow.forEach((e,i)=>{const [a,b]=OW[i],o=an(p,a,b,.035),u=lim((p-a)/(b-a));zeig(e,a<0?o*lim(ein*1.6-.5):o);const y=a<0?mix(.5,0,weich(ein))-.05*p/.26:mix(.42,-.06,1-Math.pow(1-u,3));e.style.transform=`translate3d(0,${(y*fs).toFixed(1)}px,0)`});
    ta.forEach((e,i)=>tip(e,an(p,...TA[i])));
    const zp=lim((p-.2)/.15),zw=zz.offsetWidth;zz.style.visibility=zp>0&&zp<1?'visible':'hidden';zz.style.transform=`translate3d(${mix(W*1.05,-zw-W*.05,zp).toFixed(1)}px,0,0)`;
    vg.style.transform=`translate3d(${(-lim((p-.15)/.21)*W*.045).toFixed(1)}px,${(Math.max(1-weich(lim((p-.165)/.035)),weich(lim((p-.34)/.05)))*110).toFixed(1)}%,0)`;
    /* Schluss: das Foto faechert sich in seine Zustaende auf */
    el.forEach((e,i)=>tip(e,lim((x-.6-i*.05)/.22)));eh.style.opacity=lim((x-.6)/.3);if(x<=0)eb.style.opacity=0;
    if(x>0){const s0=ho?Hh*.2:Hh*.46;[[0,1],[1,2],[3,3]].forEach(([h,k])=>{const c=K[k],w=c.w*(ho?1.12:1.34),s=mix(1,w/bw,x),tx=c.x+c.w/2-(bx+bw*.595),ty=(c.y-w*.75*.36)-(Hh-parseFloat(getComputedStyle(hi).bottom)-bh+bh*.6),e=H[h];e.style.maskImage=e.style.webkitMaskImage='none';e.style.visibility='visible';e.style.opacity=k==3?1:lim((x-.5)/.3);e.style.transform=`translate3d(${(tx*x).toFixed(1)}px,${(ty*x-Math.sin(x*Math.PI)*Hh*(.05*(3-k))).toFixed(1)}px,0) scale(${s.toFixed(4)})`});H[2].style.visibility='hidden';
      const c=K[0],w=c.w*(ho?.8:.95);eb.style.width=w+'px';eb.style.opacity=lim((x-.25)/.4);eb.style.transform=`translate3d(${(c.x-(1-x)*W*.4).toFixed(1)}px,calc(${c.y-10}px - 100%),0)`;
      }
    sn=Math.min(lim((p-.6)/.06),1-lim(x*2.5));if(sn>0&&!sr){sl=performance.now();sr=requestAnimationFrame(snei)}};
  /* Tastatur: der Fokus nimmt die Seite an die passende Stelle mit */
  const hin=(s,p)=>{const r=s.getBoundingClientRect();scrollTo({top:scrollY+r.top+(r.height-s.firstElementChild.clientHeight)*p,behavior:'instant'})};
  ta.forEach((e,i)=>e.addEventListener('focusin',()=>{if(+e.style.opacity<.5)hin(or,[.1,.46,.76][i])}));el.forEach(e=>e.addEventListener('focus',()=>{if(+e.style.opacity<.5)hin(or,1)}));
  if(we)q('.tf a',we).forEach(e=>e.addEventListener('focus',()=>{if(drei()&&+e.closest('.tf').style.opacity<.5)hin(we,.66)}));
  mass();addEventListener('resize',()=>{mass();ort()});zz.querySelectorAll('img').forEach(i=>i.addEventListener('load',ort))}

/* Buehnen: nahe Ebenen bewegen sich staerker als ferne */
const BU=q('.bu').map(b=>({b,E:q('.eb',b).map(e=>({e,t:+e.dataset.t}))}));let mx=0,sx=0,ml=0;
const buehnen=()=>{if(calm)return;const h=innerHeight;BU.forEach(({b,E})=>{const r=b.getBoundingClientRect();if(r.bottom<-200||r.top>h+200)return;const v=lim((r.top+r.height/2-h/2)/h,-1,1);E.forEach(({e,t})=>{const d=t-.45;e.style.transform=`translate3d(${(v*d*r.width*.16-sx*d*r.width*.03).toFixed(1)}px,${(v*d*r.height*.12).toFixed(1)}px,0) scale(${(1-v*d*.16).toFixed(4)})`})})};
if(BU.length&&!calm&&matchMedia('(hover:hover)').matches){const nach=()=>{sx+=(mx-sx)*.08;buehnen();ml=Math.abs(mx-sx)>.002?requestAnimationFrame(nach):0};addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;ml||=requestAnimationFrame(nach)},{passive:true})}

/* Rasten auf dem Handy: ein Wisch = hoechstens ein Schritt weiter (gleiche Regel wie bei den fuenf Feldern) */
const rast=(s,n,hp)=>{const o={finger:false,von:null},t=matchMedia('(max-width:860px),(pointer:coarse)');let halt=0;
o.g=()=>hp.length>1?hp[1].offsetTop-hp[0].offsetTop:0;o.ort=()=>-s.getBoundingClientRect().top/(o.g()||1);o.an=()=>t.matches&&!calm&&getComputedStyle(hp[0]).scrollSnapAlign!='none';
return o};
const glatt=x=>x*x*(3-2*x);
/* Leistungen: Film fuellt das Bild, dann schiebt sich der Text herein; das naechste Kapitel legt sich darueber */
q('[data-kapitel]').forEach(s=>{const K=q('.kpt',s),n=K.length,V=K.map(k=>k.querySelector('video')),B=q('.vb',s),hp=q('.hp',s);let stop=calm,sicht=false,k=-1,raf=0,vor=0,cur=null,tm=0;if(!calm)rast(s,n,hp);
const knopf=()=>B.forEach(b=>{b.classList.toggle('p',stop);b.setAttribute('aria-label',stop?'Filme abspielen':'Filme anhalten')});knopf();
const spiel=i=>{if(i==k)return;k=i;clearTimeout(tm);V.forEach((v,j)=>{if(v&&j!=i)v.pause()});if(!stop&&sicht)V[k]?.play().catch(()=>{})};
B.forEach(b=>b.onclick=()=>{stop=!stop;knopf();stop?V.forEach(v=>v?.pause()):V[Math.max(0,k)]?.play().catch(()=>{})});
if(calm)return;
const hoch=()=>innerWidth<=860&&innerHeight>innerWidth;
let offen=false;const mal=(y,dt=16)=>{offen=false;const h=innerHeight,g=hp[1].offsetTop-hp[0].offsetTop,m=hoch();let akt=0;K.forEach((e,i)=>{const t=(y-i*g)/h,z=t>(m?-.3:i==n-1?-.35:-.03)?1:0;e._r=e._r==null?z:lim(e._r+Math.max(-dt/620,Math.min(dt/760,z-e._r)));if(e._r!=z)offen=true;const r=glatt(e._r),d=i<n-1?lim((y-(i+1)*g)/h+1):0;if(t>-.5)akt=i;if(t<-1.2||(d>=1&&e._d>=1))return;e._d=d;e.style.setProperty('--r',r.toFixed(4));e.style.setProperty('--d',d.toFixed(4));e.style.setProperty('--vs',r>.001?'visible':'hidden')});spiel(akt)};
const lauf=t=>{const dt=Math.min(64,t-vor||16);vor=t;const z=-s.getBoundingClientRect().top;if(cur==null){cur=z;K.forEach(e=>{e._d=0;e.style.setProperty('--s0',((innerHeight+2)/e.querySelector('.kvf').offsetHeight).toFixed(4))})}if(Math.abs(z-cur)>innerHeight*1.5)cur=z;cur+=(z-cur)*(1-Math.exp(-dt/55));if(Math.abs(z-cur)<.4)cur=z;mal(cur,dt);raf=cur==z&&!offen||!sicht?0:requestAnimationFrame(lauf)};
const an=()=>{if(!raf&&sicht){vor=0;raf=requestAnimationFrame(lauf)}};addEventListener('scroll',an,{passive:true});addEventListener('resize',()=>{cur=null;an()});
new IntersectionObserver(([e])=>{sicht=e.isIntersecting;if(sicht){an();const i=k;k=-1;spiel(Math.max(0,i))}else V.forEach(v=>v?.pause())},{rootMargin:'10% 0px'}).observe(s);
s.addEventListener('focusin',e=>{const i=K.indexOf(e.target.closest('.kpt'));if(i>=0&&e.target.matches(':focus-visible')&&i!=k)scrollTo({top:scrollY+s.getBoundingClientRect().top+i*(hp[1].offsetTop-hp[0].offsetTop)+(hoch()?0:innerHeight*.3),behavior:'instant'})})});
/* Firmen-Buehne: wer dran ist, tritt vor; Klick auf die vordere Szene oeffnet die Firma */
q('[data-firmen]').forEach(s=>{if(calm)return;const F=q('.fi',s),A=F.map(f=>f.querySelector('.sz')),B=q('.sz .bu',s),W=q('.wo',s),T=q('.fk button',s),n=F.length,hp=q('.hp',s),o=rast(s,n,hp);let cur=0,k=-1,raf=0,vor=0,zu=0,sicht=false;
const stufe=FSUStufe(n,900,0),ziel=()=>{if(o.an())return o.ort();const r=s.getBoundingClientRect();return lim(-r.top/(r.height-innerHeight||1),0,.9999)*n-.5};
const mal=p=>{const m=innerWidth<=860&&innerHeight>innerWidth,G=m?innerWidth*.86:Math.min(innerWidth*.46,900);A.forEach((f,i)=>{const d=i-p,b=Math.abs(d),a=glatt(Math.max(0,1-b));if(b>1.9){f.style.visibility='hidden';return}f.style.visibility='';f.style.transform=`translate3d(${(d*G).toFixed(1)}px,${(-(1-a)*5).toFixed(2)}svh,0) scale(${(.5+.5*a).toFixed(4)})`;f.style.opacity=(d<0&&!m?lim(1-b*1.7):a+(1-a)*.3*Math.max(0,2-b)).toFixed(3);f.style.zIndex=Math.round(5-b*2)});
W.forEach((e,i)=>{const d=i-p,a=lim(1-Math.abs(d)*1.7);e.style.visibility=a?'visible':'hidden';if(a){e.style.opacity=a.toFixed(3);e.style.transform=`translate3d(calc(-50% + ${(d*innerWidth*.6).toFixed(1)}px),0,0) scale(${e._s||1})`}});
const j=Math.round(p);if(j!=k){k=j;F.forEach((c,i)=>c.classList.toggle('on',i==j));T.forEach((c,i)=>{c.classList.toggle('on',i==j);c.setAttribute('aria-pressed',i==j)})}};
const mass=()=>{const m=innerWidth<=860&&innerHeight>innerWidth;W.forEach(e=>{e._s=Math.min(1,innerWidth*(m?.92:.62)/(e.offsetWidth||1)).toFixed(3)});mal(cur)};D.fonts?.ready.then(mass);
const lauf=t=>{const b=stufe.takt(t,ziel());cur=lim(stufe.r,0,n-1);mal(cur);raf=b&&sicht?requestAnimationFrame(lauf):0};
const an=()=>{if(!raf&&sicht)raf=requestAnimationFrame(lauf)};addEventListener('scroll',an,{passive:true});addEventListener('resize',()=>{mass();an()});addEventListener('touchend',an,{passive:true});
const geh=i=>{const r=s.getBoundingClientRect();scrollTo({top:scrollY+r.top+(o.an()?o.g()*i:(r.height-innerHeight)*(i+.2)/n),behavior:'smooth'})};T.forEach((b,i)=>b.onclick=()=>geh(i));A.forEach((a,i)=>a.addEventListener('click',e=>{if(i!=k){e.preventDefault();e.stopPropagation();geh(i)}}));
new IntersectionObserver(([e])=>{sicht=e.isIntersecting;an()},{rootMargin:'20% 0px'}).observe(s);new IntersectionObserver((e,b)=>{if(e[0].isIntersecting){b.disconnect();q('img',s).forEach(i=>{i.loading='eager';i.decode?.().catch(()=>{})})}},{rootMargin:'1800px 0px'}).observe(s);mass()});
/* Bereichsseite: Wort auf Breite bringen; die angeklickte Szene fliegt in den neuen Seitenkopf */
q('.fkopf .wo').forEach(e=>{const f=()=>{const z=parseFloat(getComputedStyle(e).fontSize);e.style.setProperty('--wb',(e.scrollWidth/z).toFixed(3));const b=innerWidth-2*parseFloat(getComputedStyle(D.querySelector('.fkopf .w')).marginLeft||0);e.style.fontSize='';const g=parseFloat(getComputedStyle(e).fontSize),x=e.getBoundingClientRect().width;if((innerWidth>860||innerWidth>innerHeight)&&x>b)e.style.fontSize=(g*b/x)+'px'};D.fonts?.ready.then(f);addEventListener('resize',f);if(!calm)addEventListener('scroll',()=>{if(scrollY<innerHeight*1.2)e.style.transform=`translate3d(0,${(scrollY*.22).toFixed(1)}px,0)`},{passive:true})});
q('[data-ziel] .bu').forEach(e=>e.style.viewTransitionName='szene');
q('a[data-szene]').forEach(a=>a.addEventListener('click',()=>{const h=a.closest('.fi,.co,.wei'),b=h&&h.querySelector('.bu');if(!b)return;q('.bu').forEach(x=>x.style.viewTransitionName='');b.style.viewTransitionName='szene'}));
/* Scrollen */
let tk=0,y0=0;
const bild=()=>{tk=0;const y=scrollY;hd.classList.toggle('s',y>40);if(Math.abs(y-y0)>6){hd.classList.toggle('up',y>y0&&y>innerHeight*.9&&!hd.contains(D.activeElement));y0=y}welt();ort();buehnen()};
const ruf=()=>{tk||=requestAnimationFrame(bild)};
addEventListener('scroll',ruf,{passive:true});addEventListener('resize',ruf);bild();
})();
