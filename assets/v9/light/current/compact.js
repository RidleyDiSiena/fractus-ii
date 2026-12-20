'use strict'
;(()=>{
 const $=id=>document.getElementById(id)
 const D=Current.D,select=$('compactD')
 function render(d){
  const rho=x=>(1+x)/(2*Math.sqrt(x))
  const g=(x,m)=>Current.read({...Current.init,m,d:x}).g
  const X=x=>70+450*(x-.5)/.95
  const panel=right=>{
   const Y=y=>365-(right?(y-1.4)*230:(y-1)*4000)
   let a=''
   for(let y of right?[1.5,2,2.5]:[1,1.02,1.04,1.06])a+=Current.path([[70,Y(y)],[520,Y(y)]])+Current.end(59,Y(y)+6,String(y),'#b1c6da',16)
   for(let x of [.5,.75,1,1.25,1.45])a+=Current.mid(X(x),391,''+x,'#b1c6da',16)
   const list=right?[2,0]:[2]
   for(let m of list){
    const fn=x=>right?g(x,m):rho(x)
    const col=m?'#64f0d6':'#b6a2ff'
    a+=Current.path(Array.from({length:161},(_,j)=>{let t=.5+j*.95/160;return [X(t),Y(fn(t))]}),col,3.1)
    a+=Current.mark(X(d),Y(fn(d)),col)
   }
   a+=Current.path([[X(d),94],[X(d),365]],'#ffc275',1.3,.9,'none','5 6')
   a+=Current.mid(284,420,'Extra mass / original mass','#b1c6da',16)
   return Current.panel(right?'Magnetic factor':'Radius / minimum',right?'δ = '+d.toFixed(4):rho(d).toFixed(6)+'×',a,right?'Purple   scalar      ·      Mint   coupled':'The same curve for both models')
  }
  $('compactPlot').innerHTML=panel(false)+panel(true)
  $('compactVal').textContent=d.toFixed(4)
  $('compactInfo').textContent='At this point the scalar model gives g = '+g(d,0).toFixed(5)+' and the coupled model gives g = '+g(d,2).toFixed(5)+'. Each magnetic value is evaluated at λ = 0.65. The radius is normalized to its lower bound at each spin.'
 }
 select.oninput=()=>render(+select.value)
 $('least').onclick=()=>{select.value=1;render(1)}
 $('hit').onclick=()=>{select.value=D.models[2].cross;render(D.models[2].cross)}
 render(1)
})()
