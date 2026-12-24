/* Intro aus dem Logo heraus: Eine geschwungene Linie zeichnet sich, wird zum Bogen im Logo, das Logo gleitet an seinen Platz im Kopf der Seite.
   Alles auf einer Zeichenflaeche mit eigener Uhr: stockt der Rechner, wartet das Bild kurz, statt zu springen. Einmal je Besuch, ueberspringbar. */
(()=>{const D=document,R=D.documentElement;if(!R.classList.contains('intro'))return;
const RAIL=1,L={"bogen": "M37.8 50.8 C22.9 59.8 13.2 73.7 9.3 91.6 C5.3 109.6 7.2 131.2 14.7 155.1 C22.3 179.0 35.4 204.7 53.2 230.6 C71.1 256.6 93.3 282.3 118.5 306.0 C143.7 329.8 171.4 351.2 199.8 368.9 C228.3 386.6 256.9 400.2 283.9 408.9 C311.0 417.7 335.9 421.3 357.1 419.6 C378.3 418.0 395.4 411.0 407.3 399.2 L406.8 398.8 C391.3 404.3 372.5 406.0 351.3 403.7 C330.1 401.4 306.7 395.2 282.3 385.3 C257.9 375.5 232.8 362.1 208.2 345.9 C183.5 329.7 159.8 310.9 137.9 290.2 C116.0 269.6 96.4 247.5 80.0 225.0 C63.5 202.5 50.5 179.9 41.4 158.2 C32.3 136.4 27.4 116.0 26.8 97.7 C26.3 79.5 30.1 63.7 38.1 51.0Z", "wort": "M55 37.5 C80 18 119 15.5 163 29.5 C196 39.5 226 53 246 67 L201.5 67 C146 40 93 29.5 55 37.5Z M91 217 L125.5 134 C141 97 163 80 205 80 L416 80 L398.7 122 L246 122 C228 122 222 127.5 216 142 L208.6 160 L383 160 L366.8 199 L192.4 199 L157.5 283 L152 286 C128 263 108 240 91 217Z M67 270.5 C79 285 92 298.5 106 312 L33 357Z M419.8 136.0 C432.6 105.2 468.2 80.0 499.0 80.0 L712.0 80.0 L694.6 122.0 L539.0 122.0 C528.0 122.0 515.2 131.0 510.7 142.0 L503.2 160.0 L678.8 160.0 L650.9 227.0 C638.1 257.8 602.4 283.0 571.6 283.0 L357.5 283.0 L374.1 243.0 L529.6 243.0 C540.6 243.0 553.4 234.0 558.0 223.0 L567.9 199.0 L393.5 199.0Z M746.2 80.5 L838.2 80.5 L770.6 243.0 L830.6 243.0 C842.7 243.0 856.8 233.1 861.8 221.0 L920.2 80.5 L1014.2 80.5 L953.3 227.0 C940.5 257.8 904.8 283.0 874.0 283.0 L662.0 283.0Z", "name": "M632.8 359.7Q632.8 358.9 633.0 357.2L636.7 326.8Q637.5 319.8 642.3 315.6Q647.1 311.3 654.3 311.3Q660.7 311.3 664.5 314.9Q668.3 318.5 668.3 324.6Q668.3 325.4 668.1 326.9L667.7 330.3Q667.6 330.7 667.3 331.0Q667.0 331.3 666.6 331.3H658.9Q658.5 331.3 658.2 331.0Q657.9 330.7 658.0 330.3L658.5 326.7Q658.5 326.3 658.5 325.5Q658.5 323.0 657.1 321.4Q655.6 319.9 653.1 319.9Q650.5 319.9 648.6 321.8Q646.7 323.7 646.3 326.7L642.5 357.3Q642.4 357.7 642.4 358.5Q642.4 361.0 643.8 362.6Q645.3 364.1 647.7 364.1Q650.5 364.1 652.5 362.2Q654.4 360.3 654.8 357.3L655.7 349.0Q655.9 348.6 655.4 348.6H650.3Q649.9 348.6 649.6 348.3Q649.4 348.0 649.5 347.6L650.2 341.3Q650.3 340.9 650.6 340.6Q650.9 340.3 651.3 340.3H665.5Q665.9 340.3 666.2 340.6Q666.4 340.9 666.3 341.3L664.4 357.2Q663.5 364.2 658.6 368.4Q653.7 372.7 646.7 372.7Q640.3 372.7 636.6 369.2Q632.8 365.7 632.8 359.7ZM699.6 371.1 695.5 346.5Q695.5 346.5 695.5 346.3Q695.4 346.2 695.2 346.2H690.7Q690.3 346.2 690.3 346.6L687.3 371.0Q687.2 371.4 686.9 371.7Q686.6 372.0 686.2 372.0H678.6Q677.6 372.0 677.6 371.0L684.7 313.0Q684.8 312.6 685.2 312.3Q685.5 312.0 685.9 312.0H701.5Q707.5 312.0 711.0 316.0Q714.5 320.0 714.5 326.6Q714.5 327.4 714.3 329.5Q713.6 334.8 711.1 338.7Q708.7 342.5 704.9 344.5Q704.5 344.6 704.5 345.0L709.5 370.8V371.1Q709.5 372.0 708.6 372.0H700.6Q699.7 372.0 699.6 371.1ZM693.5 321.0 691.3 338.1Q691.3 338.5 691.7 338.5H696.8Q700.2 338.5 702.4 335.5Q704.7 332.6 704.7 327.7Q704.7 324.3 703.2 322.5Q701.6 320.6 699.0 320.6H693.9Q693.5 320.6 693.5 321.0ZM724.5 358.4Q724.5 357.4 724.7 355.4L729.9 313.0Q729.9 312.6 730.2 312.3Q730.6 312.0 731.0 312.0H738.6Q739.1 312.0 739.3 312.3Q739.6 312.6 739.5 313.0L734.2 356.4Q734.1 356.9 734.1 357.9Q734.1 360.8 735.5 362.4Q736.9 364.1 739.3 364.1Q742.0 364.1 743.9 362.0Q745.9 359.8 746.3 356.4L751.7 313.0Q751.7 312.6 752.0 312.3Q752.3 312.0 752.8 312.0H760.4Q760.8 312.0 761.1 312.3Q761.3 312.6 761.3 313.0L756.1 355.4Q755.2 363.2 750.2 367.9Q745.3 372.7 738.2 372.7Q731.9 372.7 728.2 368.8Q724.5 365.0 724.5 358.4ZM806.5 326.4Q806.5 328.5 806.3 329.6Q805.5 337.3 800.9 342.0Q796.3 346.7 789.9 346.7H782.8Q782.5 346.7 782.3 347.1L779.4 371.0Q779.3 371.4 779.0 371.7Q778.7 372.0 778.3 372.0H770.7Q769.7 372.0 769.7 371.0L776.9 312.9Q776.9 312.5 777.3 312.2Q777.6 311.9 778.0 311.9H793.6Q799.5 311.9 803.0 315.9Q806.5 319.9 806.5 326.4ZM796.7 329.8Q796.8 329.1 796.8 327.9Q796.8 324.4 795.3 322.5Q793.7 320.5 791.0 320.5H786.0Q785.6 320.5 785.6 320.9L783.4 338.5Q783.3 338.9 783.8 338.9H788.7Q791.8 338.9 794.0 336.5Q796.1 334.0 796.7 329.8ZM851.5 326.4Q851.5 328.5 851.3 329.6Q850.4 337.3 845.8 342.0Q841.3 346.7 834.8 346.7H827.8Q827.5 346.7 827.3 347.1L824.4 371.0Q824.3 371.4 824.0 371.7Q823.7 372.0 823.3 372.0H815.6Q814.7 372.0 814.7 371.0L821.9 312.9Q821.9 312.5 822.2 312.2Q822.6 311.9 823.0 311.9H838.6Q844.5 311.9 848.0 315.9Q851.5 319.9 851.5 326.4ZM841.7 329.8Q841.8 329.1 841.8 327.9Q841.8 324.4 840.2 322.5Q838.7 320.5 835.9 320.5H831.0Q830.5 320.5 830.5 320.9L828.4 338.5Q828.2 338.9 828.7 338.9H833.7Q836.8 338.9 838.9 336.5Q841.1 334.0 841.7 329.8ZM894.0 320.6H876.0Q875.6 320.6 875.6 321.0L873.5 337.2Q873.5 337.6 874.0 337.6H884.6Q885.0 337.6 885.3 337.9Q885.5 338.2 885.5 338.7L884.6 345.3Q884.6 345.7 884.3 346.0Q883.9 346.3 883.5 346.3H872.9Q872.4 346.3 872.4 346.7L870.4 363.0Q870.4 363.4 870.8 363.4H888.7Q889.1 363.4 889.4 363.7Q889.7 364.0 889.6 364.5L888.8 371.0Q888.7 371.4 888.4 371.7Q888.1 372.0 887.7 372.0H860.7Q859.7 372.0 859.7 371.0L866.9 313.0Q866.9 312.6 867.3 312.3Q867.6 312.0 868.1 312.0H895.1Q895.5 312.0 895.7 312.3Q896.0 312.6 895.9 313.0L895.1 319.5Q895.1 320.0 894.8 320.3Q894.5 320.6 894.0 320.6Z", "gleis": []};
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
x.setTransform(Q,0,0,Q,0,0);x.clearRect(0,0,W,H);{const u=cl((t-(fl||1e9)-1.05)/.75),q=si(cl((u-.28)/.4));F.tx=[86,86,88].map(v=>Math.round(mx(255,v,q))).join();x.fillStyle=`rgba(${F.bg},${1-si(u)})`};x.fillRect(0,0,W,H);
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
const lauf=n=>{const d=vor?Math.min(.034,(n-vor)/1000):0;vor=n;t+=d;if(!fl&&t>Z.e)flug();mal();if(fl&&t>fl+1.85){ende();return}raf=requestAnimationFrame(lauf)};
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
