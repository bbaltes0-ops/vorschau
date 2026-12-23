/* Intro aus dem Logo heraus: Eine geschwungene Linie zeichnet sich, wird zum Bogen im Logo, das Logo gleitet an seinen Platz im Kopf der Seite.
   Alles auf einer Zeichenflaeche mit eigener Uhr: stockt der Rechner, wartet das Bild kurz, statt zu springen. Einmal je Besuch, ueberspringbar. */
(()=>{const D=document,R=D.documentElement;if(!R.classList.contains('intro'))return;
const RAIL=1,L={"bogen": "M37.8 50.8 C22.9 59.8 13.2 73.7 9.3 91.6 C5.3 109.6 7.2 131.2 14.7 155.1 C22.3 179.0 35.4 204.7 53.2 230.6 C71.1 256.6 93.3 282.3 118.5 306.0 C143.7 329.8 171.4 351.2 199.8 368.9 C228.3 386.6 256.9 400.2 283.9 408.9 C311.0 417.7 335.9 421.3 357.1 419.6 C378.3 418.0 395.4 411.0 407.3 399.2 L406.8 398.8 C391.3 404.3 372.5 406.0 351.3 403.7 C330.1 401.4 306.7 395.2 282.3 385.3 C257.9 375.5 232.8 362.1 208.2 345.9 C183.5 329.7 159.8 310.9 137.9 290.2 C116.0 269.6 96.4 247.5 80.0 225.0 C63.5 202.5 50.5 179.9 41.4 158.2 C32.3 136.4 27.4 116.0 26.8 97.7 C26.3 79.5 30.1 63.7 38.1 51.0Z", "wort": "M55 37.5 C80 18 119 15.5 163 29.5 C196 39.5 226 53 246 67 L201.5 67 C146 40 93 29.5 55 37.5Z M91 217 L125.5 134 C141 97 163 80 205 80 L416 80 L398.7 122 L246 122 C228 122 222 127.5 216 142 L208.6 160 L383 160 L366.8 199 L192.4 199 L157.5 283 L152 286 C128 263 108 240 91 217Z M67 270.5 C79 285 92 298.5 106 312 L33 357Z M419.8 136.0 C432.6 105.2 468.2 80.0 499.0 80.0 L712.0 80.0 L694.6 122.0 L539.0 122.0 C528.0 122.0 515.2 131.0 510.7 142.0 L503.2 160.0 L678.8 160.0 L650.9 227.0 C638.1 257.8 602.4 283.0 571.6 283.0 L357.5 283.0 L374.1 243.0 L529.6 243.0 C540.6 243.0 553.4 234.0 558.0 223.0 L567.9 199.0 L393.5 199.0Z M746.2 80.5 L838.2 80.5 L770.6 243.0 L830.6 243.0 C842.7 243.0 856.8 233.1 861.8 221.0 L920.2 80.5 L1014.2 80.5 L953.3 227.0 C940.5 257.8 904.8 283.0 874.0 283.0 L662.0 283.0Z", "name": "M767.3 371.1 763.2 346.5Q763.2 346.5 763.1 346.3Q763.1 346.2 762.9 346.2H758.4Q758.0 346.2 758.0 346.6L755.0 371.0Q754.9 371.4 754.6 371.7Q754.3 372.0 753.9 372.0H746.3Q745.3 372.0 745.3 371.0L752.4 313.0Q752.5 312.6 752.9 312.3Q753.2 312.0 753.6 312.0H769.2Q775.2 312.0 778.7 316.0Q782.2 320.0 782.2 326.6Q782.2 327.4 782.0 329.5Q781.3 334.8 778.8 338.7Q776.3 342.5 772.6 344.5Q772.2 344.6 772.2 345.0L777.2 370.8V371.1Q777.2 372.0 776.3 372.0H768.3Q767.4 372.0 767.3 371.1ZM761.2 321.0 759.0 338.1Q759.0 338.5 759.4 338.5H764.5Q767.9 338.5 770.1 335.5Q772.4 332.6 772.4 327.7Q772.4 324.3 770.9 322.5Q769.3 320.6 766.7 320.6H761.6Q761.2 320.6 761.2 321.0ZM813.3 371.1 812.8 362.1Q812.8 361.6 812.3 361.6H800.2Q799.8 361.6 799.6 362.1L797.0 371.1Q796.7 372.0 795.8 372.0H788.2Q787.1 372.0 787.5 370.9L806.8 312.9Q807.1 312.0 808.0 312.0H816.9Q817.8 312.0 817.8 312.9L823.0 370.9V371.1Q823.0 372.0 822.0 372.0H814.2Q813.3 372.0 813.3 371.1ZM802.6 353.8H811.8Q812.3 353.8 812.3 353.4L810.8 326.3Q810.8 326.1 810.6 326.1Q810.4 326.1 810.3 326.3L802.2 353.4Q802.1 353.8 802.6 353.8ZM835.7 371.0 842.8 313.0Q842.9 312.6 843.2 312.3Q843.6 312.0 844.0 312.0H851.6Q852.1 312.0 852.3 312.3Q852.6 312.6 852.5 313.0L845.4 371.0Q845.3 371.4 845.0 371.7Q844.7 372.0 844.3 372.0H836.6Q835.7 372.0 835.7 371.0ZM861.4 371.0 868.5 313.0Q868.6 312.6 868.9 312.3Q869.3 312.0 869.7 312.0H877.3Q877.7 312.0 878.0 312.3Q878.3 312.6 878.2 313.0L872.0 363.0Q872.0 363.4 872.4 363.4H890.3Q890.8 363.4 891.0 363.7Q891.3 364.0 891.2 364.5L890.4 371.0Q890.3 371.4 890.0 371.7Q889.7 372.0 889.3 372.0H862.3Q861.4 372.0 861.4 371.0Z", "gleis": ["M49.6 0.0 L61.6 0.0 L20.0 100.0 L8.0 100.0Z", "M87.6 0.0 L99.6 0.0 L58.0 100.0 L46.0 100.0Z", "M31.5 5.0 L113.5 5.0 L110.0 13.5 L28.0 13.5Z", "M23.0 25.4 L105.0 25.4 L101.5 33.9 L19.5 33.9Z", "M14.5 45.8 L96.5 45.8 L93.0 54.3 L11.0 54.3Z", "M6.1 66.2 L88.1 66.2 L84.5 74.7 L2.5 74.7Z", "M-2.4 86.6 L79.6 86.6 L76.0 95.1 L-6.0 95.1Z"]};
const o=D.createElement('div');o.className='io';o.innerHTML='<canvas></canvas><button type="button">Überspringen</button>';D.body.prepend(o);
const c=o.firstChild,x=c.getContext('2d'),b=o.lastChild;
const cl=(a,l=0,h=1)=>Math.min(h,Math.max(l,a)),mx=(a,b,t)=>a+(b-a)*t,io=a=>(a=cl(a),a*a*a*(a*(6*a-15)+10)),si=a=>.5-.5*Math.cos(Math.PI*cl(a)),aus=a=>1-Math.pow(1-cl(a),3);
const F=RAIL?{bg:'7,9,12',or:'248,152,50',tx:'255,255,255'}:{bg:'255,255,255',or:'248,152,50',tx:'86,86,88'};
const Z=RAIL?{l:[.1,2.7],z:[1.75,3.75],m:[2,3.55],f:[2.3,3.1],t:[3.1,4.3],n:[3.75,4.45],e:5.05,g:1.25}:{l:[.05,2.2],z:[1.2,3],m:[1.35,2.8],f:[1.75,2.5],t:[2.5,3.55],n:[3.1,3.75],e:4.25,g:1.15};

/* Bogen: Aussen- und Innenkante aus dem Logo, daraus Mittellinie und halbe Breite */
const zahl=L.bogen.match(/-?[\d.]+/g).map(Number),lies=(i,n)=>{const p=[];let a=[zahl[i],zahl[i+1]];i+=2;p.push(a);for(let s=0;s<n;s++,i+=6){const q=zahl.slice(i,i+6);for(let k=1;k<=12;k++){const t=k/12,u=1-t;p.push([u*u*u*a[0]+3*u*u*t*q[0]+3*u*t*t*q[2]+t*t*t*q[4],u*u*u*a[1]+3*u*u*t*q[1]+3*u*t*t*q[3]+t*t*t*q[5]])}a=[q[4],q[5]]}return p};
const A=lies(0,8),B=lies(50,8).reverse();
const M=A.map((p,i)=>[(p[0]+B[i][0])/2,(p[1]+B[i][1])/2,Math.hypot(p[0]-B[i][0],p[1]-B[i][1])/2]);
/* gleiche Abstaende */
const ST=3.667,V=[];{const s=[0];for(let i=1;i<M.length;i++)s.push(s[i-1]+Math.hypot(M[i][0]-M[i-1][0],M[i][1]-M[i-1][1]));const G=s[s.length-1],n=Math.round(G/ST);for(let i=0,j=0;i<=n;i++){const z=G*i/n;while(j<s.length-2&&s[j+1]<z)j++;const t=(z-s[j])/((s[j+1]-s[j])||1);V.push([0,1,2].map(k=>mx(M[j][k],M[j+1][k],t)))}}
/* Zwei Verlaeufe mit gleicher Zaehlung: K = Kurve der Strecke, ohne Knick ueber die Spitzen hinaus weitergefuehrt. E = Bogen im Logo. */
const n=V.length,ca=Math.round(n*.2),cb=Math.round(n*.76),VOR=170,NACH=210,ri=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]);
const weiter=(p,w,k0,k1,z,m)=>{let[a,y]=p;const r=[];for(let i=1;i<=m;i++){w+=k1+(k0-k1)*Math.exp(-i/z);a+=ST*Math.cos(w);y+=ST*Math.sin(w);r.push([a,y])}return r};
/* Kruemmung je Schritt an der Schnittstelle, gemessen ueber das Stueck davor */
const kr=(i,d)=>{const k=ri(V[i+d*3],V[i])-ri(V[i+d*17],V[i+d*14]);return Math.atan2(Math.sin(k),Math.cos(k))/14};
const K=[...weiter(V[ca],ri(V[ca+3],V[ca]),kr(ca,1),0,60,VOR+ca).reverse(),...V.slice(ca,cb+1).map(p=>[p[0],p[1]]),...weiter(V[cb],ri(V[cb-3],V[cb]),kr(cb,-1),0,95,NACH+n-1-cb)];
for(let r=0;r<40;r++)for(let i=1;i<K.length-1;i++)for(const k of[0,1])K[i][k]=(K[i-1][k]+2*K[i][k]+K[i+1][k])/4;
const N=K.length,i0=VOR,i1=VOR+n-1,E=[...weiter(V[0],ri(V[12],V[4]),0,0,1,VOR).reverse().map(p=>[...p,0]),...V,...weiter(V[n-1],ri(V[n-13],V[n-5]),-.012,0,30,NACH).map(p=>[...p,0])];
const P=K.map((p,i)=>[p[0],p[1],E[i][2]]),NX=P.map(()=>[0,0]);let stand=-1;
const form=m=>{if(m==stand)return;stand=m;for(let i=0;i<N;i++){P[i][0]=mx(K[i][0],E[i][0],m);P[i][1]=mx(K[i][1],E[i][1],m)}for(let i=0;i<N;i++){const a=P[Math.max(0,i-2)],e=P[Math.min(N-1,i+2)],l=Math.hypot(e[0]-a[0],e[1]-a[1])||1;NX[i][0]=-(e[1]-a[1])/l;NX[i][1]=(e[0]-a[0])/l}};
const bogen=new Path2D(L.bogen),wort=new Path2D(L.wort),name=new Path2D(L.name),gl=L.gleis.map(d=>new Path2D(d));

