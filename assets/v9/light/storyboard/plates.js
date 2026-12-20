"use strict";
const Plates=(()=>{
 const {PI,cos,sin,sqrt,abs,hypot}=Math, tau=2*PI;
 const cyan='#74e6df', gold='#ffba76', white='#f5f5ec', muted='#acc2d4', line='#304758', bg='#06101b';
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const num=x=>Math.round(x*100)/100;
 function label(x,y,str,size=17,color=white,anchor='middle',etc=''){
   return '<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" text-anchor="'+anchor+'" '+etc+'>'+str+'</text>';
 }
 function path(d,c,w=1,opacity=1,extra=''){
   return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" opacity="'+opacity+'" '+extra+'/>';
 }
 function circle(x,y,r,c=muted,fill='none',w=1,o=1){
   return '<circle cx="'+num(x)+'" cy="'+num(y)+'" r="'+num(r)+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'" opacity="'+o+'"/>';
 }
 function arrow(x,y,dx,dy,c,w=2,h=7,o=1){
   const len=hypot(dx,dy);
   if(len<.001)return '';
   const a=num(Math.atan2(dy,dx)*180/PI);
   h=Math.min(h,len*.5);
   return '<g transform="translate('+num(x)+' '+num(y)+') rotate('+a+')" opacity="'+o+'">'+path('M0 0H'+num(len-h*.6),c,w)+'<path fill="'+c+'" d="M'+num(len)+' 0l-'+num(h)+' '+num(.55*h)+'v-'+num(1.1*h)+'Z"/></g>';
 }
 function pane(title,art,caption){
   return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+title+' · '+caption+'" viewBox="0 0 520 302" width="520" height="302" font-family="Arial, sans-serif"><rect width="520" height="302" fill="'+bg+'"/>'+label(22,29,title.toUpperCase(),14,muted,'start','letter-spacing="1.6"')+art+label(260,282,caption,17)+'</svg>';
 }
 function globe(x,y,r,c){
   return circle(x,y,r,line,'#0d2030')+seq(3,i=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+num(r*(i+.45)/3.2)+'" fill="none" stroke="'+line+'"/>')+seq(5,i=>path('M'+num(x+r*(i-2)*.36)+' '+num(y-r*sqrt(1-((i-2)*.36)**2))+'v'+num(2*r*sqrt(1-((i-2)*.36)**2)),line))+circle(x,y,r,c);
 }
 function field(t,split){
   const u=split?t*abs(t):-t*t;
   const roots=u<0?[]:u===0?[0]:[-sqrt(u),sqrt(u)];
   return {u,roots,degree:side=>abs(u-.04)<1e-9?null:u>.04?side:0};
 }
 function probe(u,side,a){
   const x=.65*side+.45*cos(a),y=.45*sin(a),p=x*x-u,m=hypot(p,y);
   return {x,y,nx:m<1e-9?null:p/m,ny:m<1e-9?null:y/m};
 }
 function closeup(t,split,deg){
   const {u,roots,degree}=field(t,split),a=deg*PI/180;
   // Physical slice. Arrow length is compressed to make the small vectors legible.
   let left=seq(11,j=>seq(23,i=>{
     const x=(i-11)/8,y=(5-j)/8,p=x*x-u,m=hypot(p,y),s=17/(.28+m);
     if((j===5 && i===11) || (j<=1 && Math.abs(i-11)===5))return '';
     if(i===11 && j===4)return arrow(260-p*s/2,131+y*s/2,p*s,-y*s,white,2,5);
     return arrow(260+160*x-p*s/2,151-y*160+y*s/2,p*s,-y*s,'#93bcd0',1.55,4,.42+.52/(1+m));
   }));
   let right='';
   for(const side of [-1,1]){
     const cx=260+104*side,cy=151,X=260+side*119,Y=144,r=78;
     const c=side<0?gold:cyan,id=side<0?'A':'B',d=degree(side),q=probe(u,side,a);
     left+=circle(cx,cy,72,c,c,1,.07)+circle(cx,cy,72,c,'none',1.8)
       +label(cx,66,id,18,c)+circle(260+160*q.x,cy-160*q.y,5,bg,white,1.6);
     right+=globe(X,Y,r,line);
     // The azimuth about axis 1 is unchanged. Project sampled directions on
     // the visible hemisphere. Each meridian uses the same physical azimuth.
     const samples=Array.from({length:161},(_,i)=>probe(u,side,PI*i/160)).filter(p=>p.nx!==null);
     const minX=Math.min(...samples.map(p=>p.nx)),maxX=Math.max(...samples.map(p=>p.nx));
     right+=seq(14,j=>{
       const f=cos(PI*j/13);
       return path(samples.map(({nx,ny},k)=>(k?'L':'M')+num(X+r*nx)+' '+num(Y-r*ny*f)).join(''),c,j===0||j===13?2:1,.7);
     });
     right+=seq(23,j=>{
       const b=minX+(maxX-minX)*j/22,h=r*sqrt(Math.max(0,1-b*b));
       return path('M'+num(X+r*b)+' '+num(Y-h)+'v'+num(2*h),c,1.35,.65);
     });
     if(d){
       // Increasing physical angle moves counterclockwise from the right.
       right+=arrow(X+14*d,Y-r,-28*d,0,white,2.5,9)+arrow(X-14*d,Y+r,28*d,0,white,2.5,9);
     }
     if(q.nx!==null){
       right+=arrow(X,Y,q.nx*r,-q.ny*r,white,2.4,10)+circle(X+r*q.nx,Y-r*q.ny,5,bg,white,1.6);
     }else right+=label(X,Y+5,'no direction',16);
     right+=label(X,250,id+'   ·   '+(d===null?'undefined':d===1?'degree +1':d===-1?'degree −1':'degree 0'),18,c);
   }
   left+=arrow(260+23*u,151,-46*u,0,white,3,7);
   for(const x of roots)left+=circle(260+160*x,151,6,white,bg,2);
   const center=abs(u)<1e-10?'length 0   ·   no direction':('length '+abs(u).toFixed(4)+(u<0?'   →':'   ←'));
   const cap=degree(1)===null?'Zeros on the surfaces':degree(1)?'Both cover the sphere in opposite senses':'Only part of each sphere is covered';
   return [pane('Physical space   /   central slice',left,'At the midpoint   ·   '+center),pane('Internal space   /   field directions',right,cap)];
 }
 function packet(j,center,angle,scale=1){
   const c=j?gold:cyan;
   const em=typeof EM==='undefined'?require('../waves/fields.js'):EM;
   const beam=em.beam(1,j);
   let d='',lines='';
   for(let i=-153;i<=153;i++){
     const v=i/60,amp=cos(PI*v/5.1)**2;
     const E=em.vectors(beam,-tau*v,amp)[0];
     const y=(E[1]+E[2])*64;
     d+=(i===-153?'M':'L')+i+' '+num(y);
     if(i%4===0)lines+=path('M'+i+' 0v'+num(y),c,1,.44);
   }
   return '<g transform="translate('+center+') rotate('+angle+') scale('+scale+')">'+path('M-172 0H172',line)+lines+path(d,c,2.6)+arrow(124,0,52,0,c,2,9)+'</g>';
 }
 function propagation(){
   return [pane('Incoming   /   two real photons',packet(0,'139 124',0,.73)+packet(1,'381 184',180,.73)+label(64,68,'γ₁',24,cyan)+label(456,244,'γ₂',24,gold),'Two transverse modes   ·   drawn apart for clarity'),
    pane('Head-on   /   momentum balance',arrow(65,122,195,0,cyan,4,15)+arrow(455,179,-195,0,gold,4,15)+path('M260 75V218',muted,1,1,'stroke-dasharray="4 6"')+label(160,99,'600 keV',20,cyan)+label(360,212,'600 keV',20,gold),'Net momentum zero   ·   energy 1,200 keV')];
 }
 function overlap(theta){
   const W=1200*sin(theta*PI/360),s=420/1200;
   let rays=seq(2,j=>{
     const a=(j?1:-1)*theta/2;
     return '<g transform="translate(260 151) rotate('+a+')">'+path('M-95 0H102',line,1,1,'stroke-dasharray="4,5"')+packet(j,'0 0',0,.54)+arrow(-106,0,33,0,j?gold:cyan,2,8)+'</g>';
   });
   const cutoff=50+1022*s;
   return [pane('Overlap   /   paths in the lab',rays+circle(260,151,4,white,white),theta+'° between the incoming directions'),
     pane('Energy in the center of momentum',label(260,106,W.toFixed(1)+' keV',36,W<1022?gold:cyan)+path('M50 162h420',line,14)+path('M50 162h'+num(W*s),W<1022?gold:cyan,14)+path('M'+cutoff+' 137v55',white,2)+label(50,199,'0',15,muted)+label(cutoff,218,'1,022 keV',16),'Free pair   ·   '+(W<1022?'below threshold':'allowed'))];
 }
 // Fixed head-on values from waves/rates.js at 520 keV. Checked in verify.cjs.
 const linearRate=angle=>5.070616679+85.202138681*sin(angle*PI/180)**2;
 function engage(angle){
   const rate=linearRate(angle);
   let d=seq(91,i=>(i?'L':'M')+num(60+i*4.5)+' '+num(222-1.8*(linearRate(i))));
   return [pane('Polarization   /   looking along the beams',circle(260,149,85,line)+path('M167 149H353',cyan,6)+path('M184 149H336',gold,3,1,'transform="rotate('+(-angle)+' 260 149)"')+circle(260,149,4,white,white),angle+'° between the electric axes'),
     pane('Pair cross section   /   millibarns',path('M60 48V222H465',line,2)+path('M60 60H465',line)+label(43,65,'90',15,muted)+label(43,227,'0',15,muted)+label(60,245,'0°',15,muted)+label(465,245,'90°',15,muted)+path(d,cyan,3)+circle(60+4.5*angle,222-1.8*rate,6,white,gold,2),rate.toFixed(2)+' mb   ·   head-on at 520 keV each')];
 }
 function gap(){
   return [pane('Before   /   radiation only',globe(260,146,95,muted)+packet(0,'198 146',0,.5)+packet(1,'322 146',180,.5),'Electric flux through any closed sphere   ·   0'),
     pane('Proposed closure   /   unknown',path('M130 72H88V224H130M390 72H432V224H390',muted,2)+label(260,164,'?',56,gold),'Which field would carry the charge?')];
 }
 function outgoing(persistent){
   let art=globe(260,148,107,muted);
   for(const s of [-1,1]){
     const x=260+s*54,c=s===1?'#cab2ff':'#8dcaff';
     art+=circle(x,148,42,c,'none',2)+label(x,155,s===1?'e⁺':'e⁻',25,c);
     if(!persistent)art+=arrow(260+s*102,148,s*90,0,c,3,12);
   }
   const side=seq(2,i=>{
     const x=139+i*242,c=i?'#cab2ff':'#8dcaff';
     return globe(x,143,72,c)+label(x,152,i?'+1':'−1',30,c)+label(x,243,i?'positron':'electron',17,c);
   });
   const rows=[['One electron','−1','photons','0'],['One positron','+1','photons','0'],['Together','0','two photons','0']];
   const ledger=rows.map(([name,q,result,v],i)=>{
     const y=88+63*i,c=i===2?cyan:gold;
     return label(30,y,name,17,white,'start')+label(185,y,q,20,c)+label(260,y,i===2?'→':'≠',23,c)+label(312,y,result,17,white,'start')+label(477,y,v,20,c);
   }).join('');
   return [pane(persistent?'A pair   /   total electric charge':'Separation   /   center of momentum',art,persistent?'A common surface still reads zero':'Equal masses   ·   opposite momenta'),
     persistent?pane('Can charge balance?   /   in units of e',ledger,'Only the pair can turn entirely into light'):pane('Separate spheres   /   electric flux',side,'Flux × ε₀/e   ·   each particle has spin ½')];
 }
 return {linearRate,field,probe,closeup,propagation,overlap,engage,gap,outgoing};
})();
if(typeof module!=='undefined')module.exports=Plates;
