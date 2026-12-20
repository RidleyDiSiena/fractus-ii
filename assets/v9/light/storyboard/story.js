"use strict";
const $=id=>document.getElementById(id);
const scenes=[
 ['Propagation','Breit–Wheeler · initial state','Two photons can have mass together',
  'Start with two real photons in empty space. Each travels at light speed and has zero rest mass. Head-on at equal energy, their momenta cancel. Their energies add.',
  'The incoming system already has a rest frame. A single photon never does.',
  'The traces show the electric component of two classical modes, each in its own transverse plane. They illustrate polarization. A photon has no measured wavy track. No nucleus or material takes up recoil.'],
 ['Overlap','Breit–Wheeler · kinematics','How much energy can become mass?',
  'Keep both photons at 600 keV and change the angle between their paths. At a shallow angle much of the energy has to keep the system moving. Turn the beams toward each other to make more energy available for mass.',
  '',
  'For equal photon energies E, the invariant energy is 2E sin(θ/2). A free electron and positron require about 1,022 keV together. The leading-order cross section vanishes at threshold. The curves mark overlapping modes with arbitrary phase.'],
 ['Engagement','Breit–Wheeler · possible engagement','Which overlaps favor conversion?',
  'Start a fresh, head-on comparison just above threshold. Keep the energy fixed and turn one linear polarization axis. Quantum electrodynamics (QED) couples light to the electron field. Both orientations can produce a pair.',
  '',
  'Cross section measures interaction strength in units of area. A probability also depends on how the photon packets overlap. The photons can pass through with no pair. QED combines two leading amplitudes with exchanged photon attachments before squaring. Neither diagram records a first contact or a sequence of field shapes. The next two scenes ask what a continuous change could look like in a different theory.'],
 ['Destabilization','Different theory · toy field','What happens when an arrow shrinks to zero?',
  'Change theories for two scenes. Classical gauge waves can disturb a three-component Higgs field. Scrub from Before through Zero to Inside. In Split, the middle arrow shrinks away and returns reversed. Just above it, the neighboring arrow turns continuously through vertical.',
  '',
  'A and B are fixed spheres seen in cross section. Arrows show internal components at points in space. The white center arrow uses a linear scale. Nearby arrows have compressed lengths. Hollow dots mark zeros. A white dot on each rim marks a sample. Its partner on the sphere of directions shows which way the field points.'],
 ['Reorientation','Different theory · toy field','How can two opposite windings appear?',
  'Trace the white points together around A and B. When the zeros are inside, the two points in physical space move the same way while their field directions turn opposite ways. Compare “Recover” at the same setting.',
  '',
  'Winding counts how many times the field directions cover a whole sphere, with a sign for orientation. When each sphere contains one zero, the left map reverses orientation and the right preserves it. The pair adds to zero. A partial covering gives zero here. These are magnetic-defect analogues. No electric charge or electron spin has been derived.'],
 ['Closure','Conjecture · possible closure','What would have to close?',
  'Return to the two photons. Suppose some motion could settle into two structures, each able to persist alone. Leave the shapes blank until there is a rule for what changes.',
  'The hard step is getting a nonzero electric flux around each object. Curling smooth, source-free Maxwell radiation still gives zero through every closed surface.',
  'In QED the charged electron field supplies the current. A deeper account would have to explain the unit of electric charge, spin ½ and fermionic exchange statistics. A winding of an unrelated field supplies none of these by itself.'],
 ['Separation','Breit–Wheeler · pair outcome','Measure each side separately',
  'Select a free pair from the head-on 520 keV example. In the common rest frame, each particle has about 9 keV of kinetic energy. Their directions are opposite. The horizontal axis is one illustrative choice.',
  'One surface around both gives zero. Two smaller surfaces reveal opposite units of electric charge.',
  'The spheres are imaginary measuring surfaces. The signs here describe electric flux. Their resemblance to the toy winding numbers supplies no physical link. Gauss’s law relates total outward electric flux to enclosed charge. No individual photon has been assigned to either particle. This endpoint follows from QED independently of the previous drawings.'],
 ['Persistence','Established physics · stability','Why can one last while two can disappear?',
  'An isolated electron or positron is the lightest known particle carrying its charge. A decay into light alone would lose that charge. Together the two can annihilate into photons in a compatible state.',
  'Charge conservation permits the pair to annihilate. It also permits the particles to fly apart and persist.',
  'The reverse reaction has to respect spin and polarization too. A proposed closure must explain why each object stays charged alone, how a joint change can erase both local charges, and why rotating the incoming polarization changes the yield.']
];
let current=0,theta=90,psi=90,t=0,split=true,deg=50;
const slider=(id,title,min,max,value)=>'<label class="setting">'+title+'<input type="range" id="'+id+'" min="'+min+'" max="'+max+'" value="'+value+'"><output for="'+id+'" id="'+id+'Value"></output></label>';
function buttons(group,pairs){
 return '<div class="choices">'+pairs.map(([value,name])=>'<button data-group="'+group+'" value="'+value+'">'+name+'</button>').join('')+'</div>';
}
function controls(n){
 if(n===2)return slider('angle','Crossing angle',0,180,theta)+buttons('angle',[[0,'Parallel'],[90,'90°'],[120,'120°'],[180,'Head-on']]);
 if(n===3)return slider('axes','Polarization',0,90,psi)+buttons('axes',[[0,'Parallel'],[45,'45°'],[90,'Perpendicular']]);
 if(n===4||n===5)return slider('time','Toy step',-80,80,t)+buttons('time',[[-65,'Before'],[0,'Zero'],[20,'On rims'],[65,'Inside']])+buttons('branch',[[1,'Split'],[0,'Recover']])+slider('probe','Trace both rims',0,360,deg);
 return '';
}
function setValue(id,value,unit='°'){
 $(id).value=value;
 $(id+'Value').textContent=value+unit;
}
function draw(){
 let art,reading=scenes[current-1][4];
 if(current===1)art=Plates.propagation();
 if(current===2){
   setValue('angle',theta);
   const excess=1200*Math.sin(theta*Math.PI/360)-1021.99790138;
   reading=excess<0?'Short by '+(-excess).toFixed(1)+' keV. Even perfect overlap cannot make a free pair.':'There is '+excess.toFixed(1)+' keV left for relative motion if a pair forms. Light can also pass through light.';
   art=Plates.overlap(theta);
 }
 if(current===3){
   setValue('axes',psi);
   reading='At 520 keV per photon, turning from parallel to perpendicular raises the cross section from 5.07 to 90.27 millibarns. That is about 17.8 times as many pairs for the same exposure.';
   art=Plates.engage(psi);
 }
 if(current===4||current===5){
   setValue('time',t,'');setValue('probe',deg);
   art=Plates.closeup(t/100,split,deg);
   reading=t<0?'Every point has a direction. The field is weakest in the middle. The directions on each sphere cover just a cap.':
   t===0?'The midpoint has zero length and no direction. The field itself remains continuous. Neither sphere has gained a winding. Try both continuations.':
   !split?'The field regains its original direction at the center. The same zero has passed, yet neither sphere wraps. This is a second toy field, not a failed photon collision.':
   t<20?'The center has reversed. Two zeros now lie in the gap between the spheres. Neither sphere encloses a zero yet.':
   t===20?'Each zero touches a measuring surface. Its direction is missing there, so the winding on that surface is undefined at this step.':
   'The zeros have entered A and B. Follow the white dots. A wraps once in reverse (−1), B once forward (+1). The two windings cancel on a larger sphere.';
 }
 if(current===6)art=Plates.gap();
 if(current>6)art=Plates.outgoing(current===8);
 $('space').innerHTML=art[0];$('map').innerHTML=art[1];
 $('readingNow').textContent=reading;
 const values={time:t,branch:Number(split),angle:theta,axes:psi};
 for(const b of $('controls').querySelectorAll('button')){
   b.setAttribute('aria-pressed',+b.value===values[b.dataset.group]);
   if(b.dataset.group==='time'&&b.value==='65')b.textContent=split?'Inside':'After';
 }
}
function change(name,v){
 if(name==='angle')theta=v;
 if(name==='axes')psi=v;
 if(name==='probe')deg=v;
 if(name==='time')t=v;
 if(name==='branch')split=!!v;
 draw();
}
$('controls').oninput=e=>change(e.target.id,+e.target.value);
$('controls').onclick=e=>{if(e.target.dataset.group)change(e.target.dataset.group,+e.target.value)};
$('chapters').innerHTML=scenes.map(([title],i)=>'<a href="#'+(i+1)+'"><small>0'+(i+1)+'</small>'+title+'</a>').join('');
function show(n){
 current=n;
 if(n===4||n===5){t=n===4?0:65;split=true;deg=50}
 const [,status,title,lead,,note]=scenes[n-1];
 document.documentElement.style.setProperty('--tone',n===4||n===5?'#ffbd7d':n===6?'#d2b2ff':'#79e3de');
 for(const a of $('chapters').children)a.removeAttribute('aria-current');
 $('chapters').children[n-1].setAttribute('aria-current','step');
 $('count').textContent='0'+n+' / 08';
 $('prev').disabled=n===1;$('next').disabled=n===8;
 $('forward').textContent=n===8?'Start again ↺':scenes[n][0]+' →';
 $('status').textContent=status;$('heading').textContent=title;$('lead').textContent=lead;
 $('controls').innerHTML=controls(n);
 $('note').innerHTML='<p>'+note+'</p>'+(n===4||n===5?
 '<p><b>Toy construction.</b> Scrub a mathematical example with no physical time scale. The papers simulated magnetic monopoles in classical fields. The pictures here illustrate geometry alone. No corresponding Higgs zero has been established for the two-photon reaction. <a href="index.html#math">Field formula and gauge</a> · <a href="index.html#reading">Original papers</a></p>':'');
 $('bottom').firstElementChild.href=n===4||n===5?'#6':'#4';
 $('bottom').firstElementChild.textContent=n===4||n===5?'Return to the photon question ↗':'Jump to the field zero ↗';
 draw();
}
function go(n){if(n>=1&&n<=8)location.hash=n}
$('prev').onclick=()=>go(current-1);
$('next').onclick=()=>go(current+1);
$('forward').onclick=()=>go(current%8+1);
window.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.target.tagName==='INPUT')return;
 if(e.key==='ArrowRight')go(current+1);
 if(e.key==='ArrowLeft')go(current-1);
});
function route(){
 const id=location.hash.slice(1);
 if(!current||!id||/^[1-8]$/.test(id)){show(+id>=1&&+id<=8&&id.length===1?+id:1);window.scrollTo(0,0)}
 if(id==='math')$('math').open=true;
}
window.addEventListener('hashchange',route);route();
