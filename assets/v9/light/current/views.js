'use strict'
const Current=(()=>{
const D=typeof require==='function'?require('./table'):Study
const T=typeof require==='function'?require('../curled/views'):Turns
const {PI,sin,cos,sqrt,log,exp,floor,abs}=Math
const aqua='#64f0d6',gold='#ffc275',iris='#b6a2ff',red='#ff9489',ice='#f4f8ff',grey='#b1c6da',bg='#0c1c2a',line='#2d4357'
const n=(x,p=2)=>x.toFixed(p),sign=x=>x>0?'+':'−', grid=(m,f)=>Array.from({length:m},(_,i)=>f(i/(m-1),i))
const pt=a=>a.map(x=>n(x,2)).join(',')
const text=(x,y,t,c=ice,z=18,w=0,anchor='start')=>`<text x="${Math.round(x)}" y="${Math.round(y)}" text-anchor="${anchor}" font-size="${z}" font-weight="${w?700:400}" fill="${c}">${t}</text>`
const mid=(x,y,...a)=>{const [t,c,z,w]=a;return text(x,y,t,c,z,w,'middle')}
const end=(x,y,...a)=>{const [t,c,z,w]=a;return text(x,y,t,c,z,w,'end')}
const path=(p,c=line,w=1.4,o=1,fill='none',dash='')=>`<path d="M${p.map(pt).join('L')}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" opacity="${o}" fill="${fill}" stroke-dasharray="${dash||'none'}"/>`
const dot=(x,y,r,f,c='none',w=1,o=1)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`
const mark=(x,y,c)=>dot(x,y,13,c,'none',1,.18)+dot(x,y,6,c,bg,2)
function panel(name,tag,body,foot,col=aqua){
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 568 488" role="img" aria-label="'+name+'. '+tag+'. '+foot+'"><rect width="568" height="488" fill="'+bg+'"/>'+text(24,38,name,ice,21,1)+end(544,38,tag,col,18,1)+path([[24,58],[544,58]])+body+path([[24,434],[544,434]])+mid(284,467,foot,grey,17)+'</svg>'
}
const lerp=(a,b,t)=>a+(b-a)*t
function interp(a,x,key){
 x=Math.max(0,Math.min(a.length-1,x))
 const i=floor(x),get=j=>key===undefined?a[j]:a[j][key]
 if(i<1||i>=a.length-2)return lerp(get(i),get(Math.min(a.length-1,i+1)),x-i)
 const u=x-i
 return -get(i-1)*u*(u-1)*(u-2)/6+get(i)*(u+1)*(u-1)*(u-2)/2-get(i+1)*(u+1)*u*(u-2)/2+get(i+2)*(u+1)*u*(u-1)/6
}
function read(s){
 const m=D.models[s.m],x=(s.d-.05)*40,i=Math.max(0,Math.min(55,floor(x))),j=80*log(s.r/.025)/log(10)
 const f=(k,l=j)=>{
   const start=Math.max(0,Math.min(i-1,53)),u=x-start
   const y=a=>interp(m.data[start+a][k],l)*(k==='k'?1:sqrt(s.d/D.d[start+a]))
   return -y(0)*(u-1)*(u-2)*(u-3)/6+y(1)*u*(u-2)*(u-3)/2-y(2)*u*(u-1)*(u-3)/2+y(3)*u*(u-1)*(u-2)/6
 }
 const C=interp(m.data,x,'C')
 return {...s,c:m.c,cross:m.cross,C,g:C*(1+s.d),q:f('q'),u:f('u'),k:f('k'),f,b:interp(D.base,j),v:sqrt(4*PI*s.d)/.65}
}
function curl(l,B,angle,cx,cy,scale){
 let pieces=[]
 for(const {pts,c,main} of T.fibers(l)){
   const q=pts.map(([X,Y,Z])=>{
     const x=B*(cos(angle)*X-sin(angle)*Y),y=B*(cos(angle)*Y+sin(angle)*X),z=B*Z
     return [cx+scale*x,cy+scale*(.45*y-.893*z),.893*y+.45*z]
   })
   for(let i=1;i<q.length;i++){
     let a=q[i-1],b=q[i],z=.5*(a[2]+b[2])
     pieces.push([z,path([a.slice(0,2),b.slice(0,2)],c,main?5:1.6,Math.min(1,Math.max(.32,.8+.7*z))*(main?1:.78))])
   }
 }
 return pieces.sort((a,b)=>a[0]-b[0]).map(p=>p[1]).join('')
}
function scale(s){
 const z=s.z,l=.65*z,gap=t=>.25*(t-1/t)**2,X=t=>62+450*(t-.55)/1.1,Y=t=>352-t*540
 let a=[50,100,150].map(r=>dot(284,247,r,'none',line)).join('')
 a+=curl(l,1,s.t*.32,284,247,340)
 let b=''
 for(let y of [0,.2,.4])b+=path([[62,Y(y)],[512,Y(y)]])+end(49,Y(y)+5,n(y,1),grey,15)
 for(let x of [.6,.8,1,1.2,1.4,1.6])b+=mid(X(x),382,n(x,1),x===1?aqua:grey,16)
 b+=path([[X(1),97],[X(1),352]],aqua,1.4,.7,'none','4 6')
 b+=path(grid(141,t=>{let u=.55+t*1.1;return [X(u),Y(gap(u))]}),gold,3.7)
 b+=path([[62,352],[512,352]],iris,3)+path([[X(z),Y(gap(z))],[X(z),352]],grey,1.7)
 b+=mark(X(z),352,iris)+mark(X(z),Y(gap(z)),gold)
 b+=text(62,94,'Excess energy / M₀',grey,16)+end(514,94,'Selected size',aqua,16,1)
 b+=mid(284,415,'Trial size / selected size',grey,17)
 a+=mid(284,413,'Extra circle held fixed',grey,17)
 return [panel('The periodic curl','λ = '+n(l,3),a,'Field contours in one gauge   /   trial shapes'),panel('Cost of changing size','+'+n(gap(z),3)+' M₀',b,'Purple   free size      ·      Gold   fixed internal charge',gold)]
}
function orbits(s,right){
 const q=right?s.q/(s.r*s.v):s.b,u=right?s.u/(s.r*s.v):s.b
 const cx=284,cy=242,ratio=q/u
 let a=''
 for(let i=0;i<48;i++){
   const p=i*PI/24
   const f=r=>[cx+r*sin(p),cy-r*cos(p)]
   a+=path([f(154),f(i%4?158:165)],i%4?line:grey,i%4?1:2)
 }
 for(const [r,rate,c] of [[143,q,aqua],[119,u,gold]]){
   const f=x=>[cx+r*cos(x),cy-r*sin(x)]
   a+=dot(cx,cy,r,'none',line,2)
   const phase=PI/2+s.spin*s.t*rate
   for(let i=0;i<34;i++)a+=path([f(phase-.043*i*s.spin),f(phase-.043*(i+1)*s.spin)],c,5,.98-i*.028)
   a+=dot(...f(phase),12,c,'none',1,.19)+dot(...f(phase),8,c,bg,2)
 }
 a+=mid(cx,cy-32,'Charge / energy',grey,16)+mid(cx,cy+12,n(ratio,3)+'×',ice,34,1)+mid(cx,cy+44,'at r = '+n(s.r,3),grey,16)
 a+=text(28,418,'Charge   '+n(q,3),aqua,18,1)+end(540,418,'Energy   '+n(u,3),gold,18,1)
 return panel(right?(s.m?'Coupled fields':'Scalar support'):'Original curl','g = '+n(right?s.g:1,3),a,right?'Angular rates in units of v   /   same sample radius':'Slow rotation   /   rates in units of spin frequency',right?gold:iris)
}
function layers(s,right){
 const X=r=>62+470*log(r/.025)/log(1000),Y=x=>357-(right?605:89)*x
 const ref=i=>right?D.spin[i]:1
 const val=i=>ref(i)*s.f('k',i)
 let a=''
 const lines=right?[0,.1,.2,.3,.4]:[0,1,2,3]
 for(let x of lines)a+=path([[62,Y(x)],[532,Y(x)]])+end(49,Y(x)+5,n(x,+right),grey,15)
 for(let r of [.025,.1,.5,2,10,25])a+=mid(X(r),382,''+r,grey,15)
 const series=D.r.map((r,i)=>[X(r),Y(val(i))])
 a+=path([[62,357],...series,[532,357]],'none',0,.10,aqua)
 a+=path(series,aqua,3.8)+path(D.r.map((r,i)=>[X(r),Y(ref(i))]),iris,2.6,1,'none','6 5')
 a+=path([[X(s.r),83],[X(s.r),357]],gold,1.7)+mark(X(s.r),Y((right?interp(D.spin,80*log(s.r/.025)/log(10)):1)*s.k),gold)
 a+=mid(286,414,'Radius in circle periods   /   logarithmic scale',grey,16)
 return panel(right?'Moment per log radius':'Current per momentum',right?'Total   '+n(s.C,4)+'×':n(s.k,3)+'×',a,right?'Totals include the tail beyond this window':'Purple   original      ·      Mint   stabilized',right?aqua:gold)
}
function magnetic(s){
 let a='',b=''
 const X=x=>62+456*x/2.7
 for(let [i,key,v,c] of [[0,'Original',1,iris],[1,'Moment at equal spin  /  original',s.C,aqua],[2,'Including the mass factor',s.g,gold]]){
   const y=121+i*102
   a+=text(46,y,key,ice,17,1)+end(520,y,n(v,4),c,21,1)+path([[62,y+28],[518,y+28]],line,13)+path([[62,y+28],[X(v),y+28]],c,13)
   a+=path([[X(2),y+14],[X(2),y+42]],ice,2)
 }
 a+=mid(X(2),398,'2',ice,19,1)+mid(X(1),398,'1',grey,19)
 const xx=d=>72+430*d/1.5,yy=g=>364-(g-.85)*155
 for(let y of [1,1.5,2,2.5]){
   b+=path([[72,yy(y)],[502,yy(y)]],y===2?gold:line,1.6,1,'none',y===2?'6 5':'')+end(58,yy(y)+6,''+y,y===2?gold:grey,17)
 }
 b+=path([[72,yy(1)],[502,yy(1)]],iris,3)+path(D.d.map((d,i)=>[xx(d),yy((1+d)*D.models[s.m].data[i].C)]),aqua,3.5)
 b+=path([[xx(s.d),yy(s.g)],[xx(s.d),364]],grey,1.3)+dot(xx(s.cross),yy(2),9,'none',gold,2)+mark(xx(s.d),yy(s.g),aqua)
 for(let x of [0,.5,1,1.5])b+=mid(xx(x),383,''+x,grey,16)
 b+=mid(287,413,'Extra mass / original mass',grey,17)+text(72,94,'g',ice,22,1)+end(501,94,'Crossing at '+n(s.cross,4),gold,17)
 return [panel('Where g comes from','g = '+n(s.g,3),a,n(s.C,4)+'  ×  '+n(1+s.d,4)+'  =  '+n(s.g,4)+'   (rounded)',gold),panel('Change the support','δ = '+n(s.d,3),b,'Purple   slow original      ·      Mint   selected model')]
}
function opposite(s,B){
 const S=s.spin,Q=-B
 let a=''
 for(let r of [52,104,156])a+=dot(193,251,r,'none',line)
 a+=curl(.65,B,s.t*.35,193,251,378)
 function arrow(x,y,d,l,c,t){
   const e=y-d*l
   return path([[x,y+d*l],[x,e]],c,5)+path([[x-10,e+14*d],[x,e],[x+10,e+14*d]],c,5)+mid(x,396,t,c,16,1)
 }
 a+=arrow(396,247,S,83,iris,'Spin')+arrow(489,247,Q*S,43*s.g,gold,'Dipole')
 return panel(B===1?'Original winding':'Reflected winding','Q = '+sign(Q)+'e',a,'Signed moment factor   '+sign(Q*S)+n(s.g,4)+'     /     g = '+n(s.g,4),Q<0?red:aqua)
}
const titles=['What fixes the size?','Does charge move twice as fast?','Where does the moment come from?','Does the balance select two?','Reflect the curl. Keep the spin.']
const init={scene:0,z:1,r:.2,m:0,d:1,t:0,spin:1}
function draw(state){
 const s=read(state)
 if(s.scene===0)return scale(s)
 if(s.scene===3)return magnetic(s)
 return [false,true].map(b=>s.scene===1?orbits(s,b):s.scene===2?layers(s,b):opposite(s,b?-1:1))
}
return {D,init,read,draw,titles,path,end,mid,mark,panel}
})()
if(typeof module!=='undefined')module.exports=Current
