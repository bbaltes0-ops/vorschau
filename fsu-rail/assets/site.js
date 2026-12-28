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
(()=>{const D=document,R=D.documentElement,q=(s,e=D)=>[...e.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
R.classList.add('js');if(matchMedia('(max-width:860px) and (orientation:portrait)').matches)q('video[data-ps]').forEach(v=>v.poster=v.dataset.ps);if(calm)R.classList.add('static');
const hd=D.querySelector('.hd'),bg=D.querySelector('.bg'),mm=D.querySelector('.mm');
const menu=o=>{R.classList.toggle('mo',o);bg.setAttribute('aria-expanded',o);[D.querySelector('main'),D.querySelector('footer')].forEach(e=>{if(e)e.inert=o});bg.setAttribute('aria-label',o?'Menü schließen':'Menü öffnen')};
bg.onclick=()=>menu(!R.classList.contains('mo'));mm.onclick=e=>{if(e.target.closest('a'))menu(false)};matchMedia('(min-width:1081px)').addEventListener('change',e=>{if(e.matches&&R.classList.contains('mo'))menu(false)});addEventListener('keydown',e=>{if(e.key!='Escape')return;if(R.classList.contains('mo')){menu(false);bg.focus()}else if(D.activeElement?.closest('.nav'))D.activeElement.blur()});
/* Einblenden */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});q('.rv,.tx').forEach(e=>io.observe(e));
/* Schnelles Scrollen: verdeckte Bilder sicher einblenden */
const zeig=()=>q('.rv:not(.in),.tx:not(.in)').forEach(e=>{const r=e.getBoundingClientRect();if(r.height&&r.top<innerHeight*.88&&r.bottom>0)e.classList.add('in')});let zt=0;addEventListener('scroll',()=>{if(!zt)zt=requestAnimationFrame(()=>{zt=0;zeig()})},{passive:true});
/* Filme: nur im Bild, mit Pause-Knopf */
q('video:not(.iv)').filter(v=>!v.closest('.fe,.gk,.kpt')).forEach(v=>{v.muted=true;const b=v.parentElement.querySelector('.vb')||v.closest('section')?.querySelector('.vb');let stop=calm;const set=()=>{if(b){b.classList.toggle('p',v.paused);b.setAttribute('aria-label',v.paused?'Film abspielen':'Film anhalten')}};
v.addEventListener('play',set);v.addEventListener('pause',set);if(b)b.onclick=()=>{stop=!v.paused;stop?v.pause():v.play()};set();
new IntersectionObserver(([e])=>{if(e.isIntersecting&&!stop){if(v.preload=='none')v.preload='auto';v.play().catch(set)}else v.pause()},{threshold:.05}).observe(v)});
/* Scroll-Werte: --p je Szene, --v je Fenster, --y Seitenkopf */
const sc=q('[data-scene]'),fw=q('.fw .im'),ph=D.querySelector('.ph .im');let tk=0,last=0;
const frame=()=>{tk=0;const h=innerHeight,y=scrollY;hd.classList.toggle('s',y>60&&!hd.dataset.film||y>(+hd.dataset.film||0));
if(Math.abs(y-last)>6){hd.classList.toggle('up',y>last&&y>h*.8);last=y}
if((innerWidth<=860||h<=520)&&q('.mns,.lf').some(s=>{const r=s.getBoundingClientRect();return r.top<=90&&r.bottom>=h-90}))hd.classList.add('up');
if(ph&&!calm&&y<h*1.2)ph.style.setProperty('--y',y);
sc.forEach(s=>{const r=s.getBoundingClientRect();if(r.bottom<-50||r.top>h+50)return;const p=Math.min(1,Math.max(0,-r.top/(r.height-h||1)));s.style.setProperty('--p',p.toFixed(4));if(s.classList.contains('film')&&!calm){s.querySelector('.t1').style.visibility=p>.16?'hidden':'';s.querySelector('.t2').style.visibility=p<.7?'hidden':''}
if(s.classList.contains('ex')){const L=q('.tl li',s),k=Math.min(L.length-1,Math.floor(p*L.length*.999));if(s.dataset.k!=k){s.dataset.k=k;L.forEach((l,i)=>{l.classList.toggle('on',i==k);l.setAttribute('aria-hidden',i!=k)});q('.pg i',s).forEach((l,i)=>l.classList.toggle('on',i<=k));const g=s.querySelector('svg');if(g)for(let i=0;i<9;i++)g.classList.toggle('k'+i,i<=k),g.classList.toggle('n'+i,i==k)}}});
if(!calm)fw.forEach(e=>{const r=e.getBoundingClientRect();if(r.bottom>0&&r.top<h)e.style.setProperty('--v',(1-(r.bottom/(h+r.height))).toFixed(3))})};
const film=D.querySelector('.film');const size=()=>{if(film)hd.dataset.film=film.offsetHeight-100;frame()};
addEventListener('scroll',()=>{tk||(tk=requestAnimationFrame(frame))},{passive:true});addEventListener('resize',size);size();addEventListener('load',size);
/* Stationen am Gleis und "Pass mit auf": --t und --sn je Buehne, mit weichem Nachlauf */
if(!calm){const es=D.querySelector('[data-est]'),pm=D.querySelector('[data-pma]'),L=es?q('li',es):[],F=es?q('.pr u',es):[],br=matchMedia('(min-width:861px) and (min-height:521px) and (min-aspect-ratio:1/1)'),n=L.length;let xe=null,xp=null,an=0;
const setz=(e,t)=>e.style.setProperty('--t',t.toFixed(4)),frei=(e,h)=>{const r=e.getBoundingClientRect();return r.bottom<-80||r.top>h+80?null:lim8((h-r.top)/(h+r.height)*1.5-.35,-.35,1)},lim8=(x,a,b)=>Math.min(b,Math.max(a,x));
/* Zielwert: vor dem Anheften zaehlt der Weg ins Bild (-.35 bis 0) */
const ziel=(s,h,m)=>{const r=s.getBoundingClientRect();return r.bottom<-h||r.top>h*2?null:r.top>0?-.35*Math.min(1,r.top/h):Math.min(1,-r.top/(r.height-h))*m};
const zeigE=x=>{L.forEach((l,i)=>{const t=x-i,on=i?t>-.3&&t<1:t<1,w=i?lim8((t+.3)/.3,0,1):1;l.classList.toggle('on',on||(i==n-1&&t>=1));if(!on&&!(i==n-1&&t>=1))return;setz(l,Math.min(1,t));l.classList.toggle('sch',w<1);l.style.setProperty('--sn',(w*w*(3-2*w)).toFixed(4))});F.forEach((u,i)=>u.style.setProperty('--f',lim8(x-i,0,1).toFixed(3)))};
const lauf=()=>{an=0;const h=innerHeight;let w=0;if(br.matches){
if(es){const z=ziel(es,h,n);if(z==null)xe=null;else{xe=xe==null||Math.abs(z-xe)>1.6?z:xe+(z-xe)*.13;if(Math.abs(z-xe)>.0006)w=1;else xe=z;zeigE(xe)}}
if(pm){const z=ziel(pm,h,1);if(z==null)xp=null;else{xp=xp==null||Math.abs(z-xp)>.7?z:xp+(z-xp)*.11;if(Math.abs(z-xp)>.0004)w=1;else xp=z;setz(pm,Math.max(0,.03+xp*.94+(xp<0?xp*.1:0)))}}
}else{L.forEach(l=>{const t=frei(l.firstElementChild,h);if(t!=null)setz(l,t)});if(pm){const t=frei(pm.querySelector('.tb'),h);if(t!=null)setz(pm,lim8((t+.35)/1.35,0,1))}}
q('.ra').forEach(e=>{const r=e.getBoundingClientRect();if(r.bottom>0&&r.top<h)setz(e,1-r.bottom/(h+r.height))});if(w)an=requestAnimationFrame(lauf)};
const um=()=>{R.classList.toggle('lv8',br.matches);xe=xp=null;L.forEach(l=>{l.classList.remove('on','sch');l.removeAttribute('style')});lauf()};br.addEventListener('change',um);um();const an8=()=>{an||(an=requestAnimationFrame(lauf))};addEventListener('scroll',an8,{passive:true});addEventListener('resize',an8);addEventListener('load',an8);
/* Bilder der Buehnen rechtzeitig laden und entpacken, damit beim Schnitt nichts blitzt */
[es,pm].forEach(s=>s&&new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();q('img',s).forEach(i=>{i.loading='eager';i.decode?.().catch(()=>{})})},{rootMargin:'2200px 0px'}).observe(s))}
/* Formular öffnet das Mailprogramm */
q('form[data-mail]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const leer=q('input[required]:not([type=checkbox]),textarea[required]',f).find(x=>!x.value.trim());if(leer){leer.setCustomValidity('Bitte ausfüllen.');leer.reportValidity();leer.addEventListener('input',()=>leer.setCustomValidity(''),{once:true});return}const d=new FormData(f);let t='',B=f.querySelector('.fm');d.forEach((v,k)=>{if(k!='ok')t+=k+': '+v+'\n'});location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent(f.dataset.subject)+'&body='+encodeURIComponent(t.replace(/\n/g,'\r\n'));f.querySelector('[role=status]').textContent=(/karriere/.test(location.pathname)?'Dein':'Ihr')+' Mailprogramm öffnet sich mit der fertigen Nachricht. Nichts passiert? '+(/karriere/.test(location.pathname)?'Schreib':'Schreiben Sie')+' an info@fsu-rail.de.';if(!B){B=D.createElement('div');B.className='fm';B.innerHTML='<pre></pre><button type="button" class="btn dun">Text kopieren</button>';f.querySelector('[role=status]').after(B)}const T=B.querySelector('pre'),K=B.querySelector('button');T.textContent=t.trim();K.textContent='Text kopieren';K.onclick=()=>{const ok=()=>K.textContent='Kopiert',hand=()=>{const r=D.createRange();r.selectNodeContents(T);const s=getSelection();s.removeAllRanges();s.addRange(r);try{D.execCommand('copy')&&ok()}catch(x){}};navigator.clipboard?navigator.clipboard.writeText(t.trim()).then(ok,hand):hand()}}));
/* Vorauswahl aus dem Link: kontakt.html#leistung-1 */
const se=D.querySelector('[name=Leistung]'),vw=()=>{const m=location.hash.match(/^#(?:leistung-(\d)|(nachweise))$/);if(se&&m)se.selectedIndex=m[2]?se.options.length-1:+m[1]};vw();addEventListener('hashchange',vw);
/* Seitenwechsel: angeklicktes Bild wird zum Seitenkopf */
const vt=()=>q('[data-vt]').forEach(e=>{e.style.viewTransitionName='';delete e.dataset.vt});D.addEventListener('click',e=>{const a=e.target.closest('.gr a,.nx,.fe.on,.gk');if(!a||calm||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey)return;vt();const h=D.querySelector('.ph .im'),b=a.querySelector('.im,.nb,.fb,.gf2');if(!b)return;if(h){h.dataset.vt=1;h.style.viewTransitionName='none'}b.dataset.vt=1;b.style.viewTransitionName='buehne'});addEventListener('pageshow',e=>{if(e.persisted)vt()});
})();

;(()=>{const z=document.querySelector('[data-zpw]');if(!z)return;const c=document.createElement('canvas');if(!(c.getContext('webgl2')))return;new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();const s=document.createElement('script');s.src='assets/zpw.js';document.body.append(s)},{rootMargin:'1200px 0px'}).observe(z)})();


