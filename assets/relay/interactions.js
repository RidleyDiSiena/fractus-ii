function focusView(){
  const focus=root.classList.toggle('focused');
  const b=$('[data-open=focus]');
  b.setAttribute('aria-pressed',focus);
  b.title=focus?'Exit focus (F)':'Focus mode (F)';
  b.setAttribute('aria-label',focus?'Exit focus mode':'Focus mode');
  b.innerHTML=icon(focus?'shrink':'focus');
  if(!focus)revealSelection();
}
function preferences(){
  root.style.setProperty('--type-size',size/16+'rem');
  root.toggleAttribute('data-serif',serif);
  if($('#point')){
    $('#point').textContent=size+' px';
    $$('[data-serif-choice]').forEach(b=>b.setAttribute('aria-pressed',String(serif===(b.dataset.serifChoice==='yes'))));
    $('[data-size="-1"]').disabled=size<=16;
    $('[data-size="1"]').disabled=size>=26;
  }
}
// Keep hit areas still. Only the surface lifts, tips toward the pointer and travels down.
let pressed,over,lightFrame;
function release(){
  if(pressed)pressed.classList.remove('pressed');
  pressed=null;
}
document.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  release();
  pressed=e.target.closest('.key,.choices button,.round');
  if(pressed)pressed.classList.add('pressed');
});
for(const event of ['pointerup','pointercancel','dragstart'])document.addEventListener(event,release);
window.addEventListener('blur',release);
document.addEventListener('focusout',e=>{if(e.target===pressed)release()});
document.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch')return;
  const target=e.target.closest('.key');
  if(over!==target){
    if(over){over.style.removeProperty('--spot');over.style.removeProperty('--tilt')}
    over=target;
  }
  if(!over||lightFrame)return;
  lightFrame=requestAnimationFrame(()=>{
    lightFrame=0;
    if(!over)return;
    const box=over.getBoundingClientRect();
    const x=Math.max(0,Math.min(1,(e.clientX-box.left)/box.width));
    over.style.setProperty('--spot',Math.round(x*100)+'%');
    over.style.setProperty('--tilt',((.5-x)*1.9).toFixed(2)+'deg');
  });
});
// In a narrow two-column panel, connect the actual section and page,
// even when their rows differ. No decorative line goes to an inactive item.
function wire(){
  const svg=$('.wire');
  if(!svg.clientWidth)return;
  const mirror=root.dataset.skin==='canopy';
  const a=$('#primary a[aria-current]').getBoundingClientRect(),b=$('#secondary a[aria-current]').getBoundingClientRect();
  const box=svg.getBoundingClientRect();
  const start=mirror?a.left:a.right, end=mirror?b.right:b.left;
  const x=start-box.left, y=a.top+a.height/2-box.top;
  const u=end-box.left,v=b.top+b.height/2-box.top;
  const path=Math.abs(v-y)<6 ? `M${x} ${y} L${u} ${v}` :
    `M${x} ${y} H${x+(u-x)*.18} Q${(x+u)/2} ${y} ${(x+u)/2} ${y+Math.sign(v-y)*9} V${v-Math.sign(v-y)*9} Q${(x+u)/2} ${v} ${x+(u-x)*.82} ${v} H${u}`;
  $('path',svg).setAttribute('d',path);
  $('circle',svg).setAttribute('cx',(x+u)/2);
  $('circle',svg).setAttribute('cy',(y+v)/2);
}

function revealSelection(){
  const nav=$('#secondary'), link=$('a[aria-current]',nav);
  if(!link)return;
  wire();
  const r=link.getBoundingClientRect(),box=nav.getBoundingClientRect();
  if(nav.scrollWidth>nav.clientWidth+4 && (r.left<box.left||r.right>box.right))nav.scrollLeft+=r.left-box.left-(box.width-r.width)/2;
  if(nav.scrollHeight>nav.clientHeight+4 && (r.top<box.top||r.bottom>box.bottom))nav.scrollTop+=r.top-box.top-(box.height-r.height)/2;
}
