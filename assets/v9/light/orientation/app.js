'use strict'
;(()=>{
 const $=id=>document.getElementById(id),pressed=(e,x)=>e.setAttribute('aria-pressed',String(x))
 const cache=new Map()
 function paint(canvas,commands){
   const g=canvas.getContext('2d')
   g.setTransform(2,0,0,2,0,0);g.fillStyle=Panels.bg;g.fillRect(0,0,688,590)
   g.lineCap='round';g.lineJoin='round'
   const words=[]
   for(const [op,...p] of commands){
     if(op==='text'){
       const [x,y,s,size,col,b,al,limit]=p
       g.font=(b?700:400)+' '+size+'px system-ui,sans-serif'
       g.fillStyle=col;g.textAlign={l:'left',r:'right',m:'center'}[al]
       g.fillText(s,x,y,limit);words.push(s)
     }else if(op==='curl'){
       const [x,y,w,j,angle,weight]=p, key=[w,j,angle].join(',')
       if(!cache.has(key)){
         const t=document.createElement('canvas');t.width=t.height=2*w
         t.getContext('2d').putImageData(new ImageData(Curl.raster(j,angle,w*2),2*w,2*w),0,0)
         cache.set(key,t)
         if(cache.size>12)cache.delete(cache.keys().next().value)
       }
       g.globalAlpha=weight;g.drawImage(cache.get(key),x-w/2,y-w/2,w,w);g.globalAlpha=1
     }else if(op==='line'||op==='poly'){
       const [pts,col,w]=p
       g.beginPath()
       pts.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y))
       if(op==='line'){g.strokeStyle=col;g.lineWidth=w;g.stroke()}
       else{g.closePath();g.fillStyle=col;g.fill()}
     }else if(op==='dot'){
       const [x,y,r,col]=p
       g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()
     }else if(op==='rect'){
       g.fillStyle=p[4];g.fillRect(...p.slice(0,4))
     }
   }
   canvas.setAttribute('aria-label',words.join('. '))
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const tabs=Tour.cuts.map(([key,start,title],i)=>{
   const b=document.createElement('button')
   b.textContent=title;b.id='go-'+key
   b.onclick=()=>jump(i,!reduced&&i<3)
   $('chapters').appendChild(b)
   return b
 })
 let sec=0,driveMode=false,playing=false,prev=null,a,patch={},scene=-1,lo=0,hi=Tour.split,loop=false
 function clock(t){return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')}
 function play(x){playing=x;prev=null;$('play').textContent=x?'Pause':sec>=hi?'Replay':'Play'}
 function jump(i,auto){
   driveMode=i>=7;lo=driveMode?Tour.split:0;hi=driveMode?Tour.end:Tour.split
   $('scrub').max=hi-lo
   $('movie').href=driveMode?'flip.mp4':'states.mp4'
   $('notesA').hidden=driveMode;$('notesB').hidden=!driveMode
   pressed($('states'),!driveMode);pressed($('flip'),driveMode)
   tabs.forEach((b,j)=>b.hidden=driveMode!==(j>=7))
   scene=-1;seek(Tour.cuts[i][1]+(i===3?3:0));play(auto)
 }
 function seek(t,manual={}){
   sec=Math.min(hi,Math.max(lo,t));patch=manual;play(false);draw()
 }
 function draw(){
   const sample=Tour.sample(!driveMode&&sec>=hi?hi-1e-5:sec,+$('freq').value)
   if(scene!==sample.i){
     if(scene>=0)patch={}
     scene=sample.i
     tabs.forEach((b,j)=>pressed(b,j===scene))
   }
   a={...sample,...patch}
   if(a.key==='transfer'&&!a.micro&&$('phase').value!=='avg')a.phase=+$('phase').value
   const [title,cat,num,msg,note]=Tour.copy(a)
   for(const [id,val] of Object.entries({title,cat,num,message:msg,note,clock:clock(sec-lo)+' / '+clock(hi-lo)}))$(id).textContent=val
   $('scrub').value=sec-lo
   $('pair').hidden=scene<4
   $('moving').hidden=scene>=4
   if(scene<4){
     const canvas=$('motion')
     const w=innerWidth<=520?680:innerWidth<=960?980:1260
     const h=innerWidth<=520?400:w*3/7
     if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
     const tilt=+$('tilt').value
     const stamp=[a.key,a.key==='cloud'?Math.floor(a.t*2):a.t,a.angle,a.swap,w,tilt].join('/')
     if(stamp!==canvas.dataset.frame){
       canvas.getContext('2d').putImageData(new ImageData(Together.raster(a,w,h,tilt),w,h),0,0)
       canvas.dataset.frame=stamp
       canvas.setAttribute('aria-label',title+' '+msg+' '+note)
     }
     $('tiltOut').textContent=tilt+'°'
   }else{
     paint($('left'),Panels.panel(a,0));paint($('right'),Panels.panel(a,1))
   }
   $('turn').hidden=scene!==3;$('choices').hidden=scene!==4&&scene!==5;$('timing').hidden=scene<6
   if(scene===3){
     $('angle').value=a.angle;$('angleOut').textContent=Math.round(a.angle)+'°'
     pressed($('swap'),a.swap);$('swap').textContent=a.swap?'Restore angles':'Swap angles'
   }else if(scene<6){
     if(scene<3)return
     const list=scene===4?['Two photons','Three photons']:['One photon','Outgoing photons','Tip to tail']
     const current=scene===4?a.count-2:a.single?0:a.join<.5?1:2
     ;['one','two','three'].forEach((id,j)=>{
       const b=$(id);b.hidden=j>=list.length;b.textContent=list[j]||'';pressed(b,j===current)
       b.onclick=()=>seek((scene===4?[42,46]:[50,53,58])[j])
     })
   }else{
     const v=a.key==='survival'?(a.slow?.5+.5*(a.time-1)/299:a.time/2):a.key==='field'?a.phase/360:a.key==='transfer'?a.time/Ps.piTime(a.f):a.key==='after'?a.time/.75:a.time/50
     $('tick').value=Math.round(1000*v);$('tickOut').textContent=a.micro?a.time.toFixed(2)+' ns':num.split('   ·')[0]
     $('tickLabel').textContent=['Time · scale changes at 1 ns','Carrier cycle','Pulse duration','Time since pulse','Exposure'][scene-6]
     $('freqBox').hidden=scene!==8&&scene!==10;$('inspect').hidden=scene!==8;$('phaseBox').hidden=scene!==8||!a.micro
     $('middle').textContent=scene===6?'1 ns':'Halfway'
   }
 }
 function position(u){
   const t=scene===6?(u<=.5?59.45+8.4*u:65+10.6*(u-.5)):scene===7?72+6.5*u:
    scene===8?81+8*u+(u>.5?8:0):scene===9?100+4.5*u:106.6+10.5*u
   seek(t)
   if(scene===8&&Math.abs(u-.5)<1e-7){patch={micro:false,phase:null};draw()}
 }
 function setAngle(v){
   const swap=a.swap
   const f=v<=90?v/90:(v-90)/270
   let l=0,h=1
   for(let i=0;i<32;i++){const m=(h+l)/2;if(Ps.ease(m)<f)l=m;else h=m}
   seek(29+(v<=90?3*h:8+3.6*h),{angle:v,swap})
 }
 function start(){
   if(sec>=hi)seek(lo)
   if(scene===3)patch={}
   if(scene===8){patch={};$('phase').value='avg'}
   play(true)
 }
 $('angle').oninput=()=>setAngle(+$('angle').value)
 for(const [id,v] of Object.entries({zero:0,ninety:90,half:180,whole:360}))$(id).onclick=()=>setAngle(v)
 $('swap').onclick=()=>{play(false);patch.swap=!a.swap;draw()}
 $('tilt').oninput=draw
 $('resetView').onclick=()=>{$('tilt').value=24;draw()}
 $('repeat').onclick=()=>{loop=!loop;pressed($('repeat'),loop)}
 window.addEventListener('resize',()=>{if(scene>=0&&scene<4)draw()})
 $('tick').oninput=()=>position(+$('tick').value/1000)
 $('inspect').onclick=()=>{seek(85);if(!reduced)play(true)}
 $('middle').onclick=()=>position(.5);$('last').onclick=()=>position(1)
 $('freq').onchange=$('phase').onchange=()=>{play(false);draw()}
 $('scrub').oninput=()=>seek(lo+Number($('scrub').value))
 $('states').onclick=()=>{loop=false;pressed($('repeat'),false);jump(0,!reduced)};$('flip').onclick=()=>jump(7,!reduced)
 $('play').onclick=()=>playing?play(false):start()
 $('replay').onclick=()=>{seek(lo);play(true)}
 let visible=true
 if(typeof IntersectionObserver==='function')new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting;prev=null
 }).observe($('motion').closest('main'))
 function step(now){
   if(playing&&visible&&!document.hidden){
     if(prev!==null){
       sec=Math.min(hi,sec+Math.min(.12,(now-prev)/1000)*Number($('speed').value))
       if(loop&&scene<4&&sec>=Tour.cuts[scene+1][1]){
          sec=Tour.cuts[scene][1];patch={}
       }
       if(sec===hi)play(false)
       draw()
     }
     prev=now
   }
   requestAnimationFrame(step)
 }
 function route(){
   const id=location.hash.slice(1)
   const i=id==='flip'?7:Math.max(0,Tour.cuts.findIndex(c=>c[0]===id))
   loop=['orbit','radial','cloud'].includes(id)
   pressed($('repeat'),loop)
   jump(i,!reduced&&(!id||id==='flip'||id==='states'||id==='orbit'||id==='radial'||id==='cloud'))
 }
 window.addEventListener('hashchange',route);route();requestAnimationFrame(step)
})()
