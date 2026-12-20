'use strict'
;(()=>{
const $=id=>document.getElementById(id),buttons=[...document.querySelectorAll('nav button')]
const h=['size','flow','radius','moment','signs']
const notes=[
 'The neutral scalar field costs more energy at large size. Keeping the internal charge concentrated costs more at small size. Here δ = 0.50 at the minimum. The animation compares trial shapes.',
 'Mint shows charge and gold shows energy. The lanes mark the same radius. Each clock uses its own rotation phase. Change the radius or align the markers to compare rates.',
 'The left plot shows current per momentum relative to the original. The right plot weights each ring by its contribution to the moment. Move the gold line to sample both.',
 'The mint bar measures the change in moment per unit spin. Multiply by the mass ratio to obtain g. The gold line marks two. The scan compares different stationary solutions.',
 'The contours turn with the camera. The purple and gold arrows measure spin and dipole along a common laboratory axis. The unit for each dipole is e |J| / (2M).'
]
let i=0,t=0,manual=false,running=false,s,last=0
const len=()=>Tour.duration(i),fixed=(x,k=3)=>x.toFixed(k)
function radius(u){return .025*Math.pow(i===1?24:1000,u/1000)}
function paint(){
 if(!manual)s=Tour.frame(i,t)
 const a=Current.read(s)
 $('title').textContent=Current.titles[i]
 $('panels').innerHTML=Current.draw(s).join('')
 $('play').textContent=running?'Pause':manual&&[1,4].includes(i)?(i===1?'Run tracers':'Turn view'):'Play tour'
 $('seek').value=1000*t/len()
 $('clock').textContent=manual?'Explore':fixed(t,1)+' / '+len()+' s'
 $('note').textContent=notes[i]
 $('caption').textContent=manual?[
  'The minimum is at λ = 0.65 for this choice of internal charge and scalar field.',
  'At this radius the charge rate is '+fixed(a.q/a.u)+' times the energy rate. The full curl gives g = '+fixed(a.g)+'.',
  'The current per momentum here changes by a factor of '+fixed(a.k)+'. The total moment per spin changes by '+fixed(a.C,4)+'.',
  'This stationary solution has '+fixed(1+s.d,4)+' times the original mass and g = '+fixed(a.g,4)+'.',
  'The same electric probe reads opposite signs at the same spin.'
 ][i]:s.msg
 $('numbers').textContent=[
 'Trial λ = '+fixed(.65*s.z)+'    ·    fixed internal charge    ·    relative excess energy '+fixed(.25*(s.z-1/s.z)**2,5),
 'Supported curl    ·    charge flow '+fixed(a.q)+' c    ·    energy flow '+fixed(a.u)+' c'+(a.q>1?'    ·    The charge tracer exceeds light speed. It cannot represent a particle.':''),
 'Sample radius '+fixed(s.r)+'    ·    full moment per spin / original '+fixed(a.C,4),
 'Original g = 1    ·    computed g = '+fixed(a.g,4)+'    ·    two requires δ ≈ '+fixed(a.cross,4),
 'Spin '+(s.spin===1?'up':'down')+'    ·    equal mass and g = '+fixed(a.g,4)+' for both curls'
 ][i]
 $('m').value=s.m
 for(let k of ['d','z']){$(k).value=s[k];$(k+'val').textContent=fixed(s[k],k==='d'?4:3)}
 $('radius').value=Math.log(s.r/.025)*1000/Math.log(i===1?24:1000)
 $('rval').textContent=fixed(s.r)
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
 for(const el of document.querySelectorAll('[data-show]'))el.hidden=!el.dataset.show.includes(String(i))
}
function scene(j,go=running){
 i=(j+5)%5;t=0;manual=false;running=go
 try{history.replaceState(null,'','#'+h[i])}catch{}
 paint()
}
function adjust(p){
 running=running&&[1,4].includes(i)
 manual=true;s={...s,t:0,...p}
 paint()
}
buttons.forEach((b,j)=>b.onclick=()=>scene(j))
$('play').onclick=()=>{
 if(manual&&![1,4].includes(i)){scene(i,true);return}
 if(!manual&&t>=len())t=0
 running=!running;paint()
}
$('reset').onclick=()=>scene(i,false)
$('next').onclick=()=>scene(i+1)
$('seek').oninput=()=>{manual=running=false;t=len()*+$('seek').value/1000;paint()}
for(let k of ['m','d','z'])$(k).oninput=()=>adjust({[k]:+$(k).value})
$('radius').oninput=()=>adjust({r:radius(+$('radius').value)})
$('target').onclick=()=>adjust({d:Current.D.models[s.m].cross})
$('min').onclick=()=>adjust({z:1})
$('zero').onclick=()=>adjust({})
$('spin').onclick=()=>adjust({spin:-s.spin})
function animate(now){
 if(now-last>=45){
   let dt=Math.min(.12,(now-last)/1000);last=now
   if(running&&!document.hidden){
    if(manual)s.t+=dt*(i===1?2.15:1)
    else t+=dt
    if(!manual&&t>=len()){
     if(i===4){t=len();running=false}
     else scene(i+1,true)
    }
    paint()
   }
 }
 requestAnimationFrame(animate)
}
const start=()=>scene(Math.max(0,h.indexOf(location.hash.slice(1))),false)
window.addEventListener('hashchange',start)
start()
requestAnimationFrame(animate)
})()
