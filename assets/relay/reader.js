(() => {
'use strict';
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>Array.from(p.querySelectorAll(s));
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icon=id=>`<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;
const pad=n=>String(n).padStart(2,'0');
const root=document.documentElement, modal=$('#reader-tools'), main=$('#content');
const entry=+root.dataset.entry, base=root.dataset.base, pages=window.relayPages, current=pages[entry], original=document.title;
const figures=window.relayFigures||[];
const atlas=[['Overview',''],['Experiments','#experiments'],['Light and interference','#light-experiments'],['Electrons and positronium','#pair-experiments'],['Matter and symmetry','#matter-experiments'],['Fields and confinement','#field-experiments'],['Manuscript figures','#figures'],['Visual guides','#guides']].map(([name,hash])=>({name,url:'atlas.html'+hash,section:'atlas',label:'Visual Atlas'}));
const saved={name:'All bookmarks',url:'#saved-list',section:'saved'};
const linkTo=url=>url.startsWith('#')?url:base+url;
const tour=['Two beams','Positronium','Muon decay','One charge','Tau decay','Mirror fold','Julia sets','Basins','Geometry'].map((name,i)=>({name,section:'tour',label:'Guided tour',url:'tour.html#'+['light-test','pair-test','muon-test','family-test','tau-decay','mirror-hinge','julia-turns','basin-test','geometry-test'][i]}));
const sections=[
 ['read','Manuscript','Read','book',pages[0].url],
 ['explore','Explore','Explore','compass','atlas.html'],
 ['resources','Resources','Resources','stack','availability.html'],
 ['saved','Bookmarks','Saved','save',saved.url]
];
const catalogue=[...pages,...tour,...figures,...atlas.slice(1)], storage='fractus-relay-review-v9';
let persistent=true, previous, bookmarks=[], size=19,serif=false, section,index,key,items;
try {
 const data=JSON.parse(localStorage.getItem(storage));
 if(data){
   bookmarks=data.bookmarks.filter(k=>catalogue.some(p=>p.url===k));
   serif=!!data.serif;
   if(Number.isInteger(data.size)&&data.size>=16&&data.size<=26)size=data.size;

 }
}catch{persistent=false}
function store(){try{localStorage.setItem(storage,JSON.stringify({bookmarks,size,serif}));persistent=true}catch{persistent=false}}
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

const star=$('#star'), live=$('.live');
function setStar(){
 const active=bookmarks.includes(key);
 star.hidden=section==='saved';
 const savedKey=$('#primary [data-id="saved"]');
 if(savedKey){
   const count=bookmarks.length;
   $('.long',savedKey).textContent='Bookmarks';
   $('.short',savedKey).textContent=count?'Saved · '+count:'Saved';
 }
 for(const b of $$('[data-save]')){
   const on=bookmarks.includes(b.dataset.save);
   const fig=figures.find(p=>p.url===b.dataset.save);
   b.setAttribute('aria-pressed',String(on));
   b.title=(on?'Remove bookmark for ':'Bookmark ')+(fig?.name||previous?.name||'this page');
   b.setAttribute('aria-label',b.title);
 }
 star.setAttribute('aria-pressed',String(active));
 star.title=active?'Remove bookmark':figures.some(p=>p.url===key)?'Bookmark figure':'Bookmark page';
 star.setAttribute('aria-label',star.title);
}
function showList(){
 const entries=bookmarks.map(k=>catalogue.find(p=>p.url===k)).filter(Boolean);
 items=[saved,...entries];index=0;
 $('#saved-empty').hidden=entries.length>0;
 $('#saved-items').innerHTML=entries.map(p=>`<div class="result">${result(p)}<button class="round" data-remove="${escape(p.url)}" aria-label="Remove ${escape(p.name)}">${icon('close')}</button></div>`).join('');
 const note=$('#save-note');
 note.hidden=persistent&&location.protocol!=='file:';
 note.textContent=persistent?'When opened as local files, pages may have separate bookmark lists in this browser.':'Browser storage is unavailable. Bookmarks last until you leave or reload this page.';
 $('#saved-return')?.remove();
 if(previous)$('#saved-list').insertAdjacentHTML('beforeend',`<a class="link" id="saved-return" href="${linkTo(previous.url)}">← Back to ${escape(previous.name)}</a>`);
 const empty=$('#saved-empty');
 $('button',empty)?.remove();
 if(!entries.length&&previous&&catalogue.some(p=>p.url===previous.url)){
   empty.insertAdjacentHTML('afterbegin',`<button type="button" class="save-current" data-save="${escape(previous.url)}">${icon('save')} Save ${escape(previous.name)}</button>`);
 }
}
function bookmark(k){
 const remove=bookmarks.includes(k);
 bookmarks=remove?bookmarks.filter(x=>x!==k):[k,...bookmarks];
 store();if(section==='saved'){showList();nav()}else setStar();
 live.textContent=remove?'Bookmark removed':'Bookmark added';

}
// Each subtree contains links to original, individually addressable reader pages.
const pageByURL=new Map(pages.map(p=>[p.url,p]));
const book=pages.filter(p=>p.group>=0);
const appendix=book.findIndex(p=>p.url==='read-part-ii-technical-appendices.html');
const chapterNodes=book.map((p,i)=>({...p,number:pad(i+1),children:[]}));
book.forEach((p,i)=>{if(i!==p.group)chapterNodes[p.group].children.push(chapterNodes[i])});
const chapters=chapterNodes.filter((p,i)=>i>0&&i<appendix&&p.group===i);
const appendices=chapterNodes.filter((p,i)=>i>appendix&&p.group===i&&p.url!=='read-list-of-figures.html');
const atlasPages=pages.filter(p=>p.section==='atlas'&&p.url!=='atlas.html');
const julia=atlasPages.filter(p=>p.url.startsWith('julia-'));
const extras=pages.filter(p=>p.section==='read'&&p.group<0&&p.label!=='Evidence');
const evidence=pages.filter(p=>p.label==='Evidence'&&p.url!=='evidence/README.html');
function treeFor(id){
 switch(id){
 case 'read':return [chapterNodes[0],{name:'Chapters',children:chapters},
   {...chapterNodes[appendix],children:appendices},chapterNodes.find(p=>p.url==='read-list-of-figures.html')];
 case 'explore':return [
   {...pageByURL.get('atlas.html'),children:[{...atlas[1],children:atlas.slice(2,6)},...atlas.slice(6)]},
   {...pageByURL.get('tour.html'),children:tour},
   {...pageByURL.get('julia.html'),children:julia},
   {name:'More visual guides',children:atlasPages.filter(p=>!p.url.startsWith('julia'))}];
 case 'resources':return [
   pageByURL.get('whats-new.html'),{name:'Version 9 PDF',url:'fractus-ii-v9.pdf'},
   {...pageByURL.get('evidence/README.html'),name:'Evidence',children:evidence},
   ...extras.filter(p=>p.url!=='whats-new.html')];
 case 'saved':return items;
 }
}
function populateMenu(id,active){
 const sub=$('#secondary');
 let serial=0;
 function rows(list){
   return list.map(p=>{
     const selected=!!p.url&&p.url===active;
     const children=p.children?.length;
     const num=p.number?`<small>${p.number}</small>`:'';
     const label=escape(p.name);
     const title=`<span class="face">${num}<span>${label}</span></span>`;
     const ref='subpages-'+(++serial);
     const toggle=`aria-expanded="false" aria-controls="${ref}"`;
     const link=p.url?`<a class="key" href="${escape(linkTo(p.url))}" title="${label}" ${selected?'aria-current="page"':''}>${title}</a>`:
       `<button class="key group-label" type="button" ${toggle}>${title}${icon('chev')}</button>`;
     const more=children&&p.url?`<button type="button" class="disclose" aria-label="Submenu for ${label}" ${toggle}>${icon('chev')}</button>`:'';
     const nest=children?`<div class="children" id="${ref}" hidden>${rows(p.children)}</div>`:'';
     return `<div class="menu-row">${link}${more}</div>${nest}`;
   }).join('');
 }
 sub.innerHTML=rows(treeFor(id));
 const selected=$('[aria-current]',sub);
 for(let n=selected?.parentElement;n&&n!==sub;n=n.parentElement){
   if(n.classList.contains('children')){
     n.hidden=false;
     $('[aria-controls]',n.previousElementSibling).setAttribute('aria-expanded','true');
   }
 }
 // Show the destinations of the currently open group immediately.
 const toggle=selected?.nextElementSibling;
 if(toggle?.classList.contains('disclose'))expand(toggle,true);
 const mobile=$('#branch-toggle');
 mobile.setAttribute('aria-expanded','false');
 mobile.querySelector('span').textContent=items[index].name;
}
function expand(button,open){
 const target=document.getElementById(button.getAttribute('aria-controls'));
 button.setAttribute('aria-expanded',String(open));
 if(target.id!=='secondary')target.hidden=!open;
 if(open)requestAnimationFrame(()=>{
   if(button.id==='branch-toggle'){revealSelection();return}
   const sub=$('#secondary'),bounds=sub.getBoundingClientRect();
   const top=button.parentElement.getBoundingClientRect().top;
   const bottom=target.firstElementChild?.getBoundingClientRect().bottom;
   if(bottom>bounds.bottom)sub.scrollTop+=Math.max(0,Math.min(top-bounds.top-6,bottom-bounds.bottom+10));
 });
}

// Reader documents already contain the rail. Only standalone local resources
// explicitly linked by this document are eligible for the separate pane.
const viewer=$('#viewer'), slot=$('.pane-media',viewer);
const phone=()=>window.matchMedia?.('(max-width: 700px)').matches===true;
const rootURL=new URL(base||'./',location.href);
const documents=new Set(pages.map(p=>new URL(p.url,rootURL).pathname));
const resources=new Map();
for(const a of $$('a[href]:not([download])')){
 if(typeof a.href!=='string'||!a.href)continue;
 const url=new URL(a.href);
 if(!url.href.startsWith(rootURL.href)||documents.has(url.pathname))continue;
 const ext=url.pathname.split('.').pop().toLowerCase();
 if(!['html','pdf','webp','jpg','png','svg','mp4'].includes(ext))continue;
 const path=url.href.slice(rootURL.href.length);
 const title=ext==='pdf'?(path==='fractus-ii-v9.pdf'?'Version 9 PDF':'Version 8 PDF'):
   a.dataset.title||a.closest('figure.experiment')?.querySelector('.byline')?.textContent||a.textContent.trim()||$('img',a)?.alt||path.split('/').pop();
 resources.set(path,{ext,title,url:url.href});
}
let toolScroll=0,sourceScroll=0,sourceHash='',previousResource=null,toolFocus=null;
function openTools(kind){
 if(!modal.open){
   toolScroll=main.scrollTop;
   toolFocus=$('[data-open="'+kind+'"]');
   if(phone())modal.showModal();
   else{main.classList.add('using-tools');modal.show();main.scrollTop=0}
 }
 modal.scrollTop=0;
 if(kind!=='search')$('.close',modal).focus({preventScroll:true});
}
function closeTools(){
 modal.close();main.classList.remove('using-tools');main.scrollTop=toolScroll;
 toolFocus?.focus({preventScroll:true});
}
function openLocal(a){
 if(phone()||typeof a.href!=='string')return false;
 const path=a.href.slice(rootURL.href.length);
 if(!resources.has(path)||a.href!==resources.get(path).url)return false;
 if(viewer.hidden){sourceScroll=main.scrollTop;sourceHash=location.hash.slice(1)}
 location.hash='pane='+encodeURIComponent(path)+'&from='+encodeURIComponent(sourceHash);
 return true;
}
function closeLocal(){
 location.replace(location.href.split('#')[0]+(sourceHash?'#'+sourceHash:''));
}
function selectedMedia(){
 if(!location.hash.startsWith('#pane='))return;
 const data=new URLSearchParams(location.hash.slice(1)),resource=resources.get(data.get('pane'));
 if(!resource)return;
 sourceHash=data.get('from')||'';
 return resource;
}
function renderLocal(resource){
 if(!resource){
   if(previousResource){
     const restore=location.hash.slice(1)===sourceHash;
     slot.replaceChildren();previousResource=null;viewer.hidden=true;
     if(restore)requestAnimationFrame(()=>{main.scrollTop=sourceScroll});
   }
   return;
 }
 $('#paper').hidden=true;$('#saved-list').hidden=true;viewer.hidden=false;star.hidden=true;
 $('#which').textContent=resource.title;
 $('.pane-tools strong').textContent=resource.title;
 const download=$('.pane-tools a');download.hidden=resource.ext==='html';download.href=resource.url;
 if(previousResource===resource)return;
 previousResource=resource;
 const type=resource.ext==='mp4'?'video':/^(pdf|html)$/.test(resource.ext)?'iframe':'img';
 const node=document.createElement(type);
 if(type==='iframe'){
   node.name='fractus-reading-pane';node.title=resource.title;
 }else if(type==='video')node.controls=true;
 else node.alt=resource.title;
 node.src=resource.url;slot.replaceChildren(node);main.scrollTop=0;
 live.textContent=resource.title;
 $('.pane-tools button').focus({preventScroll:true});
}

function nav(){
 const id=section==='saved'?'saved':current.group>=0?'read':section==='tour'||section==='atlas'?'explore':'resources';
 const number=sections.findIndex(s=>s[0]===id);
 root.style.setProperty('--tone','var(--c'+number+')');
 root.style.setProperty('--order-child',number*2+1);
 root.dataset.section=id;
 $('#primary').innerHTML=sections.map(([id,long,short,symbol,url],n)=>
   `<a class="key" data-id="${id}" href="${linkTo(url)}" style="--order:${2*n};--t:var(--c${n})" ${n===number?'aria-current="location"':''}>
    <span class="face"><span class="emblem">${icon(symbol)}</span><span class="long">${long}</span><span class="short">${short}</span><i class="status"></i></span></a>`).join('');
 const sub=$('#secondary');
 sub.setAttribute('aria-label',sections[number][1]+' pages');
 populateMenu(id,items[index].url);
 $('#where').textContent=sections[number][1];
 $('#which').textContent=items[index].name;
 document.title=items[index]===current?original:items[index].name+' · Fractus-II';
 const menu=$('[data-open=toc]');
 menu.title=items[index].group>=0?'Contents · Page '+(entry+1)+' of 133 (C)':'Contents (C)';
 live.textContent=sections[number][1]+' · '+items[index].name;
 setStar();requestAnimationFrame(revealSelection);
}
function route(){
 if(modal.open)closeTools();
 const resource=selectedMedia();
 const hash=resource?sourceHash:location.hash.slice(1);
 const listing=hash==='saved-list'||/^saved\/[0-2]$/.test(hash);
 const old=key;
 section=listing?'saved':current.section;
 if(listing){
    if(old!==saved.url)previous=catalogue.find(p=>p.url===old)||current;
    showList();
 } else if(current.url==='atlas.html'){
    items=atlas;index=Math.max(0,atlas.findIndex(p=>p.url===current.url+(hash?'#'+hash:'')));
 } else if(section==='tour'){
    items=[current,...tour];index=Math.max(0,items.findIndex(p=>p.url===current.url+(hash?'#'+hash:'')));
 } else if(current.group>=0){
    items=book;index=entry;
 } else {
    items=pages.filter(p=>p.section===section&&p.label===current.label&&p.group<0);index=items.indexOf(current);
 }
 key=items[index].url;
 if(!listing)key=figures.find(p=>p.url===current.url+(hash?'#'+hash:''))?.url||key;
 $('#paper').hidden=listing;
 $('#saved-list').hidden=!listing;

 nav();
 if(resource){renderLocal(resource);return}
 if(listing||(key!==old&&old))main.scrollTop=0;
 if(!listing&&hash){
   let dest;try{dest=document.getElementById(decodeURIComponent(hash))}catch{}
   if(hash==='preface')main.scrollTop=0;
   else if(dest&&main.contains(dest)){
      for(let el=dest.parentElement;el;el=el.parentElement)if(el.tagName==='DETAILS')el.open=true;
      requestAnimationFrame(()=>dest.scrollIntoView({block:'start'}));
   }
   if(['toc','toc-list'].includes(hash))sheet('toc');
 }
 renderLocal(null);
}
function result(p,excerpt=''){
 return `<a href="${linkTo(p.url)}">${p.src?`<img src="${base+p.src}" width="88" height="50" alt="">`:''}<span><small>${p.group>=0?pad(pages.indexOf(p)+1)+' · ':''}${p.label}</small>${escape(p.name)}${excerpt?'<em>'+escape(excerpt)+'</em>':''}</span>${icon('right')}</a>`;
}
function sheet(kind){
 const area=$('#sheet');
 area.innerHTML=`<button class="round close" data-open="close" aria-label="Close">${icon('close')}</button><h2 id="dialogName">${({toc:'Contents',search:'Search Fractus-II',type:'Reading settings'})[kind]}</h2>`;
 if(kind==='type'){
   area.insertAdjacentHTML('beforeend','<div class="setting">Typeface<div><button data-serif-choice="no">Sans</button><button data-serif-choice="yes">Serif</button></div></div><div class="setting">Text size<div><button data-size="-1" aria-label="Smaller">−</button><span id="point"></span><button data-size="1" aria-label="Larger">+</button></div></div><div class="prose sample">The depth was always there, folded and waiting.</div><button class="done" data-open="close">Done</button>');
   preferences();
 }else if(kind==='search'){
   area.insertAdjacentHTML('beforeend','<input id="query" type="search" aria-label="Search" placeholder="Search the manuscript and guides" autocomplete="off"><div id="matches"></div>');
   const q=$('#query'),target=$('#matches');
   q.oninput=()=>{
     const term=q.value.trim().toLowerCase();
     let rows=[];
     catalogue.forEach((p,i)=>{
       const content=(window.relayText?.[i]||'');
       const pos=content.toLowerCase().indexOf(term),title=p.name.toLowerCase().includes(term);
       if((term&&(title||pos>=0))||(!term&&p.group===i))rows.push([title?0:1,result(p,term&&pos>=0?content.slice(Math.max(0,pos-40),pos+90):'')]);
     });
     target.innerHTML=rows.sort((a,b)=>a[0]-b[0]).map(row=>'<div class="result">'+row[1]+'</div>').join('')||'<p class="empty">No matches.</p>';
   };
   q.oninput();
   if(!window.relayText){
      const script=document.createElement('script');script.src=base+'assets/relay/search.js';
      script.onload=()=>q.oninput();script.onerror=()=>target.insertAdjacentHTML('afterbegin','<p>Only titles are available.</p>');document.head.append(script);
   }
 }else{
   const top=['whats-new.html','tour.html','atlas.html','read-list-of-figures.html','julia.html','open-questions.html','evidence/README.html','availability.html','NOTICE.html'];
   area.insertAdjacentHTML('beforeend',`<div class="jump">${top.map(u=>`<a href="${base+u}">${escape(pages.find(p=>p.url===u)?.name||u)}</a>`).join('')}<a href="${base}fractus-ii-v9.pdf">Version 9 PDF</a><a href="${base}fractus-ii-text-only.md" download>Text only</a></div>`+$('#toc-list').innerHTML);
 }
 openTools(kind);
 if(kind==='search')$('#query').focus();
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');
 if(!el){if(e.target===modal)closeTools();return}
 if(el.tagName==='A'){
    if(e.defaultPrevented||e.button>0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||el.hasAttribute('download'))return;
    if(modal.open)closeTools();
    if(el.matches('.skip')){e.preventDefault();main.focus();return}
    if(el.closest('#secondary'))expand($('#branch-toggle'),false);
    if(openLocal(el)){e.preventDefault();return}
    if(el.href===location.href){e.preventDefault();route();if(!el.hash)main.scrollTop=0}
    return;
 }
 if(el.hasAttribute('aria-controls')&&el.closest('#branch')){
   expand(el,el.getAttribute('aria-expanded')!=='true');return;
 }
 const d=el.dataset;
 if(d.open==='return')closeLocal();
 else if(d.open==='close')closeTools();
 else if(d.open==='focus'){focusView();store()}
 else if(d.open)sheet(d.open);
 else if(el===star)bookmark(key);
 else if(d.remove||d.save)bookmark(d.remove||d.save);
 else if(d.size||d.serifChoice){
   if(d.size)size=Math.min(26,Math.max(16,size+Number(d.size)));else serif=d.serifChoice==='yes';
   preferences();store();
 }
});
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 if(modal.open){if(e.key==='Escape'){e.preventDefault();closeTools();return}if(e.key==='Enter'&&e.target.id==='query')$('#matches a')?.click();return}
 if(e.defaultPrevented||e.target.matches('input,select,textarea,[contenteditable],canvas')||e.target.closest('.fractal-lab'))return;
 if((e.key==='f'||(e.key==='Escape'&&root.classList.contains('focused')))&&!e.repeat){focusView();store()}
 if(e.key==='/'||e.key==='c'){e.preventDefault();sheet(e.key==='/'?'search':'toc');return}
 if(!viewer.hidden&&!e.target.closest('.side')){if(e.key==='Escape')closeLocal();return}
 const group=e.target.closest('#primary,#secondary');
 if(group&&e.key.startsWith('Arrow')){
    e.preventDefault();const links=$$('a,button',group).filter(el=>!el.closest('[hidden]')),n=links.indexOf(e.target)+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1);
    links[(n+links.length)%links.length].focus();
 }else if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&!e.target.closest('table,.tablewrap,figure,button')){
    const n=index+(e.key==='ArrowLeft'?-1:1);
    const next=items[n]||(section==='atlas'&&items[(n+items.length)%items.length]);
    if(next)location.href=linkTo(next.url);
 }
 if([' ','Enter'].includes(e.key)&&e.target.matches('a.key,.round')){
   if(e.key===' '&&e.target.matches('a.key'))e.preventDefault();
   if(!e.repeat){release();pressed=e.target;pressed.classList.add('pressed')}
 }
});
document.addEventListener('keyup',e=>{
 if([' ','Enter'].includes(e.key)){const activate=pressed===e.target&&e.key===' '&&e.target.matches('a.key');release();if(activate)e.target.click()}
});

preferences();route();
window.addEventListener('hashchange',route);
function refreshBookmarks(){
 try{
  const data=JSON.parse(localStorage.getItem(storage));
  bookmarks=(data?.bookmarks||[]).filter(k=>catalogue.some(p=>p.url===k));
  if(section==='saved'){showList();nav()}else setStar();
 }catch{}
}
window.addEventListener('pageshow',e=>{if(e.persisted)refreshBookmarks()});
window.addEventListener('storage',e=>{if(e.key===storage)refreshBookmarks()});
window.addEventListener('resize',revealSelection);
if(window.ResizeObserver)new ResizeObserver(wire).observe($('#secondary'));
})();