let W,H,Q,t=0,vor=0,raf,zu=0,fl=0,S0,S1,T0,T1,T2,S2;
const mass=()=>{W=innerWidth;H=innerHeight;Q=Math.min(devicePixelRatio||1,2);if(W*H*Q*Q>7e6)Q=Math.sqrt(7e6/W/H);c.width=Math.round(W*Q);c.height=Math.round(H*Q);
const ho=W/H<.9;S0=ho?W/(RAIL?395:440):Math.max(H/425,W/900);const m0=ho?[RAIL?178:186,225]:[285,243];T0=[W/2-m0[0]*S0,H/2-m0[1]*S0];S1=Math.min(W*.64,RAIL?560:520)/1022;T1=[W/2-511*S1,H/2-214*S1];
const k=D.querySelector('.hd .lo img')?.getBoundingClientRect();if(k&&k.width){S2=k.width/1022;T2=[k.left,k.top+(k.height-428*S2)/2]}else{S2=S1;T2=T1}};
/* Fahrt um einen festen Punkt: Verschiebung laeuft mit der Groesse mit */
const fahrt=(a,A,b,B,z)=>{const s=Math.exp(mx(Math.log(a),Math.log(b),z)),w=Math.abs(b-a)<1e-6?z:(s-a)/(b-a);return[s,mx(A[0],B[0],w),mx(A[1],B[1],w)]};
const lauf0=(a,e)=>cl((t-a)/(e-a));
const strich=(off,von,bis,farbe,br)=>{x.beginPath();for(let i=von;i<=bis;i++){const d=off(i),X=P[i][0]+NX[i][0]*d,Y=P[i][1]+NX[i][1]*d;i==von?x.moveTo(X,Y):x.lineTo(X,Y)}x.lineWidth=br;x.strokeStyle=farbe;x.stroke()};
const wisch=(g,f,a)=>{const X=mx(-60,1400,g),v=x.createLinearGradient(X-130,0,X+130,108);v.addColorStop(0,`rgba(${f},${a})`);v.addColorStop(.45,`rgba(${f},${a})`);if(RAIL)v.addColorStop(.62,`rgba(255,206,146,${a*.75})`);v.addColorStop(1,`rgba(${RAIL?'248,152,50':f},0)`);return v};

