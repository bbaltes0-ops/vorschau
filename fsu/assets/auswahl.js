/* Tiefe: Bild, Wort und Vordergrund folgen der Maus verschieden weit */
(()=>{if(!matchMedia('(hover:hover) and (min-width:861px)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const m=document.querySelector('main');let x=0,y=0,a=0,b=0,l=0;
const g=()=>{a+=(x-a)*.07;b+=(y-b)*.07;m.style.setProperty('--x',a.toFixed(3));m.style.setProperty('--y',b.toFixed(3));l=Math.abs(x-a)+Math.abs(y-b)>.002?requestAnimationFrame(g):0};
addEventListener('pointermove',e=>{x=e.clientX/innerWidth*2-1;y=e.clientY/innerHeight*2-1;if(!l)l=requestAnimationFrame(g)},{passive:true})})();
