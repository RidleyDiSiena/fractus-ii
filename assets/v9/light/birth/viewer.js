'use strict';
(()=>{
 const $=id=>document.getElementById(id),canvas=$('stage'),ctx=canvas.getContext('2d');
 const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const names=['spin','pinch','meet','carry'];
 const stops=[[[0,'Along z'],[45,'45°'],[90,'Sideways']],
 [[0,'One bridge'],[14,'Split'],[17,'Gap'],[22,'Contact again'],[30,'End']],
 [[0,'Zero turn'],[10,'First exchange'],[35,'Contact'],[53,'Separation'],[84,'Signed map'],[120,'Depart']],
 [[0,'Branch at 24'],[60,'36'],[120,'48'],[210,'66'],[320,'88']]];
 const variants=[['Both axes together'],['One field, two views'],['Aligned vs offset','Reverse the offset','Linear vs nonlinear'],['Keep or release']];
 let ch=0,i=0,play=false,stamp=0;
 const end=()=>Birth.ends[ch];
 function draw(){
   const mode=+$('variant').value,layer=+$('layer').value;
   const {buf,items}=Birth.render(ch,i,{mode,layer});
   ctx.putImageData(new ImageData(buf,1440,810),0,0);
   for(const [type,x,y,a,b,c,d,e] of items){
     if(type==='line'){ctx.fillStyle=c;ctx.fillRect(x,y,Math.max(d,a-x),Math.max(d,b-y));continue}
     ctx.fillStyle=c;ctx.textAlign=e;ctx.textBaseline='middle';ctx.font=(d?'bold ':'')+b+'px system-ui,sans-serif';
     ctx.fillText(a,x,y,1360);
   }
   $('time').value=i;$('clock').textContent=ch?'t = '+Birth.times(ch,i).toFixed(1):i+'°';
   $('text').textContent=items.at(-3)[3];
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
   $('options').hidden=ch<2;
   $('time').setAttribute('aria-label',ch?'Model time':'Common measurement angle');
   select('variant',variants[k]);select('layer',[ch===2?'Phase then signed map':'Phase and energy','Turn density','Energy alone','Phase throughout']);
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
   const delay=[115,270,130,55][ch]/+$('speed').value;
   if(play&&now-stamp>=delay){
     stamp=now;i++;draw();if(i===end())run(false);
   }
   requestAnimationFrame(tick);
 }
 function open(){const k=names.indexOf(location.hash.slice(1));if(k>=0){chapter(k);$('screen').scrollIntoView()}}
 window.addEventListener('hashchange',open);
 chapter(Math.max(0,names.indexOf(location.hash.slice(1))));requestAnimationFrame(tick);
})();
