'use strict'
const byId=id=>document.getElementById(id),state={...defaults},reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let scene=0,progress=0,playing=!reduced,last,slow=false
function render(){
 const {lat,ri,ai,stretch}=state
 byId('view').innerHTML=draw(scene,progress,state).join('')
 byId('play').textContent=playing?'Pause':progress>=1?'Replay':'Play'
 byId('track').value=Math.round(progress*1400)
 byId('pos').textContent=['Radius '+radius(progress).toFixed(3),(2*progress).toFixed(2)+' charge laps','Offset '+(Math.round(progress*120)/20-3).toFixed(2),'Time '+(Math.round(progress*140)/10).toFixed(1),(2*progress).toFixed(2)+' laps'][scene]
 byId('next').textContent=scene===4?'First →':'Next →'
 const st=study.stats[ri*3+ai]
 byId('headline').textContent=[
 'A third of the energy stays in the wall.',
 lat?'The phase changes when the path moves north.':'One green lap takes the purple hand halfway around.',
 'A single moment can hide different local speeds.',
 'A one percent stretch grows.',
 'Two reversals close a single wave.'
 ][scene]
 byId('copy').textContent=[
 'Squeeze a closed surface and the wall costs less energy, while the confined wave costs more. At the minimum, the wave has exactly twice the energy of the wall. The slider compares trial shapes held at rest. Choose Balanced, then Next to see the currents.',
 lat?'At this latitude the selected mode acquires a geometric phase of −'+Math.round(180*cos(lat*tau/360)**2)+'° per lap. Spin projection and the two-to-one speed ratio stay fixed.':'The green marker returns before the gold one. After a second lap both arrive together. The transported state has returned to its original sign. The model already assumes a spinor, and the dots mark two currents in the same state.',
 'These fields were solved together. The cursor scans from the inner face to the outer face. The speed ratio at the peak of the radial charge profile is '+st.peak_ratio.toFixed(3)+'. Try radius 64, then change a. A larger a narrows the scalar wall. Each choice corresponds to different couplings.',
 'The sphere starts at nominal radius 8 with a = 2. The traces compare three releases. At time 13 the one percent stretch has taken the mean charge radius down to 7.16, versus 8.11 without a stretch. A growing disturbance survives grid refinement. The run stops before any claim about final breakup.',
 'Now try a loop without a spinor. Follow the tip through one lap. With a half twist, the tip and the wave phase each reverse. Together they return the field to itself. At balance the flow ratio is still two. Try removing the twist or adding one phase turn. A mean of half a unit does not make a spin eigenstate.'
 ][scene]
}
function select(k){
 scene=k;progress=0;playing=!reduced;last=undefined
 for(let i=0;i<5;i++){
   byId('set'+i).hidden=i!==scene
   byId('ch'+i).setAttribute('aria-pressed',i===scene)
 }
 render()
}
function stopAt(value){playing=false;progress=value;render()}
for(let i=0;i<5;i++)byId('ch'+i).onclick=()=>select(i)
for(const key in state){
 byId(key).value=String(state[key])
 byId(key).onchange=e=>{state[key]=+e.target.value;render()}
}
for(const [key,f] of Object.entries({big:0,balance:.625,small:1,once:.5,twice:1,middle:.5,late:13/14,lap:.5,lap2:1}))byId(key).onclick=()=>stopAt(f)
byId('next').onclick=()=>select((scene+1)%5)
byId('halfSpeed').onclick=()=>{slow=!slow;byId('halfSpeed').setAttribute('aria-pressed',slow)}
byId('track').oninput=e=>stopAt(e.target.value/1400)
byId('play').onclick=()=>{if(progress===1)progress=0;playing=!playing;last=undefined;render()}
byId('again').onclick=()=>{progress=0;playing=true;last=undefined;render()}
function step(now){
 if(playing){
    if(last===undefined)last=now
    if(now-last>=32){
       progress=Math.min(1,progress+Math.min(now-last,100)/[8500,13000,8500,12000,13000][scene]/(slow&&scene===3?2:1))
       if(progress>=1)playing=false
       last=now;render()
    }
 }
 requestAnimationFrame(step)
}
select(0)
requestAnimationFrame(step)
