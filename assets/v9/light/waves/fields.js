/* Coordinates in the transverse end view are (-y, -z), positive right and down. */
"use strict";
const EM=(()=>{
 const {sin,cos,PI,abs,hypot}=Math, tau=2*PI;
 const paper='#07111e',white='#f4f4ec',text='#b3c9db',faint='#334f66',colors=['#47e0ff','#ffb455'];
 const add=([x,y],[u,v])=>[x+u,y+v], mul=([x,y],a)=>[x*a,y*a], at=(p,u,a)=>add(p,mul(u,a));
 const perp=([x,y])=>[-y,x], cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
 const X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
 function beam(mode,j){
   if(mode===7)return {k:X,e:Z,circular:true,sense:j?-1:1,j,offset:0};
   const crossing=mode===3;
   return {k:j?(crossing?Y:[-1,0,0]):X,e:j?(crossing?X:(mode===1||mode===4)?Y:Z):Z,circular:mode===0||mode===2||mode>=5,sense:mode===6&&j?-1:1,j};
 }
 function vectors(b,phase,amp=1){
   const a=b.sense*phase+(b.circular?(b.offset??b.j*PI/2):0),u=cos(a)*amp,v=b.circular?sin(a)*amp:0,n=cross(b.k,b.e);
   const E=b.e.map((q,i)=>q*u+n[i]*v);
   return [E,cross(b.k,E)];
 }
 const end=([x,y,z])=>[-y,-z];
 const single=(j,a)=>vectors(beam(0,j),a).map(end);
 // Equal-frequency components of ONE traveling wave, in the same end view.
 function combine(phi,weights=[1,1]){
   const parts=weights.map((a,j)=>vectors(beam(7,j),phi,a).map(end));
   const sum=parts[0].map((u,h)=>add(u,parts[1][h]));
   return {parts,sum};
 }
 function scene(mode,t,visible=[true,true],weights=[1,1]){
   const ops=[], on=visible.some(Boolean);
   const path=(ps,c,w=1,alpha=1)=>ops.push(['line',ps,c,w,alpha]);
   const fill=(ps,c,alpha=1)=>ops.push(['fill',ps,c,alpha]);
   const label=(p,s,size,c=white,bold=false,anchor='center')=>ops.push(['text',p,s,size,c,bold,anchor]);
   const dot=(p,r,c,inside=paper,w=1)=>ops.push(['dot',p,r,c,inside,w]);
   const line=(p,q,...args)=>path([p,q],...args);
   const steps=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
   function arrow(p,q,c,w=4,head=15){
     const dx=q[0]-p[0],dy=q[1]-p[1],len=hypot(dx,dy);
     if(len<2)return;
     const u=mul([dx,dy],Math.min(head,len*.6)/len),v=mul(perp(u),.46);
     line(p,at(q,u,-.74),c,w);
     fill([q,at(add(q,v),u,-1),at(at(q,v,-1),u,-1)],c);
   }
   function field(p,q,h,w=5,head=17){
     const c=colors[h];
     line(p,q,paper,w+3,.8);
     arrow(p,q,c,w,head);
     if(hypot(p[0]-q[0],p[1]-q[1])>7)dot(q,w,h?c:white,h?paper:c,1.8);
   }
   function trail(point,c,weight=1){
     for(let n=0;n<22;n++){
       const f=n/22;
       line(point((f-1)*1.37),point((f-1+1/22)*1.37),c,(1+5*f)*weight,.12+.82*f);
     }
     arrow(point(.04),point(.28),c,3*weight,13*weight);
   }
   function dial(q,r){
     for(const u of [[1,0],[0,1]])line(at(q,u,-r),at(q,u,r),faint);
     dot(q,r,faint,null,1.4);
     for(let i=0;i<48;i++){
       const a=tau*i/48,u=[cos(a),sin(a)];
       line(at(q,u,r+3),at(q,u,r+(i%4?6:11)),i%4?faint:text,1);
     }
   }
   function compass(q,r,vs,traces=null){
     dial(q,r);
     const [u,v]=vs.map(p=>mul(p,r));
     if(visible.every(Boolean)&&hypot(...u)>30){
       const a=mul(u,15/hypot(...u)),b=mul(v,15/hypot(...v));
       path([add(q,a),add(add(q,a),b),add(q,b)],text,1.6);
     }
     for(let h=0;h<2;h++)if(visible[h]){
       if(traces)trail(dt=>at(q,traces(dt)[h],r),colors[h],r/120);
       field(q,at(q,vs[h],r),h,r>90?6:4,r>90?19:13);
     }
     dot(q,4.5,white,paper,2);
   }
   function key(){
     for(let h=0;h<2;h++){
       const x=691+h*212,c=visible[h]?colors[h]:faint;
       line([x,32],[x+31,32],c,3);
       dot([x+31,32],5,c,h?paper:c,2);
       label([x+47,32],h?(mode>=4&&mode<=6?'Magnetic  B':'Magnetic  cB'):'Electric  E',19,c,true,'left');
     }
     line([30,60],[1170,60],faint);
   }
   // Scenes 4 and 5 carry the incoming fields of Scenes 1 and 2 into the same geometry.
   // The path after overlap is an illustration of the proposed conversion.
   function formation(){
     const rotating=mode>=5,co=mode===6;
     // Advance three cycles on approach. Continue the phase as a drawing
     // convention after contact. The underlying dipole axis stays fixed.
     const extra=rotating?tau*6*Math.max(0,t-.5):0;
     const sweep=rotating?tau*6*Math.max(0,t-.625):0;
     const clamp=x=>Math.min(1,Math.max(0,x));
     const ease=(lo,hi)=>{const f=clamp((t-lo)/(hi-lo));return f*f*(3-2*f)};
     const blend=(p,q,f)=>at(p,add(q,mul(p,-1)),f);
     const meet=Math.min(1,2*t),fold=ease(.50,.625),split=ease(.616,.966);
     const ring=ease(.625,.855),turn=ease(.51,.805),dip=ease(.555,.875);
     const az=.49+.13*turn,el=.48-.29*turn;
     const project=([x,y,z])=>[cos(az)*x-sin(az)*y,sin(az)*sin(el)*x+cos(az)*sin(el)*y-cos(el)*z];
     const O=[445,286],D=3*(1-meet),env=s=>cos(PI*s/5.1)**2;
     const E=colors[0],B=colors[1];
     const ink=(c,f)=>'#'+[1,3,5].map(i=>Math.round(parseInt(paper.slice(i,i+2),16)*(1-f)+parseInt(c.slice(i,i+2),16)*f).toString(16).padStart(2,'0')).join('');
     const phase=t<.41?'Approach':t<.5?'Overlap':t<.61?'Contraction':t<.667?'Shared point':t<.88?'Separation':'Electron and positron';
     label([32,32],(co?'90° OFFSET   /   CONJECTURE   /   ':rotating?'ROTATION   /   CONJECTURE   /   ':'CONJECTURE    /    ')+phase.toUpperCase(),rotating?16:19,text,true,'left');
     line([884,76],[884,515],faint);
     function point(q,j,r){
       dot(q,r+4,white,paper,1.3);
       dot(q,r,white,white);
       line(at(q,[1,0],-r*.55),at(q,[1,0],r*.55),paper,2.7);
       if(j)line(at(q,[0,1],-r*.55),at(q,[0,1],r*.55),paper,2.7);
     }
     // A circle normal to the incident axis. A and B start at their own E directions.
     function circle(q,a,b,r,j,amount){
       if(amount<=0||!visible[0])return;
       const p=(h,f=1)=>at(q,add(mul(a,cos(h)),mul(b,sin(h))),r*f);
       const tint=ink(E,Math.min(1,amount*2));
       for(const f of [.62,1]){
         const arc=steps(144,k=>p(k*(rotating?Math.min(tau,sweep):tau*amount),f));
         path(arc,E,f===1?9:3,.085);
         path(arc,E,f===1?2.6:1.25,f===1?.96:.36);
       }
       for(let k=0;k<12;k++){
         const h=(k+.5)*tau/12;
         if(h>(rotating?sweep:tau*amount))continue;
         line(p(h,.16),p(h,1.12),E,1.25,.50);
         if(r>44){
           const u=p(h,j?.39:.90),v=p(h,j?.88:.41);
           arrow(u,v,tint,1.9,r>85?10:8);
         }
       }
       if(rotating){
         trail(dt=>p(Math.max(0,sweep+dt)),E,r/88);
         dot(p(sweep),r>85?6:5,white,E,2);
       }else if(amount<1)dot(p(tau*amount),4.4,white,E,1.6);
     }
     const late=[];
     for(let j=0;j<2;j++){
       const b=beam(mode,j),k=project(b.k),spine=s=>at(O,k,78*s);
       // Follow Scene 2's fixed probes 1.5 wavelengths from the center.
       const sample=D-1.5,phi=-tau*sample+extra;
       const probe=dt=>vectors(b,phi+dt,env(sample)*(1-fold));
       const basis=rotating?vectors(b,phi-sweep):[b.e,cross(b.k,b.e)];
       // The phase derivative reverses relative to B for opposite helicity.
       if(b.sense===-1)basis[1]=basis[1].map(x=>-x);
       const [a,h]=basis.map(project);
       const meridian=rotating?project(vectors(b,phi)[1]):null;
       // Separate off axis in the |Jx| = 2 case. Keep the dipole axes fixed.
       const out=co?project([b.k[0]*cos(.36),-b.k[0]*sin(.36),0]):k;
       const q=at(O,out,(co?226:262)*split);
       const Q=[1036,200+208*j];
       for(let n=-42;n<0;n++)line(spine(n*.14),spine(n*.14+.073),text,1.2,.57);
       const reverse=t>=.625?1:-1;
       const off=[0,reverse*(j?-37:37)];
       const travel=ink(white,Math.max(0,Math.min(1,Math.abs(t-.625)/.06)));
       if(co&&reverse===1){
         arrow(at(O,out,364),at(O,out,405),travel,3,12);
       }else arrow(add(spine(reverse*5.7),off),add(spine(reverse===1?6.2:-4.8),off),travel,3,12);
       if(!co||reverse<0)label(add(spine(reverse*(reverse===1?5.38:6)),off),String(j+1),21,travel,true);
       const wave=steps(420,f=>{
         const s=5.1*(f-.5),p=spine(s-D);
         return [p,...vectors(b,-tau*s+extra,env(s)).map(v=>at(p,project(v),103))];
       });
       if(fold<1){
         // Narrow the wavefront longitudinally first.
         const compressed=wave.map(([p,e,m])=>{
            const base=blend(p,q,fold);
            return [base,at(base,add(e,mul(p,-1)),1-fold*fold),blend(m,q,fold)];
         });
         for(let l=0;l<2;l++)if(visible[l]){
           const c=colors[l];
           for(let n=0;n<420;n+=4){
             const u=compressed[n],v=compressed[n+4];
             fill([u[0],u[l+1],v[l+1],v[0]],c,(rotating?.052:.105)*(1-fold));
             if(n%8===0)line(u[0],u[l+1],c,1.3,(rotating?.32:.48)*(1-fold));
           }
           if(l===0)for(let n=0;n<420;n+=10){
              path(compressed.slice(n,n+11).map(p=>p[1]),c,3.2,.1+.85*Math.sqrt(env((n-205)*5.1/420)));
           }
         }
         late.push(()=>{
           if(rotating){
             const p=blend(spine(-1.5),q,fold);
             for(let l=0;l<2;l++)if(visible[l]){
               const tip=dt=>at(p,project(probe(dt)[l]),103);
               trail(tip,colors[l],.85*(1-fold));
               field(p,tip(0),l,4.7,15);
             }
             dot(p,4,white,paper,2);
             return;
           }
           const [p,e,m]=compressed[210];
           if(visible[0])field(p,e,0,4.7,15);
           if(visible[1]&&fold<.82)field(p,m,1,4.7*(1-fold),15*(1-fold));
           dot(p,4,white,paper,2);
         });
       }
       if(visible[1]){
         // Split the 420-segment magnetic trace into six continuous arcs.
         // Each one bends into a meridional dipole line r = L sin²(theta).
         for(let i=0;i<6;i++){
           const middle=rotating&&(i===1||i===4);
           const L=middle?82:[142,101,61,61,101,142][i],side=i<3?1:-1;
           const target=f=>{
             const theta=PI*f;
             // Highlight a rotating section of the dipole on the middle loop.
             const radial=mul(middle?meridian:project(Z),side*sin(theta));
             return at(q,add(mul(k,cos(theta)),radial),L*sin(theta)**2);
           };
           const trace=steps(70,f=>{
             const n=i*70+Math.round(f*70);
             const p=blend(wave[n][2],q,fold);
             return blend(p,target(f),turn);
           });
           for(let n=0;n<70;n+=10){
             const w=.1+.85*Math.sqrt(env((i*70+n-205)*5.1/420));
             const weight=rotating?(middle?1:.52):(L===142?.94:.77);
             path(trace.slice(n,n+11),B,3.2-turn*(middle?0:.85),w*(1-turn)+turn*weight);
           }
           if(middle&&dip>.2&&side===1)dot(trace[35],6,B,paper,2.6);
           if(dip>.2){
             const tint=ink(B,dip);
             for(const n of (L===61?[35]:[22,48])){
               arrow(trace[n-2],trace[n+2],tint,2.3,11*dip);
             }
           }
         }
       }
       if(t>=.625){
         circle(q,a,h,103,j,ring);
         late.push(()=>{
           if(split>.055)point(q,j,7+6*ring);
           if(split>.68){
             const x=q[0],tint=ink(white,ease(.82,.93));
             label([x, q[1]+174],j?'Positron   e⁺':'Electron   e⁻',20,tint,true);
           }
         });
       }
       const title=t>=.625&&split<=.055?'Shared point':t<.625?(rotating?(j?(co?'2   Clockwise':'2   Counterclockwise'):'1   Clockwise'):'Wave '+(j+1)+'   /   end view'):(j?'Positron   /   end view':'Electron   /   end view');
       label([1036,Q[1]-98],title,17,text,true);
       if(t<.625&&rotating)compass(Q,71,probe(0).map(end),dt=>probe(dt).map(end));
       else if(t<.625)compass(Q,71,vectors(b,0,1-fold).map(end));
       else{
         dial(Q,71);
         circle(Q,...basis.map(end),66,j,ring);
         if(visible[1]&&ring>.08){
           // At the equator the return field is antiparallel to the moment.
           const mark=dt=>at(Q,end(vectors(b,phi+dt)[1]),52*ring);
           if(rotating)trail(mark,B,.63);
           for(let n=0;n<(rotating?2:4);n++){
             const u=[cos(n*PI/2),sin(n*PI/2)],p=rotating?mark(n*PI):at(Q,u,52*ring);
             const c=ink(B,ring);
             dot(p,8,c,paper,1.8);
             if(!j)dot(p,2.7,c,c);
             else for(const a of [[1,1],[1,-1]])line(at(p,a,-3.5),at(p,a,3.5),c,1.8);
           }
         }
         if(split>.055)point(Q,j,10);
         else dot(Q,7,white,visible[0]?E:white,1.6);
       }
     }
     dot(O,9,text,null,1.3);
     late.forEach(f=>f());
     const flash=ease(.54,.622)*(1-ease(.63,.704));
     if(flash>.01){
       for(const r of [33,23,15])fill(steps(48,n=>at(O,[cos(tau*n),sin(tau*n)],r*flash)),white,.09);
       dot(O,Math.max(1,8*flash),white,visible[0]?E:white,1.7);
     }
     if(rotating&&on&&t<=.5){
       // Compare directions at the two symmetric probes in a common frame.
       const center=[111,433],l=visible[0]?0:1;
       const vs=[0,1].map(j=>vectors(beam(mode,j),-tau*(D-1.5)).map(end));
       dial(center,54);
       for(let m=0;m<2;m++)if(visible[m]){
         const [u,v]=vs.map(pair=>pair[m]);
         const angle=Math.acos(Math.max(-1,Math.min(1,u[0]*v[0]+u[1]*v[1])));
         const name=m?'B₁ to B₂':'E₁ to E₂';
         label([195,431+27*m],name+'    '+Math.round(angle*180/PI)+'°',18,colors[m],true,'left');
         if(m===l){
           if(Math.abs(angle-PI/2)<.001){
             const x=mul(u,13),y=mul(v,13);
             path([add(center,x),add(add(center,x),y),add(center,y)],white,1.7);
           }
           arrow(center,at(center,u,51),colors[m],3,13);
           arrow(center,at(center,v,37),colors[m],3,13);
           dot(center,3,white,white);
         }
       }
       label([195,401],l?'Compare B':'Compare E',16,text,true,'left');
     }
     if(!on)label([445,395],'Both fields hidden',17,text);
     line([32,522],[1168,522],faint);
     const caption=t<=.5?(co?'Co-rotation   /   800 keV each':rotating?'Scene 2   /   800 keV each':'Scene 1   /   800 keV each'):t<.61?'Waves contract':t<.667?'One meeting point':t<.87?'Opposite charges separate':'Field around each point';
     const detail=rotating&&t>=.667&&on?(co?'Both views turn clockwise, a quarter turn apart':'Moving markers trace the two directions of rotation'):t<=.5?'1.934 × 10²⁰ Hz     •     1.550 pm':[
       t<.667?'Electric field narrows to a point':t<.87?'Circles open across the beam axis':'Inward at −   /   Outward at +',
       t<.87?'Magnetic traces bend into loops':'Magnetic dipole loops'
     ].filter((_,i)=>visible[i]).join('   /   ');
     label([32,558],caption,19,white,true,'left');
     label([385,558],detail,visible.every(Boolean)&&t>=.5?15:17,text,false,'left');
     label([1042,558],t<.625?(rotating?'Rotating fields':'Incoming waves'):visible[1]&&ring>.08?'⊙ toward   ⊗ away':'Along the axis',17,text,true);
   }
   key();
   if(mode===7){
     const phase=tau*t,{parts,sum}=combine(phase,weights);
     const [a,b]=weights;
     const shape=!a&&!b?'No wave':a===b?'Linear':!a||!b?'Circular':'Elliptical';
     label([32,32],'ONE BEAM    /    TWO CIRCULAR COMPONENTS',19,text,true,'left');
     const R=100,Q=[993,227];
     for(let j=0;j<2;j++){
       const q=[202+j*396,227];
       label([q[0],92],j?'Counterclockwise':'Clockwise',21,white,true);
       if(weights[j]&&on)compass(q,R,parts[j],dt=>combine(phase+dt,weights).parts[j]);
       else{
         dial(q,R);
         label(q,weights[j]?'Hidden':'Off',18,text,true);
       }
     }
     label([400,226],'+',37,text);
     label([795,226],'=',35,text);
     label([Q[0],92],'Sum   /   '+shape,21,white,true);
     dial(Q,R);
     const primary=visible[0]?0:1;
     // Component dials use full scale. The sum fits two unit amplitudes.
     const locus=steps(144,f=>combine(tau*f,weights).sum);
     for(let h=0;h<2;h++)if(visible[h]){
       const trace=locus.map(s=>at(Q,s[h],R/2));
       path(trace,colors[h],8,.09);path(trace,colors[h],2,.53);
     }
     if(on&&a&&b){
       const tip=at(Q,sum[primary],R/2);
       for(const part of parts){
         const u=at(Q,part[primary],R/2);
         path([Q,u,tip],colors[primary],1.6,.67);
         dot(u,3.5,text,paper,1.3);
       }
     }
     for(let h=0;h<2;h++)if(visible[h]&&hypot(...sum[h])>.001)field(Q,at(Q,sum[h],R/2),h,5,16);
     dot(Q,4,white,paper,1.8);
     line([32,352],[1168,352],faint);
     if(on){
       const num=x=>(abs(x)<.005?0:x).toFixed(2).replace('-','−');
       const equation=(axis,sign)=>{
         const [u,v]=parts.map(p=>p[primary][axis]*sign);
         const cents=x=>Math.round(x*100);
         const signOfSum=cents(u)+cents(v)===cents(u+v)?'  =  ':'  ≈  ';
         return num(u)+(v<=-.005?'  −  ':'  +  ')+num(abs(v))+signOfSum+num(u+v);
       };
       const c=colors[primary],name=primary?'cB':'E';
       for(const [x,axis,sign,title] of [[40,0,1,'horizontal'],[642,1,-1,'vertical']]){
         label([x,380],name+'   /   '+title,17,c,true,'left');
         label([x+182,380],equation(axis,sign),19,white,true,'left');
       }
     }else label([600,380],'Both fields hidden',19,text,true);
     line([32,409],[1168,409],faint);
     // The traveling profile is sampled at constant time. The central
     // transverse slice has exactly the phase of the three end views.
     label([36,437],'Combined wave',18,white,true,'left');
     label([600,437],'At the dials',15,text,true);
     label([944,437],'Travel',16,text,true);
     arrow([991,437],[1154,437],white,2.7,13);
     const base=f=>[100+1000*f,523];
     const project=([x,y])=>[21*x,31*y-16*x];
     line([38,523],[1162,523],faint,1.2);
     line([600,452],[600,594],text,1.2,.44);
     const wave=steps(360,f=>{
       const q=base(f);
       return combine(phase-tau*3*(f-.5),weights).sum.map(v=>add(q,project(v)));
     });
     for(let h=1;h>=0;h--)if(visible[h]){
       for(let n=0;n<=360;n+=4)line(base(n/360),wave[n][h],colors[h],1.6,.34);
       path(wave.map(v=>v[h]),colors[h],3.2);
       if(hypot(...sum[h])>.01)field(base(.5),wave[180][h],h,4,13);
     }
     dot(base(.5),4,white,paper,1.5);
     return ops;
   }
   if(mode>=4){formation();return ops}
   if(mode===0){
     const phi=tau*t,C=[600,258],R=120;
     label([32,32],'CIRCULAR  /  END VIEW     •     1.934 × 10²⁰ Hz',18,text,true,'left');
     const waves=[single(0,phi),single(1,phi)];
     for(let j=0;j<2;j++){
       const q=[205+j*790,258];
       label([q[0],99],j?'2   Counterclockwise':'1   Clockwise',24,white,true);
       compass(q,R,waves[j],dt=>single(j,phi+dt));
       label([q[0],418],j?'Toward you':'Away from you',18,text);
     }
     label([600,99],'At the same point',24,white,true);
     dial(C,R);
     const axis=[Math.SQRT1_2,Math.SQRT1_2];
     for(let h=0;h<2;h++)if(visible[h]){
       const sum=add(waves[0][h],waves[1][h]);
       const base=at(C,perp(axis),visible.every(Boolean)?(h?-10:10):0);
       line(at(base,axis,-119),at(base,axis,119),colors[h],1.6,.48);
       field(base,at(base,sum,R/2),h,6,19);
       dot(base,4,colors[h],paper,2);
     }
     label([600,418],on?(visible.every(Boolean)?'Parallel axes, offset for clarity':'Sum of the two waves'):'Both fields hidden',17,text);
     line([30,451],[1170,451],faint);
     const midpoint=[600,525];
     line([45,525],[1155,525],faint);
     line([600,468],[600,583],text,1.2);
     for(let j=0;j<2;j++){
       const base=s=>at(midpoint,[j?-1:1,0],s*148);
       arrow(base(-3.75),base(-3.25),white,3,13);
       for(let h=0;h<2;h++)if(visible[h]){
         const tip=s=>{const [a,b]=single(j,phi-tau*s)[h];return add(base(s),[20*a,46*b])};
         for(let n=-60;n<=0;n++)line(base(n/20),tip(n/20),colors[h],1.6,.42);
         path(steps(225,f=>tip(-3+3*f)),colors[h],3);
         for(let n=-2;n<=0;n++)field(base(n),tip(n),h,2.8,9);
       }
     }
   }else{
     const right=mode===3,rot=mode===2,az=right?PI/4:.49,el=right?.57:.48;
     const project=([x,y,z])=>[cos(az)*x-sin(az)*y,sin(el)*(sin(az)*x+cos(az)*y)-cos(el)*z];
     const O=[445,right?326:286],D=3*(1-t);
     const env=s=>abs(s)>2.55?0:cos(PI*s/5.1)**2;
     label([32,32],['','HEAD-ON   /   LINEAR','HEAD-ON   /   CIRCULAR','90° CROSSING   /   LINEAR'][mode],19,text,true,'left');
     line([884,76],[884,515],faint);
     const probes=[];
     for(let j=0;j<2;j++){
       const b=beam(mode,j),k=project(b.k),spine=s=>at(O,k,78*s);
       for(let n=-42;n<(right?24:0);n++)line(spine(n*.14),spine(n*.14+.073),text,1.2,.57);
       const off=[0,right||!j?-37:37];
       arrow(add(spine(-5.7),off),add(spine(-4.8),off),white,3,12);
       label(add(spine(-6.0),off),String(j+1),21,white,true);
       const fieldAt=s=>vectors(b,-tau*s,env(s));
       const amp=right?86:103;
       const tips=steps(420,f=>{
         const s=5.1*(f-.5),p=spine(s-D);
         return [p,...fieldAt(s).map(a=>at(p,project(a),amp))];
       });
       for(let h=0;h<2;h++)if(visible[h]){
         const c=colors[h];
         for(let n=0;n<420;n+=4){
           const [u,v]=[tips[n],tips[n+4]];
           fill([u[0],u[h+1],v[h+1],v[0]],c,rot?.052:.105);
           if(n%8===0)line(u[0],u[h+1],c,1.3,rot?.32:.48);
         }
         for(let n=0;n<420;n+=10){
           const a=env((n-205)*5.1/420);
           path(tips.slice(n,n+11).map(p=>p[h+1]),c,3.2,.1+.85*Math.sqrt(a));
         }
       }
       const fixed=rot?-1.5:-D;
       const q=spine(fixed),fields=fieldAt(fixed+D);
       probes.push(()=>{
         for(let h=0;h<2;h++)if(visible[h]){
           const point=dt=>at(q,project(fieldAt(fixed+D-dt/tau)[h]),amp);
           if(rot)trail(point,colors[h],.82);
           field(q,point(0),h,4.7,15);
         }
         dot(q,4,white,paper,2);
       });
       if(!right){
         const Q=[1036,200+208*j];
         label([1036,Q[1]-98],'Wave '+(j+1)+'   /   end view',17,text,true);
         compass(Q,71,fields.map(end),rot?dt=>fieldAt(fixed+D-dt/tau).map(end):null);
       }
     }
     if(right){
       const a=mul(project(X),-34),b=mul(project(Y),-34);
       path([add(O,a),add(add(O,a),b),add(O,b)],white,2);
       const q=[1030,275];
       dial(q,107);
       label([1030,121],'TOP VIEW',17,text,true);
       for(let j=0;j<2;j++){
         const u=j?[0,-1]:[-1,0];
         arrow(at(q,u,96),q,white,2.6,12);
         dot(at(q,u,D*31),5,white,white);
         label(at(q,u,130),String(j+1),16,white,true);
       }
       path([[1006,275],[1006,251],[1030,251]],text,2);
       label([1063,305],'90°',19);
       label([1030,428],'Beam 1 travels right',17,text);
       label([1030,458],'Beam 2 travels down',17,text);
     }
     dot(O,9,text,null,1.3);
     probes.forEach(draw=>draw());
     if(!on)label([445,410],'Both fields hidden',18,text);
     line([32,522],[1168,522],faint);
     for(const [x,s,v] of [[34,'PHOTON ENERGY','800 keV each'],[292,'FREQUENCY','1.934 × 10²⁰ Hz'],[588,'WAVELENGTH','1.550 pm'],[860,'AVAILABLE IN CM',right?'1.131 MeV':'1.600 MeV']]){
       label([x,545],s,14,text,true,'left');label([x,575],v,22,white,true,'left');
     }
   }
   return ops;
 }
 function paint(canvas,ops){
   const ctx=canvas.getContext('2d');
   ctx.setTransform(canvas.width/1200,0,0,canvas.height/600,0,0);
   ctx.fillStyle=paper;ctx.fillRect(0,0,1200,600);
   ctx.lineJoin=ctx.lineCap='round';ctx.textBaseline='middle';
   for(const [kind,p,a,b,c,d,e] of ops){
     if(kind==='text'){
       ctx.font=(d?'bold ':'')+b+'px system-ui,sans-serif';ctx.textAlign=e;
       ctx.fillStyle=c;ctx.fillText(a,...p);continue;
     }
     ctx.beginPath();
     if(kind==='dot'){
       ctx.arc(...p,a,0,tau);
       if(c){ctx.fillStyle=c;ctx.fill()}
       ctx.strokeStyle=b;ctx.lineWidth=d;ctx.stroke();continue;
     }
     ctx.moveTo(...p[0]);for(let i=1;i<p.length;i++)ctx.lineTo(...p[i]);
     if(kind==='fill'){ctx.globalAlpha=b;ctx.fillStyle=a;ctx.fill()}
     else{ctx.globalAlpha=c;ctx.strokeStyle=a;ctx.lineWidth=b;ctx.stroke()}
     ctx.globalAlpha=1;
   }
 }
 return {scene,paint,beam,vectors,single,combine};
})();
if(typeof module!=='undefined')module.exports=EM;
