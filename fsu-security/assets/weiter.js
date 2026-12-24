/* Einladung zum Scrollen: kleines Zeichen passend zur Firma. Kommt nach dem Auftakt, geht mit dem ersten Scrollen, ist oben wieder da. */
(()=>{
const D=document,R=D.documentElement,me=D.currentScript,art=me.dataset.art,ort=D.querySelector(me.dataset.ort);if(!ort)return;
const ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pf=y=>`<path class="p" d="M5 ${y}l12 12 12-12" fill="none" stroke="#F89832" stroke-width="4.5"/>`;
const Z={
rail:'<svg viewBox="0 0 34 84" width="34" height="84"><path d="M9 0V60M25 0V60" stroke="currentColor" stroke-width="3" opacity=".9"/>'+[5,15,25,35,45,55].map((y,i)=>`<rect class="s" style="--i:${i}" x="1" y="${y-2.2}" width="32" height="4.4"/>`).join('')+pf(66)+'</svg>',
gruppe:'<svg viewBox="0 0 34 84" width="34" height="84"><path d="M17 0V74" stroke="currentColor" stroke-width="2.5" opacity=".25"/><path class="l" d="M17 0V74" stroke="#F89832" stroke-width="4.5" pathLength="100"/>'+pf(66)+'</svg>',
security:'<svg viewBox="0 0 44 84" width="44" height="84"><g class="k"><path d="M22 -60V10M22 10L7 24M22 10L37 24" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="22" cy="9" r="3.4" fill="#F89832"/><rect x="4" y="24" width="36" height="18" fill="#fff" stroke="currentColor" stroke-width="2.6"/><path d="M10 28v10M15 28v10M20 28v10" stroke="currentColor" stroke-width="1.8" opacity=".55"/><rect x="26" y="28.5" width="9" height="6.5" fill="#F89832"/></g><g transform="translate(5 0)">'+pf(66)+'</g></svg>'};
const st=D.createElement('style');st.textContent=`
.scw{display:flex;flex-direction:column;align-items:center;gap:14px;font:600 25px/1 Barlow,Arial,sans-serif;color:inherit;background:none;border:0;padding:6px;cursor:pointer;opacity:0;visibility:hidden;transition:opacity .6s,visibility .6s}.scw.da{opacity:1;visibility:visible}.scw svg{overflow:hidden;flex:none;max-width:none;height:118px;width:auto}.scw.neben svg{height:104px}
.scw.frei{position:absolute;z-index:7;left:50%;bottom:20px;translate:-50% 0}.scw.weiss{color:#fff;text-shadow:0 1px 12px #000c}
.scw.neben{position:absolute;right:max(var(--pad),(100vw - 1600px)/2);bottom:62px;flex-direction:row;gap:16px;background:#fff;padding:16px 26px 12px 22px;pointer-events:none}.scw.neben.da{pointer-events:auto}
@media(max-width:860px) and (orientation:portrait),(max-aspect-ratio:4/5){.scw{font-size:20px;gap:9px}.scw svg{height:84px}.w3 .welt .t0{bottom:148px}.scw.frei{bottom:10px}.scw.weiss{left:calc(var(--pad) + 190px);translate:0 0}.scw.neben{left:calc(var(--pad) + 208px);right:auto;bottom:62px;padding:4px;gap:8px}.scw.neben svg{height:66px}}
@media(min-aspect-ratio:4/5) and (max-height:800px) and (min-height:561px),(min-aspect-ratio:4/5) and (max-width:1300px){.scw{font-size:21px;gap:10px}.scw svg,.scw.neben svg{height:88px}}
@media(max-width:860px) and (max-height:700px) and (orientation:portrait){.scw svg{height:70px}.scw.frei{bottom:6px}.w3 .welt .t0{bottom:120px}}
@media(max-height:560px) and (orientation:landscape){.scw{font-size:18px;gap:6px}.scw svg,.scw.neben svg{height:60px}.scw.frei{bottom:6px}.scw.neben{bottom:46px;right:var(--pad);padding:8px 16px 6px}}
.scw .s{fill:currentColor;opacity:.5;animation:scwS 2.2s linear infinite;animation-delay:calc(var(--i)*.14s)}@keyframes scwS{0%,30%,100%{fill:currentColor;opacity:.5}8%,16%{fill:#F89832;opacity:1}}
.scw .p{animation:scwP 2.2s cubic-bezier(.4,0,.3,1) infinite}@keyframes scwP{0%,38%{transform:translateY(-4px)}58%{transform:translateY(5px)}80%,100%{transform:translateY(-4px)}}
.scw .l{stroke-dasharray:34 200;animation:scwL 2.2s cubic-bezier(.5,0,.3,1) infinite}@keyframes scwL{0%{stroke-dashoffset:34}62%,100%{stroke-dashoffset:-100}}
.scw .k{animation:scwK 2.2s cubic-bezier(.45,0,.25,1) infinite}@keyframes scwK{0%,100%{transform:translateY(-14px)}48%,66%{transform:translateY(15px)}}
@media(prefers-reduced-motion:reduce){.scw *{animation:none!important}}`;D.head.append(st);
const b=D.createElement('button');b.type='button';b.className='scw '+(me.dataset.wie||'frei');b.innerHTML=Z[art].replace('<svg','<svg aria-hidden="true"')+'<span>Scrollen</span>';b.setAttribute('aria-label','Nach unten scrollen');ort.append(b);
const start=performance.now();let da=0;
const frei=()=>!R.classList.contains('intro')&&!R.classList.contains('auftakt')&&!R.classList.contains('mo');
/* data-immer: an jeder Station der Fahrt wieder da, wenn kurz niemand scrollt */
const immer='immer'in me.dataset;let ruh=performance.now();
const pruef=()=>{const F=window.FAHRT2,jetzt=performance.now();let an=scrollY<24;
 if(immer&&F&&!an){const n=Math.round(F.r);an=jetzt-ruh>2600&&Math.abs(F.r-n)<.01&&ort.getBoundingClientRect().top>-9;b.classList.toggle('li',!!D.querySelectorAll('.tk')[n]?.classList.contains('r'))}else b.classList.remove('li');
 an=an&&frei()&&jetzt-start>900;if(an&&!da)da=jetzt;if(!an)da=0;b.classList.toggle('da',an)};
addEventListener('scroll',()=>{ruh=performance.now();pruef()},{passive:true});setInterval(pruef,300);pruef();
b.onclick=()=>{const F=window.FAHRT2;if(immer&&F&&!ruhig){const n=Math.round(F.r)+1;if(n<F.wl.length)return F.zu(n);const e=ort.parentNode;return scrollTo({top:e.getBoundingClientRect().bottom+scrollY,behavior:'smooth'})}
 const z=me.dataset.klick&&D.querySelector(me.dataset.klick);z?z.click():scrollTo({top:innerHeight*(+me.dataset.weit||1),behavior:ruhig?'auto':'smooth'})};
/* Holding: Die Kamera ruckt zweimal ein kleines Stueck vor und zurueck, wenn niemand scrollt */
if(art=='gruppe'&&!ruhig){let n=0,l=0;setInterval(()=>{if(n>1||l||!da||performance.now()-da<(n?7000:3200))return;n++;const t0=performance.now();l=1;const g=t=>{const x=Math.min(1,(t-t0)/2300);if(scrollY>=24||x>=1){window.FSUW=0;l=0;da&&(da=t);return}window.FSUW=.06*Math.sin(Math.PI*x)**2;requestAnimationFrame(g)};requestAnimationFrame(g)},500)}
})();
