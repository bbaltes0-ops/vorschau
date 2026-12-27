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
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);(e.target.matches('video')?[e.target]:[...e.target.querySelectorAll('video')]).forEach(v=>Q.push(v))});los()},{rootMargin:spar?'60% 0px':'1100% 0px'});
const h=D.querySelector('video'),start=()=>[...new Set([...D.querySelectorAll('video')].map(v=>v.closest('section')||v))].forEach(s=>io.observe(s));
/* zuerst der Film, der schon zu sehen ist */
const oben=h&&h.getBoundingClientRect().top<innerHeight;if(oben){h.preload='auto';bereit(h,3500).then(start)}else{const R=D.documentElement,w=()=>R.classList.contains('intro')||R.classList.contains('auftakt')||(window.FAHRT2&&!FAHRT2.wl.slice(0,3).every(x=>x.da))?setTimeout(w,250):setTimeout(start,700);w()}};an();return{Q}})();
(()=>{const D=document,R=D.documentElement,q=(s,e=D)=>[...e.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));if(matchMedia('(max-width:860px) and (orientation:portrait)').matches)q('video[data-ps]').forEach(v=>v.poster=v.dataset.ps);if(calm)R.classList.add('static');
/* Fuenf Flaechen: weich am Scrollrad, bewegt nur transform und Deckkraft */
q('[data-felder]').forEach(s=>{const fr=s.querySelector('.fr'),E=q('.fe',s),n=E.length,T=E.map(e=>({e,b:e.querySelector('.fb'),d:e.querySelector('.fs'),v:e.querySelector('.fv'),i:e.querySelector('.fi'),f:e.querySelector('video')}));
const kn=s.querySelector('.vb');let stop=calm;if(kn){const z=()=>{kn.classList.toggle('p',stop);kn.setAttribute('aria-label',stop?'Filme abspielen':'Filme anhalten')};z();kn.onclick=()=>{stop=!stop;z();const f=T[Math.max(0,k)].f;stop?f?.pause():f?.play().catch(()=>{})}}
const hp=q('.hp',s),tipp=matchMedia('(max-width:860px),(pointer:coarse)');let W=0,H=0,C=0,hoch=false,cur=0,k=-1,raf=0,vor=0,zuletzt=0,tm=0,sicht=false,fest=0;
const mass=()=>{const b=fr.getBoundingClientRect();hoch=innerWidth<=860&&innerHeight>innerWidth;const G=hoch?b.height:b.width;C=hoch?Math.max(50,Math.min(68,G*.105)):Math.max(64,innerWidth*.066);const L=G-(n-1)*C;W=hoch?b.width:L;H=hoch?L:b.height;fr.style.setProperty('--W',W+'px');fr.style.setProperty('--H',H+'px');fr.style.setProperty('--C',C+'px');mal(cur)};
const weich=x=>x*x*x*(x*(x*6-15)+10),HALT=.42;
/* Handy: feste Haltepunkte, ein Wisch = ein Feld. Das Bild folgt dem Finger und steht am Haltepunkt still */
const schritt=()=>tipp.matches&&!calm&&hp.length>1?hp[1].offsetTop-hp[0].offsetTop:0;
const stufe=FSUStufe(n,900,0),ziel=()=>{const g=schritt(),r=s.getBoundingClientRect();return g?-r.top/g:lim(-r.top/(r.height-innerHeight||1),0,.9999)*n-.5};
const film=i=>{if(i==k)return;k=i;T.forEach((o,j)=>{o.e.classList.toggle('on',j==i);o.e.tabIndex=0});T.forEach((o,j)=>{if(j!=i)o.f?.pause()});if(sicht&&!stop)T[i].f?.play().catch(()=>{})};
const mal=p=>{let x=0;const G=hoch?H:W;T.forEach((o,j)=>{const a=Math.max(0,1-Math.abs(p-j)),w=C+a*(G-C);o.e.style.transform=hoch?`translate3d(0,${x.toFixed(2)}px,0)`:`translate3d(${x.toFixed(2)}px,0,0)`;const m=((w-G)/2).toFixed(2);o.b.style.transform=hoch?`translate3d(0,${m}px,0)`:`translate3d(${m}px,0,0)`;o.d.style.opacity=((1-a)*.62).toFixed(3);o.v.style.opacity=lim(1-a*3).toFixed(3);const c=lim((a-.6)/.4);o.i.style.opacity=c.toFixed(3);o.i.style.transform=`translate3d(0,${((1-c)*26).toFixed(1)}px,0)`;o.i.style.visibility=c?'visible':'hidden';x+=w});film(stufe.s??Math.round(p))};
const lauf=t=>{const m=stufe.takt(t,ziel());cur=lim(stufe.r,0,n-1);mal(cur);raf=m&&sicht?requestAnimationFrame(lauf):0};
const an=()=>{if(!raf&&sicht&&!calm)raf=requestAnimationFrame(lauf)};
const geh=i=>{if(calm){cur=i;mal(i);return}const r=s.getBoundingClientRect();const g=schritt();scrollTo({top:scrollY+r.top+(g?g*i:(r.height-innerHeight)*(i+.2)/n),behavior:'smooth'})};
E.forEach((e,i)=>{e.addEventListener('click',v=>{if(i!=k){v.preventDefault();geh(i)}});e.addEventListener('focus',()=>{if(e.matches(':focus-visible')&&i!=k)geh(i)})});
mass();new ResizeObserver(mass).observe(fr);addEventListener('scroll',an,{passive:true});
new IntersectionObserver(([e])=>{sicht=e.isIntersecting;if(sicht){an();if(!stop)T[Math.max(0,k)].f?.play().catch(()=>{})}else T.forEach(o=>o.f?.pause())},{threshold:.01}).observe(s)});
})();
