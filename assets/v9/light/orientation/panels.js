'use strict'
// The viewer and both film exports consume the same drawing instructions.
const Panels=(()=>{
const M=typeof require==='function'?require('./model'):Ps
const {sin,cos,PI,hypot,abs,round,min,max}=Math
const bg='#0c1b2a',fg='#f3f7ff',sub='#b6ccdc',rule='#284158',quiet='#52718b'
const gold='#ffbe73',mint='#65efd6',blue='#7cd9ff',iris='#c3acff',red='#ff9185'
const channels=[blue,iris], photon=[blue,gold,red]
const signed=x=>(abs(x)<.0005?'':x<0?'−':'+')+abs(x).toFixed(3)
const pct=(x,p=1)=>x<.0001?'< 0.01%':(100*x).toFixed(p)+'%'
const curve=(f,N=121)=>Array.from({length:N},(_,i)=>f(i/(N-1)))
function panel(a,i){
 const out=[],c=channels[i],center=344
 const path=(p,col=rule,w=1.5)=>out.push(['line',p,col,w])
 const seg=(x,y,X,Y,col,w)=>path([[x,y],[X,Y]],col,w)
 const rect=(x,y,w,h,col)=>out.push(['rect',x,y,w,h,col])
 const dot=(x,y,r,col)=>out.push(['dot',x,y,r,col])
 const tx=(x,y,s,size=21,col=fg,b=0,align='l',limit=652)=>out.push(['text',x,y,s,size,col,b,align,limit])
 const mid=(x,y,s,size,col,b,limit)=>tx(x,y,s,size,col,b,'m',limit)
 const end=(x,y,s,size,col,b,limit)=>tx(x,y,s,size,col,b,'r',limit)
 function arrow(x,y,X,Y,col,w=5){
   let l=hypot(X-x,Y-y)
   if(l<.01)return
   let h=min(w*3.1,.65*l),u=(X-x)/l,v=(Y-y)/l
   seg(x,y,X-.65*h*u,Y-.65*h*v,col,min(w,l*.4))
   out.push(['poly',[[X,Y],[X-h*u-v*h*.45,Y-h*v+u*h*.45],[X-h*u+v*h*.45,Y-h*v-u*h*.45]],col])
 }
 function heading(left,right,col=c){
   tx(24,44,left,31,fg,1,'l',365);end(664,43,right,22,col,1,288)
   seg(24,64,664,64,rule,1.7)
 }
 function core(x,y,r,j,angle,weight=1){
   const R=r*.96, tint=j?mint:gold
   const pt=rad=>[x+R*cos(rad-30*M.rad),y-M.height*R*sin(rad-30*M.rad)]
   path(curve(t=>pt(2*PI*t)),quiet,1.5)
   seg(x,y-r*.88,x,y+r*.88,rule,1.6)
   for(let k=0;k<12;k++){
     const [X,Y]=pt(PI*k/6)
     dot(X,Y,k===0?4:2,k===0?tint:quiet)
   }
   out.push(['curl',x,y,2*r,j,angle,.105+.895*weight])
   const [X,Y]=pt(angle*M.rad)
   const s=r/155
   seg(x,y,X,Y,'#06121e',8*s)
   seg(x,y,X,Y,weight<.02?quiet:fg,3.4*s)
   dot(x,y,6*s,'#06121e');dot(x,y,3*s,fg)
   dot(X,Y,12*s,'#04111e');dot(X,Y,9*s,weight<.02?quiet:fg);dot(X,Y,4*s,tint)
 }
 function track(x,y,w,p,col,h=9){
   rect(x,y,w,h,rule)
   if(p>0)rect(x,y,w*M.clip(p),h,col)
 }
 function mark(x,y,col){dot(x,y,10,bg);dot(x,y,7.2,col);dot(x,y,3,fg)}
 function waveGraph(q,phase,y,micro){
   const X=t=>50+t*588,Y=t=>y-62*t
   seg(50,y,638,y,quiet)
   for(let j=0;j<=4;j++){
     const x=X(j/4)
     seg(x,y-64,x,y,rule)
     mid(x,y+24,['−180°','−90°','0°','90°','180°'][j],17,sub)
   }
   path(curve(t=>[X(t),Y(M.density(q,t*360-180,phase))]),fg,3.4)
   for(let j of (micro?[.25,.75]:[0,.5,1]))mark(X(j),Y(M.density(q,j*360-180,phase)),j===.5||j===.25?blue:iris)
 }
 function outcome(j,join,single=false,small=false){
   const vs=M.rays(single?2:j), k=small?.277:.445
   const cx=single?118:344-join*(j?83:114)*(k/.445),cy=small?260:258+join*j*48
   let u=0,v=0
   const origin=[cx,cy]
   for(let l=0;l<vs.length;l++){
     const [x,y,e]=vs[l],X=cx+join*u,Y=cy+join*v
     const col=photon[l],w=small?5:7
     if(!j&&!single&&join>0){
       // Separate the parallel shafts slightly while keeping the vertices exact.
       const gap=(l?1:-1)*10*join, dx=l?-1:1
       path([[X,Y],[X+dx*28,Y+gap],[X+k*x-dx*40,Y+gap]],col,w)
       arrow(X+k*x-dx*42,Y+gap,X+k*x,Y,col,w)
     }else arrow(X,Y,X+k*x,Y+k*y,col,w)
     if(!small)mid(344+164*(l-(vs.length-1)/2),423,e.toFixed(1)+' keV',22,col,1)
     u+=k*x;v+=k*y
   }
   dot(...origin,9,bg);dot(...origin,5,fg)
 }
 const {key,angle,swap,time,phase,f}=a
 if(key==='signs'){
   const ok=i===a.count%2
   heading(i?'Ortho':'Para',i?'C = −1   ·   odd':'C = +1   ·   even')
   mid(344,110,'Sign of the photon state',22,sub)
   mid(344,176,a.count===2?'(−1) × (−1) = +1':'(−1) × (−1) × (−1) = −1',36,fg,1)
   mid(344,237,'Compare a trial amplitude with its reflection',21,sub)
   for(let j=0;j<2;j++){
     const s=!j||ok?1:-1,y=296+j*65
     arrow(344,y,344+158*s,y,j?c:fg,7)
     mid(344+s*204,y+9,s<0?'−a':'+a',26,j?c:fg,1)
     if(j)mid(344-s*150,y+7,'Reflected',20,sub)
     else mid(194,y+7,'Original',20,sub)
   }
   seg(24,410,664,410)
   mid(344,471,ok?'(a + a) / 2 = a':'(a − a) / 2 = 0',36,ok?mint:red,1)
   mid(344,532,ok?'Allowed by C   ·   strength unknown':'Forbidden   ·   amplitudes cancel',24,fg,1)
 }else if(key==='momentum'){
   heading(i?'Ortho':'Para',i?'Odd photon count':'Even photon count')
   const one=a.single
   mid(344,121,one?'Try one photon':(i?'Three photons':'Two photons'),30,fg,1)
   outcome(i,a.join,one)
   seg(24,445,664,445)
   mid(344,494,one?'Net momentum ≠ 0':'Net momentum = 0',29,one?red:mint,1)
   mid(344,549,one?(i?'Right sign, wrong momentum':'Wrong sign and wrong momentum'):'Total energy ≈ 1,022 keV',21,sub)
 }else if(key==='survival'){
   heading(i?'Ortho':'Para',i?'Mean life   142 ns':'Mean life   0.125 ns')
   const p=M.pop(time,i),[lo,hi]=a.slow?[1,300]:[0,1]
   mid(344,154,p<.00001?'< 0.001%':pct(p,3),55,c,1)
   mid(344,196,'still bound',21,sub)
   const X=t=>97+535*t,Y=p=>476-229*p
   for(let j of [0,.5,1]){
     seg(97,Y(j),632,Y(j));end(82,Y(j)+7,100*j+'%',18,sub)
   }
   for(let j=0;j<5;j++){
     const v=a.slow?[1,75,150,225,300][j]:j/4,x=X((v-lo)/(hi-lo))
     seg(x,247,x,476,rule);mid(x,509,v+'',19,sub)
   }
   const u=(time-lo)/(hi-lo),points=curve(t=>[X(t),Y(M.pop(lo+t*(hi-lo),i))],361)
   path(points,quiet,3)
   if(u>0)path(curve(t=>[X(t*u),Y(M.pop(lo+t*(time-lo),i))],241),c,5)
   seg(X(u),239,X(u),481,sub,2);mark(X(u),Y(p),c)
   mid(344,562,a.slow?'Wide view   /   1 to 300 ns':'Close view   /   0 to 1 ns',21,fg,1)
 }else if(key==='field'){
   heading(i?'Microwave on':'Field off',i?'203.39 GHz':'Reference')
   const b=i?cos(phase*M.rad):0
   core(161,227,137,0,0);core(527,227,137,1,180)
   seg(344,106,344,337,quiet,1.6)
   mid(344,103,'+z',18,fg,1)
   arrow(344,226,344,226-b*103,blue,7);dot(344,226,5,fg)
   mid(344,361,'B along z    '+signed(b)+'   ×   peak',21,blue,1)
   seg(24,386,664,386)
   const X=t=>45+598*t
   seg(45,467,643,467,quiet)
   path(curve(t=>[X(t),467-i*49*cos(2*PI*t)]),blue,4)
   mark(X(phase/360),467-49*b,blue)
   mid(344,562,'Ortho sample   ·   χ = 180°   ·   fixed projection',21,sub)
 }else if(key==='transfer'){
   const q=M.drive(time,i*f,false)
   heading(i?'Driven':'Undriven',i?'B along z':'Field off')
   for(let j=0;j<2;j++){
     const ang=j*180-(a.micro?90:0),y=157+j*173,w=M.density(q,ang,phase),col=channels[j]
     core(110,y,88,0,0,w);core(300,y,88,1,ang,w)
     tx(413,y-27,a.micro?(j?'χ = +90°':'χ = −90°'):(j?'Half turn   180°':'Aligned   0°'),21,col,1)
     track(414,y-7,236,w,col,10)
     tx(413,y+41,'Density   '+w.toFixed(3),22,fg,1)
   }
   seg(24,421,664,421)
   waveGraph(q,phase,510,a.micro)
   mid(344,572,'Para   '+(100*q.s*q.s).toFixed(1)+'%       Ortho   '+(100*q.t*q.t).toFixed(1)+'%',23,fg,1)
 }else if(key==='after'){
   heading(i?'Driven earlier':'Undriven',i?'Para prepared':'Ortho retained',channels[1-i])
   const p=Math.exp(-time/(i?M.Ts:M.Tt))
   mid(344,122,i?'Two-photon channel':'Three-photon channel',26,fg,1)
   outcome(1-i,0,false,true)
   seg(24,382,664,382)
   const col=channels[1-i]
   mid(344,450,(100*(1-p)).toFixed(2)+'% annihilated',33,col,1)
   track(47,478,594,1-p,col,13)
   mid(344,548,'Still bound    '+pct(p,2),22,sub)
 }else{
   const q=M.drive(time,i*f,true)
   heading(i?'Driven':'Undriven',i?'B along z':'Field off')
   const rows=[[q.two,'2γ events',blue],[q.three,'3γ events',iris],[q.s*q.s+q.t*q.t,'Still bound',mint]]
   for(let j=0;j<rows.length;j++){
     const [p,title,col]=rows[j],y=131+j*104
     tx(34,y,title,25,fg,1);end(654,y,(100*p).toFixed(2)+'%',30,col,1)
     track(34,y+20,620,p,col,13)
   }
   seg(24,420,664,420)
   mid(344,473,'Para pairs still present',23,sub)
   mid(344,536,(q.s*q.s*100).toFixed(4)+'%   of the starting sample',26,blue,1)
 }
 return out
}
return {panel,bg}
})()
if(typeof module!=='undefined')module.exports=Panels
