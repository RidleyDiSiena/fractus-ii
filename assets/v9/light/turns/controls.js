'use strict';
(()=>{
 const $=id=>document.getElementById(id),L=Light,canvas=$('screen'),ctx=canvas.getContext('2d',{alpha:false});
 const scratch=document.createElement('canvas');
 const info=[
  ['Can interference draw two opposite turns?',
   'Yes, in this two-dimensional scalar wave. The white graph is the real part along the middle. Hue in the plane below records phase. Hollow dots appear where both field components vanish. Watch the two paths on the right start to surround their origins.',
   'Does one pulse suffice?',
   'Stop at Two turns. Switch from Both pulses to either pulse alone. No zero remains. Restore both and play past the split. The turns return to one another as the overlap ends.',
   'Drag a bright dot around its dotted rim to trace the same angle at A and B.'],
  ['What if phase were a curled direction?',
   'Each large ring is a sampling path from the previous view. A little circle at every point represents all possible phase angles. Its radius follows the field strength. The white thread picks the actual angle. This is a way to see the phase, without assuming a physical extra dimension.',
   'Can a wrap change without a pinch?',
   'Stop at Pinch. Each thread passes through a place where its little circle has vanished. Advance to Wrapped, hide the mesh and trace a lap. The small circles at A and B are being traversed in opposite senses.',
   'Drag across the rings to change the viewing angle. Trace the rims to move both probes.'],
  ['What would exchange turning for flux?',
   'Keep the positions and signs. Replace the field with two ideal vortices. Circulation counts how much the arrows follow a circle. Flux counts how much they cross it. A clockwise quarter-turn of every vector exchanges these two measurements.',
   'Who supplies the turn?',
   'Pause at 45° and compare the two readings. At 90° the arrows converge at A and diverge at B. This rotation is imposed. A two-dimensional source and sink still need a physical explanation before they could represent electric charges.',
   'Drag Clockwise below the picture to turn the arrows. The bars on the right show the resulting circulation and flux.'],
  ['Why do the branches match?',
   'At maximum overlap, reflected points have identical complex values. Feed those numbers into a quadratic Julia iteration and the details match at every scale we compute. Reflection still reverses the sense of a trip around a zero.',
   'Where does the detail come from?',
   'Pause during the zoom. Slide the Julia layer to zero. The original phase is smooth away from the zeros. Bring the branches back. Their complexity comes from the repeated calculation, with no change to either turn.',
   'Each half zooms around its own zero. The plotted orbit on the right starts exactly at either center.'],
  ['What can the light do on its own?',
   'These are classical waves illustrating the incoming polarizations. Their electric and magnetic components are drawn separately. In vacuum Maxwell theory they pass through one another. Quantum electrodynamics also allows an electron and positron at this energy.',
   'Watch the overlap twice',
   'Stop at Overlap. Switch between circular and perpendicular linear polarization, then isolate E or cB. The next scene asks a simpler question about wave interference. It starts a separate calculation.',
   'Play all follows six experiments. Use the named stops to pause precisely where a pattern changes.'],
  ['What has to last?',
   'With the charges supplied, the electric flux through each sphere stays fixed as the separation grows. A larger sphere around both reads zero. Each view uses a static Coulomb field to isolate that difference.',
   'What is still missing?',
   'The two-dimensional zeros disappeared. What would keep two units of opposite electric charge separate after the waves have passed, give each object spin ½ and still let them annihilate together? The geometric operations in these scenes leave that question open.',
   'Hide the field lines to compare the two measuring spheres. Neither sphere marks a particle boundary.']
 ];
 let mode=4,elapsed=0,playing=false,raf=0,last=0,settings={},grab=null,display;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const clamp=(x,min=0,max=1)=>Math.max(min,Math.min(max,x));
 const check=(id,title)=>'<label><input checked type="checkbox" id="'+id+'">'+title+'</label>';
 const range=(id,title,min,max,value)=>'<label>'+title+'<input type="range" id="'+id+'" min="'+min+'" max="'+max+'" value="'+value+'"><output for="'+id+'" id="'+id+'Val"></output></label>';
 const trace=range('probe','Trace rims',0,360,0);
 const options=[
   '<select id="solo" aria-label="Pulse selection"><option value="0">Both pulses</option><option value="1">Pulse 1 alone</option><option value="-1">Pulse 2 alone</option></select>'+check('guides','Show rims')+trace,
   check('mesh','Show mesh')+trace+range('tilt','Tilt',12,75,40),
   check('guides','Show arrows')+range('turn','Clockwise',0,90,0),
   check('guides','Mark centers')+range('tint','Julia layer',0,100,100),
   check('electric','Electric field')+check('magnetic','Magnetic field')+'<select id="polar" aria-label="Polarization"><option value="0">Circular · equal helicity</option><option value="1">Linear · perpendicular</option></select>',
   check('guides','Show spheres')+check('lines','Field lines')
 ];
 function paint(s){
   const m=L.render(s,playing && mode!==2 ? .8 : 1);
   scratch.width=m.w;scratch.height=m.h;
   scratch.getContext('2d').putImageData(new ImageData(m.buf,m.w,m.h),0,0);
   ctx.fillStyle='#07111e';ctx.fillRect(0,0,1440,810);
   ctx.drawImage(scratch,0,100,1080,610);
   ctx.lineJoin='round';
   for(const [op,...p] of Score.layout(s,m)){
     if(op==='text'){
       const [x,y,str,size,col,bold,anchor]=p;
       ctx.font=(bold?'600 ':'')+size+'px Arial, sans-serif';
       ctx.textAlign=anchor;ctx.textBaseline='middle';
       if(y>=100&&y<710&&x<1080){
         ctx.strokeStyle='#06101b';ctx.lineWidth=5;ctx.strokeText(str,x,y);
       }
       ctx.fillStyle=col;ctx.fillText(str,x,y);
     }else if(op==='dot'){
       const [x,y,r,c,w,fill]=p;ctx.beginPath();ctx.arc(x,y,r,0,L.TAU);
       if(fill){ctx.fillStyle=fill;ctx.fill()}
       ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke();
     }else{
       const [pts,c,w]=p;ctx.beginPath();ctx.moveTo(...pts[0]);
       for(let j=1;j<pts.length;j++)ctx.lineTo(...pts[j]);
       ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke();
     }
   }
 }
 function update(){
   const u=L.clock(mode,elapsed);
   display=L.state(mode,u,{...settings,elapsed});
   if(settings.offset&&settings.probe===undefined)display.angle+=settings.offset*L.TAU;
   paint(display);
   $('seek').value=Math.round(elapsed*10000);
   const secs=(elapsed*L.durations[mode]).toFixed(1);
   $('progress').textContent=secs+' / '+L.durations[mode]+' s';
   $('seek').setAttribute('aria-valuetext',secs+' seconds in '+L.names[mode]);
   const desc=Score.narration(display);
   canvas.setAttribute('aria-label',L.names[mode]+'. '+desc.join(' '));
   $('mobile').firstElementChild.textContent=desc[0];$('mobile').lastElementChild.textContent=desc[1];
   for(const b of $('moments').children)b.setAttribute('aria-pressed',Math.abs(u-(+b.value))<.0001);
   if(mode===0||mode===1)read('probe',Math.round((display.angle/L.TAU%1+1)%1*360),'°');
   if(mode===1)read('tilt',Math.round(settings.tilt??(34+17*Math.sin(Math.PI*u))),'°');
   if(mode===2)read('turn',Math.round(display.alpha*180/Math.PI),'°');
   if(mode===3)read('tint',Math.round((settings.tint??1)*100),'%');
   $('play').textContent=playing?'Pause':elapsed>=1?'Replay':'Play';
 }
 function read(id,value,unit){$(id).value=value;$(id+'Val').textContent=value+unit}
 function frame(now){
   if(!playing)return;
   elapsed+=clamp((now-last)/1000,0,.25)*Number($('speed').value)/L.durations[mode];
   last=now;
   if(elapsed>=1){
     const i=L.order.indexOf(mode);
     if($('repeat').value==='loop')elapsed=0;
     else if($('repeat').value==='all'&&i<5){select(L.order[i+1],true);return}
     else{elapsed=1;play(false);return}
   }
   update();raf=requestAnimationFrame(frame);
 }
 function play(on){
   if(raf)cancelAnimationFrame(raf);
   playing=on;
   if(on){
     if(elapsed>=1)elapsed=0;
     if(settings.probe!==undefined){
       const base=L.state(mode,L.clock(mode,elapsed)).angle/L.TAU;
       settings.offset=settings.probe-base;
     }
     delete settings.probe;delete settings.turn;
     last=performance.now();raf=requestAnimationFrame(frame);
   }
   update();
 }
 function seek(value){
   elapsed=clamp(value);delete settings.offset;delete settings.probe;delete settings.turn;
   play(false);
 }
 function configure(){
   settings={};
   $('layers').innerHTML=options[mode]+'<button id="reset">Reset view</button>';
   $('reset').onclick=()=>{configure();update()};
   canvas.classList.toggle('drag',mode===1||mode===0);
   for(const elem of $('layers').querySelectorAll('input,select')){
     elem.oninput=()=>{
       const k=elem.id,v=+elem.value;
       if(k==='probe'){settings.probe=v/360;play(false);if(v===360)read(k,v,'°');return}
       if(k==='turn'){// Invert smoothstep so playback can continue at the selected angle.
         elapsed=.16+.66*(.5-Math.sin(Math.asin(1-v/45)/3));
         settings.turn=v/90;play(false);return}
       if(k==='tint')settings.tint=v/100;
       else if(k==='polar')settings.linear=!!v;
       else if(elem.type==='checkbox'){
         settings[k]=elem.checked;
         if(mode===4&&!$('electric').checked&&!$('magnetic').checked){
           const other=k==='electric'?'magnetic':'electric';settings[other]=$(other).checked=true;
         }
       }else settings[k]=v;
       update();
     };
   }
 }
 function select(index,run,at=0){
   mode=index;elapsed=at;grab=null;
   const i=L.order.indexOf(mode);
   if(location.hash!=='#'+L.ids[mode]&&location.hash!=='#calculation'){
     try{history.replaceState(null,'','#'+L.ids[mode])}catch{}
   }
   for(const b of $('scenes').children)b.setAttribute('aria-pressed',+b.value===mode);
   $('moments').innerHTML=L.marks[mode].map(([v,name])=>'<button value="'+v+'">'+name+'</button>').join('');
   for(const b of $('moments').children)b.onclick=()=>seek(L.clock(mode,+b.value,true));
   ['question','meaning','try','experiment','hint'].forEach((k,j)=>$(k).textContent=info[mode][j]);
   $('kind').textContent=Score.phases[mode][0];
   $('next').textContent=L.names[L.order[(i+1)%6]]+' →';
   $('next').onclick=()=>select(L.order[(i+1)%6],!reduced);

   configure();play(run);
 }
 $('scenes').innerHTML=L.order.map((m,i)=>'<button value="'+m+'"><small>0'+(i+1)+'</small>'+L.names[m]+'</button>').join('');
 for(const b of $('scenes').children)b.onclick=()=>select(+b.value,!reduced);
 $('strip').innerHTML=L.order.map(m=>
   '<div><button value="'+m+'"><img loading="lazy" width="1440" height="810" src="'+L.ids[m]+'.png" alt="">▶ Play '+L.names[m]+'</button>'+
   '<a href="'+L.ids[m]+'.png">Still image</a></div>').join('');
 $('strip').onclick=e=>{
   const b=e.target.closest('button');
   if(!b)return;
   $('repeat').value='loop';
   select(+b.value,true);
   $('viewer').scrollIntoView({block:'center'});
 };
 $('seek').oninput=e=>seek(+e.target.value/10000);
 $('play').onclick=()=>play(!playing);
 $('save').onclick=()=>{play(false);$('save').href=canvas.toDataURL('image/png');$('save').download=L.ids[mode]+'-'+Math.round(elapsed*10000)+'.png'};
 $('expand').onclick=async()=>{
   const v=$('viewer');
   if(document.fullscreenElement){await document.exitFullscreen();return}
   if(v.classList.contains('expanded')){v.classList.remove('expanded');return}
   try{await v.requestFullscreen()}catch{v.classList.add('expanded')}
 };
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape')$('viewer').classList.remove('expanded');
   if(e.altKey||e.ctrlKey||e.metaKey||/INPUT|SELECT|BUTTON|SUMMARY|A/.test(e.target.tagName))return;
   if(e.code==='Space'){e.preventDefault();play(!playing)}
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
     e.preventDefault();seek(elapsed+(e.key==='ArrowLeft'?-1:1)/(24*L.durations[mode]));
   }
 });
 function pointer(e){
   const box=canvas.getBoundingClientRect(),scale=Math.min(box.width/1440,box.height/810);
   return [(e.clientX-box.left-box.width/2)/scale+720,(e.clientY-box.top-box.height/2)/scale+305];
 }
 canvas.onpointerdown=e=>{
   if(mode>1)return;
   const [x,y]=pointer(e);
   if(x>1080||y<0||y>610)return;
   canvas.setPointerCapture(e.pointerId);play(false);
   grab={x,y,cx:x<540?540-L.A*230:540+L.A*230,yaw:settings.yaw??(-24+48*display.u),tilt:mode===1?Number($('tilt').value):0};
   canvas.onpointermove(e);
 };
 canvas.onpointermove=e=>{
   if(!grab)return;
   const [x,y]=pointer(e);
   if(mode===1){settings.yaw=grab.yaw+(x-grab.x)*.4;settings.tilt=clamp(grab.tilt-(y-grab.y)*.18,12,75)}
   else{settings.probe=Math.atan2(355-y,x-grab.cx)/L.TAU;settings.guides=$('guides').checked=true}
   update();
 };
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>{grab=null};
 document.addEventListener('visibilitychange',()=>{last=performance.now()});
 function openHash(){
   const n=L.ids.indexOf(location.hash.slice(1));
   if(n>=0)$('repeat').value='loop';
   if(n>=0||!display)select(n<0?4:n,!reduced&&location.hash!=='#calculation');
 }
 window.addEventListener('hashchange',openHash);openHash();
})();
