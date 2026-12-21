// Offline checks for the reader navigation, periodic loop and responsive frame protocol.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const base = path.resolve(__dirname, '../assets/v9');
function source(file) {return fs.readFileSync(path.join(base, file), 'utf8')}
function element(){
  return {
    style:{}, listeners:{}, attrs:{}, scrollTop:0, clientHeight:500,
    getBoundingClientRect:()=>({top:230}),
    addEventListener(key,fn){this.listeners[key]=fn},
    setAttribute(key,value){this.attrs[key]=String(value)},
    querySelector(){return element()}, closest(){return null}, focus(){},
  }
}
const loop=source('matter/winding/index.html').split('<script>')[1].split('</script>')[0];
const panel={};
const document={getElementById(id){return panel[id]??=element()}};
document.getElementById('progress').value=100;
vm.runInNewContext(loop,{document});
assert.equal(panel.travel.value,'0.0 cells');
for (let i=0;i<2;i++){
  panel[i?'once':'wide'].onclick();
  assert.equal(panel[i?'once':'wide'].attrs['aria-pressed'],'true');
  let extent=0;
  const points=[];
  for(let step=0;step<=100;step++){
    panel.progress.value=step;
    panel.progress.oninput();
    const x=Number(panel.dot.attrs.cx);
    for(const other of points){
      const dx=Math.abs(x-other);
      extent=Math.max(extent,Math.min(dx,400-dx));
    }
    points.push(x);
    assert.ok(Number.isFinite(x));
  }
  assert.ok(Math.abs(extent/25-8)<0.03);
  assert.equal(panel.travel.value,i?'16.0 cells':'0.0 cells');
}
console.log('Both periodic paths checked at 101 positions each');
let redirect;
const location={hash:'#fig-018', replace(url){redirect=url}};
const actions={};
vm.runInNewContext(source('routes.js'),{location,addEventListener(k,f){actions[k]=f}});
assert.equal(redirect,'light-and-the-surface-it-rides-on.html#fig-018');
location.hash='#turning-question';
actions.hashchange();
assert.match(redirect,/questions-10.html#turning-question$/);
location.hash='#light-atom';
actions.hashchange();
assert.equal(redirect,'light-atom.html#light-atom');
location.hash='#how-written';
redirect=null;actions.hashchange();assert.equal(redirect,null);
for (const matches of [false,true]){
  const toc=element(), menu=element(), window=element(), frame=element(), wide=element(), note=element();
  note.closest=()=>note;
  frame.contentWindow={};
  const doc=element();
  doc.querySelector=s=>({'#toc':toc,'#toc-list':menu}[s]);
  doc.querySelectorAll=()=>[frame];
  doc.getElementById=()=>note;
  wide.matches=matches;
  vm.runInNewContext(source('reader.js'),{window,document:doc,matchMedia:query=>{
    assert.equal(query,'(min-width:1100px)');
    return wide;
  },location});
  assert.equal(toc.open,matches);assert.equal(note.open,true);
  toc.contains=()=>true;
  toc.open=true;
  menu.scrollTop=0;
  menu.querySelector=()=>({getBoundingClientRect:()=>({top:800})});
  toc.listeners.toggle();
  assert.equal(menu.scrollTop,370);
  doc.listeners.click({target:{closest:()=>true}});
  assert.equal(toc.open,matches);
  const receive=window.listeners.message;
  receive({data:{fractusHeight:723},source:{}});
  assert.equal(frame.style.height,undefined);
  receive({data:{fractusHeight:723},source:frame.contentWindow});
  assert.equal(frame.style.height,'726px');
  receive({data:{fractusHeight:-1},source:frame.contentWindow});
  assert.equal(frame.style.height,'726px');
  toc.open=true;doc.listeners.keydown({key:'Escape'});
  assert.equal(toc.open,false);
  wide.matches=!matches;wide.listeners.change();
  assert.equal(toc.open,!matches);
}
console.log('Legacy route, evidence disclosure, menu breakpoints, Escape and frame height checks passed');
