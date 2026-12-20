'use strict'
const el=id=>document.getElementById(id)
const notes=[
 ['Turn both grids against the same fixed reference. Stop at 360°. The small hands track the extra circles. The large dial compares the entire wave.','A half shift only reverses an odd wave','Set twist k or wave number n to 2. An even twist brings each mark home. An even wave fits twice around a circle, so it already matches after half a shift. The sign is negative exactly when both integers are odd. The model supplies the twist and chooses a mode.'],
 ['Rotate one angular wave beside a balanced set of scalar waves. Pause at 180° and scan the reference phase.','Both can reverse after one turn and still differ halfway','With k = n = 1 and zero tilt, the single wave retains full visibility. The complete doublet has zero overlap at 180° about every axis. It has no preferred net spatial spin direction. In the coupled example, the scalar components reverse together and the metric stays fixed.'],
 ['Perform four half turns about fixed laboratory axes. The two paths differ in how the first two steps are undone.','The final orientation alone loses information','Both paths return the grid to its initial orientation. In an odd sector the crossed sequence gives a minus sign. This test uses four steps on different axes. Their total angle traveled has no simple one-axis interpretation.'],
 ['Carry one reference mark around a latitude on the left. On the right rotate the entire wave about the vertical axis.','Transport depends on the track','At the equator the signs match. At 30° north the transported wave gets only a quarter turn for k = n = 1. At the pole it stays still. Left-hand phases on open arcs use the displayed local coordinates. The closed comparisons are independent of that choice.'],
 ['Rotate one localized gauge field on a product circle. Follow its linked contours. Compare two possible quantum actions on the very same field.','The contours close after 360°. The amplitude has a choice.','The winding is one. An odd topological action level makes the rotating history contribute a minus sign. An even level gives plus. The dials use the lowest states at fixed size. The action level is an extra input. No long-range magnetic monopole is required.'],
 ['Keep both spins aligned. Reflect the gauge field in the extra dimension on the right. Both panels use the same scale, rotation and electric probe.','The charge and moment reverse. The moment is too small.','At odd action level the lowest rotor has spin ½ on either side. The same topological coupling gives opposite charges. Both magnetic factors are 1, compared with the leading electron value of 2. Switch both spins down. Only the dipoles and spin projections change sign.'],
 ['Left to right, compare annihilation and creation. Each upper drawing is a quantum illustration. Each lower plot is calculated along a path of static field shapes.','The winding can cancel. Where does the energy go?','The trial field energy first rises as the curls approach and then falls to zero. The missing energy does not appear in two photon modes. Reversing this path supplies no conversion dynamics. Neither the spin singlet above nor the two-photon state is derived from the profiles below.'],
 ['Two transverse pulses cross in the classical theory. Separately, set the collision angle and photon energy for the quantum threshold on the right.','Pure classical light can pass straight through','The non-Abelian field stays zero for exactly empty initial data in that sector. At 600 keV each, real photons have enough energy above 116.79°. Standard quantum electrodynamics includes a conversion amplitude. The classical result gives no quantum rate.'],
 ['Change the size in ordinary space while holding the extra circumference fixed. Compare three assumed support costs to the two actual gauge-field terms.','An energy exponent does not count hidden dimensions','With one inverse-size term, the ratio at balance equals the power of the other term. The compact field gives equal parts from ordinary and mixed components of its curvature. It fills space and still permits different sizes. The string has the same scaling.']
]
const fields=['k','n','tilt','phase','lat','size','level','spin','energy','angle','d']
const sets=['k n tilt phase','k n tilt phase','k n phase','k n lat phase','tilt phase size level','spin phase size','','energy angle','d']
let s,playing,last,slow=false,pause=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function update(){
 const k=s.scene
 el('panels').innerHTML=Turns.draw(s).join('')
 el('time').value=Math.round(s.deg)
 el('pos').textContent=k===2?'Step '+Math.min(4,1+Math.floor(s.deg/180)):k>=6?Math.round(s.deg/7.2)+'%':Math.round(s.deg)+'°'
 el('play').textContent=playing?'Pause':s.deg===(s.reverse?0:720)?'Replay':'Play'
 el('reverse').hidden=k!==6
 el('reverse').setAttribute('aria-pressed',Boolean(s.reverse))
 el('reverse').textContent=s.reverse?'Play forwards':'Play backwards'
 if(k===6)el('intro').textContent=s.reverse?'Reverse playback. The left now shows creation and the right annihilation. The static field path still carries no prediction of a rate.':notes[k][0]
 for(const f of fields){
   el(f).value=s[f]
   if(el(f+'Val'))el(f+'Val').textContent=s[f]+(f==='energy'?' keV':'°')
 }
}
function choose(k,play=!reduced){
 s={...Turns.base,scene:k,tilt:k===4?42:0}
 playing=play;last=null;pause=0
 el('intro').textContent=notes[k][0];el('head').textContent=notes[k][1];el('body').textContent=notes[k][2]
 for(let j=0;j<9;j++)el('s'+j).setAttribute('aria-pressed',k===j)
 for(const f of fields)el(f+'Lab').hidden=!sets[k].split(' ').includes(f)
 el('mid').textContent=k===2?'Step 2':k===8?'Balance':k>=6?'Halfway':'360°'
 el('end').textContent=k===2?'Step 4':k>=6?'End':'720°'
 update()
}
function seek(x){playing=false;s.deg=x;pause=0;update()}
const names=['turn','wave','axes','track','local','curls','pair','light','support']
function navigate(j){try{history.replaceState(null,'','#'+names[j])}catch{}choose(j)}
for(let i=0;i<9;i++)el('s'+i).onclick=()=>navigate(i)
for(const f of fields)el(f).oninput=e=>{s[f]=+e.target.value;update()}
el('next').onclick=()=>navigate((s.scene+1)%9)
el('reset').onclick=()=>choose(s.scene,false)
el('slow').onclick=()=>{slow=!slow;el('slow').setAttribute('aria-pressed',slow)}
el('time').oninput=e=>seek(+e.target.value)
el('first').onclick=()=>seek(0)
el('mid').onclick=()=>seek(s.scene===8?360/1.15:360)
el('end').onclick=()=>seek(720)
function restartAtEnd(){
 if(s.deg===(s.reverse?0:720))s.deg=s.reverse?720:0
 pause=0;last=null;update()
}
el('play').onclick=()=>{playing=!playing;restartAtEnd()}
el('reverse').onclick=()=>{s.reverse=!s.reverse;playing=true;restartAtEnd()}
function step(t){
 if(playing&&last!==null&&t-last>=32){
   const dt=Math.min(t-last,100)
   last=t
   if(pause>0)pause-=dt
   else{
    const x=s.deg
    s.deg=Math.max(0,Math.min(720,x+(s.reverse?-1:1)*dt*(slow?.031:.062)))
    const marks=s.scene===2?[180,360,540]:s.scene===8?[360/1.15]:s.scene===7?[]:[360]
    for(const m of marks)if((!s.reverse&&x<m&&s.deg>=m)||(s.reverse&&x>m&&s.deg<=m)){s.deg=m;pause=1400}
    if(s.reverse?s.deg<=0:s.deg>=720)playing=false
    update()
   }
 }else if(last===null)last=t
 requestAnimationFrame(step)
}
function readHash(){choose(Math.max(0,names.indexOf(location.hash.slice(1))))}
window.addEventListener('hashchange',readHash)
readHash();requestAnimationFrame(step)
