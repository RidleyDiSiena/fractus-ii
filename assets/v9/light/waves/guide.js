"use strict";
(()=>{
 const id=s=>document.getElementById(s);
 const switches=[id('electric'),id('magnetic')];
 const play=id('play'),seek=id('seek'),plot=id('plot'),speed=id('speed');
 const marks=Array.from(document.querySelectorAll('[data-frame]'));
 const modes=Array.from(id('mode').children);
 const names=['rotation','linear','circular','crossing','pair','rotating-pair','quarter-turn','superposition'];
 const guides=[
  'Look along the beams from one side. Each wave’s electric and magnetic arrows turn together, a quarter turn apart in space.',
  'The two beams travel head-on. The end views follow the fields at the center of each packet.',
  'The bright arrows follow two fixed points as the packets pass. The short trails show which way the fields turn.',
  'The two beams meet at a right angle. The top view follows their paths without perspective.',
  'Start with Scene 1. Watch the blue electric waves contract to a point and the amber magnetic traces bend into loops. Pause at Point, then scrub toward Pair.',
  'Follow the rotating fields into the shared point. Watch the blue dot and the amber loop as the pair separates. Try ¼× speed to see each turn.',
  'Watch the lower-left dial. Both waves turn clockwise from this viewpoint. At the two matching probes their electric arrows stay 90° apart, as do their magnetic arrows.',
  'Both rotations travel together. Pause at 90° and switch one off. Bring it back slowly and watch the combined field shrink at that point.'
 ];
 const notes=[
  'The middle dial adds the electric fields together and the magnetic fields together. With these equal waves, the two sums point along one diagonal. Their arrows are drawn slightly apart at half scale. Pause at E = 0 to see the magnetic fields reinforce, then at B = 0 to see the reverse.',
  'Wave 1 has a vertical electric field and a sideways magnetic field. Wave 2 has a sideways electric field and a vertical magnetic field. The end views follow moving crests, so their directions stay fixed.',
  'From this viewpoint, wave 1 rotates clockwise and wave 2 counterclockwise. They travel in opposite directions with the same helicity. The arrows in each end view shrink and grow with the packet at that probe.',
  'Wave 1 travels right with its electric field out of the crossing plane. Wave 2 travels down with its electric field in the plane. In each wave the magnetic field is perpendicular to both the electric field and the direction of travel.',
  'In this conjecture each circle opens perpendicular to the original beam. The blue arrows point inward at the electron and outward at the positron. The amber loops show a magnetic dipole at each point. Both end views look along beam 1. The outgoing directions and magnetic axes are illustrative choices.',
  'Both end views look along beam 1. The first wave turns clockwise and the second turns counterclockwise. After contact, the moving markers and highlighted dipole loops trace those directions through Scene 4’s conjecture. The rotation after contact is illustrative. It does not measure particle spin.',
  'Scene 6 reverses the second wave’s helicity. The beams travel in opposite directions, so both now turn the same way on screen. The 90° offset comes from our choice of phase at matched positions. The field directions can differ elsewhere. After contact the markers follow that same timing to illustrate the conjecture.',
  'The dials show one fixed point in the wave below. The sum dial uses half scale. With equal amplitudes the sideways electric fields cancel throughout the cycle and the vertical parts add. At 90° the whole field vanishes at this point. Hide E to see the same addition for the magnetic field along the other axis.'
 ];
 let mode=0,t=0,playing=false,previous=0,stops=[],labels=[],raf=null;
 const pair=()=>mode>=4&&mode<=6;
 const loop=()=>mode===0||mode===7;
 const frames=()=>pair()?240:120;
 const controls=['cw','ccw'].map(k=>[id(k),id(k+'Level'),id(k+'Value')]);
 const weights=()=>controls.map(([box,level])=>box.checked?Number(level.value)/100:0);
 const fields=()=>switches.map(s=>s.checked);
 function draw(){
   const n=Math.round(t*frames());
   seek.value=n;
   const phase=pair()?Math.round(100*t)+'%':loop()?n*3+'°':(n===120?'0.00':'−'+((120-n)*5.16958462/40).toFixed(2))+' zs';
   id('scope').textContent=pair()?(t>.5?'Conjecture · the shape change is drawn by hand':'Classical waves · the conjecture starts after 50%'):'Classical field diagram · a photon has no measured clock hand';
   id('phase').textContent=phase;seek.setAttribute('aria-valuetext',phase);
   EM.paint(plot,EM.scene(mode,t,fields(),weights()));
 }
 function thumbnails(){
   const host=id('stills');host.replaceChildren();
   const active=fields(),suffix=['hidden','electric','magnetic','both'][+active[0]+2*active[1]];
   stops.forEach((n,j)=>{
     const a=document.createElement('a'),pic=document.createElement('canvas');
     pic.width=1200;pic.height=600;
     EM.paint(pic,EM.scene(mode,n/frames(),active,weights()));
     a.append(pic,labels[j]);a.href='#';
     a.download=names[mode]+'-'+suffix+'-'+n+'.png';
     a.onclick=()=>{a.href=pic.toDataURL('image/png')};
     host.append(a);
   });
 }
 function layers(){
   const [e,b]=fields();
   const status=e?(b?(pair()?'Showing E and B':'Showing E and cB'):'Electric field only'):(b?'Magnetic field only':'Turn on a field to see its arrows');
   id('layerNote').textContent=status;
   plot.setAttribute('aria-label',guides[mode]+' '+status+'.');
   draw();thumbnails();
 }
 function setPlay(run){
   playing=run;
   play.textContent=run?'Pause':!loop()&&t===1?'Replay':'Play';
   if(raf!==null)cancelAnimationFrame(raf);
   raf=null;
   if(run){previous=performance.now();raf=requestAnimationFrame(frame)}
 }
 function frame(now){
   if(!playing)return;
   t+=Math.max(0,now-previous)*Number(speed.value)/(loop()?3000:pair()?10000:5000);
   previous=now;
   if(loop())t%=1;
   else if(t>=1){t=1;setPlay(false)}
   draw();if(playing)raf=requestAnimationFrame(frame)
 }
 function pauseAt(n){t=n/frames();setPlay(false);draw()}
 function select(i){
   mode=i;t=0;
   const turn=loop(),mix=i===7;
   id('mix').hidden=!mix;
   id('question').textContent=mix?'What cancels?':'Can a pair form?';
   id('guide').textContent=guides[i];
   stops=mix?[0,15,30]:pair()?[0,150,240]:turn?[0,15,45]:[0,60,120];
   labels=mix?['0°','45°','90°']:pair()?['Approach','Point','Pair']:turn?['Perpendicular','E = 0','B = 0']:['Approach','Overlap','Meet'];
   marks.forEach((b,j)=>{b.textContent=labels[j];b.onclick=()=>pauseAt(stops[j])});
   seek.max=frames();
   seek.setAttribute('aria-label',pair()?'Progress through the conjectured transformation':turn?'Rotation phase in degrees':'Time before centers meet');
   modes.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
   id('info').textContent=notes[i];
   id('threshold').textContent=mix?'Equal rotations give a line. Unequal nonzero rotations give an ellipse. One alone gives a circle. Both travel in the same direction, so this scene shows one beam and no collision.':'The two photons have '+(i===3?'1.131':'1.600')+' MeV available in their center-of-momentum frame. A free electron and positron require 1.022 MeV. That leaves about '+(i===3?'109':'578')+' keV for their motion if the pair forms alone.';
   id('download').onclick=()=>{setPlay(false);id('download').href=plot.toDataURL('image/png');id('download').download=names[i]+'.png'};

   layers();
   setPlay(!matchMedia('(prefers-reduced-motion: reduce)').matches&&(turn||i===2||i>=4));
 }
 modes.forEach((b,i)=>b.onclick=()=>select(i));
 function mixChanged(){
   controls.forEach(([box,level,value])=>{
     level.disabled=!box.checked;
     value.textContent=box.checked?level.value+'%':'Off';
     level.setAttribute('aria-valuetext',level.value+' percent');
   });
   if(mode===7)layers();
 }
 controls.forEach(([box,level])=>{box.onchange=mixChanged;level.oninput=mixChanged});
 id('balance').onclick=()=>{
   controls.forEach(([box,level])=>{box.checked=true;level.value=100});
   mixChanged();
 };
 switches.forEach(s=>s.onchange=layers);
 seek.oninput=()=>pauseAt(Number(seek.value));
 play.onclick=()=>{if(!playing&&t===1)t=0;setPlay(!playing)};
 document.addEventListener('visibilitychange',()=>{previous=performance.now()});
 const fromLink=()=>select(typeof location==='undefined'?0:location.hash==='#superposition'?7:location.hash==='#quarter-turn'?6:location.hash==='#rotating-pair'?5:location.hash==='#pair'?4:0);
 if(typeof window!=='undefined')window.addEventListener('hashchange',()=>{
   // Jumping to the comparison or back should leave playback and the selected scene alone.
   if(['#pair','#rotating-pair','#quarter-turn','#superposition'].includes(location.hash))fromLink();
 });
 fromLink();
})();
