/* Einladung zum Scrollen: kleines Zeichen passend zur Firma. Kommt nach dem Auftakt, geht mit dem ersten Scrollen, ist oben wieder da. */
(()=>{
const D=document,R=D.documentElement,me=D.currentScript,art=me.dataset.art,ort=D.querySelector(me.dataset.ort);if(!ort)return;
const ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches,tipp=matchMedia('(pointer:coarse)').matches||innerWidth<=860;
const Z={
rail:'<svg viewBox="0 0 24 50" width="24" height="50"><path d="M7 0V50M17 0V50" stroke="currentColor" stroke-width="2" opacity=".75"/>'+[4,12.4,20.8,29.2,37.6,46].map((y,i)=>`<rect class="s" style="--i:${i}" x="1" y="${y-1.6}" width="22" height="3.2"/>`).join('')+'</svg>',
gruppe:'<svg viewBox="0 0 24 50" width="24" height="50"><path d="M12 0V46" stroke="currentColor" stroke-width="2" opacity=".28"/><path class="l" d="M12 0V46" stroke="#F89832" stroke-width="3" pathLength="100"/><path d="M5 40l7 8 7-8" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
security:'<svg viewBox="0 0 36 50" width="36" height="50"><path d="M2 49H34" stroke="currentColor" stroke-width="2"/><g class="k"><path d="M18 -40V7M18 7L6 18M18 7L30 18" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="18" cy="6.5" r="2.6" fill="#F89832"/><rect x="4" y="18" width="28" height="14" fill="#fff" stroke="currentColor" stroke-width="2"/><path d="M9 21v8M13 21v8M17 21v8" stroke="currentColor" stroke-width="1.4" opacity=".55"/><rect x="21.5" y="21.5" width="6.5" height="5" fill="#F89832"/></g></svg>'};
const st=D.createElement('style');st.textContent=`
.scw{display:inline-flex;align-items:center;gap:12px;font:600 18px/1 Barlow,Arial,sans-serif;color:inherit;background:none;border:0;padding:6px 4px;cursor:pointer;opacity:0;visibility:hidden;transition:opacity .6s,visibility .6s}.scw.da{opacity:1;visibility:visible}.scw svg{overflow:hidden;flex:none;max-width:none}
.scw.frei{position:absolute;z-index:7;left:50%;bottom:22px;translate:-50% 0}.scw.weiss{color:#fff;text-shadow:0 1px 10px #000a}.scw.neben{position:absolute;right:max(var(--pad),(100vw - 1600px)/2);bottom:62px;background:#fff;padding:14px 22px 10px;pointer-events:none}.scw.neben.da{pointer-events:auto}@media(max-width:860px),(max-aspect-ratio:4/5){.scw.frei{bottom:10px}.scw svg{height:42px;width:auto}.scw.neben{left:calc(var(--pad) + 212px);right:auto;bottom:70px;padding:6px 4px}}
.scw .s{fill:currentColor;opacity:.4;animation:scwS 2.2s linear infinite;animation-delay:calc(var(--i)*.15s)}@keyframes scwS{0%,34%,100%{fill:currentColor;opacity:.4}10%,16%{fill:#F89832;opacity:1}}
.scw .l{stroke-dasharray:34 200;animation:scwL 2.2s cubic-bezier(.5,0,.3,1) infinite}@keyframes scwL{0%{stroke-dashoffset:34}75%,100%{stroke-dashoffset:-100}}
.scw .k{animation:scwK 3.2s cubic-bezier(.45,0,.25,1) infinite}@keyframes scwK{0%{transform:translateY(-13px)}55%,82%{transform:translateY(16px)}100%{transform:translateY(-13px)}}
@media(max-height:640px){.scw svg{height:38px;width:auto}.scw.frei{bottom:10px}.scw.neben{bottom:46px;left:auto;right:var(--pad);padding:8px 14px 6px}}
@media(max-width:860px) and (max-height:700px) and (orientation:portrait){.scw.frei{bottom:3px}.scw.frei svg{height:32px}}
@media(prefers-reduced-motion:reduce){.scw *{animation:none!important}.scw .k{transform:translateY(16px)}}`;D.head.append(st);
const b=D.createElement('button');b.type='button';b.className='scw '+(me.dataset.wie||'frei');b.innerHTML=Z[art].replace('<svg','<svg aria-hidden="true"')+`<span>${tipp?'Wischen':'Scrollen'}</span>`;b.setAttribute('aria-label',(tipp?'Wischen':'Scrollen')+' und weiter entdecken');ort.append(b);
const start=performance.now();let da=0;
const frei=()=>!R.classList.contains('intro')&&!R.classList.contains('auftakt')&&!R.classList.contains('mo');
const pruef=()=>{const an=scrollY<24&&frei()&&performance.now()-start>900;if(an&&!da)da=performance.now();if(!an)da=0;b.classList.toggle('da',an)};
addEventListener('scroll',pruef,{passive:true});setInterval(pruef,400);pruef();
b.onclick=()=>{const z=me.dataset.klick&&D.querySelector(me.dataset.klick);z?z.click():scrollTo({top:innerHeight*(+me.dataset.weit||1),behavior:ruhig?'auto':'smooth'})};
/* Holding: Die Kamera ruckt zweimal ein kleines Stueck vor und zurueck, wenn niemand scrollt */
if(art=='gruppe'&&!ruhig){let n=0,l=0;setInterval(()=>{if(n>1||l||!da||performance.now()-da<(n?7000:3200))return;n++;const t0=performance.now();l=1;const g=t=>{const x=Math.min(1,(t-t0)/2300);if(scrollY>=24||x>=1){window.FSUW=0;l=0;da&&(da=t);return}window.FSUW=.06*Math.sin(Math.PI*x)**2;requestAnimationFrame(g)};requestAnimationFrame(g)},500)}
})();
