/* Recompute the quadratic quaternion fields in browser workers. */
(() => {
  function sample({shape, low, high, parameters, cap, first, last, plane}, emit) {
    const [nx,ny,nz]=shape, d=shape.map((n,i)=>(high[i]-low[i])/(n-1));
    const size=nx*ny*(last-first);
    const fields=parameters.map(([cr,ci])=>{
      const counts=new Uint16Array(size);
      for(let k=first,at=0;k<last;k++){
        const z=plane ?? (low[2]+k*d[2]);
        for(let j=0;j<ny;j++){
          const y=low[1]+j*d[1];
          for(let i=0;i<nx;i++,at++){
            let a=low[0]+i*d[0], b=y, q=z, n=0;
            while(n<cap && a*a+b*b+q*q<=4){
              const next=a*a-b*b-q*q+cr;
              b=2*a*b+ci;
              q=2*a*q;
              a=next;
              n++;
            }
            counts[at]=n;
          }
        }
      }
      emit?.();
      return counts;
    });
    return fields;
  }

  function run(request, onPreview, onProgress) {
    const workers=[];
    const url=URL.createObjectURL(new Blob([
      `${sample.toString()}; self.onmessage=({data})=>{
        const fields=sample(data,()=>self.postMessage({progress:true}));
        self.postMessage({fields},fields.map(field=>field.buffer));
      };`
    ],{type:"text/javascript"}));
    let stopped=false, rejectTask;
    function stop() {
      if(stopped)return;
      stopped=true;
      workers.forEach(worker=>worker.terminate());
      URL.revokeObjectURL(url);
    }
    function work(data, progress) {
      return new Promise((resolve,reject)=>{
        const worker=new Worker(url);
        workers.push(worker);
        worker.onmessage=({data:message})=>{
          if(message.progress){progress?.();return;}
          worker.terminate();
          resolve(message.fields);
        };
        worker.onerror=event=>reject(new Error(event.message||"A background worker failed."));
        worker.postMessage(data);
      });
    }
    const promise=(async()=>{
      const [nx,ny,nz]=request.shape;
      const previewShape=[...request.preview,2];
      const plane=(request.low[2]+request.high[2])/2;
      const slice=await work({...request,shape:previewShape,first:0,last:1,plane});
      if(stopped)return;
      onPreview(slice,previewShape.slice(0,2),plane);
      const parts=Math.min(4,navigator.hardwareConcurrency||2);
      const fields=request.parameters.map(()=>new Uint16Array(nx*ny*nz));
      let complete=0;
      await Promise.all(Array.from({length:parts},async(_,part)=>{
        const first=Math.floor(nz*part/parts), last=Math.floor(nz*(part+1)/parts);
        const chunk=await work({...request,first,last},()=>onProgress(++complete,parts*fields.length));
        chunk.forEach((field,i)=>fields[i].set(field,first*nx*ny));
      }));
      return fields;
    })();
    const result=new Promise((resolve,reject)=>{
      rejectTask=reject;
      promise.then(resolve,reject);
    }).finally(stop);
    return {result,cancel(){stop();rejectTask(new Error("Refinement cancelled."));}};
  }

  const api={sample,run};
  if(typeof module!=="undefined")module.exports=api;
  else window.volumeRefine=api;
})();
