'use strict'
const Tour=(()=>{
  const M=typeof require==='function'?require('./model'):Ps
  const {clip,ease}=M
  // Times are editorial seconds. Physical ns or ps appear only with an explicit clock.
  const cuts=[
    ['orbit',0,'Revolve'],['radial',10,'Approach'],['cloud',20,'1s cloud'],['exchange',29,'Two frames'],
    ['signs',41,'Photon signs'],['momentum',49,'Momentum'],['survival',59,'Survival'],
    ['field',72,'The field'],['transfer',80,'Ideal transfer'],['after',99,'After the pulse'],['loss',106,'With losses']
  ], end=120, split=72
  function sample(sec,f=30){
    const i=cuts.findLastIndex(c=>sec>=c[1]), t=sec-cuts[i][1], key=cuts[i][0]
    const a={key,i,sec,t,f,angle:90,swap:false,count:2,join:0,phase:null,time:0,slow:false}
    switch(key){
      case 'exchange':
        a.angle=t<3?90*ease(t/3):t<8?90:90+270*ease((t-8)/3.6)
        a.swap=t>=5&&t<7.5
        break
      case 'signs': a.count=t<4?2:3; break
      case 'momentum': a.single=t<3.4; a.join=ease((t-6.4)/1.9);break
      case 'survival':
        a.slow=t>=5.5
        a.time=a.slow?1+299*clip((t-6)/5.3):clip((t-.45)/4.2)
        break
      case 'field': a.phase=360*clip(t/6.5);break
      case 'transfer':
        a.micro=t>=5&&t<13
        a.time=M.piTime(f)*clip((t-1-8*clip((t-5)/8))/8)
        if(a.micro)a.phase=360*clip((t-5.8)/6.4)
        break
      case 'after': a.time=.75*clip((t-1)/4.5);break
      case 'loss': a.time=50*clip((t-.6)/10.5);break
    }
    return a
  }
  function copy(a){
    const {key,angle,swap,time,f,phase,slow,join,single,count}=a
    const ord=M.orientation(angle,swap)
    const deg=Math.round(ord.chi)
    switch(key){
      case 'orbit': return ['What if both revolved?', '01   /   POSITRONIUM     •     IMAGINED MOTION','Circular paths',
        a.t<5?'Equal masses. Follow gold and turquoise around the same midpoint.':'Each curl turns too. The white sparks trace its contours.',
        'A circular orbit carries angular momentum. Ground-state positronium has zero orbital angular momentum.']
      case 'radial': return ['Can they move without orbiting?', '02   /   IMAGINED MOTION','Along one line',
        a.t<5?'Now both centers approach and retreat. Watch the gap open and close.':'The centers stay on one line while each curl keeps turning.',
        'This invented rhythm gives zero orbital angular momentum. The 1s state has no preferred line or beat.']
      case 'cloud': return ['Where might we find them?', '03   /   POSITRONIUM     •     LEADING QUANTUM MODEL','1s   ·   L = 0',
        'Each flash picks a fresh pair of positions. The cross marks their center of mass.',
        'The two clouds overlap. Para and ortho share this spherical distribution to leading order. No path joins the flashes.']
      case 'exchange':{
        const fmt=x=>(Math.abs(x)<.0005?'':x<0?'−':'+')+Math.abs(x).toFixed(3)
        return ['What changes when we swap?', '04   /   CURL MODEL     •     RELATIVE ORIENTATION','Angle   '+(deg<0?'−'+Math.abs(deg):deg)+'°',
          'Para   '+fmt(ord.scalar)+'       Ortho (m = 0)   '+fmt(ord.vector)+'       ·       Signed amplitudes',
          angle<.01?'The two hands align. The ortho amplitude vanishes here in this model.':
          angle>359?'The relative frame has made a full turn. The scalar has reversed sign.':
          swap?'We swapped the angles. The para value stays put. The ortho value changes sign.':
          'Both hands turn. Swapping their angles reverses the relative turn. This is a comparison of settings.']
      }
      case 'signs': return ['Does the photon sign match?','CHARGE CONJUGATION   /   VACUUM QED',count+' photons   ·   C = '+(count===2?'+1':'−1'),
        'Each photon contributes a minus sign. A mismatch forces the amplitude to zero.',
        'A match leaves its size unknown. The curl argument needs an internal singlet and a preserved reflection.']
      case 'momentum':return [single?'Why can’t one photon leave?':'How the momenta balance','VACUUM QED   /   REST FRAME',single?'One real photon':'Dominant channels',
        single?'The atom starts at rest. One photon carrying energy must also carry momentum.':
        join<.5?'Two photons split the energy equally. Three can share it unequally.':
        'Slide the arrows tip to tail. Both sets close, so both total momenta are zero.',
        single?'No other object is present to recoil. The odd channel therefore starts at three.':
        'Arrow length tracks energy. These are possible events, independent of the orientation sweep.']
      case 'survival':return ['How long do the pairs last?','QED INPUTS   /   SHARED VACUUM CLOCK',
        time.toFixed(slow?1:3)+' ns',!slow?'By 1 ns, fewer than 1 in 1,000 para pairs remain. Almost all ortho pairs survive.':
        'The clock now covers 1 to 300 ns. Both columns still show the same instant.',
        slow?'QED gives about 1,135 times the mean life. Curl symmetry alone leaves the ratio open.':'An extra photon costs a factor near 137 in the rate. The three-photon calculation supplies another factor of 8.13.']
      case 'field': return ['The flip   /   One microwave cycle','POSITRONIUM   /   RESONANT DRIVE   /   MAGNETIC FIELD ALONG z',
        (phase/360*M.period).toFixed(2)+' ps','The magnetic field along z couples the triplet with m = 0 to the singlet.',
        'The carrier repeats every 4.92 ps. The much slower transfer depends on field strength.']
      case 'transfer':
        if(a.micro)return ['Halfway through the ideal flip','CURL PROJECTION   /   ONE CARRIER CYCLE   /   ENVELOPE HELD FIXED',
          'Phase '+Math.round(phase)+'°   ·   '+(M.period*phase/360).toFixed(2)+' ps',
          'The bright side changes twice in one cycle. The spin populations stay at 50–50.',
          'At 90° phase the driven curve is flat. A rigid turn would only shift the original curve along this axis.']
        return ['The flip   /   Ideal transfer','CURL PROJECTION   /   LOSS SWITCHED OFF',
        time.toFixed(2)+' ns   ·   '+f+' MHz',
        time===0?'Both samples start in the same ortho state. Watch the two marked orientations.':
        Math.abs(time-M.piTime(f)/2)<1e-8?'Halfway through the pulse, the two spin populations are equal.':time>=M.piTime(f)-1e-6?'An ideal half Rabi cycle transfers the driven sample to para. The field now stops.':
        'The vector component gives way to the scalar. No curl has a prescribed path.',
        (phase===null?'Brightness samples the cycle-averaged density.':'Fixed carrier phase slice. Brightness samples the coherent density.')+' The rows are two samples of a continuous function.']
      case 'after':return ['After the ideal pulse','FIELD OFF   /   DECAY NOW ENABLED','+'+time.toFixed(3)+' ns',
        'The microwave changes the spin state. The para pair can then emit two gamma rays.',
        'Here we allow decay only after ideal preparation. The emitted microwave is separate from the gamma rays.']
      case 'loss':return ['The flip   /   Decay during the drive','ILLUSTRATIVE DRIVE   /   VACUUM LIFETIMES',time.toFixed(2)+' ns   ·   '+f+' MHz',
        'Para pairs disappear almost as soon as they form. Two-photon events accumulate.',
        'The experiment saw extra delayed pairs of 511 keV photons. These curves use an assumed field strength.']
    }
  }
  return {cuts,split,end,sample,copy}
})()
if(typeof module!=='undefined')module.exports=Tour
