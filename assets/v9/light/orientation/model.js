'use strict'
const Ps = (() => {
  const field = typeof require==='function' ? require('../curled/views') : Turns
  const {PI,cos,sin,hypot,exp,sqrt}=Math, rad=PI/180
  const mass=1021.9911, nu=203.39, period=1000/nu // GHz, ps
  // Published QED benchmarks in inverse microseconds. Rounded lab inputs for drive.
  const tau=[1000/7989.6178,1000/7.039979], Ts=0.125, Tt=142
  const pop=(ns,i)=>exp(-ns/tau[i])
  const clip=x=>Math.max(0,Math.min(1,x))
  const ease=x=>clip(x)**2*(3-2*clip(x))
  function orientation(angle,swap=false){
    const chi=swap?-angle:angle, h=chi*rad/2
    return {chi,angles:[-chi/2,chi/2],scalar:cos(h),vector:sin(h)}
  }
  // Frame C=exp(+i a sigma_z/2). Contours of C U C^-1 pull back by +a.
  // Inverting U negates the argument. The frame fiducial omits this extra minus.
  function turn([x,y,z],deg,winding=1){
    const a=rad*deg
    return [winding*(cos(a)*x-sin(a)*y),winding*(sin(a)*x+cos(a)*y),winding*z]
  }
  const height=.43, front=sqrt(1-height**2)
  function view(p){const [x,y,z]=turn(p,-30);return [x,-height*y-front*z,-front*y+height*z]}
  const lines=field.fibers(.65)
  function rays(i){
    const a=i===0?[0,180]:i===1?[0,90,210]:[0]
    const w=i===0?[1,1]:i===1?[sin(120*rad),sin(150*rad),1]:[1]
    return a.map((d,j)=>{
      const e=mass*w[j]/w.reduce((x,y)=>x+y)
      return [e*cos(rad*d),-e*sin(rad*d),e]
    })
  }
  // Resonant rotating-wave solution. t,s are real envelopes, initial T0.
  // For positive B cos(wt), the lab state is t exp(-i wt) T0 - i s S.
  const piTime=f=>500/f
  function drive(time,f,loss=true,end=Infinity){
    const k=PI*f/1000, u=Math.min(time,end), v=time-u
    if(!loss)return {t:cos(k*u),s:sin(k*u),two:0,three:0}
    const a=1/(2*Tt), b=1/(2*Ts), h=(b-a)/2, m=(a+b)/2
    if(f===0)return {t:exp(-a*time),s:0,two:0,three:-Math.expm1(-2*a*time)}
    // f <= 100 MHz here. The two real roots are far from degeneracy.
    const d=sqrt(h*h-k*k), L=[-m+d,-m-d], T=[(1+h/d)/2,(1-h/d)/2], S=[k/(2*d),-k/(2*d)]
    const value=c=>c[0]*exp(u*L[0])+c[1]*exp(u*L[1])
    function lost(c,rate){
      let y=0
      for(let i=0;i<2;i++)for(let j=0;j<2;j++){
        const x=L[i]+L[j]
        y+=c[i]*c[j]*Math.expm1(x*u)/x
      }
      return Math.max(0,rate*y-value(c)**2*Math.expm1(-rate*v))
    }
    return {t:value(T)*exp(-a*v),s:value(S)*exp(-b*v),two:lost(S,2*b),three:lost(T,2*a)}
  }
  function density(q,angle,phase=null){
    const r=orientation(angle), a=q.t*r.vector,b=q.s*r.scalar
    // A fixed slice through S^3, in units of the peak of a pure basis state.
    return Math.max(0,a*a+b*b+(phase===null?0:2*a*b*cos(phase*rad)))
  }
  return {tau,Ts,Tt,period,nu,mass,pop,clip,ease,orientation,turn,view,lines,rays,drive,piTime,density,rad,height}
})()
if(typeof module!=='undefined')module.exports=Ps
