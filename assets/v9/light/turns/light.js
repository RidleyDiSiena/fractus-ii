/* The same numerical frames feed the canvas, the stills and the film.
   World units, radians, +y up. The image plane is 1080 x 610 design units. */
'use strict';
const Light=(()=>{
const {PI,abs,sqrt,cos,sin,atan2,log,exp,pow,hypot,cosh,sinh,acosh,min,max,floor}=Math;
const TAU=2*PI,A=.75,R=.31,H=1/cosh(A),B=.58, W=1080,D=610;
const clamp=(x,lo=0,hi=1)=>min(hi,max(lo,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
const sech=x=>1/cosh(x);
// solo = +1 for the right-going pulse, −1 for the left-going pulse.
const real=(x,t,solo=0)=>solo?H-sech(x-solo*t):2*H-sech(x-t)-sech(x+t);
const imaginary=(y,solo=0)=>solo?solo+.5*B*y:B*y;
const field=(x,y,t,solo=0)=>[real(x,t,solo),imaginary(y,solo)];
function root(t){
 if(abs(t)>A)return null;
 if(abs(t)===A)return 0;
 const c=cosh(t);
 return acosh(max(1,(c+sqrt(c*c-4*H*H*(c*c-1)))/(2*H)));
}
const cross=(()=>{let l=0,h=A;for(let i=0;i<55;i++){
 const t=(l+h)*.5;if(real(A-R,t)<0)l=t;else h=t;
}return (l+h)*.5})();
function winding(s,t){const m=real(A-R,t);return abs(m)<1e-10?null:m<0?s:0}
function sample(s,angle,t,solo=0){
 const x=s*A+R*cos(angle), y=R*sin(angle),p=real(x,t,solo),q=imaginary(y,solo);
 return {x,y,p,q,r:hypot(p,q),phase:atan2(q,p)}
}
const stops=[
 [[0,-2.1],[.30,-A],[.405,-cross],[.6,0],[.775,cross],[.835,A],[1,1.75]],
 [[0,-.93],[.18,-A],[.32,-cross],[.65,0],[1,0]]
];
function interpolate(points,u){
 for(let j=1;j<points.length;j++){
   const [a,v]=points[j-1],[b,w]=points[j];
   if(u<=b)return u===b?w:v+(w-v)*smooth((u-a)/(b-a));
 }
 return points.at(-1)[1];
}
const names=['Interference','A curled direction','The quarter-turn','The Julia lens'];
const ids=['interference','curl','flux','julia'];
const marks=[
 [[0,'Approach'],[.30,'First zero'],[.405,'On rims'],[.60,'Two turns'],[.835,'Reunion'],[1,'Passed']],
 [[0,'Before'],[.32,'Pinch'],[.65,'Wrapped'],[1,'One lap']],
 [[0,'Circulate'],[.49,'45°'],[.82,'Radial']],
 [[0,'Both zeros'],[.32,'Near'],[.62,'Deeper'],[1,'Deepest']]
];
const durations=[18,14,11,12];
// A few held instants let the viewer see a zero on a sampling rim.
// The progress slider is in presentation time, with named stops at hold centers.
const holds=[
 [[.30,.060],[.405,.060],[.60,.045],[.775,.025],[.835,.05]],
 [[.32,.085]], [], [], [[.5,.10]], []
];
function clock(mode,elapsed,inverse=false){
 const freezes=holds[mode],span=1-freezes.reduce((s,p)=>s+p[1],0);
 let extra=0;
 for(const [u,duration] of freezes){
   const at=span*u+extra;
   if(inverse){
     if(elapsed===u)return at+duration/2;
     if(elapsed<u)break;
   }else{
     if(elapsed<at)break;
     if(elapsed<=at+duration)return u;
   }
   extra+=duration;
 }
 return clamp(inverse?span*elapsed+extra:(elapsed-extra)/span);
}
function state(mode,u,o={}){
 const t=mode<2?interpolate(stops[mode],u):0;
 const angle=(o.probe??(mode===1?(u-.65)/.35:3*u+.11))*TAU;
 const alpha=(o.turn??smooth((u-.16)/.66))*PI/2;
 const zoom=2**(12*smooth((u-.045)/.925));
 return {mode,u,t,angle,alpha,zoom,a:o.solo?null:root(t),n:o.solo?0:winding(1,t),o};
}
const amber=[255,165,80],ice=[83,225,255],cream=[255,247,214],violet=[175,137,255],soft=[136,175,204];
const hue=s=>s<0?amber:ice;
const hex=c=>'#'+c.map(v=>clamp(Math.round(v),0,255).toString(16).padStart(2,'0')).join('');
// Small additive rasterizer with antialiased strokes, in design coordinates.
function surface(scale){
 const w=Math.round(W*scale),h=Math.round(D*scale),buf=new Uint8ClampedArray(w*h*4),labels=[];
 const size=w*h;
 new Uint32Array(buf.buffer).fill(0xff130b05);
 function add(x,y,c,k){
   if(x<0||x>=w||y<0||y>=h)return;
   const i=(y*w+x)*4;
   buf[i]+=k*c[0];buf[i+1]+=k*c[1];buf[i+2]+=k*c[2];
 }
 function stroke(x,y,X,Y,c,width=1,opacity=1){
   if(opacity<=0)return;
   x*=scale;y*=scale;X*=scale;Y*=scale;
   const r=.5*width*scale+.5,dx=X-x,dy=Y-y,d=dx*dx+dy*dy;
   const x0=max(0,floor(min(x,X)-r)),x1=min(w-1,floor(max(x,X)+r));
   const y0=max(0,floor(min(y,Y)-r)),y1=min(h-1,floor(max(y,Y)+r));
   for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){
     const u=i-x,v=j-y,a=d?clamp((u*dx+v*dy)/d):0;
     const f=r-sqrt((u-dx*a)**2+(v-dy*a)**2);
     if(f>0)add(i,j,c,opacity*min(1,f));
   }
 }
 function glow(x,y,c,r,o=1){
   x*=scale;y*=scale;r*=scale;
   const x0=max(0,floor(x-r)),x1=min(w-1,floor(x+r));
   for(let j=max(0,floor(y-r));j<=min(h-1,y+r);j++)for(let i=x0;i<=x1;i++){
     const q=((i-x)**2+(j-y)**2)/(r*r);
     if(q<1)add(i,j,c,o*(1-q)**3);
   }
 }
 function bead(x,y,c,size=4){
   glow(x,y,c,size*6,.10);glow(x,y,c,size*3,.42);
   glow(x,y,c,size*1.65,1.3);glow(x,y,cream,size*1.16,2.3);
 }
 function ring(x,y,r,c,w=1,o=1,dash=0){
   const n=max(80,Math.round(1.8*r));
   for(let i=0;i<n;i++){
     if(dash&&i%dash<dash*.45)continue;
     const a=TAU*i/n,b=TAU*(i+1)/n;
     stroke(x+r*cos(a),y+r*sin(a),x+r*cos(b),y+r*sin(b),c,w,o);
   }
 }
 function label(x,y,s,sz=18,c=soft,b=false,anchor='center'){
   labels.push([x,y,s,sz,hex(c),b,anchor])
 }
 return {scale,w,h,buf,add,stroke,glow,bead,ring,label,labels};
}
// Repeated logarithmic contours are a ruler for |ψ|. Hue encodes phase.
const palette=[[255,181,81],[255,106,106],[176,83,214],[67,131,238],[71,226,255],[64,243,191],[230,222,104],[255,181,81]];
const lut=Array.from({length:2049},(_,i)=>{
 const h=clamp(i/2048,0,.999999)*7,j=floor(h);
 return palette[j].map((v,k)=>v+(palette[j+1][k]-v)*smooth(h-j));
});
function phaseMap(m,s){
 const {buf,w,h,scale,stroke,label,ring,bead,glow}=m,{t,u,a,angle,o}=s;
 const X=540,Y=355,K=230;
 const horiz=Array.from({length:w},(_,i)=>real((i/scale-X)/K,t,o.solo));
 for(let j=floor(109*scale);j<h;j++){
   const y=(Y-j/scale)/K,q=imaginary(y,o.solo),q2=q*q;
   const edge=smooth((j/scale-109)/72)*smooth((D-j/scale)/55);
   for(let i=0;i<w;i++){
     const x=(i/scale-X)/K,p=horiz[i],r2=p*p+q2+1e-10;
     const th=atan2(q,p),L=log(r2),c=lut[floor(1024+th*1024/PI)];
     const rho=clamp(r2*4000),rays=.5+.5*cos(24*th);
     const light=.5+.5*cos(9*L);
     const f=edge*rho*max(0,1-.128*x*x-.18*y*y);
     const fine=(.5+.5*cos(72*th+L))**14;
     const b=f*(.19+.13*rays+.31*rays**9+.21*light**14+.18*fine+.11*light);
     const k=4*(i+w*j);
     buf[k]+=c[0]*b;buf[k+1]+=c[1]*b;buf[k+2]+=c[2]*b;
   }
 }
 // Plot the real part of each pulse and the sum. Zero is the horizontal line.
 const base=85;
 for(let x=36;x<1045;x+=11)stroke(x,base,x+5,base,soft,1,.5);
 for(let v=-2;v<=2;v++){
   stroke(X+K*v,base-4,X+K*v,base+4,soft,1,.7);
 }
 function trace(f,c,op){
   let last;
   for(let i=36;i<=1044;i+=2){
     const b=base-48*f((i-X)/K);
     if(last!==undefined){
       stroke(i-2,last,i,b,c,6,op*.04);stroke(i-2,last,i,b,c,1.8,op*.79)
     }
     last=b;
   }
 }
 if(o.pulses!==false){
   if(o.solo!==-1)trace(x=>H-sech(x-t),ice,1);if(o.solo!==1)trace(x=>H-sech(x+t),amber,.94);
   for(let sign of [-1,1]){
     if(o.solo&&sign!==o.solo)continue;
     const cx=X+sign*t*K;
     bead(cx,base-48*(H-1),hue(sign),3);
     // A family of displaced copies shows the traveling pulse profile.
     for(let l=0;l<20;l++){
       const f=l/20,gy=130+f*53;
       const height=(34+12*sin(PI*f));
       let last;
       for(let i=38;i<=1044;i+=4){
         const dx=(i-cx)/K,g=sech(dx),b=gy+height*g;
         if(last!==undefined)stroke(i-4,last,i,b,hue(sign),.9,(1-f)*.22*g*g*max(0,1-abs(i-X)/530));
         last=b;
       }
     }
   }
 }
 if(!o.solo)trace(x=>real(x,t),cream,1);
 label(22,base,'0',16,soft);
 if(a!==null){
   for(const x of a===0?[0]:[-a,a]){
     const ix=X+K*x;
     for(let j=base+9;j<Y-13;j+=9)stroke(ix,j,ix,j+4,cream,1,.45);
     bead(ix,base,cream,3.6);ring(ix,Y,7,cream,1.4,.96);
     glow(ix,Y,cream,17,.09);
   }
 }
 if(o.guides!==false)for(const side of [-1,1]){
   const cx=X+K*A*side,c=hue(side);
   ring(cx,Y,R*K,c,1.15,.78,9);
   const q=sample(side,angle,t,o.solo);
   for(let j=1;j<25;j++){
     const p=sample(side,angle-j*.018,t,o.solo);
     glow(X+p.x*K,Y-p.y*K,c,3.35,.32*(1-j/25));
   }
   bead(X+K*q.x,Y-K*q.y,c,5);
   label(cx,Y+R*K+31,side<0?'A':'B',19,c,true);
 }
}

// Orthographic view of a circle with a second, smaller circle attached
// at each point. Its angular coordinate records phase, radius records magnitude.
function curled(m,s){
 const {stroke,bead,glow,label}=m,{u,t,angle,o}=s;
 const tilt=(o.tilt??(34+17*sin(PI*u)))*PI/180,bearing=(o.yaw??(-24+48*u))*PI/180;
 const st=sin(tilt),ct=cos(tilt),rb=165;
 for(let i=0;i<=30;i++){
   const y=395+i*6;
   stroke(20,y,1060,y,soft,1,.036*sin(PI*i/30));
 }
 for(const side of [-1,1]){
   const cx=540+side*261,cy=287,c=hue(side),paths=[];
   function project(a,r,z){
     const b=a+bearing;
     return [cx+r*cos(b),cy-st*r*sin(b)-ct*z,ct*r*sin(b)-st*z];
   }
   function fibre(a,b,guide=false){
     const {p,q,r}=sample(side,a,t);
     const k=108/(.215+r);
     const dr=guide?0:k*(p*cos(b)-q*sin(b)),z=guide?0:k*(p*sin(b)+q*cos(b));
     return project(a,rb+dr,z);
   }
   function path(fn,n,col,w,k,closed=true){
     let prev=fn(0);
     for(let i=1;i<=n;i++){
       const v=fn(i/n),d=(v[2]+prev[2])*.5;
       if(closed||i%6<4)paths.push([d,prev,v,col,w,k]);
       prev=v;
     }
   }
   glow(cx,cy,c,251,.047);
   // A faint projection and a moving plumb line locate the sample below the tube.
   path(f=>project(TAU*f,rb,-136),220,c,1,.4,false);
   path(f=>fibre(TAU*f,0,true),220,c,1.4,.65,false);
   if(o.mesh!==false){
     for(let j=0;j<56;j++){
       const a=TAU*j/56;
       path(f=>fibre(a,TAU*f),62,c,j%7===0?1.2:.86,j%7===0?.36:.135);
     }
     for(let j=0;j<40;j++){
       const b=TAU*j/40;
       path(f=>fibre(TAU*f,b),201,j%10===0?cream:c,j%10===0?1.28:.9,j%10===0?.48:.22);
     }
   }
   const P=project(angle,rb,-136),M=project(angle,rb,0),Q=fibre(angle,0);
   stroke(P[0],P[1],M[0],M[1],soft,1,.5);
   bead(...P.slice(0,2),c,3);
   for(const [width,k] of [[15,.044],[6,.19],[2.8,.98]])path(f=>fibre(TAU*f,0),300,width<4?cream:c,width,k);
   path(f=>fibre(angle,TAU*f),95,c,2.1,1);
   paths.sort((a,b)=>b[0]-a[0]);
   for(const [depth,p,q,col,width,k] of paths){
     const strength=k*clamp(.81-depth/560,.34,1.13);
     stroke(p[0],p[1],q[0],q[1],col,width,strength);
   }
   for(let i=0;i<50;i++){
     const p=fibre(angle-.012*i,0);
     glow(p[0],p[1],cream,4,.30*(1-i/50));
   }
   stroke(M[0],M[1],Q[0],Q[1],cream,2,1);
   bead(M[0],M[1],c,3);bead(Q[0],Q[1],cream,6);
   if(s.n===null){
     const pin=project(side<0?0:PI,rb,0);
     m.ring(pin[0],pin[1],13,cream,1.8,.9);
   }
   label(cx,563,(side<0?'A    /    ':'B    /    ')+(s.n===null?'pinched':s.n?(side<0?'one negative wrap':'one positive wrap'):'no net wrap'),20,c,true)
 }
}
// Ideal point vortices. Rotate grad(arg((z-a)/(z+a))) clockwise
// through alpha. Return direction or full field as requested.
function vector(x,y,alpha,unit=false){
 const d=(x-A)**2+y*y,e=(x+A)**2+y*y;
 const p=x*x-y*y-A*A,q=2*x*y,k=unit?1/sqrt(d*e):2*A/(d*e);
 const c=cos(alpha),s=sin(alpha);
 return [k*(p*s-q*c),k*(q*s+p*c)];
}
const seeds=(()=>{
 let n=973;const rand=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
 return Array.from({length:2550},()=>[4.9*(rand()-.5),2.94*(rand()-.5),rand(),rand()])
})();
function flow(m,s){
 const {stroke,ring,bead,glow,label}=m,{alpha,u,o}=s;
 const X=540,Y=305,K=232;
 const c=cos(alpha),d=sin(alpha);
 // Static seed positions, moving luminous pulses on instantaneous streamlines.
 // Every midpoint step has fixed arclength. They are not particle trajectories.
 const segments=44;
 for(const [x0,y0,phase,weight] of seeds){
   let x=x0,y=y0;
   const start=hypot(x,y),intensity=clamp(1.28-.46*start,.08,1);

   for(let n=0;n<segments;n++){
     const e=min((x-A)**2+y*y,(x+A)**2+y*y);
     if(e<.001||abs(x)>2.33||abs(y)>1.315)break;
     const direction=weight>.5?1:-1;
     const h=direction*min(.022,sqrt(e)*.095);
     const p=x*x-y*y-A*A,q=2*x*y,k=h*.5/sqrt(p*p+q*q);
     const x1=x+k*(p*d-q*c),y1=y+k*(q*d+p*c);
     const a=x1*x1-y1*y1-A*A,b=2*x1*y1,f=h/sqrt(a*a+b*b);
     const xn=x+f*(a*d-b*c),yn=y+f*(b*d+a*c);
     const frac=n/segments,light=direction*frac-phase-u*4.2;
     const v=light-floor(light);
     const pulse=exp(-14*v);
     const fade=sin(PI*frac)*intensity*(.27+.73*((weight*2)%1));
     const col=x<-.33?amber:x>.33?ice:cream;
     const ix=X+x*K,iy=Y-y*K;
     stroke(ix,iy,X+xn*K,Y-yn*K,col,((weight*2)%1)*1.15+.43,fade*(.142+.92*pulse));
     if(pulse>.70)glow(ix,iy,col,5,.24*fade);
     x=xn;y=yn;
   }
 }
 for(const side of [-1,1]){
   const cx=X+side*A*K,C=hue(side);
   glow(cx,Y,C,167,.105);glow(cx,Y,C,43,.23);
   ring(cx,Y,8,C,2,1);bead(cx,Y,C,4);
   if(o.guides!==false){
     ring(cx,Y,R*K,cream,1,.56,11);
     for(let i=0;i<8;i++){
       const b=TAU*i/8,x=A*side+R*cos(b),y=R*sin(b),p=vector(x,y,alpha,true);
       const dx=p[0]*21,dy=-p[1]*21,xx=X+K*x+.5*dx,yy=Y-K*y+.5*dy;
       stroke(xx-dx,yy-dy,xx,yy,cream,1.7,1);
       for(let j of [-1,1])stroke(xx,yy,xx-.31*dx+j*.16*dy,yy-.31*dy-j*.16*dx,cream,2,1);
     }
   }
   label(cx,556,side<0?'A   /   negative':'B   /   positive',19,C,true)
 }
}
// Distance to the quadratic Julia boundary, using the derivative of the iterate.
// A complex seed is the local pair of field components. c=i makes 0 preperiodic.
function juliaPoint(p,q,footprint,steps){
 let x=p,y=q,d2=1,r2=x*x+y*y,n=0;
 for(;n<steps&&r2<256;n++){
   d2*=4*r2;
   const a=x*x-y*y;
   y=2*x*y+1;x=a;r2=x*x+y*y;
 }
 if(r2<256)return [0,n,0];
 const l=log(r2);
 return [.5*l*sqrt(r2/d2)/footprint,n+1-log(.5*l)/Math.LN2,atan2(y,x)];
}
function julia(m,s){
 const {scale,w,h,buf,label,ring,stroke}=m,{zoom,o}=s;
 const K=214*zoom,spread=clamp(log(zoom)/.77),factor=o.power??1.6;
 const x0=270+(A*214-270)*(1-spread);
 const foot=factor*.79/(K*scale);
 const samples=Array.from({length:Math.ceil(w/2)},(_,i)=>{
   const x=A+(540-(i+.5)/scale-x0)/K;
   return [real(x,0)*factor,x];
 });
 const limit=40+Math.round(3*log(zoom));
 for(let j=0;j<h;j++){
   const q=(305-j/scale)/K*B*factor;
   const dy=(j/h-.5)*2;
   for(let i=0;i<w/2;i++){
     const [p,x]=samples[i];
     const [dist,b]=juliaPoint(p,q,foot,limit);
     const phase=atan2(q,p);
     const lum=1/(1+.40*dist);
     const f=.5+.5*cos(b*2.46+phase);
     const v=.5+.5*cos(4.3*b+phase*3);
     const rays=(.5+.5*cos(16*phase))**6;
     const base=clamp(1.04-.24*dy*dy-.18*(i/w*4-1)**2);
     const soften=1/(1+dist*.033);
     const ridge=(.5+.5*cos(11.4*b+phase*2))**8;
     const t=base*(.042+.153*f*f+.04*rays+.39*soften*(.23+.42*v+.35*ridge)+.64*lum);
     const r=4*(w*j+w-1-i),l=4*(w*j+i);
     const white=lum**3*143;
     const val=clamp((b-5)*.17,.36,1);
     buf[r]+=white+t*(20+138*f);
     buf[r+1]+=white+t*(110+132*(1-f)+32*val);
     buf[r+2]+=white+t*(208+44*v);
     buf[l]+=white+t*(184+65*v);
     buf[l+1]+=white+t*(78+134*(1-f)+12*val);
     buf[l+2]+=white+t*(70+130*f);
     if(o.tint!==undefined && o.tint<1){
       const c=lut[floor(1024+phase*1024/PI)],e=.5+.5*cos(24*phase);
       const mag=clamp((p*p+q*q)*zoom*zoom*900);
       const strength=mag*(.48+.30*e**9+.14*e);
       for(let k=0;k<3;k++)for(const off of [l,r])buf[off+k]=buf[off+k]*o.tint+(1-o.tint)*(8+strength*c[k]);
     }
   }
 }
 if(spread>.02)stroke(540,0,540,610,soft,1,.7*spread);
 if(o.guides!==false)for(const side of [-1,1]){
   const cx=540+x0*side,c=hue(side);
   ring(cx,305,8,cream,1.4,.85);
   for(let i=0;i<4;i++){
     const a=i*PI/2;
     stroke(cx+12*cos(a),305+12*sin(a),cx+22*cos(a),305+22*sin(a),cream,1.25,.9);
   }
   label(cx,564,side<0?'A    /    left zero':'B    /    right zero',18,c,true);
 }
}
// Incoming transverse waves use the reference guide's polarization basis.
const em=typeof EM==='undefined'?require('../waves/fields.js'):EM;
const order=[4,0,1,3,2,5];
names.push('Two waves','Two charges');
ids.push('light','charges');
durations.push(9,9);
marks.push([[0,'Approach'],[.25,'At probes'],[.5,'Overlap'],[.75,'Passing'],[1,'Beyond']],
 [[0,'Near'],[.5,'Apart'],[1,'Separated']]);
function wavesample(j,s,linear){
 const amp=Math.abs(s)<2.55?cos(PI*s/5.1)**2:0;
 return em.vectors(em.beam(linear?1:2,j),-TAU*s,amp);
}
function incoming(m,s){
 const {stroke,bead,glow,ring,label}=m,{u,o}=s;
 const X=540,Y=303,el=.32,az=.46;
 const project=(x,y,z)=>[X+x*cos(az)-y*sin(az),Y+(x*sin(az)+y*cos(az))*sin(el)-z*cos(el)];
 function line(p,q,c,w,k){stroke(...p,...q,c,w,k)}
 function fieldPoint(x,F,r){return project(x,r*F[1],r*F[2])}
 for(let x=-550;x<550;x+=14)line(project(x,0,0),project(x+7,0,0),soft,1,.55);
 for(let j=0;j<2;j++){
   const dir=j?-1:1,shift=6*(u-.5),center=dir*shift*100;
   const k=project(-dir*150,0,0);
   ring(...k,7,cream,1,.85);
   for(let h=0;h<2;h++){
     if(h===0&&o.electric===false||h===1&&o.magnetic===false)continue;
     const C=h===0?ice:amber;
     let prev;
     for(let i=0;i<=450;i++){
       const v=5.1*(i/450-.5),x=center+dir*v*100,F=wavesample(j,v,o.linear)[h];
       const point=fieldPoint(x,F,142),a=cos(PI*v/5.1)**2;
       if(prev){
         for(let n=0;n<=16;n++){
           const f=.14+.86*n/16;
           const p=fieldPoint(x-dir*510/450,prev,f*142),q=fieldPoint(x,F,f*142);
           line(p,q,C,n===16?2.3:.9,(n===16?.88:.052+.085*f**4)*a);
         }
         line(fieldPoint(x-dir*510/450,prev,142),point,C,9,.057*a);
       }
       if(i%9===0)line(project(x,0,0),point,C,1.15,.42*a);
       if(i%45===0)glow(...point,C,14,.12*a);
       prev=F;
     }
     const tip=fieldPoint(-dir*150,wavesample(j,-1.5-shift,o.linear)[h],142);
     line(k,tip,C,2.4,.84);bead(...tip,C,4);
   }
   const p=project(center,0,0);
   glow(...p,ice,134,.052);bead(...p,cream,3.3);
   const ax=540-dir*415,ay=303-dir*225;
   stroke(ax-32*dir,ay,ax+32*dir,ay+10*dir,cream,2,.8);
   stroke(ax+32*dir,ay+10*dir,ax+19*dir,ay+2*dir,cream,2,.8);
   stroke(ax+32*dir,ay+10*dir,ax+17*dir,ay+14*dir,cream,2,.8);
   label(ax,ay-25,'Wave '+(j+1),18,cream,true);
 }
 ring(X,Y,10,soft,1,.75);
}
// Dimensionless field of a pair of stationary sources at ±a. Cylindrical
// symmetry reduces the streamline integration to one meridian.
function electric(x,r,a){
 const d=((x-a)**2+r*r)**(-1.5),e=((x+a)**2+r*r)**(-1.5);
 return [(x-a)*d-(x+a)*e,r*(d-e)];
}
function charges(m,s){
 const {stroke,bead,glow,ring,label}=m,{u,o}=s;
 const a=146+162*smooth(u),tilt=.36*sin(PI*(u-.15)),ca=cos(tilt),sa=sin(tilt);
 function proj(x,r,b){return [540+ca*x+sa*r*sin(b),300+r*cos(b)]}
 if(o.lines!==false)for(let i=0;i<18;i++){
   const g=2*(i+.34)/18-1,h=sqrt(1-g*g),pts=[];
   let x=a+g*8,r=h*8;
   while(x>0&&r<1050&&x<980&&pts.length<365){
     pts.push([x,r]);
     const p=electric(x,r,a),k=2.65/hypot(...p);
     const q=electric(x+k*p[0],r+k*p[1],a),l=5.3/hypot(...q);
     x+=l*q[0];r+=l*q[1];
   }
   if(x<=0)pts.push([0,r]);
   for(let j=0;j<16;j++){
     const b=TAU*(j+.15)/16+.095*sin(u*PI);
     for(const side of [-1,1]){
       const C=hue(side);
       let prev;
       for(let n=0;n<pts.length;n++){
         const [xn,rn]=pts[n],pt=proj(side*xn,rn,b);
         if(prev){
           const v=side*(n-(pts.length-1))/33-u*6.0;
           const w=exp(-15*(v-floor(v)));
           const alpha=(.14+.10*(j%4===0)+.5*w)*(.71+.26*cos(2*b));
           stroke(...prev,...pt,C,1.32,alpha);
           if(w>.78)glow(...pt,C,5,.18);
         }
         prev=pt;
       }
     }
   }
 }
 for(const side of [-1,1]){
   const x=540+side*a*ca,y=300,C=hue(side);
   glow(x,y,C,141,.17);glow(x,y,C,39,.36);
   if(o.guides!==false){
     ring(x,y,99,C,1.5,.9);
     for(let i=0;i<8;i++){
       let last;
       for(let j=0;j<=110;j++){
         const b=TAU*j/110,l=PI*i/8+u*.85;
         const p=[x+99*cos(b)*cos(l),y+99*(sin(b)*.948+cos(b)*sin(l)*.318)];
         if(last)stroke(...last,...p,C,1,.15);
         last=p;
       }
     }
   }
   ring(x,y,11,cream,1,.96);bead(x,y,C,6);
   label(x,456,side<0?'Electron   e⁻':'Positron   e⁺',22,cream,true);
 }
}

function render(s,scale=1){
 const m=surface(scale);
 [phaseMap,curled,flow,julia,incoming,charges][s.mode](m,s);
 return m;
}
return {clock,order,wavesample,electric,names,ids,marks,durations,real,field,root,interpolate,winding,sample,vector,juliaPoint,cross,H,A,R,B,W,D,TAU,state,render,hex,hue,amber,ice,cream,soft};
})();
if(typeof module!=='undefined')module.exports=Light;
