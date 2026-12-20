'use strict';
const Birth=(()=>{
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
 const ends=[90,30,120,320],times=(ch,i)=>ch===0?i:i/5+(ch===3?24:0);
 const decode=Array.from({length:256},(_,i)=>(i-128)*abs(i-128)/8100);
 function unpack(key){
   const d=runs[key];
   if(!d.pix){
     const u=atob(d.b);d.pix=new Float32Array(u.length);
     for(let j=0;j<u.length;j++)d.pix[j]=j%4===2?u.charCodeAt(j)/255:decode[u.charCodeAt(j)];
   }
   return d;
 }
 function render(ch,i,opt={}){
   const m=painter(1),items=[],t=times(ch,i),last=ends[ch],mode=opt.mode||0,layer=opt.layer||0;
   const label=(x,y,s,z=20,c=ink,b=false,a='left')=>items.push(['text',x,y,s,z,c,b,a,false]);
   const line=(x,y,X,Y,c='#213851',w=1)=>items.push(['line',x,y,X,Y,c,w]);
   const center=(x,y,s,z=20,c=ink,b=false)=>label(x,y,s,z,c,b,'center');
   label(36,39,'0'+(ch+1)+'    /    '+['What must the spins add up to?','A neck with no turn','Can opposite turns begin from zero?','Does the turn stay with the core?'][ch],31,ink,true);
   label(1400,39,ch?'MODEL TIME     '+t.toFixed(1):'BOTH ANALYZERS     '+i+'°',20,sub,true,'right');
   line(36,72,1404,72);line(36,696,1404,696);
   function end(note,legend){
     label(36,733,note,23,ink,true);label(36,777,legend,18,sub);
     label(1400,777,ch?'SCALAR MODEL':'QUANTUM RULE',15,rose,true,'right');
     return {buf:m.buf,items};
   }
   if(!ch){
     center(720,108,'INCOMING    /    Two photons with helicity +1, traveling in opposite directions',21,sub,true);
     for(const sign of [-1,1]){
       const X=720+sign*380,c=sign<0?cool:gold;
       m.arrow([X+sign*238,205],[X-sign*238,205],c,2.6);
       for(let j=0;j<420;j++){
         const x=j-210,p=x/22+i*.083,env=exp(-x*x/18000);
         let pt=[X+sign*x,205+54*env*sin(p)],col=color(p/TAU);
         m.glow(pt,col,9,.11);m.glow(pt,col,2.3,1);
       }
       center(X,295,sign<0?'Along +z     ·     +1':'Along −z     ·     −1',21,sign<0?blue:amber,true);
     }
     center(720,192,'Jz = 0',31,ink,true);center(720,231,'+1 − 1',18,sub);
     line(39,329,1400,329);
     center(720,362,'OUTGOING    /    How often would both spins read opposite along the same tilted axis?',21,sub,true);
     for(let k=0;k<2;k++){
       let x=198+700*k,y=516,a=i*PI/180,c=k?gold:cool;
       m.ring([x,y],96,grey,1,.7,12);
       for(let j=0;j<=i;j++){
         let p=j*PI/180;m.glow([x+96*sin(p),y-96*cos(p)],color(j/110),3,.6);
       }
       for(let s of [-1,1]){
         m.stroke([x,y],[x,y+s*100],grey,1,.6);
         m.arrow([x,y],[x+s*85*sin(a),y-s*85*cos(a)],c,3);
       }
       m.pin([x,y],c,5);
       const p=k?1-.5*sin(a)**2:1;
       label(x+146,454,k?'Random opposite z spins':'Spin-zero singlet',22,ink,true);
       label(x+146,511,(100*p).toFixed(1)+'%',44,k?amber:blue,true);
       m.stroke([x+146,568],[x+470,568],grey,10,.3);m.stroke([x+146,568],[x+146+324*p,568],c,10,.95);
       center(x+148,654,k?'Comparison state':'Leading channel near threshold',19,sub);
     }
     return end(i<20?'Two spin halves can combine to zero. Test the relationship by turning both measuring axes.':
       'Opposite readings along one axis are easy to copy. The singlet predicts them along every common axis.',
       'Arrows below show analyzer directions    /    Probabilities from spin ½    /    Angular momentum in units of ℏ');
   }
   const late=ch===3;
   const keys=ch===1?['pinch','pinch']:late?['long','release']:[mode===0?'aligned':mode===1?'meet':'free','meet'];
   line(720,88,720,675);
   keys.forEach((key,k)=>{
     const {pix:d,r}=unpack(key),q=r[i],flip=ch===2&&mode===1&&k===0?-1:1;
     const ox=38+700*k,cx=ox+332,cy=290,unit=late?22:ch===1?24:24-9*i/120;
     const charge=ch===1?k===1:layer===1||(ch===2&&layer===0&&i>=82),energy=layer===2;
     const title=ch===1?(k?'Signed turn density':'Field and boundary'):late?(k?'Self-interaction off':'Self-interaction on'):
         key==='aligned'?'Aligned   ·   0°':key==='free'?'Linear waves   ·   150°':flip<0?'Mirrored   ·   −150°':'Offset   ·   150°';
     const signed=v=>(abs(v)<.005?'0.00':(v>0?'+':'−')+abs(v).toFixed(2));
     label(ox,105,title,24,ink,true);
     label(ox+660,105,(late?'Q within 7   ':'Q right   ')+signed(flip*(late?q.Q7:q.Q)),22,blue,true,'right');
     const start=i*40*110*4;
     for(let y=0;y<165;y++)for(let x=late?-236:0;x<(late?237:330);x++){
       let Z=late?55+5*x/unit:(x/unit-.05)*5,Y=(y/unit-.05)*5;
       if(Z>108.99||Y>38.99)continue;
       Z=max(Z,0);Y=max(Y,0);
       let h=floor(Z),j=floor(Y),p=start+4*(110*j+h);Z-=h;Y-=j;
       const sample=l=>(1-Y)*((1-Z)*d[l]+Z*d[l+4])+Y*((1-Z)*d[l+440]+Z*d[l+444]);
       const a=sample(p),b=sample(p+1)*flip,amp=sqrt(a*a+b*b),E=sample(p+2),Q=sample(p+3)*flip;
       const fade=clamp((165-y)/18)*(late?clamp((236-abs(x))/50):clamp((330-x)/24));
       const rim=late?0:exp(-((amp-.5)**2)*1100),ph=atan2(b,a)/TAU;
       const hot=color(.66-.72*E),str=min(1,abs(Q)**.44*1.5);
       for(let side=0;side<(late?1:2);side++){
          const pixel=4*(cx+(side?-x:x)+W*(cy-y)),col=charge?((side?-Q:Q)>0?cool:gold):color(side?-ph:ph);
          const field=energy?0:charge?str:min(1,amp**.72)*(.68+.35*E);
          for(let l=0;l<3;l++){
            const v=6+6*l+fade*(col[l]*field+hot[l]*E*(energy?1.6:charge?0:.75-.4*field)+rim*(charge?72:energy?0:204));
            m.buf[pixel+l]=v;m.buf[pixel+l+8*y*W]=v;
          }
       }
     }
     if(late){
       m.ring([cx,cy],154,white,1,.6,20);m.pin([cx,cy],cool,3.5);
       label(ox+12,424,'z = '+q.Z.toFixed(1),17,sub);
     }else{
       for(let y=-150;y<155;y+=11)m.stroke([cx,cy+y],[cx,cy+y+4],white,1,.44);
       if(!charge)for(let s of [-1,1])m.pin([cx+s*unit*q.Z,cy],s>0?cool:gold,3);
     }
     const dial=[ox+92,577],R=50;
     for(let j=0;j<180;j++){
        let a=TAU*j/180;m.glow([dial[0]+R*cos(a),dial[1]-R*sin(a)],color(j/180),2.2,.9);
     }
     m.stroke([dial[0]-78,dial[1]],[dial[0]+78,dial[1]],grey,1,.7);
     m.stroke([dial[0],dial[1]-80],[dial[0],dial[1]+80],grey,1,.7);
     label(ox+157,595,'Re',15,sub);label(ox+102,503,'Im',15,sub);
     for(let sign of late?[1]:[-1,1]){
       let prev,c=sign>0?cool:gold;
       for(let j=max(0,i-37);j<=i;j++){
         const u=r[j].real,v=r[j].imag*sign*flip,s=min(R,78/max(.01,hypot(u,v))),p=[dial[0]+s*u,dial[1]-s*v];
         if(prev)m.stroke(prev,p,c,2.4,(1-(i-j)/40)*.92);
         if(i===j){m.stroke(dial,p,c,1.4,.6);m.pin(p,c,4)}
         prev=p;
       }
     }
     center(ox+92,673,late?'Right probe':'Core probes',16,sub);
     const x=ox+235;
     label(x,485,late?'Q within 7':ch===1?'Right turn':'Right half',18,blue,true);
     label(ox+654,485,late?'Q within 5':ch===1?'Bridge   '+q.mid.toFixed(2):'Left half   '+signed(-q.Q*flip),18,amber,true,'right');
     const pt=(j,y)=>[x+420*j/last,578-y*65];
     for(let v of [-1,0,1])m.stroke(pt(0,v),pt(last,v),grey,1,v===0?.8:.35);
     for(let v of [-1,0,1])label(x-10,578-v*65,''+(v*(ch===1?1:20)),15,sub,false,'right');
     label(x,669,String(times(ch,0)),16,sub);label(x+420,669,'t = '+times(ch,last),16,sub,false,'right');
     for(const [fn,c] of [[a=>late?a.Q5/20:ch===1?a.mid:-flip*a.Q/20,gold],[a=>late?a.Q7/20:ch===1?a.Q:flip*a.Q/20,cool]]){
       for(let j=1;j<=i;j++)m.stroke(pt(j-1,fn(r[j-1])),pt(j,fn(r[j])),c,2,.99);
       m.pin(pt(i,fn(q)),c,3);
     }
     m.stroke(pt(i,-1),pt(i,1),white,1,.5);
   });
   const note=ch===1?(t<2.8?'One connected field pulls apart. Both probes stay on the real axis.':
   'The outline split. The signed map remains empty. A change of shape alone gives no turn.'):
   late?(t<30?'Branch from the same moving core. Switch to free waves on the right.':
   t<56?'Both probes keep turning. On the right the orbit shrinks as the motion spreads.':
   'The nonlinear core carries a localized turn. The free waves carry almost all of theirs beyond the circle.'):
   mode===1?'Reverse the phase offset. The energy pattern repeats and the two signs exchange places.':
   mode===2?'Even linear waves can separate the signs. Keeping the motion concentrated is a second test.':
   t<1.4?'Both collisions start with zero turn. Only the angle between the two incoming fields changes.':
   t<7?'Opposite turns already appear in the offset pair, before the white outlines join.':
   t<10.6?'The bridge forms and breaks more than once. The two sides exchange internal motion.':
   'As the cores leave, the exchange slows. The total over both sides stays zero.';
   return end(note,ch===1?'Same cut twice    /    White outline at amplitude 0.5    /    Gold curve shows bridge amplitude':
    ((layer===1||ch===2&&layer===0&&i>=82)?'Turn density    ·    Cyan +    Amber −':layer===2?'Log energy density':'Phase + energy')+(late?'    /    Moving frame    ·    Circle at radius 7    ·    Q tracks internal rotation':'    /    Q tracks internal rotation    ·    View widens with time'));
 }
 return {render,runs,ends,times};
})();
if(typeof module!=='undefined')module.exports=Birth;
