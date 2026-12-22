// An embedded plate keeps its controls. Longer notes remain available in the standalone view.
;(()=>{
 const root=document.documentElement
 const preview=document.getElementById('previewData')
 if(preview){
   const load=preview.querySelector('button')
   const launch=async()=>{
     load.disabled=true
     load.textContent='Opening the field samples…'
     try{
       for(const name of ['data','spectra','viewer']){
         await new Promise((resolve,reject)=>{
           const tag=document.createElement('script')
           tag.onload=resolve
           tag.onerror=reject
           tag.src=name+'.js'
           document.body.appendChild(tag)
         })
       }
       document.querySelector('main').hidden=false
       preview.hidden=true
       if(window!==parent)document.getElementById('play').focus({preventScroll:true})
     }catch{
       load.textContent='The samples could not load. Reload to try again.'
       load.disabled=false
       load.onclick=()=>location.reload()
     }
   }
   load.onclick=launch
   if(window===parent||window.name==='fractus-reading-pane')launch()
 }
 if(parent===window||window.name==='fractus-reading-pane')return
 root.classList.add('embedded')
 const lab=root.dataset.lab
 if(lab==='waves'&&location.hash==='#chances')root.classList.add('rates')
 // Source links point out of a plate. In-page controls retain their own fragments.
 document.addEventListener('click',e=>{
   const a=e.target.closest('a[href]')
   if(!a||a.hasAttribute('download')||a.getAttribute('href').startsWith('#'))return
   a.target='_blank'
   a.rel='noopener'
 },true)
 let last=0
 function resize(){
   if(document.fullscreenElement||document.querySelector('.expanded'))return
   const height=Math.ceil(document.body.getBoundingClientRect().height)
   if(height===last||height<=0)return
   last=height
   parent.postMessage({fractusHeight:height},'*')
 }
 window.addEventListener('load',resize)
 window.addEventListener('resize',resize)
 new ResizeObserver(resize).observe(document.body)
 resize()
})()
