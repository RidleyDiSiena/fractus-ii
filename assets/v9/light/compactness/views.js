'use strict'
const Balance=(()=>{
const D=typeof require==='function'?require('./data'):Measures
const T=typeof require==='function'?require('../curled/views'):Turns
const {sqrt,sin,cos,exp,log,abs,PI}=Math
const mint='#72efd1',gold='#ffc16d',pink='#ff9587',purple='#bdafff',white='#f0f6ff',grey='#b2c7d8',grid='#294357',bg='#0a1b2a'
const f=(x,p=3)=>x.toFixed(p),num=(x,p=3)=>(x<0?'−':x>0?'+':'')+f(abs(x),p)
const make=(n,fun)=>Array.from({length:n},(_,i)=>fun(i/(n-1),i))
const at=(a,u)=>{const t=Math.min(a.length-1,Math.max(0,u*(a.length-1))),i=Math.floor(t);return a[i]+(t-i)*(a[Math.min(i+1,a.length-1)]-a[i])}
const pt=q=>q.map(x=>f(x,2)).join(',')
const line=(a,c=grid,w=1.4,alpha=1,dash='',fill='none')=>`<path d="M${a.map(pt).join('L')}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-opacity="${alpha}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${dash||'none'}"/>`
const dot=(x,y,r,c,b='none',w=1,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${b}" stroke-width="${w}" opacity="${o}"/>`
const txt=(x,y,t,c=white,z=17,strong=false,anc='start')=>`<text x="${Math.round(x)}" y="${Math.round(y)}" fill="${c}" font-size="${z}" font-weight="${strong?700:400}" text-anchor="${anc}">${t}</text>`
const mid=(x,y,t,c,z,w)=>txt(x,y,t,c,z,w,'middle')
const end=(x,y,t,c,z,w)=>txt(x,y,t,c,z,w,'end')
const point=(x,y,c)=>dot(x,y,14,c,'none',1,.13)+dot(x,y,6.7,c,bg,2)
function arrow(p,q,c,w=3){
 const t=Math.atan2(q[1]-p[1],q[0]-p[0])
 const r=h=>[q[0]-9*cos(t+h),q[1]-9*sin(t+h)]
 return line([p,q],c,w)+line([r(.56),q,r(-.56)],c,w)
}
function panel(head,key,g,foot,col=mint){
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 568 488" role="img" aria-label="${head}. ${key}. ${foot}"><rect width="568" height="488" fill="${bg}"/>`+txt(23,38,head,white,21,true)+end(545,38,key,col,19,true)+line([[23,58],[545,58]])+g+line([[23,432],[545,432]])+mid(284,465,foot,grey,17)+'</svg>'
}
function axes(x0,x1,y0,y1,xt,yt,label){
 const X=t=>67+451*(t-x0)/(x1-x0),Y=t=>351-235*(t-y0)/(y1-y0)
 let a=''
 for(let t of xt)a+=mid(X(t),379,String(t),grey,15)
 for(let t of yt)a+=line([[67,Y(t)],[518,Y(t)]])+end(54,Y(t)+5,String(t),grey,15)
 const curve=(fn,c,style='')=>line(make(141,u=>{let x=x0+u*(x1-x0);return [X(x),Y(fn(x))]}),c,3.6,1,style)
 const probe=x=>line([[X(x),112],[X(x),351]],grey,1.6,.8,'5 5')
 return {X,Y,a:a+mid(293,413,label,grey,17),probe,curve}
}
function knot(cx,cy,size,angle){
 let parts=[]
 for(let {pts,c,main} of T.fibers(.65)){
   const p=pts.map(([X,Y,Z])=>{
    let x=cos(angle)*X-sin(angle)*Y,y=sin(angle)*X+cos(angle)*Y
    return [cx+x*size,cy+(.5*y-.866*Z)*size,.866*y+.5*Z]
   })
   for(let i=1;i<p.length;i++)parts.push([p[i][2],line([p[i-1].slice(0,2),p[i].slice(0,2)],c,main?5.5:2,Math.min(1,.76+.85*p[i][2])*(main?1:.74))])
 }
 return parts.sort((a,b)=>a[0]-b[0]).map(p=>p[1]).join('')
}
function circle(l,phase,center){
 let g=''
 const cx=284,cy=241,r=55*l,F=1/l-l
 const spot=(q,a)=>[cx+q*cos(a),cy+q*sin(a)]
 for(let a of [.5,1,1.5,2])g+=dot(cx,cy,55*a,'none',grid,1.3)
 g+=dot(cx,cy,55,'none',white,1.5,.7)+dot(cx,cy,r,'none',mint,5)
 for(let i=0;i<8;i++){
   let a=(i+.5)*PI/4
   const b=r+6,e=b+22*l
   g+=arrow(spot(e,a),spot(b,a),purple,3)
   g+=arrow(spot(b,a+PI/8),spot(b+22/l,a+PI/8),gold,3)
 }
 if(r>54)g+=mid(cx,cy+7,center,white,21,true)
 g+=mid(cx,89,'Tension pulls in',purple,17,true)
 g+=mid(cx,412,'Momentum pushes out',gold,17,true)
 return g
}
const cinch=z=>(1+(z*z+1/z**2)/2)/2
const energy=l=>(l+1/l)/2
const g=l=>1+l**-2
function state(s){
 const data=D.release[s.amp],b=D.bend[s.stiff],p=D.pressure
 const l=s.scene===2?at(data.size,s.t):s.l
 const r=s.r,u=(r-.02)/.66
 return {...s,l,e:energy(l),G:g(l),Gm:at(D.mixed,s.k/.1),data,b,kin:at(data.kin,s.t),ratio:at(p.ratio,u),total:at(b.mass,s.bend/1.25)/2,core:exp(s.bend*b.eta[0]),u}
}
function squeeze(s){
 const z=s.z
 let a=''
 for(let r of [48,92,136])a+=dot(284,235,r,'none',grid)
 a+=dot(284,235,118*z,'none',mint,1.6,.85)
 a+=knot(284,235,410*z,s.t*3.4+.4)
 a+=mid(284,411,'Charge radius   '+f(z)+'×',mint,18,true)
 const {X,Y,a:b,probe,curve}=axes(.4,1.3,.7,2.14,[.4,.6,.8,1,1.2],[.8,1,1.5,2],'Charge radius / equilibrium radius')
 let v=b+txt(68,94,'Energy',gold,18,true)+end(518,94,'Mass × radius',mint,18,true)
 v+=curve(cinch,gold)+curve(t=>cinch(t)*t,mint)+probe(z)
 for(let t of [1,1/sqrt(3)])v+=dot(X(t),Y(t===1?1:cinch(t)*t),10,'none',white,1.4)
 v+=point(X(z),Y(cinch(z)),gold)+point(X(z),Y(z*cinch(z)),mint)
 return [panel('Squeeze the curl','Fixed spin',a,'Field contours   /   radius guide   /   trial shapes'),panel('Two different minima','Energy  '+f(cinch(z))+'×',v,'Each curve equals one at the equilibrium radius',gold)]
}
function uniform(s){
 const {X,Y,a:b,curve,probe}=axes(.5,2,.48,2.1,[.5,.75,1,1.25,1.5,1.75,2],[.5,1,1.5,2],'Extra circumference / balanced value')
 const l=s.l
 let v=b+txt(68,93,'Wrap',purple,17,true)+mid(290,93,'Momentum',gold,17,true)+end(517,93,'Mean',mint,17,true)
 v+=curve(t=>t,purple)+curve(t=>1/t,gold)+curve(energy,mint)+probe(l)
 v+=point(X(l),Y(l),purple)+point(X(l),Y(1/l),gold)+point(X(l),Y(s.e),mint)
 return [panel('One more circle','Length  '+f(l)+'×',circle(l,s.t,'L'),'One circumference shared by the whole field'),panel('Competing energies','g = '+f(s.G),v,'Static fields   /   mean = normalized mass')]
}
function live(s){
 const {X,Y,a:b,curve,probe}=axes(0,1,0,2.05,[0,.25,.5,.75,1],[0,.5,1,1.5,2],'Fraction of one oscillation')
 const l=s.l,H=energy(s.data.L)
 let v=b+txt(67,92,'Length',mint,18,true)+end(517,92,'Dipole magnitude',gold,18,true)
 v+=line([[67,Y(1)],[518,Y(1)]],white,1.5,.75,'5 5')
 v+=curve(u=>at(s.data.size,u),mint)+curve(u=>1/at(s.data.size,u),gold)+probe(s.t)
 v+=point(X(s.t),Y(l),mint)+point(X(s.t),Y(1/l),gold)
 return [panel('Release from rest','Length  '+f(l)+'×',circle(l,s.t,'L'),'Field + kinetic energy   '+f(H,4)+'×   /   conserved'),panel('Motion after release','Dipole  '+f(1/l)+'×',v,'Both ratios use the static balance as reference',gold)]
}
function pressure(s){
 const p=D.pressure,r=s.r,x=s.u
 const {X,Y,a,probe,curve}=axes(.02,.68,0,4.35,[.1,.2,.3,.4,.5,.6],[0,1,2,3,4],'Distance from the center')
 let v=a+txt(67,94,'Pull inward',purple,18,true)+end(517,94,'Push outward',gold,18,true)
 v+=curve(z=>at(p.inward,(z-.02)/.66),purple)+curve(z=>at(p.outward,(z-.02)/.66),gold)
 v+=line([[X(p.zero),116],[X(p.zero),351]],mint,1.3,.9,'4 4')+probe(r)
 for(let [d,c] of [[p.inward,purple],[p.outward,gold]])v+=point(X(r),Y(at(d,x)),c)
 const flow=axes(.02,.68,1,6,[.1,.2,.3,.4,.5,.6],[1,2,3,4,5,6],'Distance from the center')
 let q=flow.a+txt(67,94,'Charge rate / energy rate',grey,17)
 q+=line([[67,flow.Y(2)],[518,flow.Y(2)]],gold,2,1,'5 4')+flow.curve(z=>at(p.ratio,(z-.02)/.66),mint)+flow.probe(r)
 q+=dot(flow.X(p.zero),flow.Y(2),10,'none',white,1.5)+point(flow.X(r),flow.Y(s.ratio),mint)
 return [panel('Pressure per shell','r = '+f(r,4),v,'Total push = total pull, including the outer tail'),panel('Local flow ratio',f(s.ratio)+'×',q,'The full field has g = 2 at every cursor position')]
}
function bend(s){
 const h=s.b.eta,t=s.bend
 let a=''
 const project=(x,p)=>{const w=80*exp(at(h,abs(x))*t);return [284+209*x+18*sin(p),238-w*cos(p)+24*x]}
 for(let j=0;j<=48;j++){
   const x=-1+j/24
   a+=line(make(41,u=>project(x,u*PI*2)),j===24?gold:mint,j===24?2.6:1.3,j===24?1:.26)
 }
 for(let i=0;i<16;i++)a+=line(make(97,u=>project(2*u-1,2*PI*i/16)),mint,1.6,i<9?.86:.22)
 a+=mid(284,100,'Each section is a hidden circle',grey,17)
 a+=mid(284,393,'Core circumference   '+f(s.core)+'×',gold,18,true)
 const {X,Y,a:b,curve,probe}=axes(0,1.25,.86,1.01,[0,.25,.5,.75,1,1.25],[.88,.92,.96,1],'Fraction of trial deformation')
 let v=b+txt(67,94,'Energy / uniform energy',grey,17)
 v+=curve(x=>at(s.b.mass,x/1.25)/2,mint)+probe(t)+point(X(t),Y(s.total),mint)
 return [panel('Let the circle vary','Trial shape',a,'One diameter through the curl   /   schematic',gold),panel('A lower energy',f(100*(1-s.total),2)+'% lower',v,'Gradient cost included   /   fixed length at infinity')]
}
function control(s){
 const {X,Y,a,curve,probe}=axes(0,.1,1.998,2.046,[0,.025,.05,.075,.1],[2,2.01,2.02,2.03,2.04],'Internal coupling')
 let v=a+txt(67,93,'Magnetic factor',grey,17)
 v+=line([[67,Y(2)],[518,Y(2)]],purple,2.2)+curve(x=>at(D.mixed,x/.1),mint)+probe(s.k)+point(X(s.k),Y(s.Gm),mint)
 let q=knot(283,231,455,s.t*3.5+.4)
 q+=mid(284,407,'Same mass, radius and spin',grey,18,true)
 return [panel('Keep the balance','Length  1.000×',q,'Extra interaction changes the electric current'),panel('Test the prediction','g = '+f(s.Gm,5),v,'Stationary solutions   /   same probe for both signs')]
}
const titles=['Does spin demand the smallest curl?','Can a physical force select two?','Will the circle settle by itself?','Do the forces balance everywhere?','What if each place can respond?','Does compactness alone fix g?']
const base={scene:0,z:1,l:1,amp:2,r:.2,stiff:1,bend:1,k:0,t:0}
function draw(s){return [squeeze,uniform,live,pressure,bend,control][s.scene](state(s))}
return {draw,state,base,titles,D}
})()
if(typeof module!=='undefined')module.exports=Balance
