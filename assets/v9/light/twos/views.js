const tau=2*Math.PI, C='#69e5d2', A='#ffbe78', P='#bea8ff', W='#f2f3f9', M='#adbed1', K='#2c4256'
const base={n:2,sign:-1,turn:2,b:0,mix:0,g:2}
function calc(s,u){
 const x=tau*u,E=1/Math.sqrt(1-s.b**2)
 return {x,E,port:(1+Math.cos(s.turn*x/2))/2, mismatch:Math.hypot(1-s.sign*Math.cos(tau/s.n),Math.sin(tau/s.n)),
 right:s.mix?(1-s.b**2)*Math.sin(E*x)**2:(1+s.b)/2}
}
function panels(s,u){
 const {x,port,mismatch,right}=calc(s,u), pct=x=>Math.round(x*100)+'%'
 const line=(x,y,X,Y,c=K,w=2)=>`<path d="M${x} ${y} L${X} ${Y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const ring=(x,y,r,c=K,w=1.6)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="${w}" fill="none"/>`
 const txt=(x,y,t,c=W,size=16,b=0,align='start')=>`<text x="${x}" y="${y}" fill="${c}" font-family="system-ui,sans-serif" font-size="${size}" font-weight="${b?700:400}" text-anchor="${align}">${t}</text>`
 const bar=(y,t,f,c,v)=>txt(22,y,t,c,16,1)+txt(338,y,v,W,16,1,'end')+line(27,y+17,333,y+17,K,10)+(f>1e-5?line(27,y+17,27+306*f,y+17,c,10):'')
 function dial(X,Y,r,t,c,arm=true){
   let z=ring(X,Y,r)
   for(let i=0;i<12;i++)z+=dot(X+r*Math.cos(i*tau/12),Y+r*Math.sin(i*tau/12),i%3?1.4:2.6,M)
   let a=X+r*Math.cos(t),b=Y+r*Math.sin(t)
   return z+(arm?line(X,Y,a,b,c,3):'')+dot(a,b,8,c)
 }
 function card(title,body,a,b){
 return '<svg xmlns="http://www.w3.org/2000/svg" width="360" height="272" viewBox="0 0 360 272"><rect width="360" height="272" fill="#102032" rx="14"/>'+txt(20,30,title,W,19,1)+body+line(20,204,340,204)+txt(20,230,a,W,16,1)+txt(20,254,b,M,15)+'</svg>'
 }
 const legend=(y,t,c)=>txt(174,y,t,c,16,1)
 let phase=dial(89,119,62,2*x,C)+dial(89,119,37,x,A)+dot(89,119,4,W)+legend(82,'Phase   ×1',A)+legend(111,'Frame   ×2',C)+txt(174,147,'Spin axis fixed',M)+txt(174,171,'Rest mode',M)
 let rot=dial(89,119,62,x*s.turn,C)+dial(89,119,37,x*s.turn/2,A)+dot(89,119,4,W)+legend(81,'Turn   '+Math.round(u*s.turn*360)+'°',C)+legend(108,'Spinor   '+Math.round(u*s.turn*180)+'°',A)+txt(174,147,'Bright port   '+pct(port),W,16)+line(180,169,327,169,K,9)+(port>1e-5?line(180,169,180+147*port,169,A,9):'')
 let fold=dial(89,119,62,x*s.n,P,false)+dial(89,119,37,x,A)+legend(81,(s.n*u).toFixed(2)+' laps',P)+legend(109,'Wave   '+Math.round(u*360)+'°',A)+txt(174,148,'After one lap',M)+txt(174,173,Math.round(360/s.n)+'° , sign '+(s.sign<0?'−1':'+1'),W)
 let chiral=bar(87,'Left',1-right,P,pct(1-right))+bar(153,'Right',right,C,pct(right))
 // Same linear scale for both bar lengths, including the anomaly.
 let mu=bar(79,'One stream',1/2.1,P,'1')+bar(141,'Response',s.g/2.1,A,s.g===2.00231930436118?'2.002319…':s.g.toFixed(1))
 const a=93+65*Math.cos(2*x),b=120-22*Math.sin(2*x)
 let axes='<ellipse cx="93" cy="120" rx="65" ry="22" stroke="'+K+'" fill="none" stroke-width="2"/>'+line(93,53,93,187,K)+line(93,120,93,61,C,4)+dot(93,61,7,C)+line(93,120,93,179,P,4)+dot(93,179,7,P)+line(93,120,a,b,A,3)+dot(a,b,7,A)+dot(93,120,4,W)+legend(72,'Right   +z',C)+legend(99,'Left      −z',P)+legend(140,'Helix tangent',A)+txt(174,166,'In the xy plane',M)
 return [
 card('01    Hestenes’s frame',phase,'One phase cycle, two turns','The axes track a chosen phase.'),
 card('02    Rotate one arm',rot,'Imposed spatial rotation','Only a relative sign is visible.'),
 card('03    Fold one wave',fold,mismatch<1e-8?'One lap closes with this sign':'One lap fails with this sign','Circle estimate   J / ℏ = '+(1/s.n).toFixed(3)),
 card('04    Chiral weights',chiral,s.mix?'Pure left start, both energies':'Positive energy only',s.mix?'A beat needs both energy signs.':'Mass couples steady weights.'),
 card('05    Directions at rest',axes,'Opposite along the spin axis','The proposed helix is transverse.'),
 card('06    Magnetic factor |g|',mu,s.g===2?'Minimal Dirac coupling':s.g===1?'Matched charge and mass flow':'Electron measurement','A ratio, independent of playback.')
 ]
}
if(typeof module!=='undefined')module.exports={panels,calc,base}
