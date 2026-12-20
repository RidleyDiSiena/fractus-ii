'use strict';
const $=id=>document.getElementById(id), cv=$('sphere'), ctx=cv.getContext('2d');
const pi=Math.PI, signed=x=>(x<0?'−':'+')+Math.abs(x), ref={1:1,3:5.5,5:11.4};
let n=3, yaw=.58, pitch=.26, rho=2, sign=1;
const colors=['#bfadff','#60dfce','#ff9976','#bfadff','#60dfce'];
const cuts=()=>fields[n].cross;
function sample(r){
  const rows=fields[n].plot;
  let lo=0,hi=rows.length-1;
  while(hi-lo>1){
    const i=(lo+hi)>>1;
    if(rows[i][0]>r) hi=i; else lo=i;
  }
  const a=rows[lo],b=rows[hi],f=(r-a[0])/(b[0]-a[0]);
  return a.map((v,i)=>v+f*(b[i]-v));
}
// Intersect orthographic rays with the sphere minus the front-right quarter.
// Cache lighting and radial distance so moving the marker does not retrace rays.
let surface, radii, ink, cache;
function trace(){
  const d=Math.min(2,window.devicePixelRatio);
  cv.width=Math.round(cv.clientWidth*d); cv.height=Math.round(cv.clientHeight*d);
  cv.setAttribute('aria-label','Spherical cutaway. Rotate by dragging or with arrow keys. Azimuth '+Math.round(yaw*180/pi)+'°, elevation '+Math.round(pitch*180/pi)+'°.');
  const W=cv.width,H=cv.height,R=Math.min(W,H)*.465;
  const A=Math.cos(yaw),B=Math.sin(yaw),C=Math.cos(pitch),D=Math.sin(pitch);
  const dx=B*C,dy=D,dz=A*C;
  radii=new Float32Array(W*H).fill(-1);
  ink=new Float32Array(W*H);
  surface=ctx.createImageData(W,H);
  for(let j=0;j<H;j++) for(let i=0;i<W;i++){
    const u=(i+.5-W/2)/R,v=(H/2-j-.5)/R,k=j*W+i;
    if(u*u+v*v>1) continue;
    const ox=A*u-B*D*v,oy=C*v,oz=-B*u-A*D*v;
    let t=Math.sqrt(1-u*u-v*v),x=ox+dx*t,y=oy+dy*t,z=oz+dz*t;
    let shade;
    if(x>0&&z>0){
      const tx=dx>0?-ox/dx:-Infinity,tz=dz>0?-oz/dz:-Infinity;
      const hit=Math.max(tx,tz);
      if(hit < -t) continue;
      x=ox+hit*dx;y=oy+hit*dy;z=oz+hit*dz;
      const r=Math.hypot(x,y,z);
      radii[k]=r*6;
      shade=(tx>tz ? .82 : 1.09)*(.77+.23*r);
      const line=Math.abs(Math.sin(12*Math.atan2(y,x+z)))*r;
      if(line<.014 || Math.abs(r*6-Math.round(r*6))<.009) shade+=.13;
    }else{
      radii[k]=6.1;
      shade=.35+.53*Math.max(0,.84*t+.48*v-.28*u)+.17*(1-t)**3;
      const meridian=Math.sin(12*Math.atan2(x,z))*Math.hypot(x,z);
      if(Math.abs(meridian)<.018 || Math.abs(Math.sin(12*Math.asin(y)))<.018) shade+=.15;
      if(t<.14) shade+=.3;
    }
    ink[k]=shade;
  }
  paint();
}
function palette(){
  cache=[];
  for(let i=0;i<=6000;i++){
    const a=sample(i/1000)[1],v=sign*Math.sin(a),s=Math.abs(v);
    const end=v>0?[60,218,199]:[248,132,86];
    cache.push([40,54,80].map((x,j)=>x+(end[j]-x)*s+12*Math.cos(a)));
  }
}
function paint(){
  if(!surface)return;
  const a=surface.data;
  for(let i=0;i<radii.length;i++){
    const r=radii[i];
    if(r<0) continue;
    const c=cache[Math.min(6000,Math.round(r*1000))], b=ink[i],line=Math.abs(r-rho)<.038;
    const k=i*4;
    a[k]=line?255:b*c[0];a[k+1]=line?225:b*c[1];a[k+2]=line?147:b*c[2];a[k+3]=255;
  }
  ctx.putImageData(surface,0,0);
}
let drag=null;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]};
cv.onlostpointercapture=()=>drag=null;
const limit=v=>Math.min(1.5,Math.max(-1.5,v));
cv.onpointermove=e=>{
  if(!drag)return;
  yaw=drag[2]-(e.clientX-drag[0])*.012;pitch=limit(drag[3]+(e.clientY-drag[1])*.012);trace();
};
cv.onkeydown=e=>{
  if(!e.key.startsWith('Arrow')) return;
  e.preventDefault();
  yaw+=.12*((e.key==='ArrowLeft')-(e.key==='ArrowRight'));
  pitch=limit(pitch+.12*((e.key==='ArrowUp')-(e.key==='ArrowDown')));trace();
};
$('reset').onclick=()=>{yaw=.58;pitch=.26;trace()};
function chart(id,cols,max,label){
  const svg=$(id), W=svg.clientWidth,H=svg.clientHeight,L=38,right=W-12,bottom=H-21;
  const x=r=>L+(right-L)*r/6,y=v=>bottom-(bottom-9)*v/max;
  let html='';
  for(let i=0;i<=6;i++){
    html+='<path stroke="#283948" d="M'+x(i)+' 8V'+bottom+'"/><text text-anchor="middle" x="'+x(i)+'" y="'+(H-5)+'">'+i+'</text>';
  }
  for(const v of [0,max/2,max]){
    html+='<path stroke="#283948" d="M'+L+' '+y(v)+'H'+right+'"/><text text-anchor="end" x="'+(L-6)+'" y="'+(y(v)+4)+'">'+label(v)+'</text>';
  }
  for(const c of cuts())html+='<path stroke="#8291a1" stroke-dasharray="2 4" d="M'+x(c)+' 8V'+bottom+'"/>';
  for(const col of cols){
    const pts=fields[n].plot.map(row=>x(row[0]).toFixed(2)+','+y(row[col]).toFixed(2)).join(' ');
    html+='<polyline fill="none" stroke="'+colors[col-1]+'" stroke-width="2" '+(n===1&&col===4?'stroke-dasharray="4 5"':'')+' points="'+pts+'"/>';
  }
  svg.innerHTML='<g font-size="11" fill="#a3b4c4">'+html+'</g><g class="marker"></g>';
  svg.update=row=>{
    svg.lastChild.innerHTML='<path d="M'+x(rho)+' 5V'+bottom+'" stroke="#f9d585" stroke-width="1.5"/>'+cols.map(c=>'<circle cx="'+x(rho)+'" cy="'+y(row[c])+'" r="3.4" fill="'+colors[c-1]+'" stroke="#09111a"/>').join('');
  };
  svg.onpointerdown=svg.onpointermove=e=>{
    if(e.type==='pointermove'&&!e.buttons)return;
    if(e.type==='pointerdown') svg.setPointerCapture(e.pointerId);
    setRadius(Math.min(6,Math.max(0,6*(e.clientX-svg.getBoundingClientRect().left-L)/(right-L))));
  };
}
function charts(){
  const lab=v=>+v.toFixed(3);
  chart('alpha',[1],n*pi/2,v=>v?lab(v/pi)+'π':'0');
  chart('energy',[2,3,4],({1:.16,3:6.4,5:14})[n],lab);
  chart('total',[5],({1:.8,3:4.5,5:9})[n],lab);
  setRadius(rho);
}
function setRadius(r){
  rho=r;$('radius').value=r;
  $('radius').setAttribute('aria-valuetext',r.toFixed(4)+' r₀');
  const row=sample(rho),[_,a,R,T,P,H]=row;
  $('rho').textContent=rho.toFixed(4);
  $('angle').textContent=(a/pi).toFixed(4)+' π';
  $('density').textContent='Sum '+(R+T+P).toFixed(4);
  $('rad').textContent='Radial '+R.toFixed(4);
  $('tan').textContent='Tangential '+T.toFixed(4);
  $('pot').textContent='Potential '+P.toFixed(4);
  $('acc').textContent=H.toFixed(4)+'  ·  '+(100*H/fields[n].H).toFixed(1)+'%';
  for(const id of ['alpha','energy','total']) $(id).update(row);
  paint();
}
function choose(k){
  n=k;sign=$('reverse').checked?-1:1;
  const Z=(n===3?-1:1)*sign;
  for(const b of document.querySelectorAll('[data-n]'))b.setAttribute('aria-pressed',+b.dataset.n===n);
  $('bulk').textContent=signed(sign*n);$('degree').textContent=signed(Z);$('charge').textContent=signed(-Z)+' e₀';
  $('joins').textContent=n===1?'Smooth profile · no internal crossing':'Jump to crossing';
  cuts().forEach((c,i)=>{
    const b=document.createElement('button');b.textContent=(i?'2':'')+'π at '+c.toFixed(4);
    b.onclick=()=>setRadius(c);$('joins').append(b);
  });
  $('insight').textContent='Winding '+n+' reaches '+(n===1?'':n)+'π/2 at infinity. '+(Z===1?'The outer vector points out. ':'The outer vector points in. ')+
   'The flux is '+signed(-Z)+' e₀/ε₀. '+(n===3&&sign<0?'The charge now matches windings 1 and 5 in the table, with a bulk count of −3.':n===1?'Tangential and potential energy lie on the same curve.':'Use the crossing buttons to inspect the sharp turns.');
  $('rows').innerHTML=[1,3,5].map(k=>{
    const ratio=fields[k].H*4/pi,diff=ratio-ref[k];
    return '<tr class="'+(n===k?'active':'')+'"><td>'+k+'</td><td>'+ratio.toFixed(6)+'</td><td>'+ref[k]+'</td><td>'+(diff<0?'−':'+')+(k===1?'4.68 × 10⁻⁸':Math.abs(diff).toFixed(6))+'</td><td>'+(k===3?'+':'−')+'1 e₀</td><td>'+['Smooth','One cusp','Two cusps'][k>>1]+'</td></tr>';
  }).join('');
  palette();charts();
}
for(const b of document.querySelectorAll('[data-n]'))b.onclick=()=>choose(+b.dataset.n);
$('radius').oninput=e=>setRadius(+e.target.value);
$('radius').onkeydown=e=>{
  if(!e.key.startsWith('Arrow'))return;
  e.preventDefault();
  const delta=(e.key==='ArrowRight'||e.key==='ArrowUp')?1:-1;
  setRadius(Math.max(0,Math.min(6,rho+delta*(e.shiftKey ? .1 : .01))));
};
$('reverse').onchange=()=>choose(n);
choose(3);
new ResizeObserver(()=>{trace();charts()}).observe(cv);
