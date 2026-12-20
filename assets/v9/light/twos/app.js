const el=id=>document.getElementById(id)
let state={...base},u=0,running=!matchMedia('(prefers-reduced-motion: reduce)').matches,last
function render(){
 el('time').value=Math.round(1000*u)
 el('play').textContent=running?'Pause':'Play'
 el('read').textContent=u.toFixed(3)+' cycles'
 el('plates').innerHTML=panels(state,u).join('')
}
function preset(delta,t,run,message){
 state={...base,...delta}
 for(let key in state)el(key).value=String(state[key])
 u=t;running=run;last=undefined;el('guide').textContent=message;render()
}
const intro='Start with the two green hands moving together. Can one keep turning while the other stops?'
el('half').onclick=()=>preset({},.5,false,'One green turn. Both gold hands point left. The two chiral weights are still equal.')
el('unlock').onclick=()=>preset({turn:0},0,true,'The frame turns while the bright port stays at 100%. A spatial rotation is a separate operation.')
el('remove').onclick=()=>preset({sign:1},.5,false,'The dot has come back but the wave has reversed. Change the sign to −1 or choose one lap per wave.')
el('beat').onclick=()=>preset({mix:1},0,true,'The weights now oscillate. Try pc / E = 0.8. The two hands in 01 keep their original rates.')
el('reset').onclick=()=>preset({},0,false,intro)
el('play').onclick=()=>{if(u===1)u=0;running=!running;last=undefined;render()}
el('time').oninput=e=>{u=+e.target.value/1000;running=false;render()}
for(const key in base)el(key).onchange=e=>{
 state[key]=Number(e.target.value)
 el('guide').textContent=({n:'The circle radius changes as 1 / N. The display rescales it to fit.',sign:'This sign multiplies the wave factor once per lap. It needs a physical explanation.',turn:'The imposed turn changes only the second panel.',mix:'Panel 04 compares two different preparations at the same momentum.',b:'For both energy signs the beat gets faster with |p| and its range shrinks.',g:'The magnetic response changes independently of the sign under spatial rotation.'})[key]
 render()
}
function tick(now){
 if(running){
 if(last===undefined)last=now
 if(now-last>=32){
   const next=u+Math.min(now-last,100)/10000
   // Avoid a false jump when a lab turn or mixed-energy beat has not returned.
   const repeat=state.turn!==1 && (!state.mix || state.b===0)
   if(next>=1 && !repeat){u=1;running=false}
   else u=next%1
   last=now;render()
 }
 }
 requestAnimationFrame(tick)
}
preset({},0,running,intro);requestAnimationFrame(tick)
