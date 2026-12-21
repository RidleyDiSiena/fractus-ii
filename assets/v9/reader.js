(() => {
  'use strict';
  const toc = document.querySelector('#toc');
  const menu = document.querySelector('#toc-list');
  const wide = matchMedia('(min-width:1100px)');
  function showPosition() {
    if (!toc.open) return;
    const selected = menu.querySelector('[aria-current]');
    menu.scrollTop += selected.getBoundingClientRect().top - menu.getBoundingClientRect().top - menu.clientHeight * .4;
  }
  toc.open = wide.matches;
  toc.addEventListener('toggle', showPosition);
  wide.addEventListener('change', () => {toc.open = wide.matches});
  document.addEventListener('click', event => {
    if (!wide.matches && (!toc.contains(event.target) || event.target.closest('#toc-list a'))) toc.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toc.open) {
      toc.open = false;
      toc.querySelector('summary').focus();
    }
  });
  function reveal() {
    const dest = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!dest) return;
    const disclosure = dest.closest('details.evidence');
    if (disclosure) disclosure.open = true;
    if (dest===toc || dest===menu) toc.open=true;
  }
  reveal();
  window.addEventListener('hashchange',reveal);
  const plates = Array.from(document.querySelectorAll('iframe'));
  window.addEventListener('message', event => {
    const height = event.data?.fractusHeight;
    if (!Number.isFinite(height) || height < 80 || height > 25000) return;
    const frame = plates.find(element => element.contentWindow === event.source);
    if (frame) frame.style.height = Math.ceil(height + 3) + 'px';
  });
  // A static parametric illustration. No sampling of a physical electron.
  const cover=document.querySelector('#one-shape-folded-at-every-depth');
  const canvas=cover ? document.createElement('canvas') : document.querySelector('.wave');
  if (!canvas) return;
  if (cover) {
    canvas.width=1040; canvas.height=820; canvas.setAttribute('aria-hidden','true');
    cover.after(canvas);
  }
  const w=canvas.width,h=canvas.height,ctx=canvas.getContext('2d');
  ctx.globalCompositeOperation='lighter';
  ctx.translate(w*.5,h*.5);
  const tau=Math.PI*2;
  const gradient=ctx.createLinearGradient(-w*.48,0,w*.48,0);
  ['#3969ff','#1bf5fe','#86efc8','#f7e3a3','#ff9865','#fa5083','#8769ff'].forEach((color,i)=>gradient.addColorStop(i/6,color));
  ctx.strokeStyle=gradient;
  for (let layer=0;layer<2;layer++) {
    ctx.globalAlpha=layer?.26:.05;
    ctx.lineWidth=layer?1.15:7;
    const count=cover?120:65;
    for (let i=0;i<count;i++) {
      const phase=tau*i/count;
      ctx.beginPath();
      for(let k=0;k<=650;k++){
        const t=tau*k/650;
        let x,y;
        if (cover){
          const r=1+.23*Math.cos(3*t+phase);
          x=w*.36*r*Math.cos(t+.45*Math.sin(2*t+phase));
          y=h*.35*(r*Math.sin(2*t)*.8+.26*Math.sin(3*t+phase))-.21*x;
        } else {
          const u=k/650-.5, f=6*t+phase*.88;
          const size=Math.pow(Math.sin(t),2)*.8+.08;
          x=w*(u*.96+size*Math.sin(f+.6)*.036);
          y=h*.46*size*Math.cos(f)*(.75+.24*Math.sin(phase));
        }
        ctx.lineTo(x,y);
      }
      ctx.stroke();
    }
  }
})();
