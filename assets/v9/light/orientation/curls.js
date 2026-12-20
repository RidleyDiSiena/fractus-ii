'use strict'
// Orthographic tube rendering of the previous study's nine first-column contours.
// A shared depth buffer handles the crossings, including self crossings.
const Curl = (() => {
  const M=typeof require==='function'?require('./model'):Ps
  const {min,max,round,ceil,floor,sqrt,hypot,exp}=Math
  const colors=[[[255,164,65],[255,201,116],[249,121,56]],[[64,222,205],[128,250,221],[35,171,184]]]
  function raster(kind,angle,width){
    const half=width/2, scale=half/.294, dir=kind?-1:1, bytes=new Uint8ClampedArray(width*width*4)
    const zBuf=new Float32Array(width*width).fill(-Infinity)
    for(let j=0;j<M.lines.length;j++){
      const {pts,main}=M.lines[j],group=floor(j/3)
      const c=colors[kind][group], radius=(main? (group===0?6.4:4.65) : 1.48)*width/310
      const path=pts.map(p=>M.view(M.turn(p,angle,dir)).map((v,i)=>v*scale+(i===2?0:half)))
      for(let i=1;i<path.length;i++){
        const [x,y,z]=path[i-1], [xx,yy,zz]=path[i], dx=xx-x,dy=yy-y,dz=zz-z
        const len=dx*dx+dy*dy+dz*dz
        const x0=max(0,floor(min(x,xx)-radius)), x1=min(width-1,ceil(max(x,xx)+radius))
        const y0=max(0,floor(min(y,yy)-radius)), y1=min(width-1,ceil(max(y,yy)+radius))
        for(let Y=y0;Y<=y1;Y++)for(let X=x0;X<=x1;X++){
          const u=X+.5-x,v=Y+.5-y
          // Front intersection with a capsule, maximizing z along its axis.
          const l2=dx*dx+dy*dy, mid=(u*dx+v*dy)/l2
          const r2=radius*radius-(u*dy-v*dx)**2/l2
          if(r2<0)continue
          const t=M.clip(mid+dz*sqrt(r2/(len*l2)))
          const nx=u-t*dx, ny=v-t*dy, zz2=radius*radius-nx*nx-ny*ny
          if(zz2<0)continue
          const nz=sqrt(zz2), depth=z+t*dz+nz,n=Y*width+X
          if(depth<=zBuf[n])continue
          zBuf[n]=depth
          const light=max(0,(-.37*nx-.6*ny+.71*nz)/radius)
          const spec=max(0,(-.2*nx-.33*ny+.922*nz)/radius)**16
          const fog=(.78+.32*depth/half)*(main?1:.74)
          for(let k=0;k<3;k++)bytes[4*n+k]=(c[k]*(.5+.68*light)+95*spec)*fog
          bytes[4*n+3]=255
        }
      }
    }
    return bytes
  }
  return {raster}
})()
if(typeof module!=='undefined')module.exports=Curl
