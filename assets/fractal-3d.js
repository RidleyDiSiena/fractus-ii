(() => {
  "use strict";

  const lab = document.querySelector("[data-view]");
  const controls = Object.fromEntries(
    [...lab.querySelectorAll("[data-control]")].map(node => [node.dataset.control, node])
  );
  const canvases = [...lab.querySelectorAll("[data-canvas]")];
  const mode = lab.dataset.view;
  const readout = lab.querySelector("[data-cut]");
  const data = {
    mandelbox: window.fractus3DMandelbox, orbit: window.fractus3DOrbit,
    cutaways: window.fractus3DCutaways, corridor: window.fractus3DCorridor,
    signed: window.fractus3DSigned, basin: window.fractus3DBasinVolume
  }[mode];
  const fixed = (number, digits = 3) => Number(number).toFixed(digits).replace(/^-/u, "−");
  const percent = fraction => fraction > 0 && fraction < .00005 ? "<0.01%" : (100 * fraction).toFixed(2) + "%";
  const axisLabels = mode === "mandelbox" ? ["X", "Y", "Z"] : ["Re(q)", "i", "j"];
  const palette = {
    Neon: ["#7788a4", "#fd71bf", "#64e1cd", "#ffce65"],
    Prism: ["#7788a4", "#69b4ff", "#d69bff", "#a9e96f"]
  };
  const foldNames = ["No moving fold", "Box reflection", "Inner sphere", "Annular sphere"];
  const ages = [[11, 21, 37], [30, 55, 123], [35, 112, 203], [51, 198, 181], [246, 182, 70]];
  const cream = "#fff1c7";
  const decoded = new Map();
  const decodedSteps = new Map();
  const volumeCache = new WeakMap();
  let yaw, pitch, frame, playback, faceOnly = false;

  function bytes(encoded) {
    if (!decoded.has(encoded)) {
      decoded.set(encoded, Uint8Array.from(atob(encoded), character => character.charCodeAt(0)));
    }
    return decoded.get(encoded);
  }

  function stepCounts(encoded) {
    if (!decodedSteps.has(encoded)) {
      const raw = bytes(encoded);
      const view = new DataView(raw.buffer);
      decodedSteps.set(encoded, Uint16Array.from({length: raw.length / 2},
        (_, index) => view.getUint16(2 * index, true)));
    }
    return decodedSteps.get(encoded);
  }

  function rgb(hex) {
    return [1, 3, 5].map(index => parseInt(hex.slice(index, index + 2), 16));
  }

  function tint(color, strength) {
    return "rgb(" + color.map(channel => Math.round(channel * strength)).join(",") + ")";
  }

  function age(value) {
    if (value === 255) return cream;
    const progress = Math.min(3.9999, 4 * value / 254);
    const index = Math.floor(progress);
    return "rgb(" + ages[index].map((channel, i) =>
      Math.round(channel + (ages[index + 1][i] - channel) * (progress - index))
    ).join(",") + ")";
  }

  const escapeColors = Array.from({length: 256}, (_, index) => age(index));

  function project(canvas, range) {
    const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch), sinP = Math.sin(pitch);
    const scale = Math.min(canvas.width * .79, canvas.height * 1.07) / range;
    function at(point) {
      const [x, y, z] = point;
      const cross = sinY * x + cosY * z;
      return [canvas.width * .5 + scale * (cosY * x - sinY * z),
              canvas.height * .5 - scale * (cosP * y + sinP * cross),
              -sinP * y + cosP * cross];
    }
    return {at, scale};
  }

  function paintBase(canvas) {
    const ctx = canvas.getContext("2d");
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, "#132137");
    gradient.addColorStop(1, "#091424");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    return ctx;
  }

  function polyline(ctx, at, points, color, width = 1.3) {
    ctx.beginPath();
    points.forEach((point, index) => {
      const [x, y] = at(point);
      if (index) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function circle(ctx, at, point, color, radius, border = "#17243b") {
    const [x, y] = at(point);
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = border;
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  function label(ctx, at, point, text, color = "#bbcee9") {
    const [x, y] = at(point);
    ctx.font = "600 15px system-ui";
    ctx.fillStyle = color;
    ctx.fillText(text, x + 6, y - 4);
  }

  function plane(axis, fixedValue, extents) {
    const free = [0, 1, 2].filter(index => index !== axis);
    return [[0,0], [1,0], [1,1], [0,1], [0,0]].map(corner => {
      const point = [];
      point[axis] = fixedValue;
      free.forEach((index, i) => { point[index] = extents[index][corner[i]]; });
      return point;
    });
  }

  function cage(ctx, at, extents, cutAxis, cutPosition, labels) {
    const low = extents.map(extent => extent[0]);
    const high = extents.map(extent => extent[1]);
    const back = plane(2, low[2], extents);
    const front = plane(2, high[2], extents);
    for (let corner = 0; corner < 4; corner += 1) {
      polyline(ctx, at, [back[corner], front[corner]], "#334661");
    }
    polyline(ctx, at, back, "#50637f");
    polyline(ctx, at, front, "#334661");
    polyline(ctx, at, plane(cutAxis, cutPosition, extents), "#7b91ad", 1.5);
    labels.forEach((text, index) => {
      const end = [...low];
      end[index] = high[index] + (high[index] - low[index]) * .045;
      label(ctx, at, end, text);
    });
  }

  function volumePoints(values, axes, cutAxis, cutIndex, kind) {
    const key = cutAxis + "/" + cutIndex;
    const previous = volumeCache.get(values);
    if (previous?.key === key) return previous.points;
    const [x, y, z] = axes;
    const lengths = axes.map(axis => axis.length);
    const [width, height, depth] = lengths;
    const layer = width * height;
    const inside = index => {
      if (kind === "mandelbox") return values[index] === 0;
      if (kind === "basin") return values[index] >= 2;
      return values[index] === 255;
    };
    const offsets = [1, width, layer];
    const points = [];
    for (let k = 0; k < depth; k += 1) {
      for (let j = 0; j < height; j += 1) {
        for (let i = 0; i < width; i += 1) {
          const coordinates = [i, j, k];
          if (coordinates[cutAxis] > cutIndex) continue;
          const index = k * layer + j * width + i;
          const onCut = coordinates[cutAxis] === cutIndex;
          const showCut = kind === "basin" || (kind === "julia" ? values[index] >= 40 : inside(index));
          if (onCut && showCut) {
            points.push({world: [x[i], y[j], z[k]], index, onCut: true});
          } else if (!onCut && inside(index) && coordinates.some((value, axis) =>
            value === 0 || value === lengths[axis] - 1 ||
            !inside(index - offsets[axis]) || !inside(index + offsets[axis])
          )) {
            points.push({world: [x[i], y[j], z[k]], index, onCut: false});
          }
        }
      }
    }
    volumeCache.set(values, {key, points});
    return points;
  }

  function drawVolume(canvas, values, axes, axis, cut, {kind = "julia", colorAt} = {}) {
    const ctx = paintBase(canvas);
    const mandel = kind === "mandelbox";
    const {at, scale} = project(canvas, mandel ? 6.15 : 4.15);
    const extents = axes.map(values => [Math.min(...values), Math.max(...values)]);
    cage(ctx, at, extents, axis, axes[axis][cut], axisLabels);
    const points = volumePoints(values, axes, axis, cut, kind)
      .filter(point => !faceOnly || point.onCut)
      .map(point => ({...point, screen: at(point.world)}))
      .sort((left, right) => left.screen[2] - right.screen[2]);
    const radius = Math.max(1.4, scale * Math.abs(axes[0][1] - axes[0][0]) * .54);
    for (const {screen: [x, y], index, onCut} of points) {
      ctx.fillStyle = colorAt ? colorAt(index) : escapeColors[values[index]];
      ctx.globalAlpha = onCut ? 1 : kind === "basin" ? .28 : mandel ? .58 : .48;
      ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
    }
    ctx.globalAlpha = 1;
    return {ctx, at, points, radius};
  }

  const lastPick = {points: [], radius: 0};

  function drawMandelbox() {
    const trap = data.traps[Number(controls.trap.value)];
    const axis = Number(controls.axis.value);
    const cut = Number(controls.cut.value);
    // The Z and X axes ascend, as does Y for this grid.
    const values = bytes(data.escape);
    const event = bytes(trap.event), distance = bytes(trap.distance);
    const swatches = palette[controls.palette.value];
    const colors = swatches.map(hex =>
      Array.from({length: 255}, (_, depth) => tint(rgb(hex), .95 - .63 * depth / 254))
    );
    const colorAt = index => colors[event[index]][distance[index]];
    const {ctx, at, points, radius} = drawVolume(canvases[0], values,
      [data.axis, data.axis, data.axis], axis, cut, {kind: "mandelbox", colorAt});
    circle(ctx, at, trap.point, "#122039", 5.4, "#fff");
    lastPick.points = points;
    lastPick.radius = radius;
    readout.textContent = axisLabels[axis] + " = " + fixed(data.axis[cut]) +
      " · Retaining " + axisLabels[axis] + " ≤ " + fixed(data.axis[cut]);
    lab.querySelector("[data-legend]").innerHTML = swatches.map((color, index) =>
      '<span><i style="--swatch:' + color + '"></i>' + foldNames[index] + "</span>"
    ).join("");
  }

  function pickedSample(x, y) {
    return lastPick.points.findLast(({screen}) =>
      Math.abs(screen[0] - x) <= lastPick.radius && Math.abs(screen[1] - y) <= lastPick.radius
    );
  }

  function mandelPick(x, y) {
    const point = pickedSample(x, y);
    const probe = lab.querySelector("[data-probe]");
    if (!point) {
      probe.textContent = "Pick a colored sample on the cut or surface.";
      return;
    }
    const trap = data.traps[Number(controls.trap.value)];
    const fold = bytes(trap.event)[point.index];
    const distance = bytes(trap.distance)[point.index];
    const details = fold ? " · Step " + bytes(trap.step)[point.index] +
      " · Distance " + (distance === 254 ? "≈ 2 or greater" : "≈ " + fixed(distance / 127)) : "";
    probe.textContent = "c = (" + point.world.map(number => fixed(number, 2)).join(", ") +
      ") · " + foldNames[fold] + details;
  }

  function quaternionAxes() {
    const {x, y, z} = data.axes;
    return [x, y, z];
  }

  function drawOrbit() {
    const record = data.maps[controls.map.value];
    const trace = record.traces[Number(controls.seed.value)];
    const step = Number(controls.iteration.value);
    const cut = Number(controls.cut.value);
    const {ctx, at} = drawVolume(canvases[0], bytes(record.volume), quaternionAxes(), 2, cut);
    polyline(ctx, at, trace.path.slice(0, 65), "#69c7ea9b", 1.6);
    polyline(ctx, at, trace.path.slice(Math.max(0, step - 62), step + 1), "#90e4ff", 1.6);
    polyline(ctx, at, [...record.cycle, record.cycle[0]], "#f1b86ba1", 1.45);
    record.cycle.forEach(point => circle(ctx, at, point, "#f9c477", record.cycle.length === 1 ? 7.5 : 4.6));
    circle(ctx, at, trace.seed, "#16627c", 5, "#b4f2ff");
    circle(ctx, at, trace.path[step], "#9cecff", 5.5);
    const z = data.axes.z[cut];
    readout.textContent = "j = " + fixed(z) + " · c = " + fixed(record.c[0], 10) +
      " + " + fixed(record.c[1], 5) + "i";
    lab.querySelector("[data-orbit-status]").textContent =
      "Step " + step.toLocaleString() + " of " + (trace.path.length - 1).toLocaleString() +
      " · Distance to nearest bead " + trace.distance[step].toExponential(3);
    lab.querySelector("[data-orbit-check]").textContent =
      "Verified period " + record.cycle.length + " · Return multiplier " +
      record.multiplier.toFixed(6) + " · Maximum closure error " + record.error.toExponential(2) +
      " · Off-plane trace within 10⁻⁶ at the step-" + trace.close.toLocaleString() +
      " probe · Archived planar capture " + percent(record.planar) + ".";
  }

  function updateOrbitSeed() {
    const trace = data.maps[controls.map.value].traces[Number(controls.seed.value)];
    controls.iteration.max = trace.path.length - 1;
    controls.iteration.value = 0;
  }

  function updateOrbitMap() {
    const record = data.maps[controls.map.value];
    controls.seed.replaceChildren(...record.traces.map((trace, index) =>
      new Option("(" + trace.seed.map(number => fixed(number, 2)).join(", ") + ")", index)
    ));
    updateOrbitSeed();
  }

  function stopOrbit() {
    window.clearInterval(playback);
    playback = null;
    lab.querySelector("[data-play]").textContent = "Play orbit";
  }

  function playOrbit() {
    if (playback) {
      stopOrbit();
      return;
    }
    const trace = data.maps[controls.map.value].traces[Number(controls.seed.value)];
    const end = trace.path.length - 1;
    if (Number(controls.iteration.value) === end) controls.iteration.value = 0;
    const increment = Math.max(1, Math.ceil(end / 120));
    lab.querySelector("[data-play]").textContent = "Pause orbit";
    playback = window.setInterval(() => {
      const next = Math.min(end, Number(controls.iteration.value) + increment);
      controls.iteration.value = next;
      schedule();
      if (next >= end) stopOrbit();
    }, 42);
  }

  function drawCutaways() {
    const panels = data.panels[controls.particle.value];
    const cut = Number(controls.cut.value);
    readout.textContent = "j = " + fixed(data.axes.z[cut]) +
      " · Re(c) = " + fixed(panels[0].c[0], 10) + " in both panels";
    const metrics = lab.querySelectorAll("[data-metric]");
    panels.forEach((panel, index) => {
      const counts = bytes(panel.field);
      const planeSize = data.axes.x.length * data.axes.y.length;
      const capCount = counts.subarray(cut * planeSize, (cut + 1) * planeSize)
        .reduce((sum, value) => sum + Number(value === 255), 0);
      drawVolume(canvases[index], counts, quaternionAxes(), 2, cut);
      metrics[index].textContent = "Survival at cap · " + percent(capCount / planeSize) +
        " on this cut · " + percent(panel.volume) + " of volume samples";
    });
  }

  const channelStrength = Array.from({length: 4098}, (_, step) =>
    Math.round(65 + 174 * Math.log1p(Math.min(step, 4096)) / Math.log1p(4096)));
  let signedComparison;

  function overlayPanel(fields, aligned, threshold, width, height, depth) {
    const size = width * height;
    const counts = Array.from({length: depth}, () => ({all: 0, any: 0}));
    const volume = {all: 0, any: 0};
    const mask = new Uint8Array(depth * size);
    const colors = new Uint32Array(mask.length);
    for (let layer = 0; layer < depth; layer += 1) {
      const offset = layer * size;
      for (let row = 0; row < height; row += 1) {
        const standard = offset + row * width;
        const reflected = aligned ? offset + (height - row - 1) * width : standard;
        for (let col = 0; col < width; col += 1) {
          const index = standard + col;
          const blue = fields[0][reflected + col];
          const green = fields[1][index];
          const red = fields[2][reflected + col];
          if (Math.max(red, green, blue) < threshold) continue;
          mask[index] = 255;
          counts[layer].any += 1;
          if (Math.min(red, green, blue) >= threshold) counts[layer].all += 1;
          const channel = step => step >= threshold ? channelStrength[step] : 18;
          colors[index] = (channel(red) << 16) | (channel(green) << 8) | channel(blue);
        }
      }
      volume.all += counts[layer].all;
      volume.any += counts[layer].any;
    }
    return {mask, colors, counts, volume};
  }

  const overlap = ({all, any}) => any ? percent(all / any) + " (" +
    all.toLocaleString() + " / " + any.toLocaleString() + ")" : "no starts meet cutoff";

  function drawSigned() {
    const generation = controls.generation.value;
    const threshold = Number(controls.threshold.value);
    const cut = Number(controls.cut.value);
    const axes = quaternionAxes();
    const group = data.groups[generation];
    if (signedComparison?.generation !== generation || signedComparison.threshold !== threshold) {
      const fields = group.map(particle => stepCounts(particle.steps));
      const panels = [false, true].map(aligned => overlayPanel(fields, aligned, threshold, ...axes.map(a => a.length)));
      signedComparison = {generation, threshold, panels};
    }
    const panels = signedComparison.panels;
    readout.textContent = "j = " + fixed(data.axes.z[cut]) + " · " +
      (threshold === 4097 ? "Survival through the 4,096-step cap" : "At least " + threshold + " recorded steps");
    const metrics = lab.querySelectorAll("[data-metric]");
    panels.forEach((panel, index) => {
      const colorAt = sample => "#" + panel.colors[sample].toString(16).padStart(6, "0");
      drawVolume(canvases[index], panel.mask, axes, 2, cut, {kind: "signed", colorAt});
      metrics[index].textContent = "Three-way overlap · Cut " + overlap(panel.counts[cut]) +
        " · Full grid " + overlap(panel.volume);
    });
    lab.querySelectorAll("[data-particle]").forEach((label, index) => {
      const name = group[index].name;
      label.textContent = name[0].toUpperCase() + name.slice(1);
    });
    const [signed, aligned] = panels.map(panel => panel.volume);
    const delta = 100 * (aligned.all / aligned.any - signed.all / signed.any);
    lab.querySelector("[data-difference]").textContent = Number.isFinite(delta)
      ? "Full-grid change after alignment · " + (delta > 0 ? "+" : "") + fixed(delta, 2) + " percentage points."
      : "Full-grid change is undefined when a panel has no starts at the selected cutoff.";
  }

  const phaseColors = Array.from({length: 31}, (_, phase) =>
    "hsl(" + (169 + 360 * phase / 31) + "deg 78% 65%)");
  const timeColor = progress => "hsl(" + (215 - progress * 174) + "deg 84% " + (44 + progress * 22) + "%)";
  const settlingColors = Array.from({length: 1025}, (_, probe) => timeColor(probe / 1024));

  function drawBasin() {
    const record = data.maps[controls.map.value];
    const phase = controls.color.value === "phase";
    const cut = Number(controls.cut.value);
    const values = bytes(record.status);
    const steps = stepCounts(record.steps);
    const colorAt = index => {
      const status = values[index];
      if (status === 0) return "#738198";
      if (status === 1) return "#92553c";
      return phase ? phaseColors[status - 2] : settlingColors[steps[index] / 16];
    };
    const {points, radius} = drawVolume(canvases[0], values, quaternionAxes(), 2, cut, {kind: "basin", colorAt});
    lastPick.points = points;
    lastPick.radius = radius;
    const planeSize = data.axes.x.length * data.axes.y.length;
    const onCut = [0, 0, 0];
    for (const status of values.subarray(cut * planeSize, (cut + 1) * planeSize)) onCut[Math.min(status, 2)] += 1;
    const outcomes = fractions => ["captured", "escaped", "unresolved"]
      .map((label, index) => percent(fractions[index]) + " " + label).join(" · ");
    readout.textContent = "j = " + fixed(data.axes.z[cut]) + " · c = " + fixed(record.c[0], 10) +
      " + " + fixed(record.c[1], 8) + "i · Period " + record.period;
    lab.querySelector("[data-metric]").textContent = "This cut · " +
      outcomes(onCut.reverse().map(count => count / planeSize));
    lab.querySelector("[data-basin-summary]").textContent = "Off-plane starts · " + outcomes(record.offPlane) +
      " · Median settling step among captures " + record.median.toLocaleString() +
      ". " + record.checks + " independently replayed samples.";
    const key = lab.querySelector("[data-basin-key]");
    const ramp = document.createElement("i");
    ramp.className = "fractal-ramp";
    ramp.style.background = phase
      ? record.period === 1 ? phaseColors[0] : "linear-gradient(to right," + phaseColors.join(",") + ")"
      : "linear-gradient(to right," + [0, .25, .5, .75, 1].map(timeColor).join(",") + ")";
    key.replaceChildren(ramp, phase
      ? record.period === 1 ? "Phase 0 · Fixed point" : "Phase 0–30"
      : "Settling step 0–" + data.cap.toLocaleString());
  }

  function basinPick(x, y) {
    const sample = pickedSample(x, y);
    const label = lab.querySelector("[data-probe]");
    if (!sample) {
      label.textContent = "Click a displayed sample in the cut or on the surface.";
      return;
    }
    const record = data.maps[controls.map.value];
    const state = bytes(record.status)[sample.index];
    const step = stepCounts(record.steps)[sample.index].toLocaleString();
    const outcome = state === 0 ? "Unresolved at step " + step : state === 1
      ? "Escaped at step " + step : "Captured at step " + step + " · Phase " + (state - 2);
    label.textContent = "Start (" + sample.world.map(value => fixed(value)).join(", ") + ") · " + outcome;
  }

  function drawCorridor() {
    const canvas = canvases[0], ctx = paintBase(canvas);
    const path = data.paths[controls.branch.value];
    const activeIndex = Number(controls.cut.value);
    const fields = path.map(key => data.fields[key]);
    const {at, scale} = project(canvas, 4.75);
    const {x, y} = data;
    const extent = [[x[0], x.at(-1)], [y.at(-1), y[0]], [-1.68, 1.68]];
    const start = fields[0].c[0], end = fields.at(-1).c[0];
    const levels = fields.map(field => -1.68 + 3.36 * (field.c[0] - start) / (end - start));
    const width = x.length;
    const radius = Math.abs(x[1] - x[0]) * scale * .66;
    const samples = [];
    fields.forEach((slice, index) => {
      const selected = index === activeIndex;
      const field = bytes(slice.field);
      const level = levels[index];
      const border = slice.branch === "tau" ? "#66d4ee" : "#bfa3ff";
      if (faceOnly && !selected) return;
      ctx.globalAlpha = selected ? .85 : .43;
      polyline(ctx, at, plane(2, level, extent), border, selected ? 2.1 : 1.1);
      ctx.globalAlpha = 1;
      for (let j = 0; j < y.length; j += selected ? 1 : 2) {
        for (let i = 0; i < width; i += selected ? 1 : 2) {
          const value = field[j * width + i];
          if (selected ? value >= 35 : value >= 125) {
            samples.push({screen: at([x[i], y[j], level]), value, selected});
          }
        }
      }
    });
    samples.sort((first, second) => first.screen[2] - second.screen[2]);
    for (const {screen: [x, y], value, selected} of samples) {
      ctx.globalAlpha = selected ? .95 : .16;
      ctx.fillStyle = escapeColors[value];
      ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
    }
    ctx.globalAlpha = 1;
    const frameColor = fields[activeIndex].branch === "tau" ? "#66d4ee" : "#bfa3ff";
    polyline(ctx, at, plane(2, levels[activeIndex], extent), frameColor, 1.8);
    label(ctx, at, [-1.81, y.at(-1), levels[activeIndex]], "i");
    label(ctx, at, [x.at(-1), y.at(-1), levels[activeIndex]], "Re(q)");
    if (!faceOnly) {
      const origin = [x.at(-1), y.at(-1), levels[0]];
      const endpoint = [x.at(-1), y.at(-1), levels.at(-1)];
      polyline(ctx, at, [origin, endpoint], "#b2c5e0");
      label(ctx, at, endpoint, "Path position");
    }
    const selected = fields[activeIndex];
    readout.textContent = "Cut " + (activeIndex + 1) + " of " + fields.length +
      " · c = " + fixed(selected.c[0], 10) + " + " + fixed(selected.c[1], 8) +
      "i · Return multiplier " + selected.multiplier.toFixed(6);
    const detail = lab.querySelector("[data-stack-detail]");
    detail.textContent = "Bottom → " + selected.branch + " · Archived sample " + selected.index + " of 400.";
    if (selected.image) {
      const link = document.createElement("a");
      link.href = "assets/julia-images/corridor-" + selected.image + ".webp";
      link.textContent = "Open this sample’s full-resolution planar render";
      detail.append(" ", link, ".");
    }
  }

  const draw = {
    mandelbox: drawMandelbox, orbit: drawOrbit, cutaways: drawCutaways, corridor: drawCorridor,
    signed: drawSigned, basin: drawBasin
  }[mode];

  function schedule() {
    if (!frame) frame = requestAnimationFrame(() => { frame = null; draw(); });
  }

  function resetCamera() {
    faceOnly = false;
    yaw = mode === "corridor" ? -.54 : -.38;
    pitch = mode === "corridor" ? .48 : .31;
    schedule();
  }

  function updateBranch() {
    controls.cut.max = data.paths[controls.branch.value].length - 1;
    controls.cut.value = Math.min(Number(controls.cut.value), Number(controls.cut.max));
  }

  function rotate(dx, dy) {
    faceOnly = false;
    yaw = (yaw + dx) % (2 * Math.PI);
    pitch = Math.max(-1.56, Math.min(1.56, pitch + dy));
    schedule();
  }

  for (const canvas of canvases) {
    let drag;
    canvas.addEventListener("pointerdown", event => {
      drag = {x: event.clientX, y: event.clientY, travel: 0};
      canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener("pointermove", event => {
      if (!drag) return;
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      drag = {x: event.clientX, y: event.clientY, travel: drag.travel + Math.abs(dx) + Math.abs(dy)};
      if (drag.travel >= 4) rotate(dx * .011, dy * .011);
    });
    canvas.addEventListener("pointerup", event => {
      if ((mode === "mandelbox" || mode === "basin") && drag?.travel < 4) {
        const box = canvas.getBoundingClientRect();
        const pick = mode === "basin" ? basinPick : mandelPick;
        pick((event.clientX - box.left) * canvas.width / box.width,
             (event.clientY - box.top) * canvas.height / box.height);
      }
      drag = null;
    });
    canvas.addEventListener("pointercancel", () => { drag = null; });
    canvas.addEventListener("keydown", event => {
      const directions = {ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, -.12], ArrowDown: [0, .12]};
      if (!directions[event.key]) return;
      event.preventDefault();
      rotate(...directions[event.key]);
    });
  }

  lab.querySelector("[data-reset]").addEventListener("click", resetCamera);
  lab.querySelector("[data-face]")?.addEventListener("click", () => {
    faceOnly = true;
    yaw = 0;
    pitch = 0;
    schedule();
  });
  if (mode === "orbit") {
    updateOrbitMap();
    lab.querySelector("[data-play]").addEventListener("click", playOrbit);
  }
  if (mode === "corridor") updateBranch();
  for (const [name, control] of Object.entries(controls)) {
    control.addEventListener("input", () => {
      if (mode === "orbit") {
        if (name === "map") { stopOrbit(); updateOrbitMap(); }
        if (name === "seed") { stopOrbit(); updateOrbitSeed(); }
      }
      if (name === "branch") updateBranch();
      if (mode === "mandelbox") {
        lab.querySelector("[data-probe]").textContent =
          "Click a displayed sample to read its starting parameter and nearest fold.";
      }
      if (mode === "basin" && name !== "color") {
        lab.querySelector("[data-probe]").textContent =
          "Click a sample in the cut or on the surface to read its coordinates and outcome.";
      }
      schedule();
    });
  }
  resetCamera();
})();
