'use strict';
(()=>{
 const $=id=>document.getElementById(id),canvas=$('stage'),ctx=canvas.getContext('2d');
 const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const names=['crossings','background','energy'];
 const stops=[[[0,'Release'],[51,'First gap'],[57,'Hidden return'],[64,'Reversed'],[73,'Four crossings'],[82,'Split return']],
 [[0,'Same loops'],[62,'Both gaps'],[82,'Only one returns'],[96,'End']],
 [[0,'Release'],[60,'Concentration'],[96,'No winding'],[147,'Outflow'],[192,'Final balance']]];
 let ch=0,i=0,play=false,angle=null,drag=null,lab=false,stamp=0;
 const end=()=>ch===2?192:96;
 function draw(){
   const {buf,items}=After.render(ch,i,{lens:$('julia').checked,angle});
   ctx.putImageData(new ImageData(buf,1440,810),0,0);
   for(const [type,x,y,a,b,c,d,e] of items){
     if(type==='line'){ctx.fillStyle=c;ctx.fillRect(x,y,Math.max(d,a-x),Math.max(d,b-y));continue}
     ctx.fillStyle=c;ctx.textAlign=e;ctx.textBaseline='middle';ctx.font=(d?'bold ':'')+b+'px system-ui,sans-serif';
     ctx.fillText(a,x,y,ctx.measureText(a).width>1350?1350:1440);
   }
   $('time').value=i;$('clock').textContent='t = '+(i/48).toFixed(3);
   $('text').textContent=items.at(-3)[3];
 }
 function run(p,l=false){
   play=p;lab=l;stamp=performance.now();
   $('play').textContent=play?'Pause':i===end()?'Replay':'Play';
   $('follow').textContent=lab?'Pause comparison':'Play comparison';
 }
 function seek(j){i=Math.min(end(),Math.max(0,j));run(false);draw()}
 function chapter(k,go=!reduced){
   ch=k;angle=null;i=0;$('time').max=end();$('overlay').hidden=k===2;
   $('stops').innerHTML=stops[k].map(([n,s])=>'<button value="'+n+'">'+s+'</button>').join('');
   for(const b of $('stops').children)b.onclick=()=>seek(+b.value);
   for(let n=0;n<3;n++)$('c'+n).setAttribute('aria-pressed',n===ch);
   draw();run(go);
 }
 for(let j=0;j<3;j++){
   $('c'+j).onclick=$('g'+j).onclick=()=>{
     try{history.replaceState(null,'','#'+names[j])}catch{};chapter(j);$('screen').scrollIntoView();
   };
 }
 $('time').oninput=()=>seek(+$('time').value);
 $('next').onclick=()=>seek(i+1);$('prev').onclick=()=>seek(i-1);
 $('play').onclick=()=>{if(i===end())seek(0);run(!play)};
 $('julia').onchange=draw;
 $('save').onclick=()=>{$('save').href=canvas.toDataURL()};
 canvas.onpointerdown=e=>{
   if(ch)return;
   canvas.setPointerCapture(e.pointerId);drag=[e.clientX,angle??(-.96+.48*i/96)];
 };
 canvas.onpointermove=e=>{if(drag){angle=drag[1]+.01*(e.clientX-drag[0]);draw()}};
 canvas.onpointercancel=canvas.onpointerup=()=>{drag=null};
 function compare(n){
   $('probe').value=n;$('when').textContent='t = '+(n/48).toFixed(3);
   After.runs[3].forEach((a,j)=>{
     const c=$('s'+j).getContext('2d');
     c.fillStyle='#14273e';c.fillRect(0,0,960,60);c.fillStyle='#166e88';
     a.forEach(([active],k)=>{if(active)c.fillRect(k*5,0,5,60)});
     c.beginPath();a.forEach((p,k)=>c.lineTo(k*5,58-p[2]*55));
     c.lineWidth=3;c.strokeStyle='#ffbc61';c.stroke();c.fillStyle='white';c.fillRect(Math.min(957,n*5),0,3,60);
     $('v'+j).textContent=a[n][1]+' on front · '+(a[n][2]*100).toFixed(1)+'% inside';
   });
 }
 $('probe').oninput=()=>{run(false);compare(+$('probe').value)};
 $('loss').onclick=()=>{run(false);compare(36)};
 $('late').onclick=()=>{run(false);compare(94)};
 $('hidden').onclick=()=>{run(false);compare(100)};
 $('follow').onclick=()=>{if(+$('probe').value===192)compare(0);run(false,!lab)};
 function tick(now){
   const delay=lab?90:(ch===2?90:175)/+$('speed').value;
   if((play||lab)&&now-stamp>=delay){
     stamp=now;
     if(play){i++;draw();if(i===end())run(false)}
     else {const n=+$('probe').value+1;compare(n);if(n===192)run(false)}
   }
   requestAnimationFrame(tick);
 }
 function open(){chapter(Math.max(0,names.indexOf(location.hash.slice(1))),!reduced&&location.hash!=='#lab')}
 window.addEventListener('hashchange',open);
 compare(48);open();requestAnimationFrame(tick);
})();
