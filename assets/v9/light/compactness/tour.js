'use strict'
const Film=(()=>{
const A=typeof require==='function'?require('./views'):Balance
const chapters=[
 [[5,'Hold the spin fixed. Smaller curls exist, but compressing them costs energy.',x=>({z:1-.58*x})],
  [5,'Mass times radius is smallest here along this trial path.',x=>({z:.42+(1/Math.sqrt(3)-.42)*x})],
  [5,'The lowest energy is here instead. These shapes compare possibilities.',x=>({z:1/Math.sqrt(3)+(1-1/Math.sqrt(3))*x})]],
 [[5,'Now give the supporting field a geometric origin. It wraps another circle.',x=>({l:1+x*.85})],
  [6,'A long circle costs tension energy. A short one costs momentum energy.',x=>({l:1.85-1.24*x})],
  [6,'At equal energies the forces cancel. The magnetic calculation gives exactly two.',x=>({l:.61+.39*x})]],
 [[6,'Release a stretched circle. It passes through balance and keeps going.',x=>({})],
  [6,'The dipole changes as it moves. With no energy loss the circle oscillates.',x=>({})]],
 [[5,'At the balanced length the center still pulls inward. The outside pushes out.',x=>({r:.06+.14*x})],
  [5,'The local flow ratio reaches two exactly where the pressure changes sign.',x=>({r:.2+(A.D.pressure.zero-.2)*x})],
  [5,'Farther out, the charge tracer runs ahead. The integrated g is still two.',x=>({r:A.D.pressure.zero+(.61-A.D.pressure.zero)*x})]],
 [[6,'Remove the requirement that every hidden circle have the same length.',x=>({bend:.45*x})],
  [6,'Shrinking the center saves energy even after paying for the change in shape.',x=>({bend:.45+.55*x})],
  [4,'This is a lower-energy trial. The final moving field remains unsolved.',x=>({bend:1})]],
 [[5,'Return to uniform balance. Let the curl source a second gauge field.',x=>({k:.055*x})],
  [5,'The magnetic factor shifts while the same compactness minimum survives.',x=>({k:.055+.045*x})],
  [5,'The simplest balance predicts two. Compactness by itself leaves room to move.',x=>({k:.1})]]
]
const duration=i=>chapters[i].reduce((s,a)=>s+a[0],0)
const total=chapters.reduce((v,_,i)=>v+duration(i),0)
function frame(i,t){
 let u=t
 for(let [n,msg,fn] of chapters[i]){
   if(u<=n+.00001)return {...A.base,scene:i,t:t/duration(i),msg,...fn(.5-.5*Math.cos(Math.PI*u/n))}
   u-=n
 }
 throw Error('scene time')
}
return {chapters,duration,total,frame}
})()
if(typeof module!=='undefined')module.exports=Film
