(() => {
  'use strict';
  function reveal() {
    const dest = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!dest) return;
    const disclosure = dest.closest('details.evidence');
    if (disclosure) disclosure.open = true;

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
  // Only the light chapter supplies this illustration.
  const canvas=document.querySelector('canvas.wave');
  if (!canvas) return;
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
    const count=65;
    for (let i=0;i<count;i++) {
      const phase=tau*i/count;
      ctx.beginPath();
      for(let k=0;k<=650;k++){
        const t=tau*k/650;
        const u=k/650-.5, f=6*t+phase*.88;
        const size=Math.pow(Math.sin(t),2)*.8+.08;
        const x=w*(u*.96+size*Math.sin(f+.6)*.036);
        const y=h*.46*size*Math.cos(f)*(.75+.24*Math.sin(phase));
        ctx.lineTo(x,y);
      }
      ctx.stroke();
    }
  }
})();
