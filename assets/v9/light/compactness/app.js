'use strict'
;(()=>{
const $=s=>document.getElementById(s),btn=[...document.querySelectorAll('nav button')]
const hash=['size','balance','release','pressure','local','moment']
const notes=[
 'The mint ring scales with the rms charge radius. Changing the size parameter also changes the contours. Keep spin and flux fixed. Compare the two white circles on the plot.',
 'The white circle marks balance. Purple and gold arrows measure the pulls on log circumference. Each gauge field is stationary at the specified length. Only the crossing is also stationary in the length.',
 'The dipole varies as the inverse circumference. This is a solved motion with one global degree of freedom. No static g is assigned during the oscillation.',
 'The two curves at left give the pull and push of each layer, including its volume. At right we divide current by signed charge density and energy flux by total energy density. The ratio for a topological current can exceed c. It does not measure the speed of a signal or a particle.',
 'The picture shows the extra circumference across a diameter. Its distant value is fixed. Only the circumference is optimized here. A lower energy proves that the uniform solution can move downhill. The path is a trial, with no prediction of the final dipole.',
 'The second interaction changes the moment while preserving the same energy minimum. It uses an internal field. Both signs of the curl retain the same external probe rule.'
]
let chapter=0,t=0,s,run=false,manual=false,last=0,amp=2,stiff=1,oneCycle=false
const len=()=>Film.duration(chapter),fmt=(n,p=3)=>n.toFixed(p)
function paint(){
 if(!manual)s={...Film.frame(chapter,t),amp,stiff}
 const a=Balance.state(s)
 $('title').textContent=Balance.titles[chapter]
 $('panels').innerHTML=Balance.draw(s).join('')
 $('caption').textContent=manual?[
 'At this trial size the energy is '+fmt((1+(s.z*s.z+1/s.z**2)/2)/2)+' times its minimum.',
 'The static field here gives g = '+fmt(a.G)+'. '+(a.l===1?'The two forces cancel.':a.l>1?'Tension wins.':'Momentum wins.'),
 'Release the selected circle to follow one full oscillation.',
 'At this radius the local rate ratio is '+fmt(a.ratio)+'. The integrated magnetic factor stays at two.',
 'The trial energy is '+fmt(100*a.total,2)+'% of the uniform energy.',
 'The radius and spin are unchanged. The model magnetic factor is '+fmt(a.Gm,5)+'.'
 ][chapter]:s.msg
 $('note').textContent=notes[chapter]
 $('numbers').textContent=[
 'Size ratio '+fmt(s.z)+'   ·   normalized mass × radius '+fmt(s.z*(1+(s.z*s.z+1/s.z**2)/2)/2),
 'Normalized mass '+fmt(a.e,4)+'   ·   net outward force '+fmt(1/a.l-a.l,4)+'   ·   ordinary charge radius fixed',
 'Elapsed time '+fmt(a.data.period*s.t)+'   ·   period '+fmt(a.data.period)+' in model time units   ·   kinetic energy '+fmt(a.kin/2,4)+' in units of the minimum energy',
 'Pressure changes sign at '+fmt(Balance.D.pressure.zero,6)+'   ·   g = 2   ·   radius in original circle periods',
 'Central length '+fmt(a.core)+'×   ·   gradient cost '+fmt(50*s.bend*s.bend*a.b.G,3)+'% of the uniform energy',
 'At the same spin the dipole magnitude changes by '+fmt((a.Gm/2-1)*100,4)+'%.'
 ][chapter]
 $('play').textContent=run?'Pause':manual?'Replay scene':'Play tour'
 $('seek').value=t/len()*1000
 $('clock').textContent=manual?'Explore':fmt(t,1)+' / '+len()+' s'
 btn.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===chapter)))
 for(let node of document.querySelectorAll('[data-scene]'))node.hidden=+node.dataset.scene!==chapter
 for(let k of ['z','r','k','l','bend']){
  $(k).value=s[k];$(k+'val').textContent=fmt(s[k],4)
 }
 $('amp').value=amp;$('stiff').value=stiff
}
function choose(i,playing=false){
 chapter=(i+6)%6;t=0;manual=false;oneCycle=false;run=playing
 try{history.replaceState(null,'','#'+hash[chapter])}catch{}
 paint()
}
function alter(p){run=false;manual=true;s={...s,...p};paint()}
btn.forEach((b,i)=>b.onclick=()=>choose(i,run))
$('play').onclick=()=>{
 if(manual||t>=len())choose(chapter,true)
 else {run=!run;paint()}
}
$('seek').oninput=()=>{manual=run=false;t=+$('seek').value*len()/1000;paint()}
$('reset').onclick=()=>choose(chapter)
$('next').onclick=()=>choose(chapter+1,run)
for(let k of ['z','r','k','l','bend'])$(k).oninput=()=>alter({[k]:+$(k).value})
$('amp').onchange=()=>{amp=+$('amp').value;choose(2)}
$('stiff').onchange=()=>{stiff=+$('stiff').value;alter({stiff})}
$('run').onclick=()=>{choose(2,true);oneCycle=true}
for(let [id,p] of Object.entries({emin:{z:1},mrmin:{z:1/Math.sqrt(3)},balance:{l:1},node:{r:Balance.D.pressure.zero},flat:{bend:0},bmin:{bend:1},pure:{k:0},both:{k:.1}}))$(id).onclick=()=>alter(p)
function animate(now){
 if(now-last>=47){
   let dt=Math.min(.14,(now-last)/1000);last=now
   if(run&&!document.hidden){
     t+=dt*+$('speed').value
     if(t>=len()){
       if(chapter===5||oneCycle){t=len();run=false}
       else choose(chapter+1,true)
     }
     paint()
   }
 }
 requestAnimationFrame(animate)
}
const start=()=>choose(Math.max(0,hash.indexOf(location.hash.slice(1))))
window.addEventListener('hashchange',start)
start();requestAnimationFrame(animate)
})()
