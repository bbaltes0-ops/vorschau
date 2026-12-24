/* Fotos aus zwei Ebenen: vorn und hinten bewegen sich beim Scrollen verschieden stark */
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const L=[...document.querySelectorAll('[data-tief]')].map(e=>({e,h:e.querySelector('.rh img'),v:e.querySelector('.rv2 img')})).filter(o=>o.h&&o.v);if(!L.length)return;
let an=false;const mal=()=>{an=false;for(const o of L){const r=o.e.getBoundingClientRect();if(r.bottom<-50||r.top>innerHeight+50)continue;const p=Math.max(-1,Math.min(1,(r.top+r.height/2-innerHeight/2)/((innerHeight+r.height)/2)));
o.h.style.transform=`translate3d(${(p*-2.2).toFixed(3)}%,0,0) scale(${(1.08+p*.03).toFixed(4)})`;o.v.style.transform=`translate3d(${(p*1.6).toFixed(3)}%,0,0) scale(${(1.045-p*.035).toFixed(4)})`}};
const los=()=>{if(!an){an=true;requestAnimationFrame(mal)}};addEventListener('scroll',los,{passive:true});addEventListener('resize',los);mal()})();
