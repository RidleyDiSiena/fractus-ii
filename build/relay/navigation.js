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
