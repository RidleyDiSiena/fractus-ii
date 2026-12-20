'use strict';
const After=(()=>{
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
 const color=f=>spectrum[floor((f-floor(f))*2048)];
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
 const runs=typeof RUNS!=='undefined'?RUNS:require('./data.js');
 const ink='#f3f7ff',sub='#a7bdd7',blue='#5ce5ff',amber='#ffb467',rose='#ff8dbb';
 const scaleStops=[[5,12,24],[18,32,73],[81,47,173],[42,130,245],[32,233,209],[237,239,96],[255,110,54],[255,208,215],[255,255,255]];
 function fire(t){let v=clamp(t)*7.999,j=floor(v);return mix(scaleStops[j],scaleStops[j+1],v-j)}
 const lut=Array.from({length:256},(_,i)=>fire(i/255));
 function decode(r){
   if(r.F)return;
   const bytes=x=>Uint8Array.from(atob(x),s=>s.charCodeAt(0));
   r.F=new Int16Array(bytes(r.p).buffer);r.E=bytes(r.e);
 }
 function interp(arr,x,y,n,k=1,c=0){
   const i=floor(x),j=floor(y),a=x-i,b=y-j,s=k*(j*n+i)+c;
   return (1-b)*((1-a)*arr[s]+a*arr[s+k])+b*((1-a)*arr[s+n*k]+a*arr[s+(n+1)*k]);
 }
 function image(m,r,cx,cy,R,energy,lens,near=false){
   decode(r);
   const {buf,w,scale}=m,X=Math.round(cx*scale),Y=Math.round(cy*scale),N=Math.round(R*scale);
   const size=energy?(near?3.4:5.8):(near?.58:1.18);
   for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){
     const d=(i*i+j*j)/(N*N);if(d>=1)continue;
     const x=max(0,abs(i)*24*size/N-.5),y=abs(j)*24*size/N-.5;
     let col,light=min(1,(1-d)*28),tint=0;
     if(energy){
       const v=interp(r.E,x,max(0,y),144);
       col=lut[Math.round(v)];
       tint=32*(.5+.5*cos(v*.35))**14*clamp(v/40);
     }else{
       const p=interp(r.F,x,max(0,y),37,2)/16000,q=-Math.sign(j)*interp(r.F,x,max(0,y),37,2,1)/16000*min(1,2*y+1);
       const a=atan2(q,p),b=log(.001+p*p+q*q);
       col=color(a/TAU+.54);
       light*=.46+.16*cos(4*a)+.18*(.5+.5*cos(14*a))**4+.15*(.5+.5*cos(28*a+3*b))**8+.16*cos(6*b);
       tint=48*(.5+.5*cos(b*12))**9;
       if(lens){
         const [dist,n]=M.juliaPoint(1.2*p,1.2*q,3/N,32);
         const edge=1/(1+.35*dist);
         light*=.53+.62*edge+.35*cos(n*2.2);tint+=125*edge;
       }
     }
     const k=4*((Y+j)*w+X+i);
     for(let u=0;u<3;u++)buf[k+u]=light*col[u]+tint;
   }
   m.ring([cx,cy],R,grey,1,.65);
   if(energy){
     for(let rad of (near?[1.2,2.2]:[1.5,3]))m.ring([cx,cy],R*rad/size,white,1,.70,6);
   }else for(const [x,sign] of r.d){
     if(abs(x)>size)continue;
     const p=[cx+R*x/size,cy];m.ring(p,6,hue(sign),2,1);m.pin(p,hue(sign),3.4);
   }
 }
 function cylinder(m,r,cx,cy,angle){
   const proj=(x,z,y=0)=>{
     const a=z*TAU+angle,d=1.32+x;
     return [cx+85*d*sin(a),cy+58*d*cos(a)-61*y];
   };
   for(let k=-4;k<=4;k++){
     let prev;
     for(let i=0;i<=192;i++){
       let p=proj(k*.22,i/192);
       if(i)m.stroke(prev,p,grey,1,k?.14:.4);prev=p;
     }
   }
   for(let j=0;j<48;j++)m.stroke(proj(-.88,j/48),proj(.88,j/48),grey,1,.15);
   for(let j=-6;j<=6;j++){
     m.stroke(proj(-.93,0,j*.13),proj(.93,0,j*.13),cool,1,j===0?.75:.23);
     m.stroke(proj(j*.155,0,-.78),proj(j*.155,0,.78),cool,1,.24);
   }
   for(const [x,z,u,v] of r.l){
      const p=proj(x,z),q=proj(u,v),c=color(.51+.49*x+.58*z);
      for(const [width,l] of [[23,.045],[13,.13],[7,.35],[3.7,.85]])m.stroke(p,q,c,width,l);
      m.stroke(p,q,white,1.45,1);
      for(let k of [-1,1])m.stroke(proj(x,z,.08*k),proj(u,v,.08*k),c,.8,.75);
   }
   for(const [x,w] of r.d){m.pin(proj(x,0),hue(w),5);m.ring(proj(x,0),9,hue(w),1.6)}
 }
 function render(ch,i,opt={}){
   const m=painter(1),items=[],energy=ch===2,test=ch===1;
   const label=(x,y,s,size=18,c=sub,bold=false,anchor='left')=>items.push(['text',x,y,s,size,c,bold,anchor,false]);
   const line=(x,y,X,Y,c='#253750',w=1)=>items.push(['line',x,y,X,Y,c,w]);
   const pct=v=>(100*v).toFixed(1)+'%';
   label(43,33,'F R A C T U S    /    '+(test?'02    BACKGROUND':energy?'03    ENERGY':'01    WINDING'),16,blue,true);
   label(41,80,test?'Does the pair always return?':energy?'Where does the energy go?':'Can the loops sustain themselves?',38,ink,true);
   label(1396,38,'FREE EVOLUTION    /    MODEL TIME',15,sub,true,'right');
   label(1396,80,'t = '+(i/48).toFixed(3),34,ink,true,'right');
   line(42,119,1398,119);line(720,146,720,685);
   for(let a=0;a<2;a++){
     const X=42+a*702,all=runs[test?a+1:a],r=all[i];
     label(X,158,test?(a?'Far transition':'Near transition'):a?'Two loops at release':'One loop at release',25,ink,true);
     label(X+650,158,test?(a?'starts at r = 2.2':'starts at r = 1.2'):a?'b = 0.48':'b = 1.13',19,sub,false,'right');
     if(!energy){
       if(test)image(m,r,X+170,339,146,true,false,true);
       else cylinder(m,r,X+179,333,opt.angle??(-.96+.48*i/96));
       image(m,r,X+512,339,136,false,opt.lens,test);
       label(X+180,507,test?'Energy density':r.l.length?'Zero curves  ·  white':'No winding detected',18,r.l.length?ink:sub,false,'center');
       label(X+510,507,(opt.lens?'Julia overlay':test?'Front signs':'Front slice')+'   '+(r.d.map(e=>e[1]>0?'+':'−').join('  ')||'∅'),18,ink,true,'center');
     }else{
       image(m,r,X+198,366,181,true,false);
       label(X+408,229,'ENERGY IN THE BOX',16,sub,true);
       for(const [j,c,s,v] of [[0,blue,'Inside  r < 1.5',r.inside],[1,amber,'Outside  r ≥ 3',r.outer],[2,sub,'Between rings',r.total-r.inside-r.outer]]){
         label(X+408,269+84*j,s,18,c);label(X+408,305+84*j,pct(v),28,ink,true);
       }
       for(let j=0;j<208;j++)m.stroke([X+409+j,502],[X+409+j,511],fire(j/208),1,.92);
       label(X+408,533,'Faint',15);label(X+617,533,'Intense',15,sub,false,'right');
     }
     const end=energy?192:96,Y=energy?571:566,span=90;
     const pt=(j,y)=>[X+39+j*596/end,Y+span*(energy?1-y:.5-y*.56)];
     const grid=energy?['100','50','0']:['+.9','0','−.9'];
     for(let j=0;j<=2;j++){
       label(X+30,Y+j*45,grid[j],14,sub,false,'right');
       m.stroke([X+39,Y+j*45],[X+635,Y+j*45],grey,1,.28);
     }
     for(let j=0;j<=4;j++){
       const x=X+39+j*149;
       m.stroke([x,Y],[x,Y+90],grey,.8,.23);
       label(x,Y+108,(j*end/192).toFixed(1),14,sub,false,'center');
     }
     for(let j=0;j<=i;j++){
       if(energy){
         if(j)for(const [key,c] of [['inside',cool],['outer',gold]])m.stroke(pt(j-1,all[j-1][key]),pt(j,all[j][key]),c,2.2);
       }else for(const [x,w] of all[j].d){
         const p=pt(j,x);m.glow(p,hue(w),5,.6);m.glow(p,hue(w),2.9,1.4);
         if(j===i)m.pin(p,hue(w),3);
       }
     }
     m.stroke(pt(i,energy?0:-.91),pt(i,energy?1:.91),white,1.2,.7);
   }
   line(42,700,1398,700);
   const note=test?(i<26?'Start with the same two loops. Change only the field beyond the inner circle.':
     i<62?'The field blends into a quiet background sooner on the left. Watch the center.':
     i<77?'Both pairs disappear at the same sampled time. Will both come back?':
     i<87?'A pair returns only on the left. The surrounding field matters.':
     'The brief return depends on preparation. Neither pair persists.'):energy?(i<52?'The loops contract. Energy first gathers inside the inner ring.':i<91?'Winding can vanish while most of the energy is still close to the center.':i<136?'Waves carry energy across the inner ring. Follow the cyan curves down.':'The outer region gains energy. Much of it is still between the rings.'):
    i<18?'The same two crossings hide different connections. Release both fields from rest.':
    i<45?'The joined curve contracts. The separate loops draw closer together.':
    i===57?'Winding returns away from the front. The left slice still sees no crossings.':
    i<58?'The first loop has disappeared. The second field still has two crossings.':
    i<72?'The left pair returns with reversed signs. Look at the gap in its tracks.':
    i<77?'Four crossings at the left. A single returning pair cannot tell the whole story.':
    i<87?'Now the right pair returns with reversed signs. The left slice has no crossings.':
    'Neither field keeps its winding. What happens to the energy?';
   label(42,735,note,24,ink,true);
   label(42,779,test?'Energy density (log)   /   Center phase, cropped at r = 0.58   /   Tracks show x vs time   /   Cyan +1    Amber −1':energy?'Front view  ·  energy density on a log scale      /      Graphs show % of initial energy across all angles vs time':'Front tracks  ·  position x vs time      /      Cyan +1     Amber −1      /      Hue on the slice shows complex phase',18,sub);
   label(1398,779,'SCALAR MODEL',15,rose,true,'right');
   return {buf:m.buf,items};
 }
 return {render,runs};
})();
if(typeof module!=='undefined')module.exports=After;
