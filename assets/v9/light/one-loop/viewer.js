'use strict';
(()=>{
 const L=LoopModel,$=id=>document.getElementById(id),reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const plot=$('world'),cut=$('plane'),raw=document.createElement('canvas'),frame=document.createElement('canvas');
 frame.width=1440;frame.height=810;
 const ctx=frame.getContext('2d');
 let ch=0,u=0,manual={},play=false,orbit=false,direction=1,last=0,pending=0,shown,drag=null;
 const guide=[
  ['Follow one slice upward','Stop at First touch, then choose Two zeros. Turn the view sideways. The two bright spots remain on one continuous line. Lower the Julia layer to see the phase colors underneath.',
   'A history can close','Height represents time. The highlighted curve connects the zeros at different instants. Its two sides do not imply a physical bridge between two particles at the same instant.'],
  ['Look around the bend','The upright plane turns like a page around the center of the ring. Drag the angle from −180° to 180°. The frame on the right is the plane seen straight on. Its vertical direction stays upright as you rotate the camera.',
   'The same local picture fits a new geometry','We have introduced a periodic spatial coordinate in place of time. The plane can cut one connected curve twice, touch it once or miss it. The wire frame marks the periodic direction.'],
  ['Watch the far side','Choose Front and switch between One loop and Two loops. The entire field in the plane stays the same. Try Nearby and watch the midpoint reading, then compare the Far side. The gold circle on the left marks the join.',
   'One slice hides the difference','Variation b controls how strongly the field changes around the circle. At 0.75 the branches touch. Below 0.75 two disconnected loops each go all the way around. The model gives no reason for b to change on its own.'],
  ['Try the quarter-turn','Stop at Circulate and slowly move Turn arrows to 90°. The arrows here come from the same phase field as the zeros. The phase winding stays fixed while the measured circulation falls.',
   'Being visible everywhere is not a lifetime','Each radial cut can show a pair, yet we have no law keeping the loops stable in time. We also had to rotate the phase gradient by hand. What would make that happen and give a three-dimensional particle electric charge?']
 ];
 function paint(s,quality){
   const m=Prism.render(s,quality);
   if(raw.width!==m.w||raw.height!==m.h){raw.width=m.w;raw.height=m.h}
   raw.getContext('2d').putImageData(new ImageData(m.buf,m.w,m.h),0,0);
   ctx.fillStyle='#080f1d';ctx.fillRect(0,0,1440,810);
   ctx.drawImage(raw,0,96,1440,600);
   for(const [kind,...args] of Titles.overlay(s)){
     if(kind==='line'){
       const [x,y,X,Y,c,w]=args;
       ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke();
     }else{
       const [x,y,value,size,c,bold,align,outline]=args;
       ctx.font=(bold?'600 ':'')+size+'px system-ui, sans-serif';
       ctx.textAlign=align;ctx.textBaseline='middle';
       if(outline){ctx.lineWidth=5;ctx.strokeStyle='#07111e';ctx.strokeText(value,x,y)}
       ctx.fillStyle=c;ctx.fillText(value,x,y);
     }
   }
   plot.getContext('2d').drawImage(frame,0,96,842,600,0,0,842,600);
   cut.getContext('2d').drawImage(frame,842,96,598,600,0,0,598,600);
 }
 function status(id,value){if($(id).textContent!==value)$(id).textContent=value}
 function read(id,value,out,txt){$(id).value=value;status(out,txt)}
 function sync(){
   const s=shown=L.state(ch,u,manual),meta=L.chapters[ch];
   paint(s,play||orbit||drag ? .7 : 1);
   const [a,b]=Titles.story(s);
   status('message',a);status('explanation',b);
   status('count',s.kind==='pair'?'Two crossings':s.kind==='none'?'No zeros':'One contact');
   status('topology',Titles.topology[s.topology]);
   status('play',play?'Ⅱ Pause':u===(direction===1?1:0)?'↻ Replay':'▶ Play');
   $('reverse').setAttribute('aria-pressed',direction===-1);
   $('orbit').setAttribute('aria-pressed',orbit);
   status('orbit',orbit?'Stop orbit':'Orbit camera');
   $('progress').value=Math.round(u*10000);
   status('time',(meta.duration*u).toFixed(1)+' / '+meta.duration+' s');
   const x=ch===0?Math.round(s.q*1000):Math.round(s.q*180/Math.PI);
   const value=ch===0?(x/1000).toFixed(3):x+'°';
   status('coord',(ch===0?'t = ':'θ = ')+value);
   read('slice',x,'position',value);read('b',Math.round(100*s.b),'bVal',s.b.toFixed(3));
   read('julia',Math.round(100*s.lens),'juliaVal',Math.round(100*s.lens)+'%');
   read('turn',Math.round(s.alpha*180/Math.PI),'turnVal',Math.round(s.alpha*180/Math.PI)+'°');
   read('zoom',Math.round(s.zoom*100),'zoomVal',Math.round(100*s.zoom)+'%');
   $('grid').checked=s.guides;$('threads').checked=s.threads;$('arrows').checked=s.arrows;
   $('front').setAttribute('aria-pressed',Math.abs(s.q)<1e-7);
   if(ch===2){
     $('tilt').setAttribute('aria-pressed',Math.abs(s.q-L.rad(10))<1e-7);
     status('difference',(L.real(0,s.t)-L.real(0,0)).toFixed(6));
   }
   $('back').setAttribute('aria-pressed',Math.abs(s.q-Math.PI)<1e-7);
   for(const btn of $('stops').children)btn.setAttribute('aria-pressed',Math.abs(u-Number(btn.value))<.0001);
   cut.setAttribute('aria-label',$('count').textContent+' at '+value+'. '+a+' '+b);
 }
 function draw(){
   if(pending)cancelAnimationFrame(pending);
   pending=0;sync();
   if(play||orbit)pending=requestAnimationFrame(tick);
 }
 function tick(now){
   pending=0;
   const dt=L.clamp((now-last)/1000,0,.2);last=now;
   if(orbit)manual.azimuth=shown.azimuth+dt*.43;
   if(play){
     u+=direction*dt*Number($('speed').value)/L.chapters[ch].duration;
     if(u<0||u>1){
       const next=ch+direction,ending=$('ending').value;
       if(ending==='loop')u=direction>0?0:1;
       else if(ending==='all'&&next>=0&&next<4){choose(next,true,direction<0);return}
       else{u=L.clamp(u);play=false}
     }
   }
   draw();
 }
 function resume(run){
   play=run;if(run&&u===(direction>0?1:0))u=direction>0?0:1;
   last=performance.now();draw();
 }
 function mount(){
   const meta=L.chapters[ch];
   status('type',Titles.basis[ch]);status('title',Titles.labels[ch]);
   for(const btn of $('chapters').children)btn.setAttribute('aria-pressed',Number(btn.value)===ch);
   $('stops').innerHTML=meta.stops.map(([v,k])=>'<button value="'+v+'">'+k+'</button>').join('');
   for(const btn of $('stops').children)btn.onclick=()=>seek(Number(btn.value));
   $('variation').hidden=ch!==2;
   $('rotation').hidden=ch!==3;
   $('compare').hidden=ch!==2;
   $('slice').min=ch===0?-1000:ch===1?-180:0;
   $('slice').max=ch===0?1000:ch===3?360:180;
   status('axis',ch===0?'Time slice':'Plane angle');
   ['look','tip','ask','why'].forEach((id,i)=>status(id,guide[ch][i]));
 }
 function choose(i,run,back=false){
   ch=i;u=back?1:0;manual={};direction=back?-1:1;orbit=false;drag=null;
   const hash='#'+L.chapters[ch].id;
   if(location.hash!==hash)try{history.replaceState(null,'',hash)}catch{}
   mount();resume(run);
 }
 function seek(v){
   u=L.clamp(v);play=false;
   if(ch!==2)delete manual.q;
   delete manual.alpha;delete manual.b;
   draw();
 }
 function inverse(y){return .5-Math.sin(Math.asin(1-2*L.clamp(y))/3)}
 function timeForSlice(q){
   if(ch===3)return .36*inverse(q/L.TAU);
   const e=ch===0?L.A:shown.e,limit=ch===0?1:Math.PI;
   const a=ch===0?.15:.19,b=ch===0?.23:.25,c=ch===0?.46:.48;
   const m=Math.abs(q);
   const v=m>e?a*inverse((limit-m)/(limit-e)):m===e?(a+b)/2:b+(c-b)*inverse(1-m/e);
   return m<1e-10?.5:q>0?1-v:v;
 }
 function showSlice(q){
   play=false;
   if(ch===2)manual.q=q;
   else if(ch===3&&u>.36)manual.q=q;
   else{u=timeForSlice(q);delete manual.q}
   draw();
 }
 function cameraHome(){
   orbit=false;
   for(const id of ['azimuth','elevation','zoom'])delete manual[id];
   draw();
 }
 function start(i){
   $('ending').value='loop';choose(i,true);
   $('theatre').scrollIntoView({block:'start'});
 }
 $('chapters').innerHTML=L.chapters.map((c,i)=>'<button value="'+i+'"><small>0'+(i+1)+'</small>'+c.title+'</button>').join('');
 for(const btn of $('chapters').children)btn.onclick=()=>start(Number(btn.value));
 $('gallery').innerHTML=L.chapters.map((c,i)=>'<div><button value="'+i+'"><img loading="lazy" width="1440" height="810" alt="" src="'+c.id+'.png">▶ '+c.title+'</button><a href="'+c.id+'.png">Still image</a></div>').join('');
 $('gallery').onclick=e=>{const b=e.target.closest('button');if(b)start(+b.value)};
 $('save').onclick=()=>{orbit=false;resume(false);$('save').href=frame.toDataURL('image/png');$('save').download='loop-'+L.chapters[ch].id+'-'+Math.round(10000*u)+'.png'};
 $('play').onclick=()=>resume(!play);
 $('reverse').onclick=()=>{direction*=-1;resume(true)};
 $('progress').oninput=e=>seek(e.target.value/10000);
 $('slice').oninput=e=>showSlice(ch===0?e.target.value/1000:L.rad(+e.target.value));
 $('front').onclick=()=>showSlice(0);$('tilt').onclick=()=>showSlice(L.rad(10));$('back').onclick=()=>showSlice(Math.PI);
 $('b').oninput=e=>{
   play=false;const v=+e.target.value/100;
   u=v===L.A?.48:v>L.A?.425*inverse((1.13-v)/.38):.545+.355*inverse((L.A-v)/.27);
   delete manual.b;draw();
 };
 $('turn').oninput=e=>{
   play=false;manual.alpha=L.rad(+e.target.value);u=.49+.41*inverse(+e.target.value/90);
   manual.arrows=true;draw();
 };
 for(const key of ['julia','zoom'])$(key).oninput=e=>{manual[key==='zoom'?'zoom':'lens']=+e.target.value/100;draw()};
 for(const key of ['grid','threads','arrows'])$(key).oninput=e=>{manual[key==='grid'?'guides':key]=e.target.checked;draw()};
 $('home').onclick=cameraHome;
 $('orbit').onclick=()=>{orbit=!orbit;last=performance.now();draw()};
 $('reset').onclick=()=>choose(ch,false);
 $('expand').onclick=async()=>{
   const v=$('theatre');
   if(document.fullscreenElement){await document.exitFullscreen();return}
   if(v.classList.contains('expanded')){v.classList.remove('expanded');return}
   try{await v.requestFullscreen()}catch{v.classList.add('expanded')}
 };
 plot.onpointerdown=e=>{
   plot.setPointerCapture(e.pointerId);orbit=false;
   drag={x:e.clientX,y:e.clientY,a:shown.azimuth,b:shown.elevation};
 };
 plot.onpointermove=e=>{
   if(!drag)return;
   const f=L.TAU/plot.getBoundingClientRect().width;
   manual.azimuth=drag.a+(e.clientX-drag.x)*f;
   manual.elevation=drag.b+(drag.y-e.clientY)*f;
   if(!pending)pending=requestAnimationFrame(tick);
 };
 plot.onpointerup=plot.onpointercancel=plot.onlostpointercapture=()=>{if(drag){drag=null;draw()}};
 plot.onkeydown=e=>{
   if(!e.key.startsWith('Arrow'))return;
   e.preventDefault();orbit=false;
   const d=e.key==='ArrowLeft'||e.key==='ArrowDown'?-1:1;
   const k=e.key==='ArrowLeft'||e.key==='ArrowRight'?'azimuth':'elevation';
   manual[k]=shown[k]+d*L.rad(8);draw();
 };
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape')$('theatre').classList.remove('expanded');
   if(e.code==='Space'&&!/^(INPUT|SELECT|BUTTON|SUMMARY|A)$/.test(e.target.tagName)){e.preventDefault();resume(!play)}
 });
 document.addEventListener('visibilitychange',()=>{last=performance.now()});
 function open(){
   const i=L.chapters.findIndex(c=>location.hash==='#'+c.id);
   if(i!==-1)$('ending').value='loop';
   if(i!==-1||!shown)choose(Math.max(i,0),!reduced&&location.hash!=='#math');
 }
 window.addEventListener('hashchange',open);open();
})();
