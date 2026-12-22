// DOM unit tests only. No browser, filesystem loads or network requests by the application.
const {JSDOM,VirtualConsole}=require('jsdom'), fs=require('fs'),assert=require('node:assert/strict');
const read=x=>fs.readFileSync(x,'utf8'), errors=[];
for(const x of ['assets/relay/relay.css','assets/relay/book.css','assets/css/paper.css'])require('postcss').parse(read(x));
const code=read('assets/relay/reader.js'), data=read('assets/relay/catalog.js');
function sample(f,frag='',offline=false){
 const dom=new JSDOM(read(f),{url:(offline?'file:///':'https://example.test/')+f+frag,runScripts:'outside-only',virtualConsole:new VirtualConsole().on('jsdomError',e=>errors.push(e.message))});
 const w=dom.window,d=w.document, $=x=>d.querySelector(x);
 w.requestAnimationFrame=cb=>{cb();return 0};w.ResizeObserver=class{observe(){}};w.Element.prototype.scrollIntoView=function(){};
 w.HTMLDialogElement.prototype.show=w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false};
 w.HTMLCanvasElement.prototype.getContext=()=>({putImageData(){}});w.ImageData=class{};
 if(f==='index.html'){
   const scripts=Array.from(d.querySelectorAll('script[src]'),el=>el.getAttribute('src'));
   assert.ok(!scripts.includes('assets/v9/reader.js'),'Legacy reader could insert a cached cover');
   for(const src of scripts)w.eval(read(src));
   assert.deepEqual(Array.from(d.querySelectorAll('#paper img, #paper canvas'),el=>el.getAttribute('src')),['assets/figures/v7/fig-003.jpg']);
   assert.ok($('#paper .title-row + p > em'));
 }else{w.eval(data);w.eval(read('assets/relay/figures.js'));w.eval(code)}
 assert.equal(w.relayFigures.length,51);
 assert.equal($('.brand a').pathname,'/index.html');
 assert.equal($('.brand a').hash,'');
 assert.equal($('.edition-link').pathname,'/fractus-ii-v9.pdf');
 assert.equal($('#primary [data-id=explore]').pathname,'/atlas.html');
 assert.equal($('#primary [data-id=saved]').hash,'#saved-list');
 assert.equal(d.querySelectorAll('#primary a[aria-current]').length,1);
 assert.equal(d.querySelectorAll('#secondary a[aria-current]').length,1);
 assert.deepEqual(Array.from(d.querySelectorAll('#primary .long'),e=>e.textContent),['Manuscript','Explore','Resources','Bookmarks']);
 assert.ok(!$('#secondary a[aria-current]').closest('[hidden]'),'active route concealed '+f);
 if(f==='tour.html'||f==='atlas.html')assert.ok($('#secondary a[href="tour.html"]')&&$('#secondary a[href="atlas.html"]'));
 for(const toggle of d.querySelectorAll('#secondary [aria-controls]')){
   const child=d.getElementById(toggle.getAttribute('aria-controls'));
   assert.ok(child&&child.querySelector('a'));
   assert.equal(toggle.getAttribute('aria-expanded'),String(!child.hidden));
 }
 const click=s=>{assert.ok($(s),s);$(s).click()};
 const hash=s=>{w.location.hash=s;w.dispatchEvent(new w.Event('hashchange'))};
 if(f==='index.html'&&!frag){
   assert.equal(d.querySelectorAll('#secondary a').length,133);
   const chapter=$('.group-label'),children=d.getElementById(chapter.getAttribute('aria-controls'));
   assert.ok(children.hidden);chapter.click();assert.ok(!children.hidden);
   const lead=children.querySelector('.disclose');
   lead.click();assert.ok(!d.getElementById(lead.getAttribute('aria-controls')).hidden);
   chapter.click();assert.ok(children.hidden);
   click('#branch-toggle');assert.equal($('#branch-toggle').getAttribute('aria-expanded'),'true');
   click('#branch-toggle');
   assert.equal(rootSection(),'read');
   assert.equal($('#content h1').textContent,'Fractus-II');
   assert.equal($('#paper .title-row > h1 + img.title-art').getAttribute('src'),w.relayFigures.find(fig=>fig.name==='One Shape').src);
   assert.ok($('#paper .title-row > .title-art + #one-shape-folded-at-every-depth'));
   assert.equal($('#one-shape-folded-at-every-depth').textContent,'One Shape, Folded at Every Depth');
   assert.ok(!$('#paper').hidden&&$('#saved-list').hidden);
   assert.equal($('#visual'),null);
   assert.equal($('#secondary [aria-current]').hash,'#preface');
   assert.equal($('#primary [aria-current]').dataset.id,'read');
   hash('#preface');assert.equal(rootSection(),'read');assert.ok(!$('#paper').hidden);
   assert.match($('#paper').textContent,/paradoxically illusive to the human mind/);
   click('#star');hash('#saved/0');assert.equal($('#saved-list a').hash,'#preface');
   click('[data-remove]');assert.ok(!$('#saved-list [data-remove]'));
   hash('');click('[data-open="search"]');w.eval(read('assets/relay/search.js'));$('#query').value='coherent and fluctuating';$('#query').dispatchEvent(new w.Event('input'));
   assert.ok($('#matches a[href="read-the-seam.html"]'));click('[data-open="close"]');
 }
 function rootSection(){return d.documentElement.dataset.section}
 click('[data-open=toc]');assert.ok($('#content.using-tools #reader-tools').open);assert.equal(d.querySelectorAll('#sheet .tocrow').length,133);click('[data-open=close]');
 click('[data-open=type]');click('[data-size="1"]');assert.equal($('#point').textContent,'20 px');click('[data-serif-choice=yes]');assert.ok(d.documentElement.hasAttribute('data-serif'));click('[data-open=close]');
 click('[data-open=focus]');assert.ok(d.documentElement.classList.contains('focused'));click('[data-open=focus]');
 if(f!=='index.html')assert.equal($('#secondary a[aria-current]').pathname,'/'+f);
 if(f==='read-the-seam.html')assert.ok(!/\b(I|my|me)\b/.test($('#paper article').textContent));
 if(f==='tour.html'||f==='atlas.html'){
   const launches=Array.from(d.querySelectorAll('.lab-launch'));
   const n=f==='tour.html'?13:28;
   assert.equal(launches.length,n);
   assert.equal(new Set(launches.map(a=>a.href)).size,n);
   assert.equal(new Set(launches.map(a=>a.querySelector('img').src)).size,n);
   for(const a of launches){
     const img=a.querySelector('img'),chapter=a.nextElementSibling;
     assert.ok(img.alt.length>15&&img.width===768&&img.height===432);
     const bytes=fs.readFileSync(img.getAttribute('src'));
     assert.equal(bytes.toString('ascii',8,12),'WEBP');
     assert.ok(chapter.matches('.lab-read'));
     assert.ok(read(chapter.getAttribute('href')).includes('src="'+a.getAttribute('href')+'"'));
     assert.ok(a.dataset.title&&a.title.startsWith('Try '));
   }
   if(f==='tour.html'){
     for(const a of launches){
       const before=w.location.hash;
       a.click();w.dispatchEvent(new w.Event('hashchange'));
       assert.equal($('#viewer iframe').src,a.href);
       click('[data-open=return]');w.dispatchEvent(new w.Event('hashchange'));
       assert.equal(w.location.hash,before);
     }
   }
 }
 if(f==='atlas.html'){
   assert.equal(d.querySelectorAll('.highlights .lab-launch img[loading="eager"]').length,4);
   assert.ok($('#experiments').compareDocumentPosition($('#figures'))&4);
   hash('#matter-experiments');assert.ok(!$('#secondary [aria-current]').closest('[hidden]'));
   assert.equal(rootSection(),'explore');
   assert.ok($('#secondary a[href="tour.html"]'));
   assert.equal(d.querySelectorAll('.atlas-tile [data-save]').length,51);
   const change=()=>w.dispatchEvent(new w.Event('hashchange'));
   hash('#experiments');
   for(const a of d.querySelectorAll('.lab-link a:first-child')){
     a.click();change();assert.ok(!$('#viewer').hidden&&$('#paper').hidden);
     assert.ok(!d.documentElement.classList.contains('focused'));
     assert.equal($('#viewer iframe').src,a.href);
     assert.equal($('#viewer iframe').name,'fractus-reading-pane');
     assert.equal($('#secondary a[aria-current]').hash,'#experiments');
     click('[data-open=return]');change();assert.ok($('#viewer').hidden&&!$('#paper').hidden);
     assert.equal(w.location.hash,'#experiments');
   }
   const before=w.location.href;
   hash('#pane=https%3A%2F%2Fexample.invalid');assert.ok($('#viewer').hidden);hash('#experiments');
   assert.equal(w.location.href,before);

   assert.equal(d.querySelectorAll('.lab-link').length,28);
   for(const fig of w.relayFigures){
      const [path,id]=fig.url.split('#');
      assert.ok(read(path).includes('<figure id="'+id+'"'));
      const el=$('[data-save="'+fig.url+'"]').parentElement;
      assert.equal(el.querySelector('img').getAttribute('src'),fig.src);
      assert.equal(el.querySelector('a').getAttribute('href'),fig.url);
      assert.equal(el.querySelector('strong').textContent,fig.name);
   }
   hash('#figures');assert.equal($('#secondary [aria-current]').hash,'#figures');
   click('[data-save*="fig-002"]');
   hash('#saved-list');
   assert.equal($('#saved-items a').hash,'#fig-002');
   assert.equal($('#saved-items img').getAttribute('src'),'assets/figures/v7/fig-002.jpg');
   assert.ok(!$('#saved-list').hidden&&$('#saved-empty').hidden);
   assert.equal($('#secondary .menu-row:last-child a').hash,'#fig-002');
   if(!offline)assert.equal(JSON.parse(w.localStorage.getItem('fractus-relay-review-v9')).bookmarks[0],w.relayFigures[1].url);
   click('[data-remove]');assert.ok(!$('#saved-empty').hidden);
   assert.equal($('#saved-return').hash,'#figures');
   hash('#experiments');assert.equal($('#secondary [aria-current]').hash,'#experiments');
   hash('#guides');assert.equal($('#secondary [aria-current]').hash,'#guides');
 }
 if(f==='evidence/README.html'||f==='read-the-seam.html'){
   hash('#saved-list');assert.ok(!$('#saved-list').hidden);
   assert.equal(d.querySelectorAll('#secondary a').length,1);
   assert.ok($('#saved-empty').textContent.includes('No bookmarks yet'));
   assert.equal($('#saved-empty a').pathname,'/atlas.html');
   click('.save-current');
   assert.equal($('#saved-items a').pathname,'/'+f);
   assert.equal($('#secondary .menu-row:last-child a').pathname,'/'+f);
   assert.equal($('#save-note').hidden,!offline);
   click('[data-remove]');assert.ok(!$('#saved-empty').hidden);
 }
 if(f==='read-reactor-mixing-insert.html'){
   click('#star');hash('#saved-list');assert.equal($('#saved-items a').hash,frag);
 }
 if(['index.html','evidence/README.html'].includes(f)){
   click('.edition-link');w.dispatchEvent(new w.Event('hashchange'));
   assert.equal($('#viewer iframe').src,new URL('/fractus-ii-v9.pdf',w.location.href).href);
   click('[data-open=return]');w.dispatchEvent(new w.Event('hashchange'));
   assert.ok($('#viewer').hidden);
   w.matchMedia=()=>({matches:true});
   click('[data-open=toc]');assert.ok(!$('#content').classList.contains('using-tools'));click('[data-open=close]');
   const ev=new w.MouseEvent('click',{bubbles:true,cancelable:true});
   let allowed=false;
   w.addEventListener('click',e=>{allowed=!e.defaultPrevented;e.preventDefault()},{once:true});
   $('.edition-link').dispatchEvent(ev);assert.ok(allowed);
 }
 w.close();
}
for(const f of ['index.html','read-the-seam.html','light-atom.html','whats-new.html','tour.html','julia.html','evidence/README.html','read-appendix-k-scope.html','open-questions.html','light-notes.html','atlas.html','NOTICE.html','availability.html'].filter(x=>fs.existsSync(x)))sample(f);
sample('index.html','#how-written');
sample('read-reactor-mixing-insert.html','#fig-002');
sample('atlas.html','',true);
sample('evidence/README.html','',true);
assert.deepEqual(errors,[]);
const sitePages=JSON.parse(data.slice(data.indexOf('=')+1,-1));
for(const entry of sitePages){
 const name=entry.url.split('#')[0], page=read(name);
 const up=name.includes('/')?'../':'';
 assert.ok(page.includes('class="round edition-link" href="'+up+'fractus-ii-v9.pdf"'),name);
 assert.ok(page.includes('src="'+up+'assets/relay/figures.js"'),name);
}
if(process.env.CHECK_ALL_ROUTES){
 for(const item of sitePages) sample(item.url.split('#')[0]);
 console.log('Verified navigation, current-page selection and tools across all '+sitePages.length+' reader routes.');
}
console.log(sitePages.length+' PDF buttons, 51 linked thumbnails, 28 experiments and bookmark lists with and without storage passed.');
console.log('28 unique Atlas and 13 Guided Tour previews verified against their experiments and source chapters.');
console.log('Expandable submenus, in-pane experiments, PDF, return paths, local files, desktop tools and compact menu passed.');
console.log('Relay controls, manuscript opening, search, bookmarks, settings, contents, focus and section selection passed. Three CSS files parsed.');
