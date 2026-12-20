'use strict';
const Score=(()=>{
 const L=typeof Light!=='undefined'?Light:require('./light.js');
 const {cos,sin,PI,abs}=Math,{TAU}=L;
 const cyan='#5be3ff',gold='#ffb866',ink='#f5f5e9',soft='#adc4da',grid='#2e485d',night='#07111e';
 const phases=[
   ['SCALAR WAVE MODEL','Two zeros appear together'],
   ['GEOMETRIC MODEL','A circle at every point'],
   ['IMPOSED ROTATION','Can circulation become flux?'],
   ['FRACTAL STUDY','The same detail, reversed'],
   ['CLASSICAL LIGHT','Two waves meet in vacuum'],
   ['ELECTRIC FIELD','Two separate charges']
 ];
 function narration(s){
   const {mode,t,a,n,u,alpha,zoom,o}=s;
   if(mode===4)return u<.40?
     ['Watch the two transverse fields travel together in each wave.',o.linear?'The electric axes of the two incoming waves are perpendicular.':'Watch the two fixed probes. Their arrows rotate in opposite directions.']:
     u<.61?['Overlap alone does not make a charge.','In this Maxwell example the fields simply add. Each closed surface still encloses zero charge.']:
     ['The waves continue on their way.','Quantum electrodynamics also allows a free pair at these energies. What could a change of shape look like?'];
   if(mode===0){
     if(o.solo)return ['A single pulse has no zero anywhere in this window.','Its real part crosses zero, but its imaginary part stays on one side of zero. Restore both pulses to compare.'];
     if(a===null)return t<0?
       ['Now try two simpler waves. Follow the white sum across the top.','When it reaches the dashed line, the field at the midpoint has no direction.']:
       ['The turns are gone. The waves continue.','Interference created the pair of zeros, but it gave them no way to persist.'];
     if(a===0)return [t<0?'A single point has lost its direction.':'The two zeros meet again.','The field itself is continuous. Its phase is undefined only where the amplitude vanishes.'];
     if(n===null)return ['A zero is crossing each dotted rim.','The complex paths touch the origin. At this instant the turns cannot be counted.'];
     if(n===0)return [t<0?'One zero has become two.':'The two zeros are back between the rims.','Watch the hollow markers on the centerline. Neither sampling circle encloses a zero yet.'];
     return ['Travel around both rims in the same direction.','The complex value goes clockwise around zero at A and counterclockwise at B. The signed turns cancel.'];
   }
   if(mode===1)return n===null?
     ['Each tube pinches at one point.','The small circle there has shrunk to zero. A new wrap can appear when it opens again.']:
     n===0?['Bend the phase scale into a small circle at every point on each rim.','The dots sample matching positions on their rims. Follow the white threads.']:
     u<.65?['The two white threads now wrap in opposite senses.','Each thread makes one trip around its large ring and one turn around the small circle.']:
     ['Hold the field still. Take a lap around both rings.','The dots move because we are reading the shape. No particle is orbiting the ring.'];
   if(mode===2)return alpha<.005?['Start with two ideal vortices at the same positions.','Each field circulates around its own center. The net outward flux across either circle is zero.']:
     alpha<PI/2-.005?['Rotate every arrow clockwise by the same angle.','As circulation decreases, an inward flux appears at A and an equal outward flux appears at B.']:
     ['One quarter-turn exchanges circulation for flux.','We supplied that turn by hand. What physical law could do this and keep the two sources apart?'];
   if(mode===3&&o.tint<1)return ['Slide between the phase and the Julia image.','Both use exactly the same values of the field. The extra detail is a property of the iteration.'];
   if(mode===3)return zoom<2?['Freeze the two zeros. Use each field value as the seed of a Julia iteration.','The two sides are mirror images. The smaller branches appear as we repeat the calculation.']:
     ['Zoom toward both zeros at once.','Follow a branch on the left and find its reflection on the right. Magnifying the pattern adds no charge.'];
   return u<.5?['Now put an electron and a positron into the calculation.','These are electrostatic snapshots. The charges are given here. Their formation is the open step.']:
     ['One surface reads zero. Two surfaces reveal opposite charges.','What would make each charge persist after the overlap has gone, yet allow the pair to turn back into light?'];
 }
 function layout(s,m){
   const ops=[],{mode,u,t,angle,n,alpha,zoom,o}=s;
   const text=(x,y,str,sz=20,c=ink,b=false,a='center')=>ops.push(['text',x,y,str,sz,c,b,a]);
   const path=(pts,c=grid,w=1)=>ops.push(['path',pts,c,w]);
   const line=(x,y,X,Y,c=grid,w=1)=>path([[x,y],[X,Y]],c,w);
   const circle=(x,y,r,c=grid,w=1,fill=null)=>ops.push(['dot',x,y,r,c,w,fill]);
   function arrow(x,y,dx,dy,c,w=2){
     const l=Math.hypot(dx,dy);
     if(l<2)return;
     const k=Math.min(.5,9/l);
     line(x,y,x+dx,y+dy,c,w);
     for(let s of [-1,1])line(x+dx,y+dy,x+dx*(1-k)+s*.45*k*dy,y+dy*(1-k)-s*.45*k*dx,c,w);
   }
   const X=1260;
   const [kind,title]=o.solo?[phases[0][0],'One pulse alone']:phases[mode];
   text(34,26,'0'+(1+L.order.indexOf(mode))+'    /    '+kind,16,mode===2?gold:soft,true,'left');
   text(33,65,title,33,ink,true,'left');
   if(mode===4){
     if(o.electric!==false)text(748,60,'●   Electric  E',21,cyan,true);
     if(o.magnetic!==false)text(946,60,'○   Magnetic  cB',21,gold,true);
   }else if(mode===0){
     if(o.pulses!==false){
       if(o.solo!==-1)text(671,60,'Pulse 1',18,cyan,true);
       if(o.solo!==1)text(785,60,'Pulse 2',18,gold,true);
     }
     if(!o.solo)text(946,60,'Real sum',18,ink,true);
   }else if(mode===1)text(899,59,'Phase on a circle',19,soft);
   else if(mode===2)text(917,59,'Clockwise    '+Math.round(alpha*180/PI)+'°',21,gold,true);
   else if(mode===3)text(914,59,'Zoom    '+zoom.toLocaleString('en-US',{maximumFractionDigits:1})+'×',21,cyan,true);
   else text(878,60,'Three dimensions',19,soft);
   line(0,99,1440,99);line(1080,100,1080,710);line(0,710,1440,710);
   for(const q of m.labels)text(q[0],100+q[1],...q.slice(2));
   const sideTitles=['COMPLEX PLANE','PHASE ALONG RIM','CIRCLE READINGS','QUADRATIC MAP','END VIEW','ELECTRIC FLUX'];
   text(X,50,sideTitles[mode],17,soft,true);
   const col=s=>s<0?gold:cyan;
   function axes(y,r,complex=false){
     circle(X,y,r,grid,1.5);line(X-r-9,y,X+r+9,y,grid);line(X,y-r-9,X,y+r+9,grid);
     if(complex){text(X+r+24,y,'Re',15,soft);text(X-20,y-r-5,'Im',15,soft)}
     else for(let i=0;i<40;i++){
       const a=TAU*i/40,f=r-(i%5===0?9:4);
       line(X+cos(a)*r,y+sin(a)*r,X+cos(a)*f,y+sin(a)*f,grid,1.5)
     }
   }
   function point(x,y,c,r=5){circle(x,y,r,ink,1.4,c)}
   const fmt=z=>abs(z)<.00005?'0.00':(z<0?'−':'+')+abs(z).toFixed(2);
   if(mode===4||mode<=1)for(const sign of [-1,1]){
     const y=sign===-1?250:550,c=col(sign),name=sign<0?'A':'B';
     if(mode===4){
       text(X,y-116,'Wave '+(sign<0?'1':'2')+'   /   fixed probe',18,ink,true);
       axes(y,86);
       const F=L.wavesample(sign<0?0:1,-1.5-6*(u-.5),o.linear);
       for(let j=0;j<2;j++){
         if(j===0&&o.electric===false||j===1&&o.magnetic===false)continue;
         const col=j?gold:cyan,dx=-82*F[j][1],dy=-82*F[j][2];
         arrow(X,y,dx,dy,col,3);
         if(Math.hypot(dx,dy)>2)point(X+dx,y+dy,col);
       }
       text(X,y+119,'800 keV    /    '+(o.linear?'linear':'circular'),17,soft);
     }else{
       const q=L.sample(sign,angle,t,o.solo);
       const bound=o.solo?1.42:Math.max(Math.abs(L.real(L.A+L.R,t)),Math.abs(L.real(L.A-L.R,t)),L.B*L.R,.28);
       const f=85/bound;
       text(X,y-121,name+'    /    '+(n===null?'undefined':n?(sign<0?'−1 turn':'+1 turn'):'0 turns'),21,c,true);
       axes(y,90,true);
       const at=a=>{
         const p=L.sample(sign,a,t,o.solo);
         return [X+p.p*f,y-p.q*f];
       };
       const points=Array.from({length:161},(_,i)=>at(TAU*i/160));
       path(points,c,2.3);
       const [a,b]=at(PI*.5-.14),[d,e]=at(PI*.5+.14);
       arrow(a,b,d-a,e-b,c,2.5);
       const [dx,dy]=at(angle);
       line(X,y,dx,dy,ink,1.7);point(dx,dy,c,5.5);circle(X,y,4,ink,1.7,night);
       text(X,y+124,q.r<1e-8?'At zero':'Phase    '+Math.round(q.phase*180/PI)+'°',18,soft);
     }
   }
   if(mode===2||mode===5){
     for(const side of [-1,1]){
       const c=col(side),y=side<0?244:505;
       text(X,y-100,mode===5?(side<0?'Electron':'Positron'):(side<0?'A   /   left':'B   /   right'),20,c,true);
       if(mode===2){
         for(const [j,value] of [side*cos(alpha),side*sin(alpha)].entries()){
           const yy=y-45+j*85;
           text(1118,yy,j?'Flux':'Circulation',18,soft,false,'left');
           text(1402,yy,fmt(value),20,c,true,'right');
           line(X-125,yy+28,X+125,yy+28,grid,4);
           line(X,yy+28,X+125*value,yy+28,c,5);
           line(X,yy+19,X,yy+37,ink,1);
         }
       }else{
         circle(X,y,65,grid,2);
         for(let j=0;j<12;j++){
           const a=TAU*j/12,r=65-side*18;
           arrow(X+r*cos(a),y+r*sin(a),side*36*cos(a),side*36*sin(a),c,2.5);
         }
         text(X,y,side<0?'−1':'+1',31,c,true);
       }
     }
     line(1110,626,1410,626);
     text(X,652,'Both together    0',19,ink,true);
     text(X,683,mode===2?'Each integral divided by 2π':'Flux in units of e / ε₀',17,soft);
   }
   if(mode===3){
     text(X,163,'Start at the field value',18,soft);
     text(X,210,'w₀ = 1.6 ψ',27,ink,true);
     text(X,264,'w → w² + i',29,cyan,true);
     axes(445,105);
     const pts=[[0,0],[0,1],[-1,1],[0,-1]];
     for(const [j,[x,y]] of pts.entries()){
       const [xx,yy]=pts[j===3?2:j+1];
       arrow(X+x*72,445-y*72,(xx-x)*72,(y-yy)*72,soft,1.8);
     }
     for(const [j,[x,y]] of pts.entries()){
       point(X+x*72,445-y*72,cyan);
       text(X+x*72+(x<0?-13:18),445-y*72+(j===0?17:-15),['0','i','−1+i','−i'][j],17,ink);
     }
     text(X,602,'At either zero',20,ink,true);
     text(X,638,'After two steps the orbit',17,soft);
     text(X,664,'repeats every two steps.',17,soft);
   }
   const [heading,sub]=narration(s);
   text(32,745,heading,23,ink,true,'left');text(32,781,sub,19,soft,false,'left');
   line(0,808,1440*(o.elapsed??L.clock(mode,u,true)),808,cyan,3);
   return ops;
 }
 return {layout,narration,phases};
})();
if(typeof module!=='undefined')module.exports=Score;
