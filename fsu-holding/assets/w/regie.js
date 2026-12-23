window.FSU_REGIE=({ding,schrift,kurve,winkel,DI,TX,zug,zugL,schnee,FSU,lim,weich,mix})=>{
  /* Kamerafahrt: Anteil, z, x (neben der Strecke), Hoehe, Blick seitlich (+ = links), Blick hoch */
  const Q=[[0,0,-7.6,1.75,-.1,.045],[.2,-3.5,-7.5,1.75,-.1,.045],[.46,-26,-8.3,1.8,-.12,.03],[.68,-36,-8,1.75,-.1,.03],[.84,-43,-7.6,1.8,-.07,.04],[1,-60,-7.2,2.2,-.05,.05]];
  const kamera=(p,a,hoch)=>{let i=0;while(i<Q.length-2&&p>Q[i+1][0])i++;const A=Q[i],B=Q[i+1],s=(B[0]-A[0])||1,t=lim((p-A[0])/s);
    /* weiche Kurve durch die Punkte */
    const h=(j)=>{const V=Q[Math.max(0,i-1)],N=Q[Math.min(Q.length-1,i+2)],m0=(B[j]-V[j])/((B[0]-V[0])||1)*s,m1=(N[j]-A[j])/((N[0]-A[0])||1)*s,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*A[j]+(t3-2*t2+t)*m0+(-2*t3+3*t2)*B[j]+(t3-t2)*m1};
    return{z:h(1),x:h(2),y:h(3),w:h(4),n:h(5)+(hoch?-.02:0),f:hoch?56:lim(38+(1.78-a)*10,34,46)}};

  /* Start */
  ding('x_bagger',-3.75,-17.5,4,{sb:.95});
  const si=ding('x_sipo',-9.3,-13,1.84);
  
  schrift(['Vier Unternehmen','für Bahn, Bau','und Gebäude.'],{q:0,d:23.5,w:[.044,.17,.44,.36],h:[.06,.13,.86,.3],von:-1,bis:.14});
  /* Rail */
  const wa=ding('x_warn',-6.4,-41.5,1.9);ding('x_gleisb',-3.1,-52,1.85);
  schrift(['Gleisbau-','sicherung'],{q:.68,d:31,w:[.044,.17,.33,.32],h:[.06,.13,.72,.3],von:.34,bis:.78});
  const ZU=[.5,.88];
  const regie=(p,t,{C,hoch})=>{
    for(const e of TX){const o=Math.min(e.von<0?1:lim((p-e.von)/.035),1-lim((p-e.bis)/.035));e.m.material.opacity=weich(lim(o));e.m.visible=o>0}
    if(si){const z=hoch?-20:-13;si.g.position.set(kurve(z)+(hoch?-8.9:-9.3),0,z)}
    if(wa){const z=hoch?-50:-41.5;wa.g.position.set(kurve(z)+(hoch?-5.5:-6.4),0,z)}
    const f=lim((p-ZU[0])/(ZU[1]-ZU[0])),z=mix(-150,35+zugL,f);zug.visible=f>0&&f<1;if(zug.visible)for(const w of zug.userData.w||[]){const c=z-w.ab;w.g.position.set(kurve(c)+2.1,0,c);w.g.rotation.y=winkel(c)}};
  return{kamera,regie,lebt:()=>false,Q}};
