'use strict';
const Prism=(()=>{
 const M=typeof LoopModel!=='undefined'?LoopModel:require('./model.js');
 const {sin,cos,abs,max,min,PI,hypot,atan2,floor,sqrt,log,exp}=Math;
 const {A,B,TAU,clamp,real,halfX,halfY}=M;
 const W=1440,H=600,cut=842,viewX=1140,viewY=277,viewR=204;
 const pink=[246,106,170],gold=[255,171,71],cool=[58,224,255],white=[245,249,248],grey=[137,173,204];
 const stops=[[255,123,52],[255,213,86],[126,237,139],[32,227,222],[50,122,253],[151,89,250],[247,76,154],[255,123,52]];
 const spectrum=Array.from({length:2048},(_,i)=>{
   const x=i*7/2048,j=floor(x);
   return stops[j].map((a,k)=>a+(stops[j+1][k]-a)*M.smooth(x-j));
 });
 const color=f=>spectrum[floor((f-floor(f))*2048)];
 const mix=(a,b,t)=>a.map((v,k)=>v+t*(b[k]-v));
 const hue=side=>side<0?gold:cool;
 const plus=(a,b,k=1)=>a.map((v,j)=>v+k*b[j]);
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 function painter(scale){
   const w=Math.round(W*scale),h=Math.round(H*scale),buf=new Uint8ClampedArray(w*h*4);
   new Uint32Array(buf.buffer).fill(0xff140c06);
   let start=0,end=Math.round(cut*scale);
   function area(right){start=right?Math.round(cut*scale):0;end=right?w:Math.round(cut*scale)}
   function add(i,j,c,k){
     const l=4*(i+j*w);
     buf[l]+=c[0]*k;buf[l+1]+=c[1]*k;buf[l+2]+=c[2]*k;
   }
   function glow(p,c,r,v){
     let x=p[0]*scale,y=p[1]*scale;r*=scale;
     const i0=max(start,floor(x-r)),i1=min(end-1,floor(x+r));
     for(let j=max(0,floor(y-r));j<=min(h-1,y+r);j++)for(let i=i0;i<=i1;i++){
       const k=1-((i-x)**2+(j-y)**2)/(r*r);
       if(k>0)add(i,j,c,k*k*k*v);
     }
   }
   function stroke(p,q,c,width=1,k=1){
     const x=p[0]*scale,y=p[1]*scale,dx=(q[0]-p[0])*scale,dy=(q[1]-p[1])*scale;
     const d=dx*dx+dy*dy;
     if(d>225){
       const n=Math.ceil(sqrt(d)/12);
       let a=p;
       for(let i=1;i<=n;i++){
         const b=[p[0]+(q[0]-p[0])*i/n,p[1]+(q[1]-p[1])*i/n];
         stroke(a,b,c,width,k);a=b;
       }
       return;
     }
     const r=.5+.5*width*scale,lo=max(start,floor(min(x,x+dx)-r)),hi=min(end-1,floor(max(x,x+dx)+r));
     for(let j=max(0,floor(min(y,y+dy)-r));j<=min(h-1,floor(max(y,y+dy)+r));j++){
       for(let i=lo;i<=hi;i++){
         const a=i-x,b=j-y,u=d?clamp((a*dx+b*dy)/d):0;
         const t=r-sqrt((a-u*dx)**2+(b-u*dy)**2);
         if(t>0)add(i,j,c,min(1,t)*k);
       }
     }
   }
   function ring(p,r,c,width=1,k=1,dash=0){
     const n=Math.ceil(r*2+25);
     let a=[p[0]+r,p[1]];
     for(let i=1;i<=n;i++){
       const t=TAU*i/n,b=[p[0]+r*cos(t),p[1]+r*sin(t)];
       if(!dash||i%dash<.55*dash)stroke(a,b,c,width,k);
       a=b;
     }
   }
   function pin(p,c,size=5){
     glow(p,c,size*7,.12);glow(p,c,size*3.6,.55);glow(p,c,size*2,1.1);
     glow(p,white,size*1.34,2);
   }
   function arrow(p,q,c,w=1.6,k=.95){
     const dx=q[0]-p[0],dy=q[1]-p[1],L=hypot(dx,dy);
     if(L<1)return;
     const f=min(.47,7/L);
     stroke(p,q,c,w,k);
     for(const sign of [-1,1])stroke(q,[q[0]-f*(dx+.54*dy*sign),q[1]-f*(dy-.54*dx*sign)],c,w,k);
   }
   return {buf,w,h,scale,glow,pin,ring,stroke,arrow,area};
 }
 // p and q span the exact same rectangle shown in the observer panel.
 function camera(s){
   const {azimuth:a,elevation:e}=s;
   const right=[cos(a),sin(a),0],up=[-sin(a)*sin(e),cos(a)*sin(e),cos(e)],eye=[sin(a)*cos(e),-cos(a)*cos(e),sin(e)];
   // Keep the entire plane inside the frame even when we look nearly along it.
   const y0=dot(M.location(0,0,s.q,s.compact),up);
   const ySpan=halfX*abs(dot(plus(M.location(1,0,s.q,s.compact),M.location(0,0,s.q,s.compact),-1),up))
     +halfY*abs(s.compact?up[2]:up[1]);
   const body=s.compact?(M.R+A+.13)*abs(sin(e))+.14:(abs(up[0])+abs(up[2]))*.88;
   const upper=max(body,y0+ySpan),lower=min(-body,y0-ySpan);
   const S=min(s.compact?143:226,565/(upper-lower))*s.zoom;
   const mid=300+(upper+lower)*S*.5;
   const proj=v=>[cut/2+S*dot(right,v),mid-S*dot(up,v),dot(eye,v)];
   const map=(x,y,q=s.q)=>proj(M.location(x,y,q,s.compact));
   const o=map(0,0),p=plus(map(1,0),o,-1),q=plus(map(0,1),o,-1);
   return {map,o,p,q,S,proj,eye,det:p[0]*q[1]-p[1]*q[0]};
 }
 // An analytic phase portrait with a controllable Julia layer. Reuse its
 // exact pixels as a texture on the movable plane, including during playback.
 function portrait(s,m){
   const {scale,buf,w}=m,rad=viewR*scale,cx=Math.round(viewX*scale),cy=Math.round(viewY*scale);
   const dx=Math.round(rad*halfX),dy=Math.round(rad*halfY);
   for(let i=0;i<=dx;i++){
     const x=i/rad,p=real(x,s.t);
     for(let j=-dy;j<=dy;j++){
       const y=-j/rad,q=B*y,r2=p*p+q*q,th=atan2(q,p);
       const c=color(th/TAU+.51);
       const l=log(1e-9+r2),spoke=.5+.5*cos(18*th),contour=.5+.5*cos(8*l);
       const fine=(.5+.5*cos(62*th+l))**12;
       const brightness=clamp(550*r2)*(.22+.24*spoke**7+.27*contour**11+.12*fine+.10*spoke+.10*contour);
       const k=4*(cx+i+(j+cy)*w),k2=k-8*i;
       let band=0,white=0,tint=c;
       if(s.lens>0){
         const [d,n]=M.juliaPoint(1.6*p,1.6*q,1.22/rad,40);
         const edge=1/(1+.53*d),f=.5+.5*cos(3.36*n+th),r=.5+.5*cos(9.7*n-2*th);
         band=s.lens*(.55*edge+.48/(1+.045*d)*(.3+.6*f+.52*r**6));
         white=s.lens*203*edge*edge;
         tint=color(th/TAU+.49+.055*n);
       }
       const a=1-.18*(x/halfX)**4-.15*(y/halfY)**4;
       for(let h=0;h<3;h++){
         const v=buf[k+h]+a*((1-s.lens*.53)*brightness*c[h]+band*tint[h]+white);
         buf[k+h]=buf[k2+h]=v;
       }
     }
   }
   return {cx,cy,rad,dx,dy};
 }
 function plane(m,cam,T){
   const {o,p,q,det,S}=cam,{buf,scale,w}=m;
   // At edge-on angles the texture vanishes and only the frame remains.
   if(abs(det)>.00001*S*S){
     const ax=abs(p[0])*halfX+abs(q[0])*halfY,ay=abs(p[1])*halfX+abs(q[1])*halfY;
     const k=.64*clamp(abs(det)/S**2*8);
     for(let j=max(0,floor((o[1]-ay)*scale));j<min(m.h,(o[1]+ay)*scale);j++){
       const v=j/scale-o[1];
       for(let i=max(0,floor((o[0]-ax)*scale));i<min(cut*scale,(o[0]+ax)*scale);i++){
         const u=i/scale-o[0],x=(q[1]*u-q[0]*v)/det,y=(p[0]*v-p[1]*u)/det;
         if(abs(x)>halfX||abs(y)>halfY)continue;
         const ix=T.cx+Math.round(x*T.rad),iy=T.cy-Math.round(y*T.rad);
         const l=4*(j*w+i),idx=4*(iy*w+ix);
         for(let h=0;h<3;h++)buf[l+h]=buf[l+h]*(1-k*.68)+k*(buf[idx+h]+h*5);
       }
     }
   }
   for(const side of [-1,1]){
     m.stroke(cam.map(side*halfX,-halfY),cam.map(side*halfX,halfY),grey,1.2,.63);
     m.stroke(cam.map(-halfX,side*halfY),cam.map(halfX,side*halfY),grey,1.2,.63);
   }
   for(let j=-6;j<=6;j++){
     m.stroke(cam.map(j*.2,-halfY),cam.map(j*.2,halfY),grey,.8,.145);
     if(abs(j)<=4)m.stroke(cam.map(-halfX,j*.2),cam.map(halfX,j*.2),grey,.8,.145);
   }
 }
 function guides(m,s,c){
   if(!s.guides)return;
   if(!s.compact){
     for(let j=-4;j<=4;j++){
       const z=j/4;
       m.stroke(c.map(-1.22,.68,z),c.map(1.22,.68,z),grey,1,.13);
       for(const side of [-1,1])m.stroke(c.map(side*1.22,-.68,z),c.map(side*1.22,.68,z),grey,1,.13);
     }
     for(const side of [-1,1])for(const y of [-.68,.68])m.stroke(c.map(side*1.22,y,-1),c.map(side*1.22,y,1),grey,1,.26);
     m.arrow(c.map(-1.23,-.68,-1.03),c.map(-1.23,-.68,1.13),grey,1.6,.76);
   }else{
     // A sparse reference torus marks the periodic coordinate.
     for(let j=0;j<9;j++){
       const a=j*TAU/9;
       let prev;
       for(let k=0;k<=200;k++){
         const p=c.map(.91*cos(a),.59*sin(a),TAU*k/200);
         if(prev)m.stroke(prev,p,grey,.9,.115+.025*p[2]);
         prev=p;
       }
     }
     for(let j=0;j<36;j++){
       let prev;
       for(let k=0;k<=64;k++){
         const p=c.map(.91*cos(k*TAU/64),.59*sin(k*TAU/64),TAU*j/36);
         if(prev)m.stroke(prev,p,j===18?gold:grey,1,j===18?.4:.107);
         prev=p;
       }
     }
   }
 }

// A luminous sheath makes the one-dimensional locus readable. Its colored
// strands are drawing aids. Only the white centerline is the zero set.
function drawLoop(m,s,c,loop){
   const N=480,points=Array.from({length:N},(_,i)=>M.point(s,loop,TAU*i/N));
   const base=points.map(v=>c.proj(v.P));
   const frames=points.map((v,i)=>{
     const dir=plus(points[(i+1)%N].P,points[(i+N-1)%N].P,-1);
     const mag=hypot(...dir)||1;
     const normal=s.compact?[-dir[1]/mag,dir[0]/mag,0]:[dir[2]/mag,0,-dir[0]/mag];
     const vertical=s.compact?[0,0,1]:[0,1,0];
     const p=c.proj(plus(v.P,normal)),q=c.proj(plus(v.P,vertical));
     return [plus(p,base[i],-1),plus(q,base[i],-1)];
   });
   for(let i=0;i<N;i+=2){
     const p=base[i],q=base[(i+2)%N],l=hypot(q[0]-p[0],q[1]-p[1]);
     m.glow(p,hue(points[i].x),c.S*.32,min(.047,l*.005));
   }
   if(s.threads)for(let k=0;k<52;k++){
     let prev;
     const f=k/52,shift=TAU*f,rad=.091+.045*sin(shift*3)+.021*cos(shift*7);
     for(let j=0;j<=N;j++){
       const i=j%N,t=s.compact?points[i].q:TAU*j/N,b=base[i],a=shift+t*2+.4*sin(5*t+shift);
       const [h,v]=frames[i],r=rad*(1+.15*sin(t*6+shift*2));
       const dn=cos(a)*r,dv=sin(a)*r;
       const p=[b[0]+h[0]*dn+v[0]*dv,b[1]+h[1]*dn+v[1]*dv,b[2]+h[2]*dn+v[2]*dv];
       if(prev){
         const shade=clamp(.74+p[2]*.16,.32,1);
         const color0=color((points[i].x/A)*.24+.78+.116*sin(shift+3*t)+.065*cos(7*t+shift));
         const o=(k%9===0?.43:.118)*shade;
         m.stroke(prev,p,color0,k%9===0?1.32:.95,o);
       }
       prev=p;
     }
   }
   for(let i=0;i<N;i++){
     const p=base[i],q=base[(i+1)%N],lit=clamp(.81+.18*p[2],.42,1.05);
     const c0=mix(gold,cool,M.smooth(.5+points[i].x*1.7));
     m.stroke(p,q,c0,12,lit*.064);
     m.stroke(p,q,c0,5,lit*.26);
     m.stroke(p,q,white,1.95,lit*.74);
   }
   // Traveling marks indicate the chosen orientation of each curve.
   if(s.ch===2)return;
   const count=s.topology==='two'?4:3;
   for(let j=0;j<count;j++){
     const index=(j/count+s.spin)*N,i=floor(index)%N,frac=index-floor(index);
     const p=base[i],q=base[(i+1)%N];
     const head=[p[0]*(1-frac)+q[0]*frac,p[1]*(1-frac)+q[1]*frac];
     const col=hue(points[i].x);
     for(let z=0;z<=27;z++)m.glow(base[(N+i-z)%N],col,7,.24*(1-z/28));
     m.pin(head,col,4);
   }
 }
 function marks(m,s,c){
   if(s.a===null)return;
   for(const k of s.a===0?[0]:[-1,1]){
     const p=c.map(k*s.a,0),col=k===0?white:hue(k);
     if(k!==0){
       const d=s.compact?[-cos(s.q),-sin(s.q),0]:[0,0,1];
       const v=plus(c.proj(d),c.proj([0,0,0]),-1);
       const y=clamp(hypot(v[0],v[1])/c.S);
       if(y>.21)m.arrow(plus(p,v,-.135*k),plus(p,v,.165*k),col,2.5,.87);
     }
     for(let j=0;j<360;j+=5){
       const angle=j*PI/180;
       for(let d of [0,1,2,3,4,5,6,7]){
         const ix=Math.round((p[0]+d*cos(angle))*m.scale),iy=Math.round((p[1]+d*sin(angle))*m.scale);
         if(ix>=0&&ix<cut*m.scale&&iy>=0&&iy<m.h)m.buf.set([5,10,20],4*(ix+iy*m.w));
       }
     }
     m.ring(p,14,col,1.6,.9);m.ring(p,20,col,1,.48,7);m.pin(p,col,3.6);
   }
 }
 function readout(m,s){
   m.area(true);
   const xy=(x,y)=>[viewX+x*viewR,viewY-y*viewR];
   for(const k of [-1,1]){
     m.stroke(xy(-halfX,k*halfY),xy(halfX,k*halfY),grey,1,.39);
     m.stroke(xy(k*halfX,-halfY),xy(k*halfX,halfY),grey,1,.39);
   }
   if(s.a===null)return;
   if(!s.a){m.ring(xy(0,0),10,white,2,.9);m.pin(xy(0,0),white,3.4);return}
   for(const side of [-1,1]){
     const x=s.a*side,p=xy(x,0),col=hue(side);
     const r=min(.234,s.a*.55);
     m.ring(p,6,white,1.6,.99);m.pin(p,col,2.6);
     if(r<.055)continue;
     m.ring(p,r*viewR,white,1.15,.72,8);
     if(s.arrows){
       for(let j=0;j<12;j++){
         const a=TAU*j/12,u=x+r*cos(a),v=r*sin(a);
         const f=M.vector(u,v,s.t,s.alpha);
         if(!f)continue;
         const len=min(r*.28,.048)/hypot(...f);
         m.arrow(xy(u-len*f[0],v-len*f[1]),xy(u+len*f[0],v+len*f[1]),white,1.65,1);
       }
     }else{
       const phase=s.ch===2?.4:s.probe;
       const x0=xy(x+r*cos(phase),r*sin(phase));
       m.pin(x0,white,4);
       for(let j=0;j<20;j++){
         const a=phase-.023*j;
         m.glow(xy(x+r*cos(a),r*sin(a)),col,4,.56*(1-j/20));
       }
     }
   }
 }
 function render(s,scale=1){
   const m=painter(scale),cam=camera(s);
   const T=portrait(s,m);
   guides(m,s,cam);
   plane(m,cam,T);
   drawLoop(m,s,cam,0);
   if(s.topology==='two')drawLoop(m,s,cam,1);
   if(s.ch===2){
     const join=cam.map(0,0,PI);
     m.ring(join,28,gold,1.4,.77,9);
     if(s.topology==='pinch')m.pin(join,gold,8);
   }
   marks(m,s,cam);
   readout(m,s);
   return m;
 }
 return {W,H,cut,viewX,viewY,viewR,camera,render};
})();
if(typeof module!=='undefined')module.exports=Prism;
