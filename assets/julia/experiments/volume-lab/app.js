/* Local experiment menu, movable slices, picking and quaternion orbit playback. */
(() => {
  const config = window.volumeConfig, math = window.volumeField;
  const overview={shape:config.shape,low:config.low,high:config.high,cap:config.cap};
  const get = id => document.getElementById(id);
  const controls = ["mode","member","palette","level","gap","minimum","axis","slice-position","clip"];
  const state = {view:"trio"};
  for (const key of controls) state[key] = get(key).value;
  const slice = get("slice"), sliceContext = slice.getContext("2d");
  const canvas = get("volume"), traceCanvas = get("trace"), traceContext = traceCanvas.getContext("2d");
  const cache = new Map();
  let renderer, fields, colors, selection, orbit, revision = 0, loaded = 0, raf = null;
  const levels=[];
  let job, closeup, detailSlice, fineSelection, showDetail=false;
  try {
    const software=new URLSearchParams(location.search).get("renderer")==="cpu";
    renderer=window.volumeRenderer.create(canvas,config,get("software-volume"),software);
  }
  catch(error) {
    graphicsError(error);
  }

  function graphicsError(error) {
    get("graphics-status").hidden = false;
    get("graphics-status").textContent = error.message;
    renderer=undefined;
  }

  const settings = {
    trio: {modes:[["individual","Individual"],["shared","Shared"],["spread","Spread"],["core-shell","Shared core and spread shell"]],
           text:"Compare the matched charm, tau, and bottom fields on one voxel grid. Shared keeps the minimum escape count. Spread colors each field by its excess above the local minimum. The core-and-shell mode places their intersection inside the distinct outer structures."},
    traps:{modes:[["ring","Ring"],["plane","Diagonal plane"],["pins","Two points"]],
           text:"Color records the closest distance from the bounded orbit to the selected shape. The ring and points lie in the complex plane. The diagonal plane extends the 2D trap line into the third coordinate."},
    overlap:{text:"The nine full-rule fields share a common orientation and a 96-step cutoff. Set the minimum number of contributing particles, then click to read the exact membership of a voxel."},
    mirror:{modes:[["pair","Glass pair"],["registered","Registered overlay"],["difference","Difference"]],
            text:"The glass pair shows opposite halves of independent original and conjugate calculations. The grid marks y = 0. Registration reverses the conjugate y coordinate before comparing the counts."},
    orbit:{text:"Choose a mapped field, then pick a starting voxel in the volume or on the slice. Play the 3D trajectory and inspect its escape, fixed-point approach, or 31-cycle approach."}
  };

  function options(element, choices, selected) {
    element.replaceChildren(...choices.map(([value,label]) => Object.assign(document.createElement("option"),{value,label,textContent:label})));
    if (choices.some(([value]) => value===selected)) element.value=selected;
  }

  function load(key) {
    if (cache.has(key)) return cache.get(key);
    const pending = new Promise((resolve,reject) => {
      const script=document.createElement("script");
      script.src=key+".js";
      script.onload=()=>{script.remove();resolve();};
      script.onerror=()=>{script.remove();reject(new Error("Could not load local data for "+key));};
      document.head.append(script);
    }).then(async () => {
      const code=atob(window.volumePayload[key]);
      delete window.volumePayload[key];
      const bytes=new Uint8Array(code.length);
      for(let i=0;i<bytes.length;i++) bytes[i]=code.charCodeAt(i);
      const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
      const data=await new Response(stream).arrayBuffer();
      if(data.byteLength!==2*overview.shape.reduce((a,b)=>a*b,1))throw new Error("Unexpected volume data length");
      const probe=new Uint16Array([1]);
      if(new Uint8Array(probe.buffer)[0]===1)return new Uint16Array(data);
      const raw=new DataView(data), out=new Uint16Array(data.byteLength/2);
      for(let i=0;i<out.length;i++)out[i]=raw.getUint16(2*i,true);
      return out;
    }).catch(error=>{cache.delete(key);throw error;});
    cache.set(key,pending);
    return pending;
  }

  function dataKeys() {
    const matched=config.matched.map(p=>"matched-"+p);
    if(state.view==="trio")return matched;
    if(state.view==="traps")return ["trap-"+state.member+"-"+state.mode,"matched-"+state.member];
    if(state.view==="overlap")return ["membership"];
    if(state.view==="mirror")return ["matched-bottom","conjugate-bottom"];
    return [state.member];
  }

  function checkText() {
    const pct=x=>(100*x).toFixed(2)+"%";
    if(state.view==="trio"){
      const row=config.summary.trio;
      return row.centralPixels.toLocaleString()+" central-plane nodes per field matched the earlier 2D source exactly. At 96 steps the volume fractions are "+row.trioAt96.map(pct).join(", ")+" for charm, tau, and bottom. All three overlap at "+pct(row.sharedAt96)+" of the sampled volume and "+pct(row.centralSharedAt96)+" of the central slice. The shell outside that core covers "+pct(row.outerAt96Gap32)+" of the volume with a minimum spread of 32 steps.";
    }
    if(state.view==="mirror"){
      const row=config.summary.mirror;
      return row.voxels.toLocaleString()+" registered voxels checked. Maximum count difference "+row.maxDifference+".";
    }
    if(state.view==="traps")return "At z = 0 all three distance fields reproduce the earlier 2D trap calculation. The 16-bit log representation is used for display and approximate readouts.";
    if(state.view==="overlap")return "Membership stores a bit per particle. The number of voxels in each overlap class from 0 to 9 is "+config.summary.overlap.histogram.map(x=>x.toLocaleString()).join(", ")+".";
    return "The attractors were refined and checked for return and contraction. The selected orbit runs directly from the chosen 3D voxel for up to 32,768 steps.";
  }

  function legend() {
    const hues=config.palettes[state.palette].colors;
    const tuple=(c,label)=>[Array.isArray(c)?"rgb("+c.join(",")+")":c,label];
    let items=config.matched.map((p,i)=>tuple(hues[i],p[0].toUpperCase()+p.slice(1)));
    if(state.view==="trio" && (state.mode==="shared"||state.mode==="core-shell"))
      items.unshift(tuple("#b5e6dc","Shared core"));
    if(state.view==="traps")items=[tuple("#4f6acc","Farther pass"),tuple("#f8e752","Closer pass")];
    if(state.view==="overlap")items=[tuple("#36d5ec","Few contributing fields"),tuple("#ffa48a","More contributing fields")];
    if(state.view==="mirror")items=state.mode==="pair" ?
      [tuple(hues[2],"Original half"),tuple(hues[1],"Conjugate half")] :
      [tuple(state.mode==="difference"?"#ffb452":"#7fe8dd",state.mode==="difference"?"Nonzero registered difference":"Registered counts")];
    if(state.view==="orbit")items=[tuple("#75b3df","Escape-count volume"),tuple("#81f1c9","Recent orbit"),tuple("#ffb178","Starting point")];
    get("legend").replaceChildren(...items.map(([color,label])=>{
      const entry=document.createElement("span"),chip=document.createElement("span");
      chip.style.backgroundColor=color;entry.append(chip,label);return entry;
    }));
  }

  function refreshControls() {
    const tab=settings[state.view];
    for(const button of document.querySelectorAll("[data-view]"))
      button.setAttribute("aria-selected",String(button.dataset.view===state.view));
    get("description").textContent=tab.text;
    get("mode-control").hidden=!tab.modes;
    get("member-control").hidden=!(state.view==="traps"||state.view==="orbit"||(state.view==="trio"&&state.mode==="individual"));
    get("palette-control").hidden=!["trio","mirror"].includes(state.view);
    get("level-control").hidden=state.view==="overlap"||(state.view==="mirror"&&state.mode==="difference");
    get("minimum-control").hidden=state.view!=="overlap";
    get("gap-control").hidden=state.view!=="trio"||!["spread","core-shell"].includes(state.mode);
    get("orbit-controls").hidden=state.view!=="orbit";
    get("volume-caption").textContent=state.view==="orbit"?"Drag to rotate. Click to start an orbit at a sampled voxel.":"Drag to rotate. Click to inspect the first occupied sampled voxel or the slice beneath it.";
    get("sample-title").textContent=state.view==="orbit"?"Orbit starting voxel":"Selected voxel";
    get("slice-reference").hidden=!["trio","traps"].includes(state.view);
    const names=state.view==="overlap"?config.group.map(p=>p.name)
      :state.view==="traps"?[state.member]
      :state.view==="mirror"?["bottom"]
      :state.view==="orbit"?[config.summary.orbit.find(row=>row.key===state.member).particle]
      :state.mode==="individual"&&Number(state.member)>=0?[config.matched[Number(state.member)]]:config.matched;
    get("particles").textContent=config.group.filter(p=>names.includes(p.name)).map(p=>
      p.name+" ("+(p.charge.startsWith("-")?"":"+")+p.charge+" e, "+p.mass+" MeV, "+Math.abs(p.turns)+" turns)"
    ).join(" · ");
    get("checks").textContent=checkText();
    get("refinement").hidden=state.view!=="trio"||!config.refinement;
    get("refine-example").disabled=Boolean(closeup||job||!fields);
    get("refine").disabled=Boolean(!selection||job||levels.length>=6||!fields||loaded!==revision);
    get("refine-back").disabled=Boolean(!levels.length||job);
    get("refine-detail").hidden=!detailSlice||Boolean(job);
    get("refine-detail").setAttribute("aria-pressed",String(showDetail));
    if(state.view==="trio"&&config.refinement){
      const {preview,shape}=config.refinement.quality[get("refine-quality").value];
      const sizes="Slice "+preview.join(" × ")+" · Volume "+shape.join(" × ")+" samples per field";
      get("refine-target").textContent=selection ?
        "Zoom center ("+selectionCenter().map(v=>v.toFixed(6)).join(", ")+") · "+sizes :
        "Choose a point to set the zoom center. "+sizes;
    }
    for(const option of get("level").children)option.hidden=Number(option.value)>256&&Number(option.value)>=config.cap;
    get("refine-cancel").hidden=!job;
    legend();
  }

  function applyCut() {
    const axis=Number(state.axis), index=Number(state["slice-position"]);
    const coords=math.gridPosition(config,config.shape.map((_,i)=>i===axis?index:0));
    renderer?.setClip({axis,cut:coords[axis],clip:Number(state.clip),mirror:state.view==="mirror"?1:0});
    drawSlice();
    drawOrbit();
  }

  function planeAxes(axis) {return axis===0?[1,2]:axis===1?[0,2]:[0,1];}

  function selectionCenter() {
    return fineSelection?.center??math.gridPosition(config,selection);
  }

  function markTarget(context,x,y,width,height) {
    const arms=width/70;
    context.strokeStyle="#fff";
    context.lineWidth=Math.max(.85,width/400);
    context.beginPath();
    context.moveTo(x-arms,y);context.lineTo(x+arms,y);
    context.moveTo(x,y-arms);context.lineTo(x,y+arms);
    context.stroke();
    if(height){
      const w=(width-1)/8,h=(height-1)/8;
      context.strokeStyle="#7dfff0";
      context.strokeRect(x-w/2,y-h/2,w,h);
    }
  }

  function drawSlice() {
    if(job?.preview){
      drawPreview(job.preview);
      return;
    }
    if(showDetail&&detailSlice){
      drawPreview(detailSlice);
      return;
    }
    if(!colors)return;
    const axis=Number(state.axis), fixed=Number(state["slice-position"]),[u,v]=planeAxes(axis);
    const [width,height]=[config.shape[u],config.shape[v]];
    if(slice.width!==width||slice.height!==height){slice.width=width;slice.height=height;}
    const frame=sliceContext.createImageData(width,height);
    const sample=[0,0,0];
    sample[axis]=fixed;
    for(let row=0;row<height;row++){
      sample[v]=height-1-row;
      for(let col=0;col<width;col++){
        sample[u]=col;
        const offset=4*math.index(config.shape,...sample), out=4*(row*width+col);
        const visible=colors[offset+3]>0;
        for(let channel=0;channel<3;channel++)frame.data[out+channel]=visible?colors[offset+channel]:0;
        frame.data[out+3]=255;
      }
    }
    sliceContext.putImageData(frame,0,0);
    const coord=math.gridPosition(config,sample.map((_,i)=>i===axis?fixed:0))[axis];
    const point=selection&&selectionCenter();
    if(point&&Math.abs(point[axis]-coord)<1e-12){
      const x=.5+(width-1)*(point[u]-config.low[u])/(config.high[u]-config.low[u]);
      const y=height-.5-(height-1)*(point[v]-config.low[v])/(config.high[v]-config.low[v]);
      markTarget(sliceContext,x,y,width,state.view==="trio"?height:0);
    }
    const xyz="xyz";
    get("slice-label").textContent="Slice "+xyz[axis]+" = "+coord.toFixed(4)+" · "+xyz[u]+" horizontal · "+xyz[v]+" vertical";
  }

  function selected(sample,start=true,pickedFine) {
    if(!fields || !sample || loaded!==revision)return;
    selection=sample;
    fineSelection=pickedFine;
    refreshControls();
    const i=math.index(config.shape,...sample), xyz=selectionCenter();
    let stats = "";
    if(state.view==="trio"){
      const values=fineSelection?.values??fields.map(field=>field[i]),lo=Math.min(...values),hi=Math.max(...values);
      stats=config.matched.map((p,i)=>p+" "+values[i]+(values[i]===config.cap?" (cap)":"")).join(" · ")+" · Shared "+lo+" · Spread "+(hi-lo)+" steps";
    } else if(state.view==="traps"){
      const d=fields[0][i]*13/65535-1;
      stats=fields[1][i]===0 ? "Starting point is already outside the escape radius"
        : "Closest distance ≈ "+(10**(-d)).toPrecision(4)+" · "+fields[1][i]+" escape steps";
    } else if(state.view==="overlap"){
      const matches=math.memberList(fields[0][i],config.group);
      stats=matches.length+" of nine fields reach 96 steps"+(matches.length?" · "+matches.map(p=>p.name).join(", "):"");
    } else if(state.view==="mirror"){
      const flipped=[sample[0],config.shape[1]-1-sample[1],sample[2]];
      const a=fields[0][i], b=fields[1][math.index(config.shape,...flipped)];
      stats="Original "+a+" · Registered conjugate "+b+" · Absolute difference "+Math.abs(a-b)+" steps";
    } else {
      stats="Stored finite-volume escape count "+fields[0][i]+" steps";
    }
    get("sample").textContent="("+xyz.map(v=>v.toFixed(5)).join(", ")+") · "+stats;
    drawSlice();
    if(state.view==="trio")drawOrbit();
    if(state.view==="orbit"&&start)startOrbit(xyz);
  }

  async function update() {
    const active=++revision;
    refreshControls();
    try {
      get("status").hidden=false;
      get("status").textContent="Preparing sampled volume…";
      const data=state.view==="trio"&&closeup ? closeup : await Promise.all(dataKeys().map(load));
      if(active!==revision)return;
      fields=data;
      colors=math.colorVolume(config,state,fields);
      loaded=active;
      try {renderer?.upload(colors);}
      catch(error){graphicsError(error);}
      applyCut();
      if(selection)selected(selection,false,fineSelection);
      get("status").hidden=true;
      refreshControls();
    } catch(error) {
      if(active===revision)get("status").textContent=error.message;
    }
  }

  function setView(view) {
    if(!config.summary[view])view="trio";
    if(view!==state.view){
      cancelRefinement();
      levels.length=0;
      closeup=null;
      detailSlice=null;showDetail=false;
      Object.assign(config,overview);
      fitCutoff();
      renderer?.configure();
      centerSlice();
      get("refine-status").textContent="";
    }
    state.view=view;
    stopOrbit();
    orbit=null; selection=null; fineSelection=null; fields=null; colors=null;
    get("sample").textContent="Choose a point on either view.";
    get("orbit-result").textContent="";
    traceContext.clearRect(0,0,canvas.width,canvas.height);
    options(get("mode"),settings[view].modes??[],view==="trio"?"core-shell":"");
    const choices=view==="trio"?[["-1","All three"],...config.matched.map((name,i)=>[String(i),name])]
      :view==="traps"?config.matched.map(name=>[name,name])
      :view==="orbit"?config.summary.orbit.map(model=>[model.key,model.label]):[];
    options(get("member"),choices,view==="traps"?"bottom":"");
    state.mode=get("mode").value;state.member=get("member").value;
    if(location.hash.slice(1)!==view)history.replaceState(null,"","#"+view);
    update();
  }

  function centerSlice() {
    get("axis").value=state.axis="2";
    const control=get("slice-position");
    control.max=config.shape[2]-1;
    control.value=state["slice-position"]=Math.floor(config.shape[2]/2);
  }

  function drawPreview({fields:plane,shape:[width,height],z,cap}) {
    const rgba=math.colorVolume({...config,cap,shape:[width,height,1]},state,plane);
    const frame=sliceContext.createImageData(width,height);
    for(let y=0;y<height;y++){
      for(let x=0;x<width;x++){
        const src=4*((height-1-y)*width+x), out=4*(y*width+x);
        for(let channel=0;channel<3;channel++)frame.data[out+channel]=rgba[src+3]?rgba[src+channel]:0;
        frame.data[out+3]=255;
      }
    }
    slice.width=width;slice.height=height;
    sliceContext.putImageData(frame,0,0);
    if(!job&&selection&&Math.abs(selectionCenter()[2]-z)<1e-12){
      const point=selectionCenter();
      const x=.5+(width-1)*(point[0]-config.low[0])/(config.high[0]-config.low[0]);
      const y=height-.5-(height-1)*(point[1]-config.low[1])/(config.high[1]-config.low[1]);
      markTarget(sliceContext,x,y,width,height);
    }
    get("slice-label").textContent="Fine center slice at z = "+z.toPrecision(6)+" · "+width+" × "+height+
      " · x horizontal · y vertical";
  }

  function cancelRefinement() {
    if(!job)return;
    const active=job;
    job=null;
    active.cancel();
    get("refine-status").textContent="Refinement cancelled.";
    drawSlice();
    refreshControls();
  }

  async function refine() {
    if(!selection||job||loaded!==revision||state.view!=="trio"||levels.length>=6)return;
    const center=selectionCenter();
    const radius=config.high.map((v,i)=>(v-config.low[i])/16);
    const request={
      ...config.refinement.quality[get("refine-quality").value],
      low:center.map((v,i)=>v-radius[i]),
      high:center.map((v,i)=>v+radius[i]),
      cap:Number(get("refine-cap").value),
      parameters:config.refinement.parameters
    };
    const notice=get("refine-status");
    const start=performance.now();
    let active;
    try{
      active=window.volumeRefine.run(request,(fields,shape,z)=>{
        if(job!==active)return;
        active.preview={fields,shape,z,cap:request.cap};
        drawSlice();
        notice.textContent="Fine slice ready. Computing the 3D box…";
      },(done,total)=>{
        if(job===active)notice.textContent="Fine slice ready. Computing the 3D box · "+done+" of "+total+" field sections.";
      });
      job=active;
      notice.textContent="Computing a fine slice around the selected point…";
      refreshControls();
      const result=await active.result;
      if(job!==active)return;
      job=null;
      levels.push({grid:{shape:config.shape,low:config.low,high:config.high,cap:config.cap},fields:closeup,
        selection,fineSelection,axis:state.axis,position:state["slice-position"],detailSlice,showDetail});
      detailSlice=active.preview;showDetail=true;
      showGrid(request,result,request.shape.map(n=>(n-1)/2));
      const seconds=((performance.now()-start)/1000).toFixed(1);
      notice.textContent="Level "+levels.length+" · "+request.shape.join(" × ")+" voxels per field · "+
        request.cap+" steps · computed in "+seconds+" s. "+
        (levels.length<6?"Click a detail to refine again.":"Maximum zoom depth reached.");
    } catch(error) {
      if(active&&job!==active)return;
      job=null;
      notice.textContent=error.message;
      refreshControls();
      drawSlice();
    }
  }

  function showGrid({shape,low,high,cap},values,sample,prior) {
    Object.assign(config,{shape,low,high,cap});
    fitCutoff();
    closeup=values;
    selection=sample;
    fineSelection=prior?.fineSelection;
    renderer?.configure();
    centerSlice();
    if(prior){
      get("axis").value=state.axis=prior.axis;
      const range=get("slice-position");
      range.max=config.shape[state.axis]-1;
      range.value=state["slice-position"]=prior.position;
    }
    update();
  }

  function fitCutoff() {
    if(Number(state.level)>256&&Number(state.level)>=config.cap){
      get("level").value=state.level="256";
    }
  }

  function startOrbit(start) {
    stopOrbit();
    const model=config.summary.orbit.find(row=>row.key===state.member);
    orbit=math.traceOrbit(start,model);
    get("orbit-step").max=orbit.step;
    get("orbit-step").value=0;
    drawOrbit();
  }

  function drawOrbit() {
    traceContext.clearRect(0,0,traceCanvas.width,traceCanvas.height);
    if(renderer&&state.view==="trio"&&selection){
      const [x,y]=renderer.project(selectionCenter());
      markTarget(traceContext,x,y,traceCanvas.width,0);
    }
    if(!orbit||state.view!=="orbit")return;
    const step=Number(get("orbit-step").value);
    get("step-value").textContent=step.toLocaleString();
    get("orbit-result").textContent="Step "+step.toLocaleString()+" / "+orbit.step.toLocaleString()+" · "+orbit.outcome+
      " · q = ("+orbit.trace[step].map(v=>v.toFixed(5)).join(", ")+")";
    if(!renderer)return;
    const recent=orbit.trace.slice(Math.max(0,step-190),step+1).map(renderer.project);
    traceContext.beginPath();
    traceContext.moveTo(...recent[0]);
    for(const p of recent.slice(1))traceContext.lineTo(...p);
    traceContext.strokeStyle="#81f1c9";traceContext.lineWidth=1.5;traceContext.stroke();
    for(const [at,color] of [[0,"#ffb178"],[step,"#fff8ff"]]){
      traceContext.beginPath();traceContext.fillStyle=color;
      traceContext.arc(...renderer.project(orbit.trace[at]),4,0,2*Math.PI);traceContext.fill();
    }
  }

  function stopOrbit() {
    if(raf!==null)cancelAnimationFrame(raf);
    raf=null;get("play").textContent="Play orbit";
  }

  for(const button of document.querySelectorAll("[data-view]")){
    button.hidden=!config.summary[button.dataset.view];
    button.addEventListener("click",()=>setView(button.dataset.view));
  }
  options(get("palette"),Object.entries(config.palettes).map(([key,row])=>[key,row.label]),"neon");
  options(get("minimum"),Array.from({length:9},(_,i)=>[String(i+1),i+1]),"2");
  state.palette=get("palette").value;state.minimum=get("minimum").value;
  for(const id of controls) {
    get(id).addEventListener(id==="slice-position"?"input":"change",()=>{
      state[id]=get(id).value;
      if(id==="axis"){
        const control=get("slice-position");control.max=config.shape[state.axis]-1;
        control.value=Math.floor(config.shape[state.axis]/2);state["slice-position"]=control.value;
      }
      if(["axis","slice-position","clip"].includes(id)){
        if(id!=="clip"){showDetail=false;refreshControls();}
        applyCut();
      }
      else {
        if(id==="member"&&state.view==="orbit"){
          stopOrbit(); orbit=null; drawOrbit();
          get("orbit-result").textContent="";
        }
        update();
      }
    });
  }
  get("center").addEventListener("click",()=>{
    showDetail=false;refreshControls();
    centerSlice();applyCut();
  });
  get("refine-example").addEventListener("click",()=>{
    if(!config.refinement||job||closeup)return;
    centerSlice();
    applyCut();
    selected(config.refinement.example);
  });
  get("refine-quality").addEventListener("change",refreshControls);
  get("refine").addEventListener("click",refine);
  get("refine-cancel").addEventListener("click",cancelRefinement);
  get("refine-detail").addEventListener("click",()=>{
    showDetail=!showDetail;
    refreshControls();drawSlice();
  });
  get("refine-back").addEventListener("click",()=>{
    if(job||!levels.length)return;
    const prior=levels.pop();
    detailSlice=prior.detailSlice;showDetail=prior.showDetail;
    showGrid(prior.grid,prior.fields,prior.selection,prior);
    get("refine-status").textContent=levels.length?"Returned to level "+levels.length+".":"Returned to the overview.";
  });
  get("reset-view").addEventListener("click",()=>{renderer?.reset();drawOrbit();});
  slice.addEventListener("click",event=>{
    if(job?.preview)return;
    const bounds=slice.getBoundingClientRect(),axis=showDetail?2:Number(state.axis);
    if(showDetail&&detailSlice){
      const [width,height]=detailSlice.shape;
      const col=Math.min(width-1,Math.max(0,Math.floor((event.clientX-bounds.left)*width/bounds.width)));
      const row=height-1-Math.min(height-1,Math.max(0,Math.floor((event.clientY-bounds.top)*height/bounds.height)));
      const center=[col,row].map((n,i)=>config.low[i]+n*(config.high[i]-config.low[i])/(detailSlice.shape[i]-1));
      center.push(detailSlice.z);
      const voxel=center.map((n,i)=>Math.round((n-config.low[i])/(config.high[i]-config.low[i])*(config.shape[i]-1)));
      const values=detailSlice.fields.map(field=>field[row*width+col]);
      selected(voxel,true,{center,values});
      return;
    }
    const [u,v]=planeAxes(axis), sample=[0,0,0], [width,height]=[config.shape[u],config.shape[v]];
    sample[axis]=showDetail?Math.floor(config.shape[2]/2):Number(state["slice-position"]);
    sample[u]=Math.min(width-1,Math.max(0,Math.floor((event.clientX-bounds.left)*width/bounds.width)));
    sample[v]=height-1-Math.min(height-1,Math.max(0,Math.floor((event.clientY-bounds.top)*height/bounds.height)));
    if(showDetail)centerSlice();
    showDetail=false;
    selected(sample);
  });
  slice.addEventListener("keydown",event=>{
    if(job?.preview)return;
    const commands={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]};
    const delta=commands[event.key];
    if(!delta)return;
    event.preventDefault();
    if(showDetail)centerSlice();
    showDetail=false;
    const axis=Number(state.axis),[u,v]=planeAxes(axis);
    const sample=selection?.slice()??config.shape.map(n=>Math.floor(n/2));
    sample[axis]=Number(state["slice-position"]);
    sample[u]=Math.max(0,Math.min(config.shape[u]-1,sample[u]+delta[0]));
    sample[v]=Math.max(0,Math.min(config.shape[v]-1,sample[v]+delta[1]));
    selected(sample);
  });

  let pointer;
  canvas.addEventListener("pointerdown",event=>{
    pointer={x:event.clientX,y:event.clientY,dragged:false};
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointermove",event=>{
    if(!pointer)return;
    const dx=event.clientX-pointer.x, dy=event.clientY-pointer.y;
    if(pointer.dragged||Math.abs(dx)+Math.abs(dy)>3){
      pointer={x:event.clientX,y:event.clientY,dragged:true};renderer?.rotate(dx,dy);drawOrbit();
    }
  });
  canvas.addEventListener("pointercancel",()=>{pointer=null;});
  canvas.addEventListener("pointerup",event=>{
    if(pointer&&!pointer.dragged&&renderer){
      const b=canvas.getBoundingClientRect();
      selected(renderer.pick(2*(event.clientX-b.left)/b.width-1,1-2*(event.clientY-b.top)/b.height));
    }
    pointer=null;
  });
  canvas.addEventListener("wheel",event=>{event.preventDefault();renderer?.zoom(event.deltaY);drawOrbit();},{passive:false});
  get("example").addEventListener("click",()=>{
    const model=config.summary.orbit.find(row=>row.key===state.member), point=model.example;
    const sample=point.map((v,i)=>Math.round((v-config.low[i])*(config.shape[i]-1)/(config.high[i]-config.low[i])));
    const control=get("slice-position");
    control.value=sample[Number(state.axis)];state["slice-position"]=control.value;
    applyCut();
    selected(sample);
  });
  get("orbit-step").addEventListener("input",()=>{stopOrbit();drawOrbit();});
  get("play").addEventListener("click",()=>{
    if(!orbit)return;
    if(raf!==null){stopOrbit();return;}
    get("play").textContent="Pause";
    const slider=get("orbit-step");
    const start=Number(slider.value)>=orbit.step?0:Number(slider.value);
    let begin;
    function step(time){
      begin??=time;
      slider.value=Math.min(orbit.step,start+Math.floor((time-begin)*Math.max(1,orbit.step)/Math.min(6500,Math.max(700,orbit.step*18))));
      drawOrbit();
      if(Number(slider.value)===orbit.step)stopOrbit();
      else raf=requestAnimationFrame(step);
    }
    raf=requestAnimationFrame(step);
  });
  window.addEventListener("hashchange",()=>setView(location.hash.slice(1)));
  setView(location.hash.slice(1));
})();