const mal=()=>{const z=io(lauf0(...Z.z)),g=fl?io((t-fl)/Z.g):0;const[s,X,Y]=g>0?fahrt(S1,T1,S2,T2,g):fahrt(S0,T0,S1,T1,z);
x.setTransform(Q,0,0,Q,0,0);x.clearRect(0,0,W,H);x.fillStyle=`rgba(${F.bg},${1-si((t-(fl||1e9)-(RAIL?.55:.75))/1)})`;x.fillRect(0,0,W,H);
x.setTransform(Q*s,0,0,Q*s,Q*X,Q*Y);x.lineCap='butt';x.lineJoin='round';
const m=io(lauf0(...Z.m)),f=si(lauf0(...Z.f)),px=1/s,kopf=mx(sicht0,sicht1,mx(lauf0(...Z.l),si(lauf0(...Z.l)),.55));form(m);
/* ausserhalb des Logos loest sich die Linie auf */
const rest=1-cl(m*1.5),teil=i=>i<i0||i>i1?rest*cl(1-(i<i0?i0-i:i-i1)/110*m*2.2):1;
if(f<1){if(RAIL){
 const G=13,hb=i=>mx(G,P[i][2],m),an=1-cl(m*1.25);
 /* Schwellen im Schein der Lampe, echte Verhaeltnisse */
 if(an>0)for(let i=0;i<N;i+=3){const d=(kopf-i)*ST;if(d<-150)continue;const e=Math.exp(-Math.pow(d/(d<0?62:150),2)),h=(d<0?0:.17*cl(d/60))+.62*e;if(h<.01)continue;const n=NX[i],l=G*1.8*(1-.45*m),p=P[i];x.globalAlpha=an*h*teil(i);x.strokeStyle=`rgb(${mx(120,236,e)|0},${mx(134,205,e)|0},${mx(152,170,e)|0})`;x.lineWidth=4.6;x.beginPath();x.moveTo(p[0]-n[0]*l,p[1]-n[1]*l);x.lineTo(p[0]+n[0]*l,p[1]+n[1]*l);x.stroke()}
 /* Schienen */
 const e=Math.min(N-1,Math.floor(kopf));if(e>1)for(const v of[-1,1]){for(let i=0;i<e;i+=6){const j=Math.min(e,i+6),d=(kopf-j)*ST,q=Math.exp(-d/190),w=teil(i);if(w<=0)continue;x.globalAlpha=cl(3-3*f)*w*mx(.62,1,Math.max(q,m));const y=q*q*(1-m);x.strokeStyle=`rgb(${mx(248,255,y)|0},${mx(152,238,y)|0},${mx(50,212,y)|0})`;x.lineWidth=Math.max(mx(1.9,1.2,m)+y*.9,1.5*px);x.beginPath();for(let k=i;k<=j;k++){const n=NX[k],h=hb(k)*v;k==i?x.moveTo(P[k][0]+n[0]*h,P[k][1]+n[1]*h):x.lineTo(P[k][0]+n[0]*h,P[k][1]+n[1]*h)}x.stroke()}}
 /* Lampe */
 const la=(1-si((t-Z.l[1]+.55)/.6))*cl(t/.3);if(la>0&&kopf<N-1){const i=Math.floor(kopf),u=kopf-i,p=[mx(P[i][0],P[i+1][0],u),mx(P[i][1],P[i+1][1],u)];x.globalCompositeOperation='lighter';for(const[r,a]of[[150,.2],[62,.3],[20,.55]]){const v=x.createRadialGradient(p[0],p[1],0,p[0],p[1],r);v.addColorStop(0,`rgba(255,214,160,${a})`);v.addColorStop(.4,`rgba(248,152,50,${a*.32})`);v.addColorStop(1,'rgba(248,152,50,0)');x.globalAlpha=la;x.fillStyle=v;x.fillRect(p[0]-r,p[1]-r,2*r,2*r)}x.globalCompositeOperation='source-over'}
}else{
 /* vier Linien, vier Unternehmen: sie laufen zusammen */
 [-1,-.34,.34,1].forEach((v,n)=>{const e=Math.min(N-1,Math.floor(kopf-[9,0,15,5][n]*2.4*(1-lauf0(...Z.l))));if(e<2)return;
 const off=i=>{const w=cl((i-sicht0)/(i1-sicht0)),sp=mx(44,11,w);return v*mx(sp,P[i][2]*.96,m)};
 for(let i=0;i<e;i+=6){const j=Math.min(e,i+6),w=teil(i);if(w<=0)continue;const q=Math.max(Math.exp(-(e-j)*ST/120)*(1-lauf0(Z.l[1]-.2,Z.l[1]+.5)),m);x.globalAlpha=cl(3-3*f)*w*mx(.62,1,q);strich(off,i,j,`rgb(${mx(120,248,q)|0},${mx(122,152,q)|0},${mx(128,50,q)|0})`,1.6*px)}})
}}
x.globalAlpha=1;
if(f>0){x.globalAlpha=f;x.fillStyle=`rgb(${F.or})`;if(m>=1)x.fill(bogen);else{x.beginPath();const hh=RAIL?13:11,sp=i=>hh*Math.sin(Math.PI/2*cl(Math.min(i-i0,i1-i)/46));for(let i=i0;i<=i1;i++){const d=mx(sp(i),P[i][2],m);x.lineTo(P[i][0]+NX[i][0]*d,P[i][1]+NX[i][1]*d)}for(let i=i1;i>=i0;i--){const d=mx(sp(i),P[i][2],m);x.lineTo(P[i][0]-NX[i][0]*d,P[i][1]-NX[i][1]*d)}x.closePath();x.fill()}x.globalAlpha=1}
const w=lauf0(...Z.t);if(w>0){x.fillStyle=wisch(si(w),F.tx,1);x.fill(wort)}
const n=lauf0(...Z.n);if(n>0){gl.forEach((p,i)=>{const a=aus((n-i*.09)/.42);if(a<=0)return;x.save();x.globalAlpha=a;x.translate(650.4+(i>1?-9*(1-a):0),310-(i<2?10*(1-a):0));x.scale(.64,.64);x.fillStyle=`rgb(${F.or})`;x.fill(p);x.restore()});
 const a=gl.length?cl((n-.3)/.7):n,X=mx(740,1120,si(a)),v=x.createLinearGradient(X-60,0,X,24);v.addColorStop(0,`rgba(${F.tx},1)`);v.addColorStop(1,`rgba(${F.tx},0)`);x.fillStyle=v;if(a>0)x.fill(name)}};

