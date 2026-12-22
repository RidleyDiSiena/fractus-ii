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
