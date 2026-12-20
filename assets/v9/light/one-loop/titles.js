'use strict';
const Titles=(()=>{
 const M=typeof LoopModel!=='undefined'?LoopModel:require('./model.js');
 const P=typeof Prism!=='undefined'?Prism:require('./prism.js');
 const {PI,abs}=Math;
 const blue='#74eaff',gold='#ffba68',white='#fff9ec',soft='#b5cde1',line='#2b435a',muted='#7392ab';
 const labels=['One loop, two crossings','A circle beyond the plane','Can the plane see the join?','From turns to flux'];
 const basis=['SCALAR WAVE   /   TIME STACK','HYPOTHESIS   /   PERIODIC COORDINATE','GEOMETRY TEST   /   FIXED FRONT SLICE','PLANE MODEL   /   IMPOSED ROTATION'];
 const topology={history:'One history',one:'One loop',pinch:'Pinch point',two:'Two loops'};
 const sideColor=sign=>sign<0?gold:blue;
 function story(s){
   if(s.ch===0){
     if(s.kind==='none')return s.q<0?
       ['Stack the frames of two interfering waves. Each height is one instant.','The white curve connects all the places and times where the complex field is zero. The flat view is one instant.']:
       ['The two zeros are gone. Their history makes a closed loop.','The curve is a record of the wave. No object needs to travel backward through time.'];
     if(s.kind==='touch')return [s.q<0?'The plane touches the loop for the first time.':'The two zeros meet at the last touch.',
       'Only one zero lies in this slice. Its phase is undefined there, with zero net winding around it.'];
     return ['In the plane we see two points. In the stack they belong to one curve.',
       'Go around each point counterclockwise. The field phase turns once backward at A and once forward at B.'];
   }
   if(s.ch===1){
     if(s.kind==='none')return ['Try a different geometry. Now the extra direction goes around a circle.',
       'The observing plane cuts one side of the ring. It misses the white loop here. This sweep is through space.'];
     if(s.kind==='touch')return ['The observing plane just touches the loop.',
       'A small change of angle makes the difference between two crossings and none.'];
     return ['One curve crosses the same plane in opposite directions.',
       'A and B can look separate to someone in the plane. The connection is visible from outside it.'];
   }
   if(s.ch===2){
     if(abs(s.t)>.00001)return ['Take a different slice and look for the change.',
       'Only the front slice is guaranteed to stay identical as the connection changes. Return to 0° to compare.'];
     if(s.topology==='pinch')return ['Watch the gold circle on the far side. The branches meet.',
       'The front slice is unchanged, down to the fine branches of the Julia image.'];
     if(s.topology==='one')return ['Keep the plane fixed at the front. Vary the field around the back.',
       'A and B are joined by a single loop. The gold circle marks the place to watch.'];
     return ['Two separate loops now wind around the curled direction.',
       'Exactly the same front slice fits both arrangements. A view from that plane alone cannot tell them apart.'];
   }
   if(s.kind!=='pair')return ['There are no separate turns to measure in this slice.',
     'Move the plane to a crossing or reduce the variation around the circle.'];
   if(s.alpha<.0001)return [s.u<.4?'Sweep around the circle. Both crossings remain visible.':'Follow the arrows around each crossing.',
     s.u<.4?'Here every slice has two zeros. That says nothing yet about their stability in time.':
     'The arrows follow the gradient of the phase. They circulate, with zero net flux out of either circle.'];
   if(s.alpha<PI/2-.0001)return ['Turn each arrow clockwise by the same angle.',
     'As circulation falls, equal and opposite flux appears across the small circles. We chose this rotation.'];
   return ['The turns now read as inward and outward flux in the plane.',
     'What could drive the turn and sustain electric charge in three dimensions? The geometry leaves both questions open.'];
 }
 function signed(x){return abs(x)<.005?'0.00':(x<0?'−':'+')+abs(x).toFixed(2)}
 function degrees(x){return Math.round(x*180/PI)+'°'}
 function overlay(s){
   const ops=[];
   const text=(x,y,str,sz=20,c=white,b=false,anchor='center',outline=false)=>ops.push(['text',x,y,str,sz,c,b,anchor,outline]);
   const bar=(x,y,X,Y,c=line,w=1)=>ops.push(['line',x,y,X,Y,c,w]);
   const {ch,a,kind,t,compact}=s;
   const z=compact?'Angle    '+degrees(s.q):'Time    '+t.toFixed(3);
   text(30,26,'0'+(1+ch)+'    /    '+basis[ch],16,compact?gold:blue,true,'left');
   text(29,66,labels[ch],34,white,true,'left');
   text(808,49,topology[s.topology],21,soft,true,'right');
   text(872,30,'VIEW IN THE PLANE',15,soft,true,'left');
   text(872,63,kind==='none'?'No zeros':kind==='touch'?'One contact':'Two crossings',24,white,true,'left');
   text(1408,51,z,20,blue,true,'right');
   bar(0,95,1440,95);bar(P.cut,0,P.cut,696);bar(0,696,1440,696);
   text(P.viewX,139,ch===3?'Arrow rotation     '+degrees(s.alpha):s.lens?
     'Phase color     +     Julia detail  '+Math.round(s.lens*100)+'%':'Phase color     /     no Julia layer',18,soft);
   if(kind==='pair'){
     const A=M.counts(s,-1),B=M.counts(s,1);
     if(ch===3&&A&&B){
       text(1140,593,'Circulation     /     Flux',17,soft);
       for(const [v,k] of [[A,-1],[B,1]]){
         text(P.viewX+140*k,630,(k<0?'A    ':'B    ')+signed(v.circ)+'   /   '+signed(v.flux),20,sideColor(k),true);
       }
       text(1140,666,'Each reading in units of 2π',16,soft);
     }else{
       text(1140,598,'Phase winding',17,soft);
       text(1000,635,'A    −1 turn',23,gold,true);
       text(1280,635,'B    +1 turn',23,blue,true);
       text(1140,669,'Separation    '+(2*a).toFixed(3)+'    /    Net winding    0',16,soft);
     }
     if(a>.19)for(const side of [-1,1]){
       text(P.viewX+side*a*P.viewR,96+P.viewY-77,side<0?'A':'B',20,sideColor(side),true,'center',true);
     }
   }else{
     text(1140,611,kind==='touch'?'One zero   ·   no net turn':'No crossings here',22,white,true);
     text(1140,650,'Net winding     0',18,soft);
   }
   if(ch===2){
     const q=P.camera(s).map(0,0,PI);
     const x=Math.max(96,Math.min(750,q[0]));
     text(x,96+Math.max(20,q[1]-47),'Far side',17,gold,true,'center',true);
   }
   const [title,sub]=story(s);
   text(31,731,title,23,white,true,'left');text(31,771,sub,19,soft,false,'left');
   const right=compact?(ch===3?'':'b = '+s.b.toFixed(3)):'';
   if(right)text(1406,731,right,18,soft,false,'right');
   bar(0,807,1440*s.u,807,blue,3);
   return ops;
 }
 return {story,overlay,labels,basis,topology};
})();
if(typeof module!=='undefined')module.exports=Titles;