let sicht0=0,sicht1=N-1;
/* nur so viel Strecke fahren, wie man sieht */
const rand=()=>{const drin=i=>{const X=P[i][0]*S0+T0[0],Y=P[i][1]*S0+T0[1];return X>-60&&X<W+60&&Y>-60&&Y<H+60};let a=0,e=N-1;while(a<i0&&!drin(a))a++;while(e>i1&&!drin(e))e--;sicht0=Math.max(0,a-6);sicht1=Math.min(N-1,e+(RAIL?40:6))};
const neu=()=>{mass();form(0);rand();mal()};
const lauf=n=>{const d=vor?Math.min(.034,(n-vor)/1000):0;vor=n;t+=d;if(!fl&&t>Z.e)flug();mal();if(fl&&t>fl+(RAIL?1.55:1.75)){ende();return}raf=requestAnimationFrame(lauf)};
function flug(){if(fl)return;const h=D.querySelector('.film video');if(h){try{h.currentTime=0}catch(e){}h.play().catch(()=>{})}fl=t;mass();o.classList.add('z');R.classList.add('flug');R.classList.remove('intro')}
function ende(){if(zu)return;zu=1;cancelAnimationFrame(raf);R.classList.remove('intro','flug');o.remove();removeEventListener('resize',neu)}
/* Ueberspringen: ruhig ausblenden */
const weg=()=>{if(zu||o.classList.contains('w'))return;o.classList.add('w');R.classList.remove('intro','flug');D.querySelector('.film video')?.play().catch(()=>{});setTimeout(ende,420)};
b.onclick=weg;addEventListener('keydown',e=>{if(e.key=='Escape')weg()});setTimeout(weg,15000);
let los=0;const start=()=>{if(los)return;los=1;neu();addEventListener('resize',neu);o.classList.add('a');requestAnimationFrame(()=>requestAnimationFrame(lauf))};
x.fillStyle=`rgb(${F.bg})`;
/* erst laden, dann starten (mit Obergrenze) */
const fertig=()=>{const h=D.querySelector('.film video'),v=RAIL?(!h||h.readyState>=2?0:new Promise(r=>h.addEventListener('loadeddata',r,{once:true}))):new Promise(r=>{const p=()=>R.classList.contains('w-an')||R.classList.contains('calm')?r():setTimeout(p,60);p()});Promise.all([v,D.fonts?D.fonts.ready:0]).then(()=>setTimeout(start,150))};
D.readyState=='loading'?addEventListener('DOMContentLoaded',fertig):fertig();setTimeout(start,2000)})();
