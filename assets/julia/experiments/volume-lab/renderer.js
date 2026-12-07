/* Orthographic volume ray marcher and matched picking geometry. */
(() => {
  const vertex = `#version 300 es
  out vec2 uv;
  void main(){
    vec2 pos=vec2(float((gl_VertexID << 1) & 2),float(gl_VertexID & 2))*2.0-1.0;
    uv=pos;
    gl_Position=vec4(pos,0.0,1.0);
  }`;
  const fragment = `#version 300 es
  precision highp float;
  precision highp sampler3D;
  in vec2 uv;
  uniform sampler3D field;
  uniform vec3 lo,hi,right,up,toward,voxel,center;
  uniform float scale,aspect,dt,cut,distance;
  uniform int axis,clip,mirror;
  out vec4 pixel;
  void main(){
    vec3 origin = center + toward*distance + right*(uv.x*scale*aspect) + up*(uv.y*scale);
    vec3 ray=-toward;
    vec3 safe=vec3(abs(ray.x)<1e-7?1e-7:ray.x,abs(ray.y)<1e-7?1e-7:ray.y,abs(ray.z)<1e-7?1e-7:ray.z);
    vec3 t1=(lo-origin)/safe;
    vec3 t2=(hi-origin)/safe;
    vec3 lower=min(t1,t2),upper=max(t1,t2);
    float enter=max(max(lower.x,lower.y),lower.z);
    float leave=min(min(upper.x,upper.y),upper.z);
    vec4 total=vec4(0.);
    float t=max(enter,0.);
    vec3 light=normalize(toward + .55*up - .3*right);
    for(int i=0;i<460;i++){
      if(t>leave || total.a>.985)break;
      vec3 p=origin+t*ray;
      t+=dt;
      if(clip!=0 && float(clip)*(p[axis]-cut)>0.)continue;
      vec3 local=(p-lo)/(hi-lo);
      vec4 s=texture(field,local);
      if(s.a>.006){
        vec3 grad=vec3(texture(field,local+vec3(voxel.x,0,0)).a-s.a,
                       texture(field,local+vec3(0,voxel.y,0)).a-s.a,
                       texture(field,local+vec3(0,0,voxel.z)).a-s.a);
        float glow=length(grad)>.035 ? .72+.52*max(0.,dot(-normalize(grad),light)) : .9;
        total.rgb+=(1.0-total.a)*s.a*min(vec3(1.),s.rgb*glow);
        total.a+=(1.0-total.a)*s.a;
      }
      if(mirror!=0 && abs(p.y)<dt*.65){
        float ruled=.038+.06*float(min(abs(fract(p.x*4.)-.5),abs(fract(p.z*4.)-.5))<.024);
        total.rgb+=(1.0-total.a)*ruled*vec3(.47,.82,.95);
        total.a+=(1.0-total.a)*ruled;
      }
    }
    pixel=vec4(total.rgb,1.);
  }`;

  function compile(gl, kind, source) {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    return shader;
  }

  function gpu(canvas, config) {
    const gl = canvas.getContext("webgl2", {alpha:false, antialias:false, preserveDrawingBuffer:true});
    if (!gl) throw new Error("WebGL 2 is unavailable.");
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertex));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.bindVertexArray(gl.createVertexArray());
    gl.bindTexture(gl.TEXTURE_3D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    for (const axis of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R])
      gl.texParameteri(gl.TEXTURE_3D, axis, gl.CLAMP_TO_EDGE);
    const uniforms = Object.fromEntries(["field","lo","hi","right","up","toward","voxel","center",
      "scale","aspect","dt","cut","distance","axis","clip","mirror"].map(name => [name,gl.getUniformLocation(program,name)]));
    function draw(_, {right,up,toward,lo,hi,center,dt,scale,aspect,axis,cut,clip,mirror,distance}) {
      gl.viewport(0,0,canvas.width,canvas.height);
      for (const [key,value] of Object.entries({right,up,toward,lo,hi,center,voxel:config.shape.map(n=>1/n)}))
        gl.uniform3fv(uniforms[key],value);
      for (const [key,value] of Object.entries({dt,scale,aspect,cut,distance}))
        gl.uniform1f(uniforms[key],value);
      for (const [key,value] of Object.entries({field:0,axis,clip,mirror}))
        gl.uniform1i(uniforms[key],value);
      gl.drawArrays(gl.TRIANGLES,0,3);
    }

    function upload(data) {
      gl.texImage3D(gl.TEXTURE_3D,0,gl.RGBA8,...config.shape,0,gl.RGBA,gl.UNSIGNED_BYTE,data);
      if (gl.getError()!==gl.NO_ERROR) throw new Error("WebGL could not upload the sampled volume.");
    }
    return {draw,upload};
  }

  function rays({right,up,toward,lo,hi,spacing,scale,aspect,center,distance}) {
    const inverse=toward.map(x=>Math.abs(x)<1e-7?1e7:-1/x);
    const [dx,dy,dz]=inverse.map(x=>1/x);
    function origin(u,v) {
      const h=u*scale*aspect, k=v*scale;
      return center.map((n,i)=>n+toward[i]*distance+right[i]*h+up[i]*k);
    }
    function bounds(x,y,z) {
      const tx=(lo[0]-x)*inverse[0], TX=(hi[0]-x)*inverse[0];
      const ty=(lo[1]-y)*inverse[1], TY=(hi[1]-y)*inverse[1];
      const tz=(lo[2]-z)*inverse[2], TZ=(hi[2]-z)*inverse[2];
      return [Math.max(0,Math.min(tx,TX),Math.min(ty,TY),Math.min(tz,TZ)),
              Math.min(Math.max(tx,TX),Math.max(ty,TY),Math.max(tz,TZ))];
    }
    const box=p=>p.map((x,i)=>Math.floor((x-lo[i])/spacing[i]));
    return {origin,bounds,box,dx,dy,dz};
  }

  function paint(pixels, width, height, rgba, frame, shape) {
    const {origin,bounds,dx,dy,dz}=rays(frame);
    const {lo,spacing,axis,cut,clip,mirror,dt}=frame;
    const [nx,ny,nz]=shape, slab=nx*ny;
    const light=[0,1,2].map(i=>frame.toward[i]+.55*frame.up[i]-.3*frame.right[i]);
    const lightNorm=Math.hypot(...light);
    const [lx,ly,lz]=light.map(x=>x/lightNorm);
    const axisRay=[dx,dy,dz][axis];
    for(let row=0,out=0;row<height;row++){
      const v=1-2*(row+.5)/height;
      for(let col=0;col<width;col++,out+=4){
        const start=origin(2*(col+.5)/width-1,v);
        const [x,y,z]=start, [entry,exit]=bounds(x,y,z);
        let remaining=1, red=0, green=0, blue=0;
        for(let t=entry;t<=exit&&remaining>.015;t+=dt){
          if(clip && clip*(start[axis]+t*axisRay-cut)>0)continue;
          const px=x+t*dx, py=y+t*dy, pz=z+t*dz;
          const i=Math.min(nx-1,Math.max(0,Math.floor((px-lo[0])/spacing[0])));
          const j=Math.min(ny-1,Math.max(0,Math.floor((py-lo[1])/spacing[1])));
          const k=Math.min(nz-1,Math.max(0,Math.floor((pz-lo[2])/spacing[2])));
          const at=4*(k*slab+j*nx+i), alpha=rgba[at+3];
          if(alpha>1){
            const gx=rgba[at+3+(i<nx-1?4:0)]-alpha;
            const gy=rgba[at+3+(j<ny-1?4*nx:0)]-alpha;
            const gz=rgba[at+3+(k<nz-1?4*slab:0)]-alpha;
            const norm=Math.sqrt(gx*gx+gy*gy+gz*gz);
            const glow=norm>9?.72+.52*Math.max(0,-(gx*lx+gy*ly+gz*lz)/norm):.9;
            const weight=remaining*alpha/255;
            red+=weight*Math.min(255,rgba[at]*glow);
            green+=weight*Math.min(255,rgba[at+1]*glow);
            blue+=weight*Math.min(255,rgba[at+2]*glow);
            remaining-=weight;
          }
          if(mirror && Math.abs(py)<dt*.65){
            const grid=Math.min(Math.abs(4*px-Math.floor(4*px)-.5),Math.abs(4*pz-Math.floor(4*pz)-.5));
            const weight=remaining*(grid<.024?.098:.038);
            red+=120*weight;green+=209*weight;blue+=242*weight;
            remaining-=weight;
          }
        }
        pixels[out]=red;pixels[out+1]=green;pixels[out+2]=blue;pixels[out+3]=255;
      }
    }
  }

  function create(canvas, config, fallbackCanvas, software=false) {
    let backend, usingSoftware=false, rgba, pending;
    const aspect = canvas.width/canvas.height;
    let lo,hi,spacing,center,dt,unit;
    let yaw = .57, pitch = .42, scale = 1.46;
    let clipping={axis:2,cut:0,clip:1,mirror:0};

    function configure() {
      spacing=config.low.map((v,i)=>(config.high[i]-v)/(config.shape[i]-1));
      lo=config.low.map((v,i)=>v-spacing[i]/2);
      hi=config.high.map((v,i)=>v+spacing[i]/2);
      center=lo.map((v,i)=>(v+hi[i])/2);
      dt=Math.min(...spacing)*.73;
      unit=Math.max(...hi.map((v,i)=>v-lo[i]))/3.35;
      scale=1.46;
      rgba=undefined;
      if(pending!==undefined){cancelAnimationFrame(pending);pending=undefined;}
    }
    configure();

    function useSoftware() {
      if(usingSoftware)return;
      const context=fallbackCanvas.getContext("2d");
      if(!context)throw new Error("The 3D canvas is unavailable. Use the movable slice to inspect samples.");
      const {width,height}=fallbackCanvas;
      const image=context.createImageData(width,height);
      usingSoftware=true;
      fallbackCanvas.hidden=false;
      backend={
        draw(data,frame){
          if(pending!==undefined)cancelAnimationFrame(pending);
          pending=requestAnimationFrame(()=>{
            pending=undefined;
            paint(image.data,width,height,data,frame,config.shape);
            context.putImageData(image,0,0);
          });
        }
      };
    }

    if(software)useSoftware();
    else {
      try {backend=gpu(canvas,config);}
      catch {useSoftware();}
    }
    canvas.addEventListener("webglcontextlost",event=>{event.preventDefault();useSoftware();draw();});

    function view() {
      const c=Math.cos(yaw),s=Math.sin(yaw),p=Math.cos(pitch),q=Math.sin(pitch);
      const right=[c,s,0], up=[-q*s,q*c,p], toward=[p*s,-p*c,q];
      return {right,up,toward,lo,hi,spacing,center,scale:scale*unit,aspect,dt,distance:5*unit,...clipping};
    }

    function project(point) {
      const {right,up}=view(), offset=point.map((n,i)=>n-center[i]);
      return [(1+dot(offset,right)/(scale*unit*aspect))*canvas.width/2,
              (1-dot(offset,up)/(scale*unit))*canvas.height/2];
    }

    function dot(a,b) {return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}

    function draw() {
      if(rgba)backend.draw(rgba,view());
    }

    function upload(data) {
      rgba=data;
      try {backend.upload?.(data);}
      catch {useSoftware();}
    }

    function pick(u,v) {
      if (!rgba) return null;
      const {origin,bounds,box,dx,dy,dz}=rays(view());
      const start=origin(u,v), ray=[dx,dy,dz];
      const [first,last]=bounds(...start);
      const valid=p=>p.every((x,i)=>x>=0&&x<config.shape[i]);
      const world=t=>start.map((o,i)=>o+ray[i]*t);
      for (let t=first;t<=last;t+=dt) {
        const p=world(t);
        if (clipping.clip && clipping.clip*(p[clipping.axis]-clipping.cut)>0) continue;
        const sample=box(p);
        if (valid(sample) && rgba[4*window.volumeField.index(config.shape,...sample)+3]>0) return sample;
      }
      const plane=(clipping.cut-start[clipping.axis])/ray[clipping.axis];
      const onPlane=box(world(plane));
      return valid(onPlane) ? onPlane : null;
    }

    return {upload,draw,project,pick,configure,
      setClip(value){clipping=value;draw();},
      rotate(dx,dy){yaw+=dx*.012;pitch=Math.max(-1.48,Math.min(1.48,pitch+dy*.012));draw();},
      zoom(delta){scale=Math.max(.48,Math.min(3.5,scale*Math.exp(delta*.001)));draw();},
      reset(){yaw=.57;pitch=.42;scale=1.46;draw();}
    };
  }
  window.volumeRenderer={create};
})();
