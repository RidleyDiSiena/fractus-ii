'use strict';
(()=>{
 const $=id=>document.getElementById(id),canvas=$('stage'),ctx=canvas.getContext('2d');
 const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const names=['bridge','ring','turn','escape'];
 const stops=[[[0,'Prepared bridge'],[18,'First split'],[28,'Faint return'],[60,'Reconnection'],[120,'End']],
 [[0,'Release'],[22,'Gap'],[38,'Two rings'],[52,'Lost again'],[120,'End']],
 [[0,'Release'],[30,'First waves'],[128,'Energy loss'],[400,'End']],
 [[0,'Same turn'],[60,'Early loss'],[110,'Half gone'],[200,'Outgoing waves'],[400,'End']]];
 const variants=[['With and without flow','With and without a turn'],['Vortex and wall'],['Turn and amplitude kick','Turn and rest','Turn and compression'],['High and low threshold','Half and full coupling','Isolated and open']];
 const alternatives=[['split','plain'],[],['turn','rest','squeeze'],['weak','leak','turn']];
 const sweep=[25,45,50,52,54,60,70,85];
 for(const mu of sweep){
   variants[3].push('Threshold 1 vs '+(mu/100).toFixed(2));
   Drop.names['scan'+mu]='Threshold '+(mu/100).toFixed(2);
 }
 let ch=0,i=0,play=false,stamp=0;
 const end=()=>Drop.ends[ch];
 function draw(){
   const mode=+$('variant').value,layer=+$('layer').value;
   let keys=Drop.pairs[ch];
   if(mode){
     const a=alternatives[ch];
     keys=ch===0?a:ch===2?[a[0],a[mode]]:[a[mode===1?0:2],a[1]];
   }
   if(ch===3&&mode>=3)keys=['gap','scan'+sweep[mode-3]];
   const {buf,items}=Drop.render(ch,i,{keys,energy:layer===1,wave:layer===2});
   ctx.putImageData(new ImageData(buf,1440,810),0,0);
   for(const [type,x,y,a,b,c,d,e] of items){
     if(type==='line'){ctx.fillStyle=c;ctx.fillRect(x,y,Math.max(d,a-x),Math.max(d,b-y));continue}
     ctx.fillStyle=c;ctx.textAlign=e;ctx.textBaseline='middle';ctx.font=(d?'bold ':'')+b+'px system-ui,sans-serif';
     ctx.fillText(a,x,y,1360);
   }
   $('time').value=i;$('clock').textContent='t = '+(i/5).toFixed(1);
   $('text').textContent=ch===3&&mode>=3?'The original turn rate is 0.52. Compare energy retained at time 80 as the second field’s threshold changes.':mode?[['','Turning off the internal motion also removes energy. Compare how the two outlines change.'],[],['','The wall starts from rest. Its initial energy is lower.','The compressed core has the same initial Q. Its size can adjust freely.'],['','Lower coupling slows the escape. Both fields have a low threshold.','The isolated field has no second channel. Both sides start with the same energy.']][ch][mode]:items.at(-3)[3];
 }
 function run(p){
   play=p;stamp=performance.now();
   $('play').textContent=play?'Pause':i===end()?'Replay':'Play';
 }
 function seek(j){i=Math.min(end(),Math.max(0,j));run(false);draw()}
 function select(id,list){
   $(id).innerHTML=list.map((v,n)=>'<option value="'+n+'">'+v+'</option>').join('');
   $(id).value='0';$(id).disabled=list.length===1;
 }
 function chapter(k){
   ch=k;i=0;$('time').max=end();
   select('variant',variants[k]);select('layer',['Phase and energy','Energy alone',...(ch===3?['Second field and energy']:[])]);
   $('stops').innerHTML=stops[k].map(([n,s])=>'<button value="'+n+'">'+s+'</button>').join('');
   for(const b of $('stops').children)b.onclick=()=>seek(+b.value);
   for(let n=0;n<4;n++)$('c'+n).setAttribute('aria-pressed',n===ch);
   draw();run(!reduced);
 }
 for(let j=0;j<4;j++){
   $('c'+j).onclick=$('g'+j).onclick=()=>{
     try{history.replaceState(null,'','#'+names[j])}catch{};chapter(j);$('screen').scrollIntoView();
   };
 }
 $('time').oninput=()=>seek(+$('time').value);
 $('next').onclick=()=>seek(i+1);$('prev').onclick=()=>seek(i-1);
 $('play').onclick=()=>{if(i===end())seek(0);run(!play)};
 $('variant').onchange=$('layer').onchange=draw;
 $('save').onclick=()=>{$('save').href=canvas.toDataURL()};
 function tick(now){
   const delay=(ch<2?130:50)/+$('speed').value;
   if(play&&now-stamp>=delay){
     stamp=now;i++;draw();if(i===end())run(false);
   }
   requestAnimationFrame(tick);
 }
 function open(){const k=names.indexOf(location.hash.slice(1));if(k>=0){chapter(k);$('screen').scrollIntoView()}}
 window.addEventListener('hashchange',open);
 chapter(Math.max(0,names.indexOf(location.hash.slice(1))));requestAnimationFrame(tick);
})();
