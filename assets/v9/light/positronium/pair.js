'use strict'
;(()=>{
 const $=id=>document.getElementById(id)
 const rad=degrees=>degrees*Math.PI/180
 const press=(id,key)=>{for (const b of $(id).children) b.setAttribute('aria-pressed',Number(b.value)===key)}
 function tilt(){
   const degrees=Number($('angle').value)
   const p=Math.round(1000*Math.sin(rad(degrees))**2)/10
   $('dial').setAttribute('transform','rotate('+degrees+')')
   $('read').textContent=degrees+'°'
   $('matches').style.width=p+'%'
   $('agree').textContent=p+'% match'
   $('opposite').textContent=(100-p).toFixed(1).replace(/\.0$/,'')+'% opposite'
   press('angles',degrees)
 }
 $('angle').oninput=tilt
 for (const b of $('angles').children) b.onclick=()=>{$('angle').value=b.value;tilt()}
 $('reveal').onclick=()=>{
   const show=$('lives').hidden
   $('lives').hidden=!show
   $('reveal').setAttribute('aria-expanded',show)
   $('reveal').textContent=show?'Hide the lifetimes':'Reveal the lifetimes'
 }
 const colors=['#70cdff','#ffca67','#ff9185'],names=['Blue','Gold','Coral']
 const gaps=[[120,120,120],[90,120,150],[85,100,175]]
 const total=2*510.99895-0.0068
 function event(g){
   // An energy is proportional to the sine of the gap between the other rays.
   const angles=[0,rad(g[0]),rad(g[0]+g[1])]
   const weights=[1,2,0].map(i=>Math.sin(rad(g[i])))
   const norm=total/weights.reduce((a,b)=>a+b)
   return weights.map((w,i)=>{
     const energy=w*norm
     return {energy,dx:energy*Math.cos(angles[i]),dy:-energy*Math.sin(angles[i])}
   })
 }
 function arrow(x,y,dx,dy,color){
   const angle=Math.atan2(dy,dx)*180/Math.PI
   const len=Math.hypot(dx,dy),head=Math.min(len*.6,13)
   return '<g transform="translate('+x+' '+y+') rotate('+angle+')" fill="'+color+'"><path d="M0 0H'+(len-head/2)+'" stroke="'+color+'" stroke-width="4"/><path d="M'+len+' 0l-'+head+' -7v14Z"/></g>'
 }
 let selected=0,hidden=false
 function draw(){
   const rays=event(gaps[selected])
   const points=[[0,0]]
   for(const r of rays) points.push([points.at(-1)[0]+r.dx,points.at(-1)[1]+r.dy])
   const center=[0,1].map(i=>{const v=points.map(p=>p[i]);return (Math.max(...v)+Math.min(...v))/2})
   let origin='<circle r="123" stroke="#344c62" stroke-width="2" fill="none"/>',sum='',labels=''
   for(const [i,r] of rays.entries()){
     const missing=hidden&&i===1
     labels+='<span style="color:'+colors[i]+'">'+names[i]+' · '+(missing?'hidden':r.energy.toFixed(1)+' keV')+'</span>'
     if(missing)continue
     origin+=arrow(0,0,.24*r.dx,.24*r.dy,colors[i])
     sum+=arrow(.48*(points[i][0]-center[0]),.48*(points[i][1]-center[1]),.48*r.dx,.48*r.dy,colors[i])
   }
   $('rays').innerHTML=origin+'<circle r="4" fill="#fff"/>'
   $('sum').innerHTML=sum
   $('energies').innerHTML=labels
   $('note').textContent=hidden?'The gap is the missing momentum. Which way would the missing ray point?':
     'All three momenta add to zero. The triangle is enlarged. Adjacent rays leave at '+gaps[selected].join('°, ')+'°.'
   $('hide').setAttribute('aria-pressed',hidden)
   $('hide').textContent=hidden?'Restore gold photon':'Hide gold photon'
   press('choices',selected)
 }
 for(const b of $('choices').children)b.onclick=()=>{selected=Number(b.value);draw()}
 $('hide').onclick=()=>{hidden=!hidden;draw()}
 document.querySelector('details').ontoggle=e=>{if(!e.target.open)document.querySelector('video').pause()}
 tilt();draw()
})()
