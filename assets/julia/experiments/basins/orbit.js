/* Animate a selected orbit with the same recurrence and probe rule as the atlas. */
(() => {
  const cfg = window.fractusBasins;
  const get = id => document.getElementById(id);
  const map = get("map"), canvas = get("orbit"), context = canvas.getContext("2d");
  const preset = get("preset"), field = get("field"), slider = get("step"), play = get("play");
  let data, trace = [], start = [0, 0], result, frame = null;

  function calculate(x, y, model) {
    const path = [];
    const [cr, ci] = model.c;
    const period = model.orbit.length;
    let status = "Reached the iteration cap";
    for (let n = 0; n <= cfg.cap; n++) {
      path.push([x, y]);
      if (x*x + y*y > 4) {
        status = "Escaped";
        break;
      }
      if (period && n % cfg.probe === 0) {
        const phase = model.orbit.findIndex(([xr, yr]) =>
          (x-xr)**2 + (y-yr)**2 < cfg.tol**2);
        if (phase >= 0) {
          status = period === 1 ? "Approached the fixed point" : `Approached period 31 · phase ${((phase-n)%period+period)%period}`;
          break;
        }
      }
      if (n < cfg.cap) [x, y] = [x*x-y*y+cr, 2*x*y+ci];
    }
    return {path, status};
  }

  function point([x, y]) {
    return [canvas.width*(x-cfg.xmin)/(cfg.xmax-cfg.xmin),
            canvas.height*(cfg.ymax-y)/(cfg.ymax-cfg.ymin)];
  }

  function dot(p, radius, color) {
    context.beginPath();
    context.fillStyle = color;
    context.arc(...point(p), radius, 0, 2*Math.PI);
    context.fill();
  }

  function line(points, color, width) {
    if (!points.length) return;
    context.beginPath();
    context.moveTo(...point(points[0]));
    for (const p of points.slice(1)) context.lineTo(...point(p));
    context.strokeStyle = color;
    context.lineWidth = width;
    context.stroke();
  }

  function draw() {
    const t = Number(slider.value);
    context.fillStyle = "#080f1c";
    context.fillRect(0, 0, canvas.width, canvas.height);
    line([[cfg.xmin,0], [cfg.xmax,0]], "#334861", 1);
    line([[0,cfg.ymin], [0,cfg.ymax]], "#334861", 1);
    if (data.orbit.length > 1) line([...data.orbit,data.orbit[0]], "#415b8a", 1.2);
    for (const p of data.orbit) dot(p, 3.5, "#7daddd");
    line(trace.slice(Math.max(0,t-160),t+1), "#72e5c7", 2);
    dot(start, 5, "#f9ae74");
    dot(trace[t], 6, "#effaff");
    const [x, y] = trace[t];
    get("step-label").textContent = t.toLocaleString("en-US");
    get("orbit-info").textContent =
      `Start (${start[0].toFixed(6)}, ${start[1].toFixed(6)}) · Step ${t} of ${trace.length-1} · z = (${x.toFixed(5)}, ${y.toFixed(5)}) · ${result}`;
  }

  function stop() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    play.textContent = "Play";
  }

  function run() {
    stop();
    const outcome = calculate(...start, data);
    trace = outcome.path;
    result = outcome.status;
    slider.max = trace.length-1;
    slider.value = 0;
    draw();
  }

  function renderField() {
    map.src = `${data.id}-${field.value}.webp`;
  }

  function select() {
    data = cfg.presets.find(row => row.id === preset.value);
    renderField();
    const frac = key => (100*data[key]).toFixed(2)+"%";
    const timing = data.settle ? " · Median approach " + data.settle[1].toLocaleString("en-US") + " steps" : "";
    const factor = data.multiplier === null ? "" : " · Return multiplier " + data.multiplier.toFixed(6);
    get("map-info").textContent = `${data.description} · q ${data.charge} · ${data.mass} MeV · ${data.turns} turns · Approached cycle ${frac("captured")} · Escaped ${frac("escaped")} · Unresolved ${frac("unresolved")}${timing}${factor}`;
    run();
  }

  map.addEventListener("click", event => {
    const bounds = map.getBoundingClientRect();
    const col = Math.min(cfg.width-1,Math.max(0,Math.floor(cfg.width*(event.clientX-bounds.left)/bounds.width)));
    const row = Math.min(cfg.height-1,Math.max(0,Math.floor(cfg.height*(event.clientY-bounds.top)/bounds.height)));
    start = [cfg.xmin + col*(cfg.xmax-cfg.xmin)/(cfg.width-1),
             cfg.ymax - row*(cfg.ymax-cfg.ymin)/(cfg.height-1)];
    run();
  });
  map.addEventListener("keydown", event => {
    const shift = {ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,.02],ArrowDown:[0,-.02]}[event.key];
    if (!shift) return;
    event.preventDefault();
    start = [Math.max(cfg.xmin,Math.min(cfg.xmax,start[0]+shift[0])),
             Math.max(cfg.ymin,Math.min(cfg.ymax,start[1]+shift[1]))];
    run();
  });
  get("reset").addEventListener("click", () => { start=[0,0]; run(); });
  preset.addEventListener("change", select);
  field.addEventListener("change", renderField);
  slider.addEventListener("input", () => { stop(); draw(); });
  play.addEventListener("click", () => {
    if (frame !== null) { stop(); return; }
    if (Number(slider.value) >= trace.length-1) slider.value = 0;
    play.textContent = "Pause";
    const first = Number(slider.value);
    let onset;
    function animate(time) {
      onset ??= time;
      const duration = Math.min(5000,Math.max(600,trace.length*23));
      slider.value = Math.min(trace.length-1,first + Math.floor((time-onset)*(trace.length-1)/duration));
      draw();
      if (Number(slider.value) === trace.length-1) stop();
      else frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
  });
  select();
})();
