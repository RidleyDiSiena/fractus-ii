"use strict";
// Real, equal-energy head-on photons. Total Born cross sections in millibarns.
// Sources are listed with the curves.
const PairRates=(()=>{
 const rest=510.99895069, thomson=665.24587051, planck=6.62607015e-34/1.602176634e-19;
 const low=450,high=1600;
 function rates(E){
   const frequency=1000*E/planck, excess=2*(E-rest);
   const result={frequency,excess,mean:0,perp:0,parallel:0,same:0,opposite:0};
   if(E<=rest)return result;
   const t=1-(rest/E)**2,b=Math.sqrt(t),L=2*Math.atanh(b),K=thomson*3/16*(1-t);
   const mean=K*((3-t*t)*L-2*b*(2-t));
   const parallel=K*((5+2*t-3*t*t)*L/2-b*(5-3*t));
   const perp=K*((7-2*t-t*t)*L/2-b*(3-t));
   const shift=K*(6*b-2*L);
   return {...result,mean,parallel,perp,same:mean+shift,opposite:mean-shift};
 }
 function linear(r,angle){
   return r.parallel+(r.perp-r.parallel)*Math.sin(angle*Math.PI/180)**2;
 }
 const plots=[
   {id:'circular',keys:['same','opposite'],names:['Equal helicities · Scene 5','Opposite helicities · Scene 6']},
   {id:'linear',keys:['perp','parallel'],names:['Perpendicular axes · Scene 1','Parallel axes']}
 ];
 const x=E=>44+(E-low)*445/(high-low),y=mb=>212-mb*.72;
 // Denser sampling at the threshold cusp. Both plots keep the same axes.
 const samples=[low,rest,...Array.from({length:high-510},(_,i)=>511+i)].map(E=>[x(E).toFixed(2),rates(E)]);
 function chart(plot){
   let svg='<g fill="#b3c9db" font-size="14">';
   for(const n of [0,50,100,150,200,250]){
     svg+='<path stroke="#2d4559" d="M44 '+y(n)+'H489"/><text x="35" y="'+(y(n)+5)+'" text-anchor="end">'+n+'</text>';
   }
   for(const E of [500,800,1100,1400,1600]){
     svg+='<text x="'+x(E)+'" y="234" text-anchor="middle">'+E+'</text>';
   }
   svg+='<text x="44" y="19">Cross section (mb)</text><text x="489" y="19" text-anchor="end">Head-on · 180°</text>';
   svg+='<path d="M'+x(rest)+' 32V212" stroke="#94aabe" stroke-dasharray="3 5"/>';
   svg+='<text x="266" y="254" text-anchor="middle">Photon energy (keV)</text></g>';
   for(const [i,key] of [...plot.keys,'mean'].entries()){
     const d=samples.map(([px,r])=>px+' '+y(r[key]).toFixed(2)).join('L');
     svg+='<path fill="none" stroke-linejoin="round" class="curve'+i+'" d="M'+d+'"/>';
   }
   return svg+'<g id="'+plot.id+'Cursor"></g>';
 }
 const value=n=>n===0?'0':n<.1?n.toPrecision(2):n.toFixed(2);
 function compare(plot,r){
   const [a,b]=plot.keys.map(key=>r[key]);
   if(!r.mean)return 'No free pair at this energy';
   const ratio=Math.max(a,b)/Math.min(a,b);
   if(ratio<1.01)return 'Nearly equal rates';
   const which=plot.id==='linear'?'Perpendicular axes':(a>b?'Scene 5':'Scene 6');
   return which+(plot.id==='linear'?' give ':' gives ')+(ratio>=2?ratio.toLocaleString('en-US',{maximumFractionDigits:2})+'× as many':((ratio-1)*100).toFixed(1)+'% more')+' pairs';
 }
 function mount(doc){
   const id=k=>doc.getElementById(k), slider=id('rateEnergy'),angle=id('linearAngle');
   const put=(key,s)=>{id(key).textContent=s};
   const presets=Array.from(id('ratePresets').children);
   for(const plot of plots){
     id(plot.id+'Chart').innerHTML=chart(plot);
     id(plot.id+'Rows').innerHTML=plot.names.map((name,i)=>'<tr><th scope="row"><span class="swatch curve'+i+'"></span>'+name+'</th><td id="'+plot.keys[i]+'Mb"></td><td id="'+plot.keys[i]+'Rel"></td></tr>').join('');
   }
   function update(){
     const E=Number(slider.value),r=rates(E),deg=Number(angle.value);
     put('energyKeV',E+' keV');
     put('energyHz',(r.frequency/1e20).toFixed(4)+' × 10²⁰ Hz');
     put('energyBudget',value(Math.abs(r.excess))+' keV '+(r.excess<0?'short':'available for motion'));
     put('unpolarized',value(r.mean)+' mb');
     slider.setAttribute('aria-valuetext',E+' keV per photon');
     for(const b of presets)b.setAttribute('aria-pressed',Number(b.value)===E);
     for(const plot of plots){
       const px=x(E);
       let cursor='<path d="M'+px+' 32V212" stroke="#f4f4ec" stroke-width="1.4"/>';
       plot.keys.forEach((key,i)=>{
         put(key+'Mb',value(r[key]));
         put(key+'Rel',r.mean?(r[key]/r.mean).toPrecision(3)+'×':'—');
         cursor+='<circle class="curve'+i+'" cx="'+px+'" cy="'+y(r[key])+'" r="4.5" fill="#07111e"/>';
       });
       id(plot.id+'Cursor').innerHTML=cursor;
       put(plot.id+'Result',compare(plot,r));
     }
     put('linearDegrees',deg+'°');
     angle.setAttribute('aria-valuetext',deg+' degrees between the polarization axes');
     put('linearRate',value(linear(r,deg))+' mb');
     put('rateSummary',!r.mean?'Below threshold. No orientation supplies the missing energy.':
       E<512?'At the threshold edge, small changes in energy strongly affect the leading-order estimates.':
       E<600?'Just above threshold, polarization has a large effect. All four cross sections are still rising.':
       E<990?'The difference between polarizations narrows as the energy rises. The unpolarized rate peaks near 717 keV per photon.':
       E<=1005?'The two circular cases cross near 997 keV per photon. The perpendicular linear axes still have an advantage.':
       'The circular preference has reversed. Opposite helicities now give more pairs. The unpolarized rate is falling as frequency rises.');
   }
   slider.oninput=angle.oninput=update;
   presets.forEach(b=>b.onclick=()=>{slider.value=b.value;update()});
   update();
 }
 return {rates,linear,mount,rest,low,high,chart,plots};
})();
if(typeof module!=='undefined')module.exports=PairRates;
if(typeof document!=='undefined')PairRates.mount(document);
