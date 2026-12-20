'use strict'
const Tour=(()=>{
const A=typeof require==='function'?require('./views'):Current
const sections=[
 [
 [5,'The original curl can change size without paying any extra energy.',u=>({z:.58+u*1.02})],
 [5,'Add a scalar field. Keep the new internal charge fixed as the size changes.',u=>({z:1.6-.6*u})],
 [4,'Only one size reaches the energy bound. The shapes show a trial sweep.',u=>({z:1})]
 ],[
 [6,'On the left the two markers stay together. On the right the energy lags.',u=>({r:.2})],
 [6,'Here g is exactly 2. At this radius the charge rate is only 1.27 times the energy rate.',u=>({r:.2})],
 [5,'Reset the clocks farther out. On this ring the charge rate is twice the energy rate.',u=>({r:.38239935,t:31.214*u})],
 [5,'Farther out, the ratio exceeds two. The integrated moment has stayed fixed.',u=>({r:.424,t:23*u})]
 ],[
 [5,'Let a second field respond to the curl. The current rises sharply near the center.',u=>({r:.034+.056*u,m:2,d:.5})],
 [6,'But the strongest change acts close to the axis. Look at the area on the right.',u=>({r:.09*Math.pow(5,u),m:2,d:.5})],
 [5,'The two areas differ by just 3.30%. The moment includes the full tail.',u=>({r:.45*Math.pow(50,u),m:2,d:.5})]
 ],[
 [6,'First use only the scalar. The moment per unit spin stays unchanged.',u=>({d:.05+.95*u})],
 [5,'Doubling the total mass gives two. Nothing requires this much extra mass.',u=>({d:1})],
 [4,'The second field changes the moment itself. The same mass now overshoots.',u=>({d:1,m:2})],
 [6,'Change the support and the result moves past two in either direction.',u=>({d:1+.31*Math.sin(u*2*Math.PI),m:2})],
 [4,'We can find the crossing. The equations leave us free to miss it.',u=>({d:A.D.models[2].cross,m:2})]
 ],[
 [6,'One probe rule for both curls. Reversing the winding reverses the dipole.',u=>({m:2,d:.5})],
 [4,'Flip both spins. Both dipoles flip again. The charges stay the same.',u=>({m:2,d:.5,spin:-1})],
 [4,'The size is fixed at a given internal charge. The factor of two remains open.',u=>({m:2,d:.5})]
 ]]
const duration=i=>sections[i].reduce((a,b)=>a+b[0],0)
const total=sections.reduce((a,_,i)=>a+duration(i),0)
function frame(scene,t){
 let v=t
 for(let [len,msg,fn] of sections[scene]){
  if(v<=len+.00001){
   const u=.5-.5*Math.cos(Math.PI*v/len)
   return {...A.init,scene,t:t*(scene===1?2.15:1),msg,...fn(scene===1?v/len:u)}
  }
  v-=len
 }
 throw Error('time outside scene')
}
return {sections,duration,total,frame}
})()
if(typeof module!=='undefined')module.exports=Tour
