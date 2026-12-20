(() => {
  if (window === parent) return;
  document.body.style.display='flow-root';
  document.querySelectorAll('a[href^="http"]').forEach(a=>{a.target='_blank';a.rel='noopener'});
  const send=()=>parent.postMessage({fractusHeight: Math.ceil(document.body.getBoundingClientRect().height)},'*');
  new ResizeObserver(send).observe(document.body);
  window.addEventListener('load',send);
})();
