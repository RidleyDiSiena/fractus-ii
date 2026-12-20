"use strict";
const byId = id => document.getElementById(id);
const tau = 2 * Math.PI;
const fluxPeriod = 6.62607015e-34 / 1.602176634e-19;
const mu0 = 1.25663706e-6;
const aqua = "#78ebde", violet = "#c1aaff", gold = "#ffca7e";
const particles = ["Electron", "Muon", "Tau", "Positron"];
let particle = 0, winding = 1, animation;

function experiment(flux, n, sign, radius) {
  const turns = n * sign * flux;
  const phase = turns - Math.floor(turns + .5);
  const area = Math.PI * (radius * 1e-6) ** 2;
  const field = flux * fluxPeriod / area;
  return {phase, field, energy:field ** 2 * area / (2 * mu0)};
}
function signed(value, digits = 2) {
  return (value > 0 ? "+" : "") + value.toFixed(digits).replace("-", "−");
}
function context(id, width, height) {
  const canvas = byId(id);
  const scale = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  return ctx;
}
function disk(ctx,x,y,radius,color) {
  ctx.beginPath();
  ctx.arc(x,y,radius,0,tau);
  ctx.fillStyle = color;
  ctx.fill();
}
function label(ctx,str,x,y,color,size=15) {
  ctx.fillStyle = color;
  ctx.font = "500 " + size + "px system-ui";
  ctx.textAlign = "center";
  ctx.fillText(str,x,y);
}

function drawPaths(flux,radius,t=1) {
  const compact = byId("paths").clientWidth < 500;
  const height = compact ? 380 : 285;
  const ctx = context("paths",720,height);
  ctx.translate(360,height/2);
  const font = compact ? 23 : 15;
  for (let y=-160; y<=160; y+=20) {
    for (let x=-340; x<=340; x+=20) disk(ctx,x,y,1,"#253d52");
  }
  const r = 27 * radius;
  const glow = ctx.createRadialGradient(0,0,0,0,0,r+25);
  glow.addColorStop(0,flux ? "#ffbd60aa" : "#23374d");
  glow.addColorStop(1,"#ffb95300");
  disk(ctx,0,0,r+25,glow);
  disk(ctx,0,0,r+4,"#07101d");
  disk(ctx,0,0,r+2,gold);
  disk(ctx,0,0,r,flux ? "#493322" : "#13202b");
  label(ctx,flux > 0 ? "⊙" : flux < 0 ? "⊗" : "0",0,10,gold,32);
  label(ctx,"B = 0",-218,-74,"#bfcede",font);
  label(ctx,"B = 0",218,85,"#bfcede",font);
  label(ctx,"Split",-300,compact ? 55 : 38,"#bfcede",font);
  label(ctx,"Rejoin",300,compact ? 55 : 38,"#bfcede",font);
  label(ctx,"Flux tube",0,compact ? 164 : 137,gold,font);

  // Each route goes left to right. The closed contour runs back along violet.
  const direction = winding < 0 ? -1 : 1;
  const wraps = Math.abs(winding) === 2;
  function point(u,second) {
    const side = second && winding !== 0 ? -direction : direction;
    const extra = wraps && !second;
    const span = extra ? 3 : 1;
    const arcRadius = v => extra ? 74 + 39*v : winding === 0 && second ? 69 : wraps ? 101 : 105;
    const position = u * (span + 1.4) - .7;
    if (position < 0) return [-arcRadius(0) + (300-arcRadius(0))*position/.7,0];
    if (position > span) return [arcRadius(1)+(300-arcRadius(1))*(position-span)/.7,0];
    const a = Math.PI * (1+position);
    const rad = arcRadius(position/span);
    return [rad*Math.cos(a), -side*rad*Math.sin(a)];
  }
  for (const second of [true,false]) {
    const color = second ? violet : aqua;
    const route = new Path2D();
    for (let i=0;i<=600;i++) {
      const [x,y] = point(i/600,second);
      route.lineTo(x,y);
    }
    ctx.save();
    ctx.strokeStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 11;
    ctx.lineWidth = compact ? 4 : 2.5;
    if (second) ctx.setLineDash([8,6]);
    ctx.stroke(route);
    ctx.restore();
    const [x,y] = point(t,second);
    if (t < 1) disk(ctx,x,y,7,color);
    const u = wraps && !second ? .30 : .5;
    const [ax,ay] = point(u,second);
    const [bx,by] = point(u+.003,second);
    ctx.save();
    ctx.translate(ax,ay);
    ctx.rotate(Math.atan2(by-ay,bx-ax));
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(10,0);
    ctx.lineTo(-7,-7);
    ctx.lineTo(-7,7);
    ctx.fill();
    ctx.restore();
  }
  for (const x of [-300,300]) disk(ctx,x,0,6,"#f0f6ff");
}
function drawBands(phase) {
  const width = byId("bands").clientWidth;
  const ctx = context("bands",width,90);
  const left = width < 430 ? 76 : 94;
  const center = (width+left)/2;
  const spacing = (width-left)/(width < 430 ? 5 : 9);
  for (const [row,offset] of [0,phase].entries()) {
    const y = 7+row*43;
    label(ctx,row ? "With flux" : "Zero flux",left/2-5,y+20,row ? aqua : "#c6cede",13);
    for (let x=left;x<width;x++) {
      const light = (1+Math.cos(tau*((x-center)/spacing+offset)))/2;
      ctx.fillStyle = row ? "rgba(99,235,221,"+light+")" : "rgba(198,206,222,"+light+")";
      ctx.fillRect(x,y,1,31);
    }
    ctx.fillStyle = gold;
    ctx.fillRect(center-offset*spacing-1,y-4,2,39);
  }
}
function select(group,index) {
  [...byId(group).children].forEach((button,i)=>button.setAttribute("aria-pressed",i===index));
}
function update() {
  cancelAnimationFrame(animation);
  const flux = Number(byId("flux").value);
  const radius = Number(byId("radius").value);
  const sign = particle === 3 ? 1 : -1;
  const result = experiment(flux,winding,sign,radius);
  const phase = result.phase;
  select("particles",particle);
  select("wind",winding+2);
  byId("particleInfo").textContent = particle === 0 ? "Electron interference was measured with shielded flux. The paths here are idealized." :
    particles[particle] + " · Thought experiment. " + (sign<0 ? "Same charge as the electron, different mass." : "Opposite charge reverses the phase.");
  byId("fluxValue").textContent = signed(flux);
  byId("radiusValue").textContent = radius.toFixed(2)+" µm";
  byId("phase").textContent = signed(phase*2)+"π";
  byId("charge").textContent = sign < 0 ? "−e" : "+e";
  byId("shift").textContent = signed(-phase)+" fringe";
  byId("period").disabled = flux > 1;
  byId("insight").textContent = winding === 0 ? "Both paths pass on the same side. Their closed contour encloses no flux." :
    Math.abs(phase)<1e-8 ? "The fringes coincide. Zero phase and any whole number of turns give the same pattern." :
    "Follow the gold marks. The bright bands move "+Math.abs(phase).toFixed(2)+" of a spacing "+(phase<0?"right":"left")+" relative to this particle’s zero-flux pattern.";
  for (const [id,r] of [["reference",1],["selected",radius]]) {
    const {field,energy} = experiment(flux,winding,sign,r);
    const cells = [r.toFixed(2)+" µm",signed(field*1e3,3)+" mT",(energy*1e12).toPrecision(4)+" pJ/m"];
    byId(id).replaceChildren(...cells.map(value=>{
      const span = document.createElement("span");
      span.textContent = value;
      return span;
    }));
  }
  byId("energyText").textContent = flux ? "Selected tube · "+(100/radius**2).toFixed(1)+"% of the 1 µm tube’s energy per metre. Both give "+signed(phase*2)+"π." : "With zero flux both tubes store zero magnetic energy.";
  drawPaths(flux,radius);
  drawBands(phase);
}
function setValue(id,value) {
  byId(id).value = value;
  update();
}
byId("trace").onclick = ()=>{
  cancelAnimationFrame(animation);
  const start = performance.now();
  function step(now) {
    const t = Math.min(1,Math.max(0,(now-start)/2600));
    drawPaths(+byId("flux").value,+byId("radius").value,t);
    if (t<1) animation = requestAnimationFrame(step);
  }
  animation = requestAnimationFrame(step);
};
byId("reset").onclick = ()=>{
  particle=0;
  winding=1;
  byId("radius").value=1;
  setValue("flux",.25);
};
byId("reverse").onclick = ()=>setValue("flux",-byId("flux").value);
byId("period").onclick = ()=>setValue("flux",1+Number(byId("flux").value));
byId("zero").onclick = ()=>setValue("flux",0);
byId("wide").onclick = ()=>setValue("radius",2);
byId("narrow").onclick = ()=>setValue("radius",1);
byId("flux").oninput = byId("radius").oninput = update;
[...byId("particles").children].forEach((button,i)=>button.onclick=()=>{particle=i;update()});
[...byId("wind").children].forEach((button,i)=>button.onclick=()=>{winding=i-2;update()});
window.addEventListener("resize",update);
update();

