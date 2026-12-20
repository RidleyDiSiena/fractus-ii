'use strict'
// Rotations act on the whole sample. A quaternion here labels a path in SO(3).
const Turns=(()=>{
const pi=Math.PI,rad=pi/180,{cos,sin,sqrt,hypot}=Math
const mint='#65efd6',amber='#ffbd71',iris='#c2a4ff',white='#f3f6ff',muted='#afc2d3',line='#344961',navy='#0d1d30'
const base={scene:0,deg:0,k:1,n:1,tilt:0,phase:0,lat:30,level:1,size:.65,spin:1,energy:600,angle:120,d:2}
const topics=['A circle at each point','One wave or a full set','Two paths to the same frame','A track or a rotation','A lump with no monopole','Reverse the curl','Annihilation and creation','What can light create?','What fixes the energy split?']
function mul([w,x,y,z],[a,b,c,d]){
 return [w*a-x*b-y*c-z*d,w*b+x*a+y*d-z*c,w*c-x*d+y*a+z*b,w*d+x*c-y*b+z*a]
}
function spin(q,v){return mul(mul(q,[0,...v]),[q[0],-q[1],-q[2],-q[3]]).slice(1)}
function pose(s,right){
 if(s.scene!==2){
  const h=s.deg*rad/2,b=(s.scene===3?0:s.tilt)*rad
  return [cos(h),sin(h)*sin(b),0,sin(h)*cos(b)]
 }
 let q=[1,0,0,0]
 const order=right?[1,2,-1,-2]:[1,2,-2,-1]
 order.forEach((axis,i)=>{
   const h=Math.min(180,Math.max(0,s.deg-i*180))*Math.sign(axis)*rad/2
   const a=[cos(h),0,0,0];a[Math.abs(axis)]=sin(h)
   q=mul(a,q)
 })
 return q
}
function power([a,b],p){
 let x=1,y=0
 for(let i=0;i<Math.abs(p);i++) [x,y]=[a*x-b*y,a*y+b*x]
 return [x,p>=0?y:-y]
}
function state(s,right){
 const q=pose(s,right),k=(s.scene===0&&!right)?0:s.k
 let p=k*s.n,all=s.scene===1&&right
 // For the lump, these are explicit lowest collective rotor examples.
 if(s.scene===5)p=s.spin
 if(s.scene===4)p=right?s.level%2:0
 let C=power([q[0],-q[3]],p)
 if(s.scene===3&&!right){
  const angle=-p*(1-sin(s.lat*rad))*s.deg*rad/2
  C=[cos(angle),sin(angle)]
 }
 if(all){
  let a=1,b=2*q[0]
  for(let i=0;i<Math.abs(p);i++) [a,b]=[b,2*q[0]*b-a]
  C=[a/(1+Math.abs(p)),0]
 }
 let [x,y]=C,h=s.phase*rad
 return {q,k,p,C,V:hypot(x,y),bright:(1+x*cos(h)-y*sin(h))/2}
}
const fix=x=>+x.toFixed(2)
const points=(n,fn)=>Array.from({length:n},(_,i)=>fn(i/(n-1),i))
const path=(a,c,w=1,op=1)=>'<path d="M'+a.map(p=>fix(p[0])+' '+fix(p[1])).join('L')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" opacity="'+op+'"/>'
const bar=(x,y,X,Y,...rest)=>path([[x,y],[X,Y]],...rest)
const circle=(x,y,r,c,o=1,fill='none',w=1)=>'<circle cx="'+fix(x)+'" cy="'+fix(y)+'" r="'+r+'" stroke="'+c+'" fill="'+fill+'" opacity="'+o+'" stroke-width="'+w+'"/>'
const dot=(x,y,r,c,o=1)=>circle(x,y,r,'none',o,c)
const tx=(x,y,t,c=white,size=18,b=false,a='start')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" text-anchor="'+a+'" font-family="system-ui,sans-serif" font-weight="'+(b?700:400)+'">'+t+'</text>'
const mid=(x,y,t,...rest)=>tx(x,y,t,rest[0],rest[1],rest[2],'middle')
const svg=(s,l)=>'<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+l+'" width="560" height="498" viewBox="0 0 560 498"><rect width="560" height="498" fill="'+navy+'"/>'+s+'</svg>'
const proj=([x,y,z])=>[.88*x+.475*y,.475*.34*x-.88*.34*y-.94*z,.475*.94*x-.88*.94*y+.34*z]
const xy=([x,y],r=121)=>[159+r*x,207+r*y]
const pos=(l,p)=>[cos(l)*cos(p),cos(l)*sin(p),sin(l)]
function globe(s,A,id,c){
 const {q,k}=A,track=s.scene===3&&!id,project=v=>proj(track?v:spin(q,v))
 let g='<defs><radialGradient id="b'+id+'" cx="35%" cy="25%" r="82%"><stop offset="0%" stop-color="#285076"/><stop offset="78%" stop-color="#102741"/><stop offset="100%" stop-color="#1f5160"/></radialGradient></defs>'
 g+=circle(159,207,126,c,.08,'none',9)+circle(159,207,121,'#567e94',1,'url(#b'+id+')',1.5)
 function trace(fn,col,w,o){
   let r=[],a=''
   for(let i=0;i<=64;i++){
    const v=project(fn(i/64))
    if(v[2]>=-.03)r.push(xy(v))
    else if(r.length){a+=path(r,col,w,o);r=[]}
   }
   return a+(r.length?path(r,col,w,o):'')
 }
 for(let i=-3;i<=3;i++)g+=trace(t=>pos(i*pi/8,2*pi*t),i?'#acdcf7':c,i?1:2,i?.25:.66)
 for(let i=0;i<12;i++)g+=trace(t=>pos(pi*(t-.5),i*pi/6),i?'#acdcf7':amber,i?1:2,i?.25:.88)
 if(s.scene!==2&&!track){
  const ax=proj([sin((s.scene===3?0:s.tilt)*rad),0,cos((s.scene===3?0:s.tilt)*rad)])
  g+=path([xy(ax,-137),xy(ax,137)],white,1.4,.65)
 }
 if(track){
  const z=s.lat*rad,shift=-k*(1-sin(z))*s.deg*rad/2
  const point=t=>xy(proj(pos(z,t*2*pi)))
  g+=path(points(121,point),amber,2.5,.65)
  const [x,y]=point(s.deg/360)
  const tip=[x-24*sin(shift),y-24*cos(shift)]
  return g+circle(x,y,24,amber,1,navy,2)+dot(x,y-24,3.5,white)+bar(x,y,...tip,amber,4)+dot(...tip,5,amber)
 }
 const samples=[]
 for(let j=-2;j<=2;j++){
  const l=j*pi/6,m=[5,8,10,8,5][j+2]
  for(let i=0;i<m;i++){
   const p=(i+.25)*2*pi/m, a=cos(pi/4-l/2), b=sin(pi/4-l/2)
   // First coordinate of U z, in the chart with z1 initially positive.
   const [w,x,y,z]=q
   const shift=k*Math.atan2(-z*a-b*(y*sin(p)+x*cos(p)),w*a+b*(x*sin(p)-y*cos(p)))
   const v=project(pos(l,p))
   if(v[2]>.06)samples.push([...xy(v),v[2],shift])
  }
 }
 for(let [x,y,d,h] of samples.sort((u,v)=>u[2]-v[2])){
  const r=7+8*d,tip=[x-r*sin(h),y-r*cos(h)]
  g+=circle(x,y,fix(r),'#7694ad',.94,'#09182b',1.3)+dot(x,y-r,2.7,white)
  g+=bar(x,y,...tip,c,2.7)+dot(...tip,3.6,c)+dot(x,y,1.8,c)
 }
 const v=project([1,0,0]),p=xy(v)
 g+=dot(...p,10,amber,.24)+circle(...p,6,navy,1,amber,1.5)
 return g
}
// For the lump, trace actual Hopf fibers of the first column of the Wilson loop.
// U=cos(f)-i sin(f) n.sigma. Invert its radial profile once per size.
function profile(r,l){
 const u=2*pi*r,t=Math.tanh(u),b=pi*l*l
 return pi*(1-(t+b*(1-t/u)/u)/sqrt((1+b*t/u)**2-1/Math.cosh(u)**2))
}
const loops=new Map()
function fibers(l){
 if(loops.has(l))return loops.get(l)
 function invert(f){
   let a=.000001,b=5
   for(let i=0;i<38;i++){const h=(a+b)/2;if(profile(h,l)>f)a=h;else b=h}
   return (a+b)/2
 }
 const lines=[]
 for(let j=0;j<3;j++)for(let i=-1;i<=1;i++){
   const a=(.515+.038*i)*pi/2,p=2*pi*j/3+.64
   const pts=points(97,t=>{
     const h=2*pi*t,f=Math.acos(cos(a)*cos(h)),r=invert(f)/sin(f)
     return [-r*sin(a)*sin(p+h),r*sin(a)*cos(p+h),-r*cos(a)*sin(h)]
   })
   lines.push({pts,c:[mint,iris,amber][j],main:!i})
 }
 loops.set(l,lines);return lines
}
function knot(s,A,B=1){
 const H=fibers(s.size),scale=433
 let g='',segments=[]
 for(let r of [40,80,120])g+=circle(159,207,r,line,.56)
 const ax=proj([sin((s.scene===3?0:s.tilt)*rad),0,cos((s.scene===3?0:s.tilt)*rad)])
 g+=path([xy(ax,-133),xy(ax,133)],white,1.4,.45)
 for(let {pts,c,main} of H){
   const a=pts.map(p=>proj(spin(A.q,p.map(x=>x*B))))
   for(let i=1;i<a.length;i++){
    const p=a[i-1],b=a[i],d=(p[2]+b[2])/2
    segments.push({d,el:path([xy(p,scale),xy(b,scale)],c,main?5:1.8,Math.min(1,.85+d)*(main?1:.72))})
   }
   if(main)segments.push({d:a[0][2]+.05,el:circle(...xy(a[0],scale),5,navy,1,white,1.5)})
 }
 return g+segments.sort((a,b)=>a.d-b.d).map(e=>e.el).join('')
}
function dial(s,A,right,c){
 const {C,V,bright}=A,[x,y]=C,h=s.phase*rad
 const X=426,Y=188,r=79
 let g=mid(X,80,s.scene===3&&!right?'One transported phase':s.scene===4?'Rotor overlap':'Whole-wave overlap',muted,17)
 g+=bar(X-r-11,Y,X+r+11,Y,line,1.4)+bar(X,Y-r-9,X,Y+r+9,line,1.4)
 g+=circle(X,Y,r,'#60778f',1,'none',1.6)
 g+=bar(X-r*cos(h),Y-r*sin(h),X+r*cos(h),Y+r*sin(h),iris,2.5,.64)
 g+=dot(X+r*cos(h),Y+r*sin(h),5,iris)
 g+=mid(X-r-15,Y+6,'−',white,20,true)+mid(X+r+15,Y+6,'+',white,20,true)
 const trail=points(91,t=>{const [a,b]=state({...s,deg:s.deg*t},right).C;return [X+r*a,Y-r*b]})
 g+=path(trail,c,3,.46)+bar(X,Y,X+r*x,Y-r*y,c,3.4)+dot(X,Y,3,white)
 g+=dot(X+r*x,Y-r*y,12,c,.21)+dot(X+r*x,Y-r*y,6.5,c)
 const same=x>1-1e-9,opp=x< -1+1e-9
 const sign=(v,plus=true)=>(v<-.00001?'−':plus?'+':'')+Math.abs(v).toFixed(2)
 g+=mid(X,302,same?'+1   Same':opp?'−1   Reversed':V<1e-8?'Zero overlap':sign(x,false)+' '+sign(y)+'i',c,22,true)
 g+=mid(X,330,'Visibility   '+Math.round(V*100)+'%',muted,17)
 g+=bar(24,365,536,365,line)
 g+=tx(24,399,'Detection at port A',white,19,true)+tx(536,400,Math.round(bright*100)+'%',c,26,true,'end')
 g+=bar(31,423,529,423,'#293f55',14)
 if(bright>1e-5)g+=bar(31,423,31+498*bright,423,c,14)
 return g
}
function caption(s,right,A){
 const at=s.deg===360||s.deg===720
 if(s.scene===4){
   if(!right||!(s.level%2))return ['Even level  ·  spin 0','The amplitude stays fixed in the spin-zero state.']
   return ['Odd level  ·  spin ½',at?(s.deg===360?'The links return. The amplitude reverses.':'Two turns restore the amplitude as well.'):'The links show the field. The dial shows the state.']
 }
 if(s.scene===3)return [right?'Rotate the whole wave':'Carry one mark',''+(right?'Every circle turns with the lifted rotation.':'Track at '+s.lat+'° north   ·   local phase in one chart')]
 if(s.scene===2)return [right?'Cross the axes':'Retrace the steps',right?'Half turns in order     +X    +Y    −X    −Y':'Half turns in order     +X    +Y    −Y    −X']
 if(s.scene===1)return [right?'Full set  ·  '+(Math.abs(A.p)+1)+' modes':'One angular wave',right?'Equal norms   ·   internal labels held fixed':A.p?'The wave is strongest at the north pole.':'The zero mode is constant.']
 if(!right)return ['Independent circle','Rotating space leaves every circle untouched.']
 return ['Twisted circle',s.k%2===0?'After one turn the circles have no net offset.':s.n%2===0?'A half shift preserves an even wave.':'One turn shifts every circle halfway around.']
}
function arrow(x,y,X,Y,c,w=3){
 const h=Math.atan2(Y-y,X-x)
 return bar(x,y,X,Y,c,w)+[-.54,.54].map(d=>bar(X,Y,X-10*cos(h+d),Y-10*sin(h+d),c,w)).join('')
}
const signed=(x,z=2)=>(Math.abs(x)<.5*10**-z?'':x>0?'+':'−')+Math.abs(x).toFixed(z)
function pair(s,right){
 const a=state({...s,tilt:0},right),c=right?mint:amber,B=right?-1:1,S=s.spin,M=-B*S
 const title=(right?'Positron':'Electron')+' candidate'
 let g=tx(22,37,title,c,22,true)+tx(536,37,'B = '+signed(B,0),white,19,true,'end')+bar(22,56,538,56,line)
 g+=knot(s,a,B)
 g+=mid(159,353,B>0?'Original curl':'Reflected curl',c,18,true)
 // Indicate the orientation of the y circuit. This arrow is not a velocity.
 const arc=t=>[351+34*sin(B*t*5),137-34*cos(B*t*5)]
 g+=path(points(61,arc),c,3)+arrow(...arc(.97),...arc(1),c)
 g+=mid(351,83,'Curl',muted,16,true)
 for(let [x,m,name,col] of [[439,S,'Spin',iris],[513,M,'Dipole',c]]){
   g+=mid(x,83,name,muted,16,true)+bar(x,102,x,172,line,2)+arrow(x,137+29*m,x,137-29*m,col,4)
 }
 const row=(y,k,v,col=white)=>tx(307,y,k,muted,17)+tx(535,y,v,col,19,true,'end')
 g+=row(213,'Rest energy','M₀')+row(246,'Spin along z',(S>0?'+':'−')+'½ ℏ',iris)+row(279,'Charge',(B>0?'−':'+')+'e',c)+row(312,'Dipole',(M>0?'+':'−')+'½ μ₀',c)+row(345,'Predicted g','1')
 g+=bar(22,372,538,372,line)
 g+=tx(24,407,'Port A   ·   same rotation',white,18,true)+tx(533,407,Math.round(100*a.bright)+'%',c,22,true,'end')
 g+=bar(30,428,528,428,line,12)
 if(a.bright>1e-6)g+=bar(30,428,30+498*a.bright,428,c,12)
 g+=mid(280,470,'Odd level   ·   μ₀ = eℏ / (2M₀)   ·   slow rotation',muted,17)
 return svg(g,title+'. Charge '+signed(-B,0)+'. Spin '+signed(S*.5,1)+'. Dipole '+signed(M*.5,1))
}
function unwind(s,back){
 const t=(back?1-s.deg/720:s.deg/720)
 if(s.reverse)back=!back
 const title=back?'Two photons → pair':'Pair → two photons'
 const c=back?mint:amber
 let g=tx(22,37,title,white,22,true)+tx(534,37,'CM frame',muted,16,false,'end')
 g+=bar(22,55,538,55,line)+mid(280,84,'Allowed quantum channel   ·   illustration',iris,18,true)
 if(t<.43){
  const d=158-102*t/.43
  for(let i of [-1,1]){
   let x=280+i*d,col=i<0?amber:mint
   g+=circle(x,142,24,col,1,navy,2)+mid(Math.round(x),149,i<0?'−':'+',col,24,true)
   let a=i*(back?1:-1)
   g+=arrow(x+28*a,142,x+49*a,142,col)
  }
  g+=mid(280,207,'Spin singlet   ·   total J = 0',white,17)
 }else if(t>.57){
  for(let i of [-1,1]){
   const x=280+i*(67+125*(t-.57)/.43),u=i*(back?-1:1)
   g+=path(points(100,h=>[x+94*(h-.5),142+23*sin(6*pi*h)*sin(pi*h)]),iris,3)
   g+=arrow(x+47*u,142,x+65*u,142,iris)
  }
  g+=mid(280,207,'Equal helicities   ·   J = 0 combination',white,17)
 }else g+=mid(280,145,'Transition amplitude',white,21,true)+mid(280,179,'Missing from the curl calculation',amber,17)
 g+=bar(22,230,538,230,line)+mid(280,260,'Field shapes   ·   no time evolution',c,18,true)
 const j=Math.round(72*(1-Math.min(1,t/.57))**1.65)
 const [b,E,rho]=trial[j]
 g+=bar(30,347,530,347,line,1.6)+bar(280,279,280,415,line)
 for(let i=0;i<2;i++){
   g+=path(rho.slice(i?89:0,i?180:91).map((v,h)=>[30+500*(h+(i?89:0))/179,347-v*.5]),i?mint:amber,3)
 }
 g+=tx(27,401,'B left   '+signed(b,3),amber,17,true)
 g+=tx(533,302,'B right   '+signed(-b,3),mint,17,true,'end')
 g+=mid(280,443,'Net winding  0      Field energy  '+E.toFixed(3)+' M₀',white,18,true)
 g+=mid(280,475,'Winding density through the centers',muted,16)
 return svg(g,title+'. Net winding zero. Trial energy '+E.toFixed(3))
}
function light(s,right){
 const W=2*s.energy*sin(s.angle*rad/2),ex=W-1021.9979
 const title=right?'Free pair threshold':'Classical light pulses'
 let g=tx(22,37,title,white,22,true)+bar(22,55,538,55,line)
 if(right){
  g+=tx(536,37,'Lab frame',muted,17,false,'end')
  for(let i of [1,-1]){
   const a=s.angle*rad/2,loc=d=>[355-d*cos(a),183+i*d*sin(a)]
   g+=arrow(...loc(106),...loc(0),i>0?iris:mint,2)
   g+=dot(...loc(105*(1-s.deg/720)),6,i>0?iris:mint)
  }
  g+=tx(26,122,s.angle+'°',white,24,true)+tx(26,170,s.energy+' keV',white,20,true)+tx(26,195,'per photon',muted,17)
  g+=tx(26,309,'CM energy',muted,17)+tx(534,309,W.toFixed(2)+' keV',white,21,true,'end')
  g+=bar(30,340,530,340,line,12)
  if(W>.01)g+=bar(30,340,30+W/3.2,340,ex>0?mint:amber,12)
  const X=30+1021.9979/3.2
  g+=bar(X,324,X,357,white,2)+mid(Math.round(X),379,'1,022 keV',white,16)
  g+=mid(280,427,ex>0?'Enough energy':'Below threshold',ex>0?mint:amber,21,true)
  g+=mid(280,469,'Energy test only   ·   '+signed(ex,2)+' keV',muted,17)
 }else{
  g+=tx(534,37,'Head-on',muted,17,false,'end')
  const t=(s.deg/720-.5)*12
  for(let i of [-1,1]){
   let Y=213+68*i,c=i<0?mint:iris
   g+=bar(26,Y,534,Y,line)+path(points(401,h=>{
    let x=(h-.5)*18+i*t
    return [26+508*h,Y-50*Math.exp(-x*x)*cos(7*x)]
   }),c,2.6)
   g+=tx(24,Y-49,i===-1?'E along y     →':'E along z     ←',c,17,true)
  }
  g+=bar(22,365,538,365,line)+mid(280,407,'Net momentum  0    ·    Winding  0',white,20,true)
  g+=mid(280,439,'Energy in the pulses   100%',mint,18,true)+mid(280,471,'Exact classical solution with no curls',muted,17)
 }
 return svg(g,title)
}
function support(s,right){
 const d=right?1:s.d,r=.5+s.deg/720*1.15,E=x=>(d/x+x**d)/(d+1)
 let g=tx(22,38,right?'Compact gauge field':['','String','Surface','Volume'][d]+' model',white,22,true)+tx(534,38,'d = '+d,mint,18,true,'end')
 g+=bar(22,56,538,56,line)+tx(24,87,'Energy / minimum',muted,17)
 const point=x=>[35+490*(x-.5)/1.15,267-216*(E(x)-1)]
 g+=bar(35,267,525,267,line)+path(points(100,t=>point(.5+t*1.15)),mint,3)+dot(...point(r),7,amber)
 g+=mid(280,302,'Size relative to balance   '+r.toFixed(2),white,18)
 g+=tx(24,343,right?'Ordinary gradients':'Wave',amber,17,true)+tx(535,343,right?'Mixed gradients':'Support',mint,17,true,'end')
 const h=30+500*d/(d+r**(d+1))
 g+=bar(30,366,530,366,mint,16)+bar(30,366,h,366,amber,16)
 g+=mid(280,416,'At balance    '+d+'  to  1',white,22,true)
 g+=mid(280,463,right?'The size parameter can still vary.':'Assumed costs   1/R   and   R to power '+d,muted,17)
 return svg(g,right?'Compact dimension':'Trial support')
}
function draw(s){
 if(s.scene>=5)return [false,true].map(r=>[pair,unwind,light,support][s.scene-5](s,r))
 return [false,true].map(right=>{
  const c=right?mint:amber,A=state(s,right),[head,foot]=caption(s,right,A)
  let g=tx(24,38,head,white,22,true)
  const tag=s.scene===4?'level '+(right?s.level:0):'k = '+A.k+'    n = '+s.n
  g+=tx(536,38,tag,c,17,true,'end')+bar(24,55,536,55,line)
  g+=s.scene===4?knot(s,A):globe(s,A,+right,c)
  g+=dial(s,A,right,c)+mid(280,469,foot,muted,17)
  return svg(g,head+'. Visibility '+Math.round(A.V*100)+' percent. Port '+Math.round(100*A.bright)+' percent.')
 })
}
return {draw,state,pose,spin,topics,base,profile,fibers}
})()
if(typeof module!=='undefined')module.exports=Turns
