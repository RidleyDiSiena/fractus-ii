'use strict'
const tau=2*Math.PI, sin=Math.sin, cos=Math.cos
const gold='#ffc16f',mint='#5ae8cb',iris='#beaaf9',ink='#f7f6f0',mute='#a6bfd2',grid='#314559',bg='#102034'
const chapters=['Find the balance','Follow two laps','Look inside the wall','Stretch and release','The ordinary loop']
const defaults={lat:0,ri:0,ai:1,stretch:0,mode:0}
const label=(x,y,t,c=ink,size=18,b=false,anchor='start')=>`<text x="${Math.round(x)}" y="${Math.round(y)}" text-anchor="${anchor}" font-size="${size}" font-family="system-ui,sans-serif" font-weight="${b?700:400}" fill="${c}">${t}</text>`
const line=(x,y,a,b,c=grid,w=1,op=1)=>`<path d="M${x} ${y}L${a} ${b}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`
const dot=(x,y,r,c,op=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${op}"/>`
const ring=(x,y,r,c,w=1,op=1)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" fill="none" stroke-width="${w}" opacity="${op}"/>`
const path=(p,c,w=2,op=1,fill='none')=>p.length<2?'':`<path d="M${p.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join('L')}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" opacity="${op}" fill="${fill}"/>`
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i/(n-1),i))
function box(w,s){
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="480" viewBox="0 0 ${w} 480"><rect width="${w}" height="480" fill="${bg}"/>${s}</svg>`
}
const head=(t,c=ink)=>label(24,36,t,c,21,true)
const legend=(x,y,c,t)=>dot(x,y-6,5,c)+label(x+13,y,t,c,17,true)
function row(y,k,v,c=ink){
 return label(23,y,k,mute,17)+label(391,y,v,c,19,true,'end')
}
function bar(y,k,f,c,v){
 return row(y,k,v,c)+line(29,y+18,385,y+18,grid,10)+line(29,y+18,29+356*f,y+18,c,10)
}
const ratio=x=>4/3*(1+x*x*x/2)
const potential=x=>1/x+x*x/2
const radius=u=>1.5-.8*u
function sphere(R,lat=0,angle=0,orbits=false){
 const cx=292,cy=241,tilt=.36
 const project=(l,p)=>[cx+R*cos(l)*cos(p),cy-R*(sin(l)*cos(tilt)+cos(l)*sin(p)*sin(tilt))]
 const front=(l,p)=>sin(l)*sin(tilt)-cos(l)*sin(p)*cos(tilt)>0
 const trace=(l,a=0,b=tau)=>seq(81,t=>project(l,a+(b-a)*t))
 let z='<defs><radialGradient id="sea" cx="35%" cy="28%" r="72%"><stop offset="0%" stop-color="#297673"/><stop offset="65%" stop-color="#153955"/><stop offset="90%" stop-color="#0a1d31"/><stop offset="100%" stop-color="#22556a"/></radialGradient></defs>'
 z+=ring(cx,cy,R+9,mint,14,.035)+ring(cx,cy,R+3,mint,5,.09)+dot(cx,cy,R,'url(#sea)')+ring(cx,cy,R,'#66c5c2',1.8,.8)
 for(let i=-5;i<=5;i++)z+=path(trace(i*tau/24),'#7bc5cf',1,.24)
 for(let i=0;i<12;i++)z+=path(seq(51,t=>project((t-.5)*Math.PI,i*tau/12)),'#87c8cc',1,.17)
 z+=line(cx,cy-R-21,cx,cy+R+21,'#94d3e5',1.2,.6)
 if(orbits){
    const l=lat*tau/360
    z+=path(trace(l),mint,2.4,.65)
    const mark=(a,c,sz)=>{
       let p=project(l,a),b=front(l,a)?1:.65
       let t=path(trace(l,a-.46,a),c,4,b)
       return t+dot(...p,sz+7,c,.18*b)+dot(...p,sz,c,b)+dot(...p,sz*.4,bg)
    }
    z+=mark(angle,mint,9)+mark(angle/2,gold,6)
    z+=label(552,84,lat+'° N',mute,16,false,'end')
 }else{
    const direction=R>120?-1:1
    for(let i=0;i<8;i++){
       const a=(i+.5)*tau/8
       const xy=(d,j=0)=>[cx+d*cos(a)-j*sin(a),cy+d*sin(a)+j*cos(a)]
       const c=direction<0?gold:mint
       let h=Math.abs(R-120)<.2?0:Math.abs(R-120)*.55+14
       if(h>0){const start=direction<0?R+10+h:R+10,end=start+h*direction
        z+=line(...xy(start),...xy(end),c,2.5)+line(...xy(end),...xy(end-8*direction,5),c,2.5)+line(...xy(end),...xy(end-8*direction,-5),c,2.5)}
    }
    z+=ring(cx,cy,120,ink,1.5,.6)+line(cx,cy,cx+R,cy,ink,2)+dot(cx,cy,4,ink)+dot(cx+R,cy,4,ink)
 }
 return z
}
function balance(u){
 const x=radius(u),v=potential(x),k=ratio(x)
 let L=head('A charged mode on a neutral wall')+sphere(120*x)
 const sense=Math.abs(1-x)<1e-5?'In balance':x>1?'Tension pulls inward':'The wave pushes outward'
 L+=label(292,442,sense,x===1?ink:x>1?gold:mint,21,true,'middle')+label(292,467,'White circle marks the minimum energy radius.',mute,16,false,'middle')
 let A=head('Energy at a fixed radius')+row(76,'Radius / balanced radius',x.toFixed(2))
 const X=r=>33+347*(r-.65)/.9,Y=e=>215-183*(e-1.5)
 A+=line(32,215,381,215)+line(X(1),115,X(1),223,mute)+path(seq(90,t=>[X(.65+.9*t),Y(potential(.65+.9*t))]),iris,3)+dot(X(x),Y(v),7,ink)
 A+=label(X(1),242,'1.00',mute,16,false,'middle')+label(380,242,'radius',mute,16,false,'end')
 A+=bar(278,'Wave',1/x/v,mint,(100/x/v).toFixed(1)+'%')+bar(337,'Wall',x*x/2/v,gold,(50*x*x/v).toFixed(1)+'%')
 A+=line(23,384,390,384)+row(420,'Charge / energy speed',k.toFixed(3)+' ×',iris)+label(24,456,'Compare stationary snapshots.',mute,17)
 return [box(584,L),box(414,A)]
}
function laps(u,s){
 const angle=2*tau*u,phase=angle/2*cos(s.lat*tau/360)**2
 let L=head('Current directions on the shell')+sphere(170,s.lat,angle,true)
 L+=legend(26,451,mint,'Charge   '+(2*u).toFixed(2)+(u===.5?' lap':' laps')+'')+legend(314,451,gold,'Energy   '+u.toFixed(2)+(u===1?' lap':' laps')+'')
 let A=head('Parallel transport')+label(24,68,'Relative to the local mode',mute,17)
 const cx=207,cy=172
 const xy=(p,r=72)=>[cx+r*cos(p),cy+r*sin(p)]
 A+=ring(cx,cy,72,grid,3)+line(135,cy,279,cy,grid)+line(cx,100,cx,244,grid)
 A+=path(seq(65,t=>xy(phase*t)),iris,4)+line(cx,cy,...xy(phase),iris,3)+dot(...xy(phase),8,iris)+dot(cx,cy,4,ink)
 A+=label(100,179,'−1',iris,18,true,'middle')+label(315,179,'+1',iris,18,true,'middle')
 A+=row(283,'Geometric phase',phase<.00001?'0°':'−'+Math.round(phase*360/tau)+'°',iris)
 A+=row(323,'Spin projection','+½ ℏ')+row(363,'Charge speed',(cos(s.lat*tau/360)).toFixed(3)+' c',mint)+row(403,'Energy speed',(.5*cos(s.lat*tau/360)).toFixed(3)+' c',gold)
 A+=line(24,423,390,423)+label(24,455,s.lat===0?'A minus sign after one lap.':'The loop matters for the sign.',mute,17)
 return [box(584,L),box(414,A)]
}
function plot(x,y,w,h,v,lo,hi,c,op=1){
 return path(v.map((n,i)=>[x+w*i/(v.length-1),y+h*(hi-n)/(hi-lo)]),c,2.8,op)
}
function scan(u,s){
 const k=s.ri*3+s.ai, fields=study.profiles[k],a=study.stats[k]
 const i=Math.round(120*u),x=43+504*i/120
 let L=head('Cut through the equator')+legend(45,79,mint,'Charge speed')+legend(306,79,gold,'Energy speed')
 for(let j=0;j<=2;j++)L+=line(43,105+90*j,547,105+90*j)+label(34,111+90*j,['c','½','0'][j],mute,16,false,'end')
 L+=plot(43,105,504,180,fields[0],0,1,mint)+plot(43,105,504,180,fields[1],0,1,gold)
 L+=plot(43,337,504,90,fields[2],0,1,mint,.7)+plot(43,337,504,90,fields[3],0,1,gold,.7)
 L+=line(43,427,547,427)+line(x,90,x,285,ink,1.5,.8)+line(x,330,x,427,ink,1.5,.8)+dot(x,285-180*fields[0][i],6,mint)+dot(x,285-180*fields[1][i],6,gold)
 L+=label(43,320,'Wave and wall profiles, each scaled to its peak',mute,17)
 for(let j=0;j<=2;j++)L+=label(43+252*j,457,['Inside','Nominal radius','Outside'][j],mute,16,false,['start','middle','end'][j])
 let A=head('Finite thickness')+row(75,'Nominal radius',String(a.R))+row(112,'Width parameter a',String(a.a))
 A+=line(24,135,390,135)+row(173,'Local speed ratio',(fields[0][i]/fields[1][i]).toFixed(3)+' ×',iris)
 A+=row(214,'Across the layer',a.column_ratio.toFixed(4)+' ×')+row(255,'Magnetic factor',a.g.toFixed(6))+row(296,'Phase per lap','−'+(180*a.phase_in_pi).toFixed(2)+'°')
 A+=line(24,326,390,326)+label(24,369,'A global ratio near two can',mute,18)+label(24,398,'hide different speeds within',mute,18)+label(24,427,'the thickness of the wall.',mute,18)
 return [box(584,L),box(414,A)]
}
function release(u,s){
 const i=Math.round(140*u),series=study.plots[s.stretch],f=series[i],baseline=study.plots[2][i]
 let L=head('A radial slice after release')+legend(42,75,mint,'Charge per unit radius')+legend(351,75,gold,'Scalar field')
 L+=line(43,232,547,232)+line(43,412,547,412)+line(43,340,547,340)+line(43,268,547,268)
 for(let j=0;j<3;j++)L+=label(34,273+72*j,['1','0','−1'][j],mute,15,false,'end')
 for(const k of [4,5])for(let b of [baseline,f])L+=plot(43,k===4?253.6:90,504,k===4?172.8:142,b[k],k===4?-1.2:0,k===4?1.2:.62,b===f?(k===4?gold:mint):mute,b===f?1:.5)
 for(let j=0;j<=4;j++)L+=label(43+126*j,441,4*j,mute,16,false,'middle')
 L+=label(290,467,'Radius    /    pale curves show the untouched shell',mute,16,false,'middle')
 let A=head('Mean charge radius')+row(78,'Time',f[0].toFixed(1)+' / 14')
 const X=j=>37+338*j/140,Y=v=>246-115*(v-7.5)
 for(let l of [7.5,8,8.5])A+=line(37,Y(l),375,Y(l))+label(31,Y(l)+5,l,mute,14,false,'end')
 for(let k of [2,1,0]){
 const rr=study.plots[k].slice(0,i+1).map((r,j)=>[X(j),Y(r[1])])
 A+=path(rr,[mint,iris,gold][k],k===s.stretch?3:2,k===s.stretch?1:.5)
 }
 A+=dot(X(i),Y(f[1]),6,ink)+legend(37,324,mint,'1%')+legend(144,324,iris,'0.1%')+legend(265,324,gold,'0%')
 A+=line(24,349,390,349)+row(387,'Selected radius',f[1].toFixed(4))+row(423,'Magnetic moment / q',f[3].toFixed(4))+label(23,458,'Simulation units throughout.',mute,16)
 return [box(584,L),box(414,A)]
}
const draw=(k,u,s=defaults)=>[balance,laps,scan,release,loop][k](u,s)
function loop(u,s){
 const a=[.5,1,1.5][s.mode],b=s.mode===1?0:.5
 const t=tau*2*u,v=a/Math.hypot(a,b),xy=(p,r)=>[292+r*cos(p),232-r*sin(p)]
 let L=head('A loop of two scalar components')
 L+=ring(292,232,155,'#1b4353',40)+ring(292,232,155,'#79a8b7',1,.6)
 for(let i=0;i<32;i++){
    let p=i*tau/32, [x,y]=xy(p,155)
    L+=line(x-13*cos(p*b),y+13*sin(p*b),x+13*cos(p*b),y-13*sin(p*b),'#9edac9',2,.68)
 }
 const [x,y]=xy(t,155)
 L+=path(seq(41,q=>xy(t-.4*q,155)),mint,3)+dot(x,y,22,bg)+ring(x,y,22,mint,2)+line(x-14*cos(b*t),y+14*sin(b*t),x+14*cos(b*t),y-14*sin(b*t),mint,3)+dot(x+14*cos(b*t),y-14*sin(b*t),5,mint)
 L+=label(292,164,'Wave phase',iris,17,true,'middle')+ring(292,232,47,grid,2)+line(292,232,292+47*cos(a*t),232-47*sin(a*t),iris,3)+dot(292+47*cos(a*t),232-47*sin(a*t),7,iris)+label(292,310,Math.round(a*t*360/tau)+'°',iris,18,true,'middle')
 L+=label(292,441,'Green tracks an orientation along the loop.',mint,17,true,'middle')+label(292,465,'The tip and the phase can reverse together.',mute,16,false,'middle')
 let A=head('What comes back?')+row(81,'Distance around loop',(2*u).toFixed(2)+' laps')+row(119,'Orientation turn',Math.round(2*u*b*360)+'°',mint)+row(157,'Phase advance',Math.round(2*u*a*360)+'°',iris)
 A+=line(23,181,391,181)+row(218,'Mean angular momentum',a.toFixed(1)+' ℏ')+row(256,'Charge speed',v.toFixed(3)+' c',mint)+row(294,'Energy speed',(v/2).toFixed(3)+' c',gold)
 A+=line(23,321,391,321)+row(359,'Phase factor after one lap',s.mode===1?'+1':'−1',iris)+row(398,'Rotate whole field by 360°','+1',gold)+label(24,450,'A spinor would give −1 here.',mute,18)
 return [box(584,L),box(414,A)]
}