let varied = false, probe = 0;
function updateDepth() {
  const row = sheetRows[probe];
  select("source",Number(varied));
  select("probe",probe);
  const profiles = byId("profiles");
  profiles.replaceChildren();
  for (const [name,key] of [["Electron","e"],["Muon","mu"],["Tau","tau"]]) {
    const line = document.createElement("div");
    line.className = "profile";
    const track = document.createElement("div");
    track.className = "track";
    for (const side of ["L","R"]) {
      const value = varied ? (row[key+side]+Math.PI/2)*1000 : 0;
      const point = document.createElement("span");
      point.className = side === "L" ? "left" : "right";
      point.style.left = (50+value*100/110)+"%";
      point.textContent = "●";
      point.title = name+" "+side+"  "+signed(value,4)+" mrad";
      point.setAttribute("aria-label",point.title);
      track.append(point);
    }
    line.append(name,track);
    profiles.append(line);
  }
  byId("spread").textContent = varied
    ? "Largest separation · "+(1000*row.span_rad).toPrecision(4)+" mrad"
    : "All six components coincide in the exact photon solution.";
  byId("leak").textContent = varied
    ? "Exterior field at this loop · "+(100*row.rms_B_fraction).toPrecision(3)+"% of the original interior field (weighted RMS). Extra field energy · "+(100*row.extra_energy_fraction).toFixed(4)+"%. The paths now encounter a local field."
    : "The exterior field vanishes at every depth. All loops of the same winding give the same magnetic phase.";
}
[...byId("source").children].forEach((button,i)=>button.onclick=()=>{varied=Boolean(i);updateDepth()});
[...byId("probe").children].forEach((button,i)=>button.onclick=()=>{probe=i;updateDepth()});
updateDepth();
