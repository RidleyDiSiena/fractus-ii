'use strict';
// Keep the exact scalar field and the Julia map from the preceding experiment.
const LoopModel=(()=>{
 const L=typeof Light!=='undefined'?Light:require('../turns/light.js');
 const {PI,sin,cos,asin,cosh,tanh,hypot,abs,min,max}=Math;
 const {A,B,TAU,real,root,juliaPoint}=L;
 const R=1.51,halfX=1.34,halfY=.92;
 const clamp=(x,l=0,h=1)=>max(l,min(h,x));
 const rad=d=>d*PI/180;
 function smooth(t){t=clamp(t);return t*t*(3-2*t)}
 function curve(points,u){
   for(let j=1;j<points.length;j++){
     let [v,x]=points[j-1],[w,y]=points[j];
     if(u<=w)return u===w?y:x+(y-x)*smooth((u-v)/(w-v));
   }
   return points.at(-1)[1];
 }
 const chapters=[
   {id:'history',title:'Stack time',duration:16,stops:[[0,'Before'],[.19,'First touch'],[.5,'Two zeros'],[.81,'Last touch'],[1,'Beyond']]},
   {id:'circle',title:'Curl the axis',duration:15,stops:[[0,'Far side'],[.22,'First touch'],[.5,'Front'],[.78,'Last touch'],[1,'Full turn']]},
   {id:'join',title:'Change the join',duration:14,stops:[[0,'One loop'],[.48,'Pinch'],[.9,'Two loops']]},
   {id:'flux',title:'Test the flux',duration:16,stops:[[0,'One side'],[.36,'All the way around'],[.5,'Circulate'],[.695,'45°'],[.95,'Flux']]}
 ];
 function timeAt(q,b){return b*sin(q/2)}
 function extent(b){return b<=A?PI:2*asin(A/b)}
 function location(x,y,q,compact){
   return compact?[-(R+x)*sin(q),-(R+x)*cos(q),y]:[x,y,q];
 }
 function state(ch,u,o={}){
   const compact=ch!==0;
   const b=o.b??(ch===3?.48:ch===2?curve([[0,1.13],[.425,A],[.545,A],[.9,.48]],u):1.13);
   const e=extent(b);
   const q=o.q??(ch===0?curve([[0,-1],[.15,-A],[.23,-A],[.46,0],[.54,0],[.77,A],[.85,A],[1,1]],u):
     ch===1?curve([[0,-PI],[.19,-e],[.25,-e],[.48,0],[.52,0],[.75,e],[.81,e],[1,PI]],u):
     ch===2?0:curve([[0,0],[.36,TAU]],u));
   let t=compact?timeAt(q,b):q;
   if(abs(abs(t)-A)<1e-11)t=Math.sign(t)*A;
   const a=root(t);
   const kind=a===null?'none':a===0?'touch':'pair';
   const topology=!compact?'history':b>A?'one':b===A?'pinch':'two';
   const alpha=o.alpha??(ch===3?PI/2*smooth((u-.49)/.41):0);
   const azimuth=o.azimuth??rad([-34+50*u,-64+54*u,-46+27*u,-49+24*u][ch]);
   const elevation=o.elevation??rad([17+14*sin(u*PI),39+7*sin(u*PI),43+13*sin(u*PI),38+13*sin(u*PI)][ch]);
   return {ch,u,q,t,b,a,e,kind,topology,compact,alpha,azimuth,elevation,zoom:o.zoom??1,
     lens:o.lens??(ch===3?.23:.59),guides:o.guides!==false,threads:o.threads!==false,
     arrows:o.arrows??ch===3,probe:TAU*u*3,spin:o.spin??u*1.7};
 }
 // p increases along the orientation of grad(Re ψ) × grad(Im ψ).
 // In the compact model q increases along the normal of an oriented (x,y) cut.
 function point(s,loop,p){
   const two=s.compact&&s.b<A;
   let q,t,x;
   if(two){
     const sign=loop===0?1:-1;
     q=sign*p;t=timeAt(q,s.b);x=sign*root(t);
   }else{
     t=A*sin(p);q=s.compact?2*asin(clamp(t/s.b,-1,1)):t;
     x=(cos(p)<0?-1:1)*root(t);
   }
   return {q,x,t,P:location(x,0,q,s.compact)};
 }
 function derivative(x,t){
   return tanh(x-t)/cosh(x-t)+tanh(x+t)/cosh(x+t);
 }
 // In-plane gradient of phase, then an optional clockwise rotation.
 function vector(x,y,t,alpha=0){
   const p=real(x,t),v=B*y,r=p*p+v*v;
   if(r<1e-25)return null;
   const fx=-v*derivative(x,t)/r,fy=B*p/r;
   return [fx*cos(alpha)+fy*sin(alpha),fy*cos(alpha)-fx*sin(alpha)];
 }
 function counts(s,side,N=256){
   if(s.kind!=='pair'||s.a<1e-6)return null;
   const r=min(.234,s.a*.55);
   // Integrate phase increments. Near a tangency the phase changes in a
   // very narrow arc, so sampling the pointwise derivative is ill-conditioned.
   // The unrotated normal integral cancels exactly by y-reflection.
   let angle=0,x=side*s.a;
   let prev=real(x+r,s.t),im=0;
   for(let j=1;j<=N;j++){
     const theta=TAU*j/N,c=cos(theta),d=sin(theta);
     const p=real(x+r*c,s.t),v=B*r*d;
     angle+=Math.atan2(prev*v-im*p,prev*p+im*v);
     prev=p;im=v;

   }
   const turns=angle/TAU;
   return {r,winding:Math.round(turns),circ:turns*cos(s.alpha),flux:turns*sin(s.alpha)};
 }
 return {A,B,TAU,R,halfX,halfY,real,root,juliaPoint,rad,clamp,curve,smooth,timeAt,extent,location,state,point,vector,counts,chapters};
})();
if(typeof module!=='undefined')module.exports=LoopModel;
