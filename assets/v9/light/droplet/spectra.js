'use strict';
const Drop=(()=>{
 const M=typeof LoopModel!=='undefined'?LoopModel:require('../one-loop/model.js');
 const {sin,cos,abs,max,min,PI,hypot,atan2,floor,sqrt,log,exp}=Math;
 const {A,B,TAU,clamp,real,halfX,halfY}=M;
 const W=1440,H=810,cut=1440,viewX=1140,viewY=277,viewR=204;
 const pink=[246,106,170],gold=[255,171,71],cool=[58,224,255],white=[245,249,248],grey=[137,173,204];
 const stops=[[255,123,52],[255,213,86],[126,237,139],[32,227,222],[50,122,253],[151,89,250],[247,76,154],[255,123,52]];
 const spectrum=Array.from({length:2048},(_,i)=>{
   const x=i*7/2048,j=floor(x);
   return stops[j].map((a,k)=>a+(stops[j+1][k]-a)*M.smooth(x-j));
 });
 const color=f=>spectrum[floor((f-floor(f))*2048)%2048];
 const mix=(a,b,t)=>a.map((v,k)=>v+t*(b[k]-v));
 const hue=side=>side<0?gold:cool;
 const plus=(a,b,k=1)=>a.map((v,j)=>v+k*b[j]);
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 function painter(scale){
   const w=Math.round(W*scale),h=Math.round(H*scale),buf=new Uint8ClampedArray(w*h*4);
   new Uint32Array(buf.buffer).fill(0xff140c06);
   let start=0,end=Math.round(cut*scale);
   function area(right){start=right?Math.round(cut*scale):0;end=right?w:Math.round(cut*scale)}
   function add(i,j,c,k){
     const l=4*(i+j*w);
     buf[l]+=c[0]*k;buf[l+1]+=c[1]*k;buf[l+2]+=c[2]*k;
   }
   function glow(p,c,r,v){
     let x=p[0]*scale,y=p[1]*scale;r*=scale;
     const i0=max(start,floor(x-r)),i1=min(end-1,floor(x+r));
     for(let j=max(0,floor(y-r));j<=min(h-1,y+r);j++)for(let i=i0;i<=i1;i++){
       const k=1-((i-x)**2+(j-y)**2)/(r*r);
       if(k>0)add(i,j,c,k*k*k*v);
     }
   }
   function stroke(p,q,c,width=1,k=1){
     const x=p[0]*scale,y=p[1]*scale,dx=(q[0]-p[0])*scale,dy=(q[1]-p[1])*scale;
     const d=dx*dx+dy*dy;
     if(d>225){
       const n=Math.ceil(sqrt(d)/12);
       let a=p;
       for(let i=1;i<=n;i++){
         const b=[p[0]+(q[0]-p[0])*i/n,p[1]+(q[1]-p[1])*i/n];
         stroke(a,b,c,width,k);a=b;
       }
       return;
     }
     const r=.5+.5*width*scale,lo=max(start,floor(min(x,x+dx)-r)),hi=min(end-1,floor(max(x,x+dx)+r));
     for(let j=max(0,floor(min(y,y+dy)-r));j<=min(h-1,floor(max(y,y+dy)+r));j++){
       for(let i=lo;i<=hi;i++){
         const a=i-x,b=j-y,u=d?clamp((a*dx+b*dy)/d):0;
         const t=r-sqrt((a-u*dx)**2+(b-u*dy)**2);
         if(t>0)add(i,j,c,min(1,t)*k);
       }
     }
   }
   function ring(p,r,c,width=1,k=1,dash=0){
     const n=Math.ceil(r*2+25);
     let a=[p[0]+r,p[1]];
     for(let i=1;i<=n;i++){
       const t=TAU*i/n,b=[p[0]+r*cos(t),p[1]+r*sin(t)];
       if(!dash||i%dash<.55*dash)stroke(a,b,c,width,k);
       a=b;
     }
   }
   function pin(p,c,size=5){
     glow(p,c,size*7,.12);glow(p,c,size*3.6,.55);glow(p,c,size*2,1.1);
     glow(p,white,size*1.34,2);
   }
   function arrow(p,q,c,w=1.6,k=.95){
     const dx=q[0]-p[0],dy=q[1]-p[1],L=hypot(dx,dy);
     if(L<1)return;
     const f=min(.47,7/L);
     stroke(p,q,c,w,k);
     for(const sign of [-1,1])stroke(q,[q[0]-f*(dx+.54*dy*sign),q[1]-f*(dy-.54*dx*sign)],c,w,k);
   }
   return {buf,w,h,scale,glow,pin,ring,stroke,arrow,area};
 }
 const runs=typeof DATA!=='undefined'?DATA:require('./data.js');
 const ink='#f3f7ff',sub='#a7bdd7',blue='#5ce5ff',amber='#ffb467',rose='#ff8dbb';
 const titles=['Can a bridge pinch apart?','Does closure hold?','Where does the motion go?','Can the turn escape?'];
 const names={split:'Moving apart',still:'No initial flow',plain:'No internal turn',ring:'A closed vortex line',rest:'A round wall at rest',turn:'Internal rotation',push:'Amplitude kick',squeeze:'Compressed by 10%',gap:'Higher wave threshold',leak:'Open wave channel',weak:'Half coupling · open'};
 const pairs=[['split','still'],['ring','rest'],['turn','push'],['gap','leak']];
 const ends=[120,120,400,400];
 const decode=Array.from({length:256},(_,i)=>(i-128)*abs(i-128)/8836);
 function unpack(key){
   const d=runs[key];
   if(!d.pix){
     const u=atob(d.b);d.pix=new Float32Array(u.length);
     const stride=d.r.length===121?3:5;
     for(let j=0;j<u.length;j++)d.pix[j]=j%stride===stride-1?u.charCodeAt(j)/255:decode[u.charCodeAt(j)];
   }
   return d;
 }
 function note(ch,t){
   if(!ch)return t<3.6?'Both bridges start with opposite turns. Only the left starts moving apart.':
    t<5.2?'The left outline splits first. Watch for the bridge returning on the right.':
    t<11?'The right side reconnects. A faint bridge also returns on the left, below the threshold.':
    'The moving pair stays apart. Removing the initial flow lets the cores meet again.';
   if(ch===1)return t<4.4?'Two cuts through a single shrinking ring at left. A spherical wall pulls inward at right.':
    t<7.4?'The ring has vanished. A pulse is still moving through the center.':
    t<10.4?'Winding returns briefly. Neither shape stays as it began.':
    'The ring is gone. The wall leaves a smaller pulsing remnant as waves spread out.';
   if(ch===2)return t<5?'Same shape, same energy. The point on the left turns. The other moves along a line.':
    t<35?'The turning core keeps its size. Waves carry energy away from the kicked core.':
    'How the field moves matters. Almost all the rotating core’s energy stays close.';
   return t<6?'Same turn and coupling. Only the right side can radiate at the original frequency.':
    t<22?'The second field carries motion away. The turning region shrinks.':
    t<42?'Less than half of the original turn remains nearby on the right. The total is conserved.':
    'The turn survives far away in outgoing waves. What would keep it bound to the droplet?';
 }
 function render(ch,i,opt={}){
   const m=painter(1),items=[],t=i/5,last=ends[ch],keys=opt.keys||pairs[ch];
   const label=(x,y,s,z=20,c=ink,b=false,a='left')=>items.push(['text',x,y,s,z,c,b,a,false]);
   const line=(x,y,X,Y,c='#213851',w=1)=>items.push(['line',x,y,X,Y,c,w]);
   label(36,39,'0'+(ch+1)+'    /    '+titles[ch],32,ink,true);
   label(1400,39,'MODEL TIME     '+t.toFixed(1),21,sub,true,'right');
   line(36,72,1404,72);line(720,88,720,673);
   keys.forEach((key,k)=>{
     const {pix:d,r}=unpack(key),q=r[i],ring=key==='ring',ax=r.length===121,pair=ax&&!ring;
     const ox=38+700*k,cx=ox+332,cy=291,unit=pair?15:20;
     const inside=v=>pair?v.E7/r[0].E:v.E8/r[0].E;
     const other=v=>pair?v.mid/1.4:ring?v.wraps/3:r[0].Q?v.Q8/r[0].Q:v.E16out/r[0].E;
     const pct=x=>(100*x).toFixed(1)+'%';
     label(ox,103,names[key],25,ink,true);
     label(ox+660,103,pct(inside(q))+' nearby',23,blue,true,'right');
     const start=i*(ax?60*130*3:800);
     function sample(z,y,a){
       if(ax){
         let Z=clamp((abs(z)-.05)*5,0,128.9999),Y=clamp((abs(y)-.05)*5,0,58.9999);
         let h=floor(Z),j=floor(Y),l=start+3*(130*j+h)+a;Z-=h;Y-=j;
         return ((1-Y)*((1-Z)*d[l]+Z*d[l+3])+Y*((1-Z)*d[l+390]+Z*d[l+393]))*(a===1&&z<0?-1:1);
       }
       const R=max(0,min(158.999,sqrt(z*z+y*y)*10-1)),l=start+5*floor(R)+a;
       return d[l]+(R-floor(R))*(d[l+5]-d[l]);
     }
     for(let y=0;y<168;y++)for(let x=0;x<332;x++){
       let z=x/unit,h=y/unit,dist=sqrt(z*z+h*h);
       if(!ax&&dist>15.9)continue;
       let a=sample(z,h,0),b=sample(z,h,1),E=sample(z,h,ax?2:4);
       let amp=sqrt(a*a+b*b),ph=atan2(b,a)/TAU;
       const sh=!ax&&opt.wave&&ch===3;
       if(sh){a=sample(z,h,2);b=sample(z,h,3);amp=2*sqrt(a*a+b*b);ph=atan2(b,a)/TAU}
       const rim=pair?exp(-((amp-.5)**2)*1650):0;
       const field=opt.energy?0:min(1,amp**.76)*(ring?.25+.62*E:.70+.34*E);
       const edge=opt.energy?0:rim*.95,heat=E*(opt.energy?1.6:.82);
       const hot=color(.64-.68*E);
       for(let side=0;side<2;side++){
         const col=color(side&&ax?-ph:ph);
         const p=((cy-y)*W+cx+(side?-x:x))*4;
         const f=(1-.36*field)*heat;
         for(let l=0;l<3;l++){
           const v=6+6*l+(col[l]*field+hot[l]*f+edge*230)*(ax?1:clamp((15.9-dist)*.5));
           m.buf[p+l]=v;m.buf[p+l+8*y*W]=v;
         }
       }
     }
     if(!pair)m.ring([cx,cy],160,white,1,.52,18);
     else for(let j=-155;j<=155;j+=10)m.stroke([cx,cy+j],[cx,cy+j+3],white,1,.45);
     const trace=(j,sign)=>{
       const p=pair?r[j].center:0,l=pair?max(0,Math.round((p-.05)*5)):0;
       const u=ax?j*23400+l*3:j*800+(opt.wave&&ch===3?2:0);
       return [d[u],sign*d[u+1]];
     };
     const dial=[ox+97,578],R=52;
     for(let j=0;j<192;j++){
       const pos=n=>[dial[0]+R*cos(TAU*n/192),dial[1]-R*sin(TAU*n/192)];
       m.stroke(pos(j),pos(j+1),color(j/192),2,.9);
     }
     m.stroke([dial[0]-78,dial[1]],[dial[0]+78,dial[1]],grey,1,.6);
     m.stroke([dial[0],dial[1]-78],[dial[0],dial[1]+78],grey,1,.6);
     label(ox+163,594,'Re',14,sub);label(ox+108,506,'Im',14,sub);
     for(let sign of pair?[-1,1]:[1]){
       const col=sign>0?cool:gold;
       let prev;
       for(let j=max(0,i-56);j<=i;j++){
         const [u,v]=trace(j,sign),s=min(R,78/max(.01,hypot(u,v))),p=[dial[0]+s*u,dial[1]-s*v];
         if(prev)m.stroke(prev,p,col,2,(1-(i-j)/58)*.88);
         if(j===i){
           m.stroke(dial,p,col,1.5,.58);m.pin(p,col,4);
           m.pin([cx+sign*(pair?q.center*unit:0),cy],col,3.5);
         }
         prev=p;
       }
     }
     label(ox+97,672,pair?'Two core probes':'Center probe',16,sub,false,'center');
     let x=ox+232;
     label(x,493,'Energy nearby',18,blue,true);
     label(ox+660,493,pair?'Bridge   '+q.mid.toFixed(2):ring?'Vortex rings   '+q.wraps:r[0].Q?'Q nearby   '+pct(other(q)):'Beyond 16   '+pct(other(q)),18,amber,true,'right');
     const pt=(j,h)=>[x+424*j/last,642-h*119];
     for(let h of [0,.5,1])m.stroke(pt(0,h),pt(last,h),grey,1,.37);
     label(x-10,523,'100',14,sub,false,'right');label(x-10,642,'0',14,sub,false,'right');
     label(x,669,'0',16,sub);label(x+424,669,'t = '+last/5,16,sub,false,'right');
     for(let [fn,c] of [[other,gold],[inside,cool]]){
       for(let j=1;j<=i;j++)m.stroke(pt(j-1,fn(r[j-1])),pt(j,fn(r[j])),c,2.3,.95);
       m.pin(pt(i,fn(q)),c,3.6);
     }
     m.stroke(pt(i,0),pt(i,1.04),white,1,.5);
   });
   line(36,696,1404,696);
   const custom=keys.some((k,j)=>k!==pairs[ch][j]);
   label(36,733,custom?'Follow the probes below each field. The cyan curves track energy in the same model time.':note(ch,t),23,ink,true);
   label(36,777,(opt.energy?'Log energy density':opt.wave&&ch===3?'Second field phase':'Phase + energy')+'    /    '+['White at amplitude 0.5    ·    Bridge scale 0–1.4    ·    Energy within 7 of each core','Ring count 0–3    ·    Energy inside radius 8    ·    Different vacua','Energy inside radius 8    ·    Q measures internal rotation','Energy and Q inside radius 8    ·    Q measures internal rotation'][ch],18,sub);
   label(1400,777,'SCALAR MODEL',15,rose,true,'right');
   return {buf:m.buf,items};
 }
 return {render,runs,pairs,ends,names};
})();
if(typeof module!=='undefined')module.exports=Drop;