(()=>{const D=document,R=D.documentElement,q=(s,e=D)=>[...e.querySelectorAll(s)],calm=R.classList.contains('static'),lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
/* 3D-Bühne: Fluchtpunkt des Gleises finden, damit die Kamera wirklich ins Gleis fährt */
const b3=D.querySelector('.b3');if(b3){const b=b3.querySelector('.b'),cam=b3.querySelector('.cam');const f=()=>{const w=b.clientWidth,h=b.clientHeight,k=Math.max(w/2000,h/1125),px=innerWidth<=860?.79:.5,x=(w-2000*k)*px+2000*k*.655,y=(h-1125*k)*.5+1125*k*.5;b.style.setProperty('--vx',x+'px');b.style.setProperty('--vy',y+'px');b.style.setProperty('--vxp',x+'px');b.style.setProperty('--vyp',y+'px')};f();addEventListener('resize',f);
if(!calm&&matchMedia('(hover:hover)').matches){let tx=0,ty=0,x=0,y=0,an=0;const lauf=()=>{x+=(tx-x)*.07;y+=(ty-y)*.07;cam.style.setProperty('--mx',x.toFixed(3));cam.style.setProperty('--my',y.toFixed(3));an=Math.abs(tx-x)+Math.abs(ty-y)>.002?requestAnimationFrame(lauf):0};b3.addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;an||(an=requestAnimationFrame(lauf))})}}
/* Bühnen mit Schritten */
const P=q('[data-pin]').map(s=>{const n=+s.dataset.pin,L=[],G=q('.ps',s),T=q('.pt2 li',s),B=q('.pn button',s);let k=-1,tm=0;
const set=i=>{if(i==k)return;k=i;L.forEach((e,j)=>{e.classList.toggle('on',j==i);const v=e.querySelector('video');if(v){if(j==i&&!calm)v.preload='auto';v.pause()}});clearTimeout(tm);if(!calm&&L[i])tm=setTimeout(()=>{if(s.sicht)L[i].querySelector('video')?.play().catch(()=>{})},0);G.forEach((e,j)=>{e.classList.toggle('on',j==i);e.classList.toggle('nach',j>i)});T.forEach((e,j)=>{e.classList.toggle('on',j==i);e.setAttribute('aria-hidden',j!=i)});B.forEach((e,j)=>{e.classList.toggle('on',j==i);j==i?e.setAttribute('aria-current','step'):e.removeAttribute('aria-current')})};
const geh=i=>{if(calm){set(i);return}const r=s.getBoundingClientRect();scrollTo({top:scrollY+r.top+(r.height-innerHeight)*(i+.5)/n,behavior:'smooth'})};
L.forEach((e,i)=>{e.addEventListener('click',ev=>{if(i!=k){ev.preventDefault();geh(i)}});e.addEventListener('focus',()=>{if(e.matches(':focus-visible')&&i!=k)geh(i)})});B.forEach((e,i)=>e.onclick=()=>geh(i));

new IntersectionObserver(([e])=>{s.sicht=e.isIntersecting;const v=L[k]?.querySelector('video');if(v&&!calm)s.sicht?v.play().catch(()=>{}):v.pause()},{threshold:.01}).observe(s);
return{s,n,set,B}});
P.forEach(o=>o.set(0));
q('.hal').forEach(h=>{const s=h.closest('section');if(calm){h.hidden=true;return}h.onclick=()=>{const a=s.classList.toggle('halt');h.classList.toggle('p',a);h.setAttribute('aria-label',a?'Bewegung abspielen':'Bewegung anhalten')}});
/* Karte: Pfeil fährt von Essen zum Projekt, Land leuchtet, Ort springt auf */
q('.kb').forEach(m=>{const Ld=m.dataset.land.split(','),bl=q('.bl',m),rt=q('.rt',m),pt=q('.pt',m),li=q('.kl li',m),n=pt.length;let raf=0,frei=false;
const W=rt.map(e=>{const p=e.querySelector('.r0');return{p,L:p.getTotalLength(),r:e.querySelector('.r1'),a:e.querySelector('.pf')}});
const setz=(j,e)=>{const w=W[j],E=e*(1-9/w.L),A=w.p.getPointAtLength(w.L*E),B=w.p.getPointAtLength(Math.max(0,w.L*E-3)),C=w.p.getPointAtLength(Math.min(w.L,w.L*E+3));w.r.style.strokeDashoffset=1-E;w.a.setAttribute('transform',`translate(${A.x} ${A.y}) rotate(${Math.atan2(C.y-B.y,C.x-B.x)*57.3})`)};
const da=j=>{pt[j].classList.add('war');rt[j].classList.add('war');bl.forEach(e=>{if(e.dataset.l==Ld[j])e.classList.add('war')})};
const an=i=>{pt.forEach((e,j)=>e.classList.toggle('on',j==i));rt.forEach((e,j)=>e.classList.toggle('on',j==i));bl.forEach(e=>e.classList.toggle('on',e.dataset.l==Ld[i]));li.forEach((e,j)=>e.classList.toggle('on',j==i));q('button',m).forEach((e,j)=>e.setAttribute('aria-expanded',j==i));const h=m.querySelector('.hq');if(D.activeElement!=pt[i])h.parentNode.insertBefore(pt[i],h)};
/* fahr: alle Pfeile starten gleichzeitig in Essen und kommen gleichzeitig an */
const fahr=(J,d,fertig)=>{cancelAnimationFrame(raf);const t0=performance.now();J.forEach(j=>rt[j].classList.add('da'));const f=t=>{const x=lim((t-t0)/d),e=1-Math.pow(1-x,3);J.forEach(j=>setz(j,e));if(x>.72)J.forEach(da);if(x<1)raf=requestAnimationFrame(f);else fertig?.()};raf=requestAnimationFrame(f)};
const alleJ=pt.map((_,j)=>j),fest=()=>{cancelAnimationFrame(raf);alleJ.forEach(j=>{rt[j].classList.add('da');setz(j,1);da(j)})};
const wahl=i=>{frei=true;m.classList.add('los');fest();an(i);if(!calm)fahr([i],520)};
li.forEach((e,i)=>e.querySelector('button').onclick=()=>wahl(i));pt.forEach((e,i)=>{e.onclick=()=>wahl(i)});
if(calm){m.classList.add('los');fest();an(0);return}
new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();if(frei)return;m.classList.add('los');fahr(alleJ,1100,()=>{if(!frei)an(0)})},{threshold:innerWidth<=860?.4:.5}).observe(m.querySelector('.kv'))});
/* Gruppe: ein Zug kommt an, drei Zugteile biegen ab und öffnen die drei Karten. Hängt weich am Scrollrad. */
const zuege=q('[data-gruppe]').map(s=>{const box=s.querySelector('.wbox'),gks=s.querySelector('.gks'),K=q('.gk',s),L=q('.wl',s),M=q('.mt',s);const Z=q('.zt',s).map(z=>{const w=z.querySelector('.weg'),l=w.getTotalLength(),n=Math.ceil(l/6),T=[];for(let i=0;i<=n;i++){const p=w.getPointAtLength(l*i/n);T.push([p.x,p.y])}return{z,l,T,g:q('.wgn',z),k:z.querySelector('.kg')}});
const pkt=(o,d)=>{const n=o.T.length-1;if(d>=o.l)return[o.T[n][0],o.T[n][1]+d-o.l];const f=Math.max(0,d)/o.l*n,i=Math.min(n-1,Math.floor(f)),t=f-i,a=o.T[i],b=o.T[i+1];return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]};
const leg=(o,g,d)=>{const a=pkt(o,d-42),b=pkt(o,d+42);g.setAttribute('transform',`translate(${((a[0]+b[0])/2).toFixed(1)} ${((a[1]+b[1])/2).toFixed(1)}) rotate(${(Math.atan2(b[1]-a[1],b[0]-a[0])*57.296).toFixed(2)})`)};
let cur=-1,raf=0,vor=0;
const ziel=()=>{const h=innerHeight;if(calm)return 1;if(innerWidth<=860){const r=gks.getBoundingClientRect();return lim((h*.72-r.top)/r.height,0,1)}return lim((h*.88-box.getBoundingClientRect().top)/(h*.74))};
const mal=p=>{if(innerWidth<=860){const H=gks.offsetHeight,kopf=p*(H+230);K.forEach((k,j)=>{const park=k.offsetTop+k.offsetHeight/2+99,y=Math.min(park,kopf-(2-j)*206);M[j].style.transform=`translate3d(0,${(y-198).toFixed(1)}px,0)`;k.style.setProperty('--v',lim((y-k.offsetTop)/(k.offsetHeight*.5)).toFixed(3))});return}
const S=1010+p*1560;Z.forEach((o,j)=>{const kopf=S-(2-j)*262;leg(o,o.g[1],kopf-62);leg(o,o.g[0],kopf-190);const a=pkt(o,kopf-8),b=pkt(o,kopf+30);o.k.setAttribute('transform',`translate(${a[0].toFixed(1)} ${a[1].toFixed(1)}) rotate(${(Math.atan2(b[1]-a[1],b[0]-a[0])*57.296).toFixed(2)})`);o.k.style.opacity=j==2||kopf>850+480*j?1:0;const kurve=o.l-(900+480*j-60);L[j].style.setProperty('--v',lim((kopf-(o.l-kurve))/kurve).toFixed(3));K[j].style.setProperty('--v',lim((kopf-o.l+10)/250).toFixed(3))})};
const lauf=t=>{const d=Math.min(50,t-vor||16);vor=t;const z=ziel();cur+=(z-cur)*(1-Math.exp(-d/130));if(Math.abs(z-cur)<.0008)cur=z;mal(cur);raf=cur==z?0:requestAnimationFrame(lauf)};
addEventListener('resize',()=>mal(Math.max(0,cur)));
return()=>{if(cur<0){cur=ziel();mal(cur);return}const r=s.getBoundingClientRect();if(!raf&&ziel()!=cur){if(r.top>innerHeight*1.5||r.bottom<-innerHeight*.5){cur=ziel();mal(cur)}else{vor=0;raf=requestAnimationFrame(lauf)}}}});
/* Schiene im Ablauf, Weiter-Band, Licht auf dem Gleis */
const ra=q('[data-rail]'),nx=q('[data-nx]'),gl=q('.gl');
const bild=()=>{const h=innerHeight;P.forEach(o=>{const r=o.s.getBoundingClientRect();if(calm||r.bottom<0||r.top>h)return;const p=lim(-r.top/(r.height-h||1),0,.9999)*o.n,k=Math.floor(p);o.set(k);o.B.forEach((e,j)=>e.style.setProperty('--f',j<k?1:j==k?(p-k).toFixed(3):0))});
ra.forEach(o=>{const r=o.getBoundingClientRect(),y=lim((h*.62-r.top)/r.height);o.style.setProperty('--r',calm?1:y.toFixed(4));q('li',o).forEach(l=>{if(l.getBoundingClientRect().top<h*.72)l.classList.add('an')})});
if(!calm)nx.forEach(e=>{const r=e.getBoundingClientRect();if(r.top<h&&r.bottom>0)e.style.setProperty('--u',lim((h-r.top)/(r.height*.95)).toFixed(3))});
gl.forEach(e=>{if(e.maus)return;const r=e.getBoundingClientRect();if(r.top<h&&r.bottom>0)e.style.setProperty('--gx',(6+88*lim((h-r.top)/(h*.8))).toFixed(1)+'%')});
zuege.forEach(z=>z())};
let tk=0;const ruf=()=>{tk||(tk=requestAnimationFrame(()=>{tk=0;bild()}))};addEventListener('scroll',ruf,{passive:true});addEventListener('resize',ruf);addEventListener('load',ruf);bild();
if(!calm&&matchMedia('(hover:hover)').matches)gl.forEach(g=>{const f=g.closest('footer,section');let x=12,t=12,a=0;const lauf=()=>{x+=(t-x)*.06;g.style.setProperty('--gx',x.toFixed(2)+'%');a=Math.abs(t-x)>.05?requestAnimationFrame(lauf):0};f.addEventListener('pointermove',e=>{if(!g.maus){g.maus=1;x=parseFloat(g.style.getPropertyValue('--gx'))||12}t=e.clientX/innerWidth*100;a||(a=requestAnimationFrame(lauf))})});
/* Sichtbarkeit: Grafiken nur bewegen, wenn man sie sieht */
const so=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle(e.target.matches('.ex')?'sicht':'da',e.isIntersecting)),{threshold:.02});q('.ex,.grp').forEach(e=>so.observe(e));
const ko=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('an');ko.unobserve(e.target)}}),{threshold:0,rootMargin:'0px 0px -14% 0px'});q('.gk').forEach(e=>ko.observe(e));
/* Fünf Felder: wie eine Schranke, weich am Scrollrad. Bewegt nur transform und Deckkraft. */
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
/* Gruppe: das Licht fährt nacheinander in jedes Gleis, dort läuft dann der Film. Immer nur einer. */
q('[data-gruppe]').forEach(s=>{const K=q('.gk',s),V=K.map(k=>k.querySelector('video')),L=q('.wl',s),b=s.querySelector('.vb');let stop=calm;
const da=new Map;let i=-1,tm=0,maus=-1;
const spiel=n=>{i=n;V.forEach((v,j)=>{K[j].classList.toggle('dran',j==n);if(v&&j!=n)v.pause()});if(n>=0)V[n]?.play().catch(()=>{})};
/* nie zwei Filme zugleich: der sichtbarste zuerst, stehen mehrere ganz im Bild, wechseln sie sich ab */
const wahl=weiter=>{clearTimeout(tm);if(stop||!da.size)return spiel(-1);if(maus>=0&&da.has(maus))return spiel(maus);const M=Math.max(...da.values()),L=[...da.keys()].filter(j=>V[j]&&da.get(j)>M-.15).sort((a,b)=>a-b);if(!L.length)return spiel(-1);
const n=L.includes(i)?(weiter?L[(L.indexOf(i)+1)%L.length]:i):L[0];if(n!=i||V[n].paused)spiel(n);if(L.length>1)tm=setTimeout(()=>wahl(true),5200)};
const zeig=()=>{if(b){b.classList.toggle('p',stop);b.setAttribute('aria-label',stop?'Filme abspielen':'Filme anhalten')}};
b?.addEventListener('click',()=>{stop=!stop;zeig();wahl()});zeig();
const gi=new IntersectionObserver(es=>{es.forEach(e=>{const j=K.indexOf(e.target);e.isIntersecting&&e.intersectionRatio>=.12?da.set(j,e.intersectionRatio):da.delete(j)});wahl()},{threshold:[.12,.3,.5,.7,.85,1]});K.forEach((k,j)=>{gi.observe(k);if(matchMedia('(hover:hover)').matches){k.addEventListener('pointerenter',()=>{maus=j;wahl()});k.addEventListener('pointerleave',()=>{maus=-1;wahl()})}})});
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
/* Rollen: Mannschaft am Gleis */
q('[data-mann]').forEach(s=>{if(calm)return;const F=q('.mf',s),W=q('.wd',s),C=q('.mc li',s),T=q('.mtb button',s),n=F.length,g=s.querySelector('.mg i'),hp=q('.hp',s),o=rast(s,n,hp);let cur=0,k=-1,raf=0,vor=0,zu=0,sicht=false;
F.forEach(f=>{const i=f.firstElementChild;f.style.setProperty('--ar',(i.getAttribute('width')/i.getAttribute('height')).toFixed(4))});
const stufe=FSUStufe(n,900,0),ziel=()=>{if(o.an())return o.ort();const r=s.getBoundingClientRect();return lim(-r.top/(r.height-innerHeight||1),0,.9999)*n-.5};
const mal=p=>{const m=innerWidth<=860&&innerHeight>innerWidth,G=m?innerWidth*.4:Math.min(innerWidth*.17,300);F.forEach((f,i)=>{const d=i-p,b=Math.abs(d),a=glatt(Math.max(0,1-b)),w=Math.sign(d)*Math.min(1,b)*G*.42;if(b>(m?2.2:4.6)){f.style.visibility='hidden';return}f.style.visibility='';f.style.transform=`translate3d(${(d*G+w).toFixed(1)}px,${(-(1-a)*(m?3.2:4.5)).toFixed(2)}svh,0) scale(${(.66+.34*a).toFixed(4)})`;f.style.opacity=((a*.62+.38*Math.max(0,1-Math.max(0,b-1)*(m?.7:.3)))*(m?1:lim(((.62*innerWidth+d*G+w)/innerWidth-.35)/.12))).toFixed(3);f.style.zIndex=Math.round(10-b*2)});
W.forEach((e,i)=>{const d=i-p,a=lim(1-Math.abs(d)*1.7);e.style.visibility=a?'visible':'hidden';if(a){e.style.opacity=a.toFixed(3);e.style.transform=`translate3d(calc(-50% + ${(d*innerWidth*.5).toFixed(1)}px),0,0) scale(${e._s||1})`}});
g.style.setProperty('--gx',(-((p*G*1.42)%(m?60:88))).toFixed(1));const j=Math.round(p);if(j!=k){k=j;C.forEach((c,i)=>{c.classList.toggle('on',i==j)});T.forEach((c,i)=>{c.classList.toggle('on',i==j);c.setAttribute('aria-pressed',i==j)})}};
const mass=()=>{const m=innerWidth<=860&&innerHeight>innerWidth;W.forEach(e=>{e._s=Math.min(1,innerWidth*(m?.94:.72)/(e.offsetWidth||1)).toFixed(3)});mal(cur)};document.fonts?.ready.then(mass);
const lauf=t=>{const b=stufe.takt(t,ziel());cur=lim(stufe.r,0,n-1);mal(cur);raf=b&&sicht?requestAnimationFrame(lauf):0};
const an=()=>{if(!raf&&sicht)raf=requestAnimationFrame(lauf)};addEventListener('scroll',an,{passive:true});addEventListener('resize',()=>{mass();an()});addEventListener('touchend',an,{passive:true});
T.forEach((b,i)=>b.onclick=()=>{const r=s.getBoundingClientRect();scrollTo({top:scrollY+r.top+(o.an()?o.g()*i:(r.height-innerHeight)*(i+.2)/n),behavior:'smooth'})});
new IntersectionObserver(([e])=>{sicht=e.isIntersecting;an()},{rootMargin:'20% 0px'}).observe(s);new IntersectionObserver((e,b)=>{if(e[0].isIntersecting){b.disconnect();q('img',s).forEach(i=>{i.loading='eager';i.decode?.().catch(()=>{})})}},{rootMargin:'1800px 0px'}).observe(s);mass()});
/* Gleis mit Licht im Ablauf, Haken bei der Praequalifikation */
q('[data-weg]').forEach(s=>{if(calm)return;const L=q('li',s);let r=0;const f=()=>{r=0;const b=s.getBoundingClientRect(),h=innerHeight,m=innerWidth<=860,p=m?lim((h*.72-b.top)/b.height):lim((h*.86-b.top)/(h*.5));s.style.setProperty('--f',p.toFixed(4));L.forEach((l,i)=>l.classList.toggle('an',m?p*b.height>=l.offsetTop:p>=i/L.length+.02))};addEventListener('scroll',()=>{r||(r=requestAnimationFrame(f))},{passive:true});addEventListener('resize',f);f()});
{const a=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('an');a.unobserve(x.target)}}),{rootMargin:'0px 0px -22% 0px'});q('.pzz').forEach(e=>a.observe(e))}
})();
