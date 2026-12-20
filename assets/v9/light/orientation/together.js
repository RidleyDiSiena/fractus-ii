'use strict'
// A common 3D scene for the interactive plate and film. Screen distances are illustrative.
const Together=(()=>{
  const M=typeof require==='function'?require('./model'):Ps
  const {sin,cos,log,sqrt,PI,floor,max,min,exp}=Math, tau=PI*2
  const tones=[[255,151,56],[39,226,210]]
  const tint=[[255,218,141],[153,255,227]]
  function seed(n){
    return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)+.5)/4294967296
  }
  // x = r/a_Ps is Gamma(3,1/2). Draw a uniform direction independently.
  function sample(rnd){
    const r=-.5*log(rnd()*rnd()*rnd()),z=2*rnd()-1,h=sqrt(1-z*z),a=tau*rnd()
    return [r*h*cos(a),r*h*sin(a),r*z]
  }
  const rng=seed(61942), pairs=Array.from({length:24000},()=>sample(rng))
  const phase=(key,t)=>key==='orbit'?tau*(t/10+.035):key==='radial'?-.14:0
  function centres(key,t){
    const a=phase(key,t)
    if(key==='cloud')return pairs[floor(t*2)%pairs.length].map(x=>x*.083)
    const r=key==='radial'?.228+.071*cos(2*tau*t/10):key==='orbit'?.245:.238
    return [r*cos(a),r*sin(a),0]
  }
  function project([x,y,z],b){
    return [x, y*sin(b)-z*cos(b), y*cos(b)+z*sin(b)]
  }
  function pose(a,j){
    const s=j?1:-1,ref=a.key==='exchange'
    return {xyz:centres(a.key,a.t).map(x=>s*x), angle:ref?M.orientation(a.angle,a.swap).angles[j]*M.rad:s*(.42+tau*a.t/5), sign:s}
  }
  let cache,base,zbuf
  function raster(a,w,h,tilt=24){
    const b=tilt*M.rad, cloud=a.key==='cloud', exchange=a.key==='exchange'
    const pixels=w*h, size=w/1400, ox=w/2,oy=h/2, buf=new Uint8ClampedArray(4*pixels)
    const zoom=a.key==='orbit'?min(1,(h/w*.49)/(.245*sin(b)+.145)):1
    const key=[w,h,tilt,cloud,zoom].join('/')
    function glow(x,y,r,c,p=1){
      const k=1/(r*r)
      for(let Y=max(0,floor(y-r));Y<min(h,y+r);Y++){
        const dy=(Y-y)*(Y-y)
        for(let X=max(0,floor(x-r));X<min(w,x+r);X++){
          const u=1-k*((X-x)*(X-x)+dy)
          if(u<0)continue
          const v=p*u*u*u, i=(X+w*Y)*4
          buf[i]+=c[0]*v;buf[i+1]+=c[1]*v;buf[i+2]+=c[2]*v
        }
      }
    }
    if(key!==cache){
      zbuf=new Float32Array(pixels)
      const rnd=seed(897)
      for(let j=0;j<pixels;j++){
        const x=((j%w)-ox)/w,y=(floor(j/w)-oy)/h
        const q=exp(-5*x*x-4*y*y),d=rnd()*1.9
        buf[4*j]=3+7*q+d;buf[4*j+1]=7+18*q+d;buf[4*j+2]=19+29*q+d;buf[4*j+3]=255
      }
      for(let k=0;k<2100;k++)glow(rnd()*w,rnd()*h,size*(.6+2*rnd()),[133,176,228],.04+.3*rnd())
      // A flat reference grid identifies the plane of the illustrative motions.
      if(!cloud)for(let j=1;j<=8;j++){
        const r=zoom*w*j*.06125
        for(let i=0;i<360;i++){
          const t=i*tau/360
          glow(ox+r*cos(t),oy+r*sin(t)*sin(b),size*(i%15?1.8:3),[90,144,194],i%15?.17:.43)
        }
      }
      if(cloud){
        for(const v of pairs){
          const [x,y]=project(v,b)
          for(let j=0;j<2;j++){
            const k=(j?1:-1)*.083*w
            glow(ox+x*k,oy+y*k,2.3*size,tones[j],.18)
          }
        }
      }
      base=buf.slice();cache=key
    }else buf.set(base)
    zbuf.fill(-Infinity)
    // A segment is a capsule with per-pixel front depth and a directional specular highlight.
    function tube(A,B,r,color,energy=0,shade=1){
      let [x,y,z]=A,dx=B[0]-x,dy=B[1]-y,dz=B[2]-z
      const r2=r*r,den=dx*dx+dy*dy||1, len=sqrt(den+dz*dz),fac=sqrt(den)/len,
         x0=max(0,floor(min(x,B[0])-r)),x1=min(w,max(x,B[0])+r+1),
         y0=max(0,floor(min(y,B[1])-r)),y1=min(h,max(y,B[1])+r+1)
      for(let Y=y0;Y<y1;Y++)for(let X=x0;X<x1;X++){
        const u=X+.5-x,v=Y+.5-y,perp=u*dy-v*dx,left=r2-perp*perp/den
        if(left<=0)continue
        const t=M.clip((u*dx+v*dy+sqrt(left)*dz*fac)/den)
        const nx=u-t*dx,ny=v-t*dy,nz=sqrt(max(0,r2-nx*nx-ny*ny))
        if(!nz)continue
        const d=z+t*dz+nz, j=X+w*Y
        if(zbuf[j]>d)continue
        zbuf[j]=d
        const dot=max(0,(-.32*nx-.58*ny+.747*nz)/r)
        const light=shade*(.27+.68*dot+.32*(1-nz/r)+.32*energy)
        const f=max(0,(-.17*nx-.31*ny+.935*nz)/r),f2=f*f,f8=f2*f2*f2*f2
        const hi=148*f8*f8*shade+176*energy
        buf[4*j]=light*color[0]+hi;buf[4*j+1]=light*color[1]+hi;buf[4*j+2]=light*color[2]+hi
      }
    }
    const screen=v=>{
      const [x,y,z]=project(v,b)
      return [ox+w*x*zoom,oy+w*y*zoom,w*z*zoom]
    }
    const line=(A,B,r,c,k)=>tube(A,B,r*size,c,0,k)
    const O=[ox,oy,0]
    for(let j=0;j<2;j++){
      const {xyz,angle,sign:s}=pose(a,j), C=screen(xyz)
      const [x,y,z]=C, c=tones[j],lite=tint[j]
      const near=1+z/(w*1.4)
      if(!cloud)glow(x,y,.205*w,c,.145*near)
      if(a.key==='orbit'){
        for(let i=0;i<430;i++){
          const t=i/430,v=phase('orbit',a.t)-PI*t
          const X=ox+s*.245*w*zoom*cos(v), Y=oy+s*.245*w*zoom*sin(v)*sin(b)
          glow(X,Y,size*(3+4*(1-t)),c,.26*(1-t))
          if(i%5===0)glow(X,Y,22*size,c,.04*(1-t))
        }
      }
      for(let n=0;n<55;n+=2){
        const at=t=>O.map((d,i)=>d+(C[i]-d)*t/56)
        line(at(n),at(n+1.2),1.2,c,.65)
      }
      if(cloud){
        glow(x,y,size*56,c,.7)
        tube(C,C,size*12,c,.65)
        continue
      }
      const k=(exchange?.666:a.key==='radial'?.489:.425)*near
      const u=cos(angle),v=sin(angle)
      function point([X,Y,Z]){
        const f=-s*k
        return screen([xyz[0]+f*(X*u-Y*v),xyz[1]+f*(X*v+Y*u),f*Z])
      }
      for(let m=0;m<M.lines.length;m++){
        const {pts,main}=M.lines[m],l=pts.length-1
        const path=pts.map(point),group=floor(m/3)
        const flow=((s*a.t/2.5+group/3+10)%1)*l
        const col=group===0?c:group===1?lite:j?[10,164,236]:[255,88,54]
        for(let i=0;i<l;i++){
          const dt=min(Math.abs(i-flow),l-Math.abs(i-flow))
          const light=exchange?0:exp(-dt*dt/14)
          const r=(main?group===0?9:6.8:1.65)*zoom*k/.45*size
          tube(path[i],path[i+1],r,col,light,near*(main?1:.86))
        }
        if(main&&!exchange){
          const n=floor(flow),A=path[n].map((p,i)=>p+(path[n+1][i]-p)*(flow-n))
          tube(A,A,9.6*size*near,lite,1)
          glow(A[0],A[1],35*size,c,.27)
        }
      }
      if(exchange){
        const p=screen([xyz[0]+.155*u,xyz[1]+.155*v,0])
        const D=[x,y,w],E=[p[0],p[1],w]
        line(D,E,3.1,[227,245,255],1.2)
        tube(E,E,11*size,lite,1)
        glow(E[0],E[1],25*size,c,.45)
      }
    }
    for(let i=0;i<4;i++){
      const v=i*PI/2,at=r=>[ox+r*size*cos(v),oy+r*size*sin(v),2*w]
      line(at(7),at(21),1.3,[221,236,255],1)
    }
    glow(ox,oy,size*6,[210,240,255],1.6)
    return buf
  }
  return {raster,pose,centres,sample,seed}
})()
if(typeof module!=='undefined')module.exports=Together
