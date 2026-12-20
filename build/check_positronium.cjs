'use strict'
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),exec=require('child_process').execFileSync
const dir=__dirname+'/../assets/v9/light/orientation/'
const read=f=>fs.readFileSync(dir+f,'utf8')
const Together=require(dir+'together')
const M=require(dir+'model'),Tour=require(dir+'story'),P=require(dir+'panels'),Curl=require(dir+'curls')
const near=(x,y,eps=1e-10)=>assert(Math.abs(x-y)<eps,[x,y])
const html=read('index.html')
for(let j=0;j<=360;j++){
  const r=M.orientation(j),s=M.orientation(j,true)
  near(r.angles[0],-r.angles[1]);near(r.angles[0],s.angles[1]);near(r.angles[1]-r.angles[0],j)
  near(s.scalar,r.scalar);near(s.vector,-r.vector)
  near(r.vector**2+r.scalar**2,1)
  for(const winding of [-1,1]){
    const p=M.turn([1,0,0],j,winding),v=M.view(p)
    near(v[0],winding*Math.cos(M.rad*(j-30)))
    near(v[1],-winding*M.height*Math.sin(M.rad*(j-30)))
  }
}
for(let j of [0,1])for(let n of [0,30,60,90,180,270]){
  const w=628,img=Curl.raster(j,n,w)
  let count=0
  for(let idx=3;idx<img.length;idx+=4)if(img[idx]){
    const x=(idx>>2)%w,y=Math.floor(idx/4/w)
    assert(x>5&&x<w-5&&y>5&&y<w-5);count++
  }
  assert(count>10000)
}
console.log('PASS 361 exchanged pairs, camera and hands, 12 unclipped depth renders')
for(let j=0;j<Tour.end*24;j++){
  const a=Tour.sample(j/24)
  const both=a.i<4?[Together.pose(a,0),Together.pose(a,1)]:[0,1].map(i=>P.panel(a,i))
  assert(!/undefined|NaN|Infinity|null/.test(JSON.stringify([Tour.copy(a),both])))
  if(a.i<4){
    const [a1,a2]=both
    a1.xyz.forEach((x,j)=>near(x,-a2.xyz[j]))
    near(a1.angle,-a2.angle)
    if(a.i<2){
      const b=Together.pose({...a,t:a.t+.01},0)
      const [x,y]=a1.xyz,[u,v]=b.xyz
      assert(b.angle!==a1.angle)
      if(a.i===0)assert(Math.abs(x*v-y*u)>.0001)
      if(a.i===1)near(x*v-y*u,0)
    }
    continue
  }
  for(let p of both)for(let [k,...args] of p)if(k==='line'||k==='poly')for(let [x,y] of args[0])assert(x>=0&&x<=688&&y>=0&&y<=590)
}
console.log('PASS 2,880 times, equal and opposite displacements, rotation of both frames, orbital versus radial motion')
const rng=Together.seed(32)
let r1=0,r2=0
const mean=[0,0,0],sq=[0,0,0],N=100000
for(let k=0;k<N;k++){
 const v=Together.sample(rng),r=Math.hypot(...v)
 r1+=r/N;r2+=r*r/N
 v.forEach((x,i)=>{mean[i]+=x/N;sq[i]+=x*x/N})
}
near(r1,1.5,.012);near(r2,3,.04)
mean.forEach(x=>near(x,0,.01));sq.forEach(x=>near(x,1,.025))
console.log('PASS 100,000 cloud samples, isotropy and first two radial moments',r1,r2)
for(const [w,h] of [[680,400],[980,420],[1260,540]])for(const at of [1,2,12,22,32]){
 const a=Tour.sample(at),frame=Together.raster(a,w,h,24)
 assert.equal(frame.length,w*h*4)
 assert.notDeepEqual(frame,Together.raster(a,w,h,65))
}
console.log('PASS 30 renders at mobile, tablet and desktop frame sizes')
for(const reduced of [false,true]){
 const dom={}
 let raf,route
 const pen={}
 for(const k of ['fillRect','putImageData','drawImage','setTransform','arc','beginPath','closePath','stroke','moveTo','lineTo','fill','fillText'])pen[k]=()=>{}
 const element=()=>({dataset:{},setAttribute(k,v){this[k]=v},appendChild(x){dom[x.id]=x},getContext(){return pen}})
 for(const [,id] of html.matchAll(/ id="([^"]+)"/g))dom[id]=element()
 dom.tilt.value=24;dom.freq.value=30;dom.phase.value='avg';dom.speed.value=1
 const context=vm.createContext({innerWidth:410,document:{getElementById:k=>dom[k],createElement:element},requestAnimationFrame:f=>raf=f,location:{hash:''},window:{addEventListener(k,f){if(k==='hashchange')route=f}},matchMedia:()=>({matches:reduced}), ImageData:class{constructor(a,w,h){assert.equal(a.length,4*w*h)}}})
 for(const [,path] of html.matchAll(/<script src="([^"]+)"/g))if(path!=='../frame.js')vm.runInContext(read(path),context,{filename:path})
 const see=(id,pattern)=>assert.match(dom[id]['aria-label']||dom[id].textContent,pattern)
 const press=k=>dom[k].onclick()
 const at=(k,v)=>{dom[k].value=v;dom[k].oninput()}
 const change=(k,v)=>{dom[k].value=v;dom[k].onchange()}
 see('play',reduced?/Play/:/Pause/)
 see('title',/both revolved/)
 assert(dom.pair.hidden&&!dom.moving.hidden)
 at('tilt',67);see('tiltOut',/67°/);press('resetView');see('tiltOut',/24°/)
 press('repeat');at('scrub',9.98);press('play');raf(0);raf(100);see('title',/both revolved/)
 press('repeat');press('go-radial');see('title',/without orbiting/)
 press('go-cloud');see('num',/1s/)
 press('go-exchange');see('message',/\+0.707.*\+0.707/)
 press('swap');see('message',/\+0.707.*−0.707/)
 press('swap');press('half');see('message',/0.000.*\+1.000/)
 press('whole');see('message',/−1.000.*0.000/);press('zero');see('message',/\+1.000.*0.000/)
 at('angle',217);see('num',/217°/)
 press('ninety');press('swap');see('message',/−0.707/)
 press('go-signs');press('one');see('left',/Allowed/);see('right',/Forbidden/)
 press('two');see('left',/Forbidden/);see('right',/Allowed/)
 press('go-momentum');see('right',/≠/);press('three');see('right',/431.9/)
 press('go-survival');press('middle');see('left',/0.034%/);see('right',/99.298%/)
 at('tick',1000);see('num',/300.0 ns/)
 press('flip');at('tick',500);see('right',/−1.000/);see('left',/0.000/)
 press('go-transfer');press('middle');see('right',/50.0%/);see('left',/100.0%/)
 change('phase','90');see('note',/Fixed carrier/)
 press('inspect');see('right',/χ = −90°.*0.000.*χ = \+90°.*1.000/)
 at('scrub',17);see('right',/χ = −90°.*1.000.*χ = \+90°.*0.000/)
 press('last');see('right',/Para   100.0%/)
 change('freq',15);see('num',/33.33 ns/)
 press('go-after');press('last');see('right',/99.75%/)
 press('go-loss');press('last');see('right',/4.53%/)
 change('freq',30);see('right',/16.79%/);see('left',/70.32%/)
 at('scrub',47.91);press('play');raf(0);raf(100);see('play',/Replay/)
 press('replay');see('title',/microwave cycle/);press('play');see('play',/Play/)
 press('states');at('scrub',72);see('play',/Replay/)
 for(const [key,pattern] of [['orbit',/both revolved/],['radial',/without orbiting/],['cloud',/Where might/],['exchange',/swap/],['transfer',/Ideal transfer/],['survival',/how long/i]]){
    context.location.hash='#'+key;route();see('title',pattern)
    if(['orbit','radial','cloud'].includes(key)){
      see('play',reduced?/Play/:/Pause/)
      assert.equal(dom.repeat['aria-pressed'],'true')
    }
 }
}
console.log('PASS offline simulated controls for all scenes, phase, frequency, scrub, replay, reduced motion')
if(process.argv.includes('--controls'))process.exit(0)
for(let [,p] of html.matchAll(/(?:src|href)="([^"]+)"/g))if(!p.startsWith('https:'))assert(fs.existsSync(dir+p.split('#')[0]),p)
for(let [f,n] of [['states.mp4',1728],['flip.mp4',1152]]){
 const stream=JSON.parse(exec('ffprobe',['-v','error','-count_frames','-show_entries','stream=width,height,duration,nb_read_frames','-of','json',dir+f])).streams[0]
 assert.equal(+stream.nb_read_frames,n)
 near(+stream.duration,n/24,.011)
 assert.equal(stream.width,1440);assert.equal(stream.height,840)
 exec('ffmpeg',['-v','error','-xerror','-i',dir+f,'-f','null','-'])
 console.log('PASS full decode',f,stream.width,stream.height,n,stream.duration)
}
