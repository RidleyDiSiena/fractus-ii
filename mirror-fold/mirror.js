"use strict";

const data = mirrorFoldData;
const byId = new Map(data.particles.map(particle => [particle.id, particle]));
const $ = id => document.getElementById(id);
const svgNS = "http://www.w3.org/2000/svg";
const frame = { left: 116, right: 914, center: 515, top: 42, bottom: 554, reference: 298, perDecade: 18, laneScale: 367 };
const massCenter = Math.log10(data.pivot_gev);
let hingeChoice = data.hinges[0];
const topNodes = [];
const lightPositions = new Map();
const nodes = [];
let selected = "N1";
let selectedMirror = false;
let fold = 0;
let animation;

function add(parent, tag, attributes = {}, content) {
  const node = parent.namespaceURI === svgNS ? document.createElementNS(svgNS, tag) : document.createElement(tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  if (content !== undefined) node.textContent = content;
  parent.append(node);
  return node;
}

function yForMass(mass) {
  return frame.reference + frame.perDecade * (massCenter - Math.log10(mass));
}

function reflectedMass(mass) {
  return hingeChoice.mass_gev ** 2 / mass;
}

function currentMass(particle) {
  return particle.side === "top" && particle.pair
    ? reflectedMass(byId.get(particle.pair).mass_gev)
    : particle.mass_gev;
}

function line(parent, x1, y1, x2, y2, attributes) {
  return add(parent, "line", { x1, y1, x2, y2, ...attributes });
}

function label(parent, x, y, content, attributes) {
  return add(parent, "text", { x, y, ...attributes }, content);
}

function massText(mass) {
  if (!mass) return "0 (SM)";
  if (mass < 1e-9) return (mass * 1e9).toPrecision(3) + " eV";
  if (mass < 1) return (mass * 1000).toPrecision(4) + " MeV";
  if (mass >= 1e5) {
    const [base, power] = mass.toExponential(2).split("e+");
    const exponent = [...power].map(digit => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(digit)]).join("");
    return base + " × 10" + exponent + " GeV";
  }
  return Number(mass.toPrecision(5)).toLocaleString("en-US") + " GeV";
}

function sourceLink(parent, id) {
  const [name, url] = data.references[id];
  return add(parent, "a", { href: url, target: "_blank", rel: "noopener" }, name);
}

function openSources(group) {
  $("sources").open = true;
  $("source-" + group).scrollIntoView({ block: "nearest" });
}

function inspect(id, mirror = false) {
  selected = id;
  selectedMirror = mirror;
  for (const { element, particle, isMirror } of nodes) {
    const active = particle.id === id && isMirror === mirror;
    element.classList.toggle("selected", active);
    element.setAttribute("aria-pressed", active);
  }
  const panel = $("inspector");
  panel.replaceChildren();
  if (id === "open") {
    add(panel, "p", { class: "meta" }, "UNKNOWN");
    add(panel, "h3", {}, data.gaps.open[1]);
    add(panel, "p", {}, data.gaps.open[2]);
    return;
  }
  const particle = byId.get(id);
  const [status, gapTitle, reason] = data.gaps[particle.gap];
  if (mirror) {
    add(panel, "p", { class: "meta" }, "EXTRAPOLATION · " + massText(reflectedMass(particle.mass_gev)));
    add(panel, "h3", {}, "Mirror position of " + particle.name.toLowerCase());
    add(panel, "p", {}, reason + " The reflected mass is a coordinate in the drawing.");
    return;
  }
  const certainty = particle.status === "proposed" ? "MODEL" : "ESTABLISHED";
  const benchmark = particle.side === "top" || particle.kind === "neutrino" && particle.side === "bottom";
  add(panel, "p", { class: "meta" }, certainty + " · " + massText(currentMass(particle)) + (benchmark ? " benchmark" : ""));
  add(panel, "h3", {}, particle.name + " · " + particle.label + (particle.conjugate ? " / " + particle.conjugate : ""));
  if (particle.note) add(panel, "p", {}, particle.note);
  const readout = add(panel, "p", { class: "gap-text" });
  add(readout, "strong", {}, gapTitle + " · " + status + ". ");
  readout.append(reason);
  if (particle.pair) readout.append(" Image " + byId.get(particle.pair).label + ".");
  if (particle.proposer.length) add(panel, "p", { class: "gap-text" }, particle.proposer.join(" · "));
  const link = add(panel, "a", { class: "more", href: "#source-" + particle.group }, data.groups[particle.group][0] + " sources");
  link.addEventListener("click", event => {
    event.preventDefault();
    openSources(particle.group);
  });
}

function interactive(parent, particle, text, isMirror = false) {
  const element = add(parent, "g", { class: "node", role: "button", tabindex: 0,
    "aria-label": text, "data-particle": particle.id, "data-mirror": isMirror });
  add(element, "title", {}, text);
  const activate = () => inspect(particle.id, isMirror);
  element.addEventListener("click", activate);
  element.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activate();
    }
  });
  nodes.push({ element, particle, isMirror });
  return element;
}

function makeNode(parent, particle, x, y, options = {}) {
  const { ghost = false, mirror = false, text = particle.label, accessibleLabel = text, dx = 9, dy = -7 } = options;
  const name = mirror ? "Extrapolated mirror position of " + particle.name : particle.name;
  const node = interactive(parent, particle, name + (accessibleLabel ? ", " + accessibleLabel : ""), mirror);
  node.setAttribute("transform", `translate(${x} ${y})`);
  add(node, "circle", { class: "hit", r: 11 });
  if (mirror) {
    add(node, "rect", { class: "mirror", x: -5, y: -5, width: 10, height: 10 });
  } else {
    add(node, "circle", { class: "dot", r: ghost ? 5.2 : 4.5, fill: particle.color,
      "fill-opacity": ghost ? ".14" : ".91", stroke: particle.color,
      "stroke-dasharray": ghost ? "2 1.4" : "none" });
  }
  if (text) {
    const ink = particle.color;
    if (Math.abs(dy) > 15) line(node, 0, 0, dx * .75, dy + (dy > 0 ? -8 : 2),
      { stroke: ink, "stroke-opacity": ".5" });
    label(node, dx, dy, text, { class: "node-label", fill: ink });
  }
  return node;
}

function populateChart() {
  const { left, right, center, top, bottom, reference, laneScale } = frame;
  const hinge = yForMass(hingeChoice.mass_gev);
  const reach = hinge - top;
  const lakeWindow = $("lake-window");
  lakeWindow.setAttribute("y", hinge);
  lakeWindow.setAttribute("height", bottom - hinge);
  const base = $("backdrop");
  add(base, "rect", { x: left, y: top, width: right - left, height: reach,
    fill: "#111b2a", stroke: "#2a3449" });
  add(base, "rect", { x: left, y: hinge, width: right - left, height: bottom - hinge,
    fill: "url(#lake)", stroke: "#304950" });
  add(base, "rect", { x: left, y: 563, width: right - left, height: 32, fill: "#111b29", stroke: "#303b4e" });

  // Low-amplitude near the hinge, with longer, broken contours toward the lake floor.
  const water = $("water");
  for (let row = 0; row < 24; row++) {
    const distance = 7 + row * 11.2;
    let path = "";
    for (let x = left; x <= right; x += 6) {
      const ripple = distance / 52 * (Math.sin(x / 33 + row * .57) + .48 * Math.sin(x / 13 - row * .35));
      path += (x === left || (row > 7 && (x + row * 12) % 42 === 2) ? "M" : "L") +
        x + " " + (hinge + distance + ripple).toFixed(1);
    }
    add(water, "path", { d: path, fill: "none", stroke: row % 3 ? "#75aeb9" : "#89a7dd",
      "stroke-opacity": row % 3 ? ".17" : ".26", "stroke-width": row % 3 ? ".7" : "1.1" });
  }

  const scale = $("scale");
  label(scale, left, 24, "MASS  /  GeV  /  LOG SCALE", { class: "axis" });
  line(scale, left, top, left, bottom, { stroke: "#687895", "stroke-opacity": ".7" });
  for (const power of [16, 13, 10, 7, 4, 1, -2, -5, -8, -11]) {
    const y = yForMass(10 ** power);
    const exponent = [...String(power)].map(digit => digit === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(digit)]).join("");
    line(scale, left - 6, y, left, y, { stroke: "#7585a0" });
    label(scale, left - 12, y + 4, power === 0 ? "1" : "10" + exponent,
      { class: "axis", "text-anchor": "end" });
    if (y > hinge) line(scale, left, y, right, y, { stroke: "#83a0ad", "stroke-opacity": ".23" });
  }
  line(scale, center, hinge, center, 552, { stroke: "#86afbc", "stroke-opacity": ".36", "stroke-dasharray": "4 5" });
  label(scale, left + 16, 583, "MASSLESS / OFF AXIS", { class: "axis" });

  const seam = $("seam");
  add(seam, "rect", { id: "ew-band", x: left, y: reference - 14, width: right - left, height: 33, rx: 3,
    fill: "url(#hinge)", stroke: "#dfb86f", "stroke-opacity": ".5", "pointer-events": "none" });
  line(seam, left, hinge, right, hinge, { id: "active-hinge", stroke: "#fff0b3", "stroke-width": "1.6",
    "pointer-events": "none" });
  label(seam, left + 13, hinge - 13, "HINGE · " + massText(hingeChoice.mass_gev),
    { class: "zone", fill: "#ffdb9d", "pointer-events": "none" });
  label(seam, right - 13, reference + 13, "ELECTROWEAK BAND · v ≈ 246 GeV",
    { class: "axis", fill: "#ffdb9d", "text-anchor": "end", "pointer-events": "none" });

  const skyLines = $("sky-lines");
  for (const power of [16, 13, 10, 7, 4]) {
    const distance = hinge - yForMass(10 ** power);
    topNodes.push({ element: line(skyLines, 0, 0, 0, 0, { stroke: "#9898c8", "stroke-opacity": ".28" }),
      edge: true, x: left, distance });
  }
  topNodes.push({ element: line(skyLines, 0, 0, 0, 0, { stroke: "#c5b6ed", "stroke-opacity": ".44",
    "stroke-dasharray": "4 5" }), vertical: true, x: center, distance: reach });

  for (const particle of data.particles) {
    const { id, lane, side, gap, conjugate } = particle;
    const mass = currentMass(particle);
    const baseY = mass ? yForMass(mass) : 580;
    const entries = [{ x: center + lane * laneScale, text: particle.label, anti: false }];
    if (conjugate) entries.push({ x: center - lane * laneScale, text: conjugate, anti: true });
    for (const { x, text, anti } of entries) {
      const dx = x > right - 70 ? -25 : 8;
      if (side === "top") {
        const dy = ["N2", "D0", "BA"].includes(id) ? 20 : -10;
        const element = makeNode($("heavy"), particle, x, baseY, { ghost: true, text, dx, dy });
        topNodes.push({ element, x, distance: hinge - baseY, neutrino: !!particle.pair, dy });
      } else if (side === "hinge") {
        const dy = id === "Z" || id === "Wm" ? 16 : -8;
        const hingeX = x + (id === "H" ? -7 : id === "Z" ? 7 : 0);
        const element = makeNode(seam, particle, hingeX, baseY, { text, dx, dy });
        if (id === "H") element.querySelector(".node-label").setAttribute("x", "-18");
      } else {
        const dist = baseY - reference;
        let inkX = x + (dist / (reference - top)) ** 1.25 * (anti ? -1 : 1) * (id === "nu2" ? -15 : 12);
        if (!particle.mass_gev) inkX = center + (id === "g" ? 49 : -47);
        const inkY = baseY + (particle.pair ? (id === "nu2" ? -6 : 5) : 0);
        const tone = particle.pair ? "#a5def3" : particle.color;
        const ink = { ...particle, color: tone };
        makeNode($("light"), ink, inkX, inkY, { text, dx, dy: particle.pair ? 23 : -7 });
        if (particle.pair) lightPositions.set(id, { x, y: baseY, inkX, inkY });
      }
      if (gap === "chiral" && baseY > hinge) {
        const mirrorY = yForMass(reflectedMass(mass));
        const element = makeNode($("heavy"), particle, x, mirrorY, { mirror: true, text: "", accessibleLabel: text });
        topNodes.push({ element, x, distance: hinge - mirrorY, mirror: true });
      }
    }
  }

  const captions = $("captions");
  label(captions, right, 24, "SYMMETRIC SANCTUM", { "text-anchor": "end", class: "zone", fill: "#d2c6fa" });
  label(captions, right - 13, 430, "SHATTERED REALM", { "text-anchor": "end", class: "zone", fill: "#a5d4d8" });
  label(captions, left + 14, 485, "NEUTRINO MASS EIGENSTATES", { class: "zone", fill: "#a5d4d8" });
  const open = interactive(captions, { id: "open" }, "Unknown. Other states are open.");
  add(open, "circle", { class: "hit", cx: left + 21, cy: 149, r: 12 });
  add(open, "circle", { class: "unknown", cx: left + 21, cy: 149, r: 5 });
  label(open, left + 34, 153, "Unknown · other states?", { class: "node-label", fill: "#c7aee8" });
  add(captions, "g", { id: "edge-caption", "pointer-events": "none" });
  label($("edge-caption"), center, hinge - 18, "EDGE-ON", { "text-anchor": "middle", class: "zone", fill: "#ffdb9d" });

  for (const [id, { x, y, inkX, inkY }] of lightPositions) {
    const target = add($("landing"), "g", { "data-target": id, "pointer-events": "none" });
    line(target, x, y, inkX, inkY, { stroke: "#fae0ac", "stroke-opacity": ".8", "stroke-dasharray": "2 2" });
    line(target, x - 4, y, x + 4, y, { stroke: "#fae0ac" });
    line(target, x, y - 4, x, y + 4, { stroke: "#fae0ac" });
    add(target, "path", { d: `M ${inkX - 9} ${inkY - 3} h 5 m -8 6 h 7 m 8 2 h 5`,
      stroke: "#83cede", "stroke-opacity": ".75", fill: "none" });
  }
}

function project(x, distance, angle, hinge) {
  // A rotation about the horizontal axis followed by mild perspective.
  const ratio = 1 / (1 + distance * Math.sin(angle) / 700);
  return [frame.center + (x - frame.center) * ratio, hinge - distance * Math.cos(angle) * ratio];
}

function render(value) {
  fold = value;
  const angle = Math.PI * value;
  const { left, right, top } = frame;
  const hinge = yForMass(hingeChoice.mass_gev);
  const reach = hinge - top;
  const [lx, ly] = project(left, reach, angle, hinge);
  const [rx, ry] = project(right, reach, angle, hinge);
  $("sheet").setAttribute("d", `M ${left} ${hinge} H ${right} L ${rx} ${ry} L ${lx} ${ly} Z`);
  $("sheet").setAttribute("fill", "url(#sky)");
  $("sheet").setAttribute("fill-opacity", value <= .5 ? 1 : .20 + .64 * (1 - value));
  $("sheet").setAttribute("stroke", "#b6a7e5");
  $("sheet").setAttribute("stroke-opacity", value <= .5 ? ".66" : ".5");
  $("sheet").setAttribute("stroke-width", "1.2");

  const visibility = Math.min(1, Math.abs(Math.cos(angle)) * 2.5);
  for (const { element, x, distance, edge, vertical, mirror, neutrino, dy } of topNodes) {
    const [px, py] = project(x, distance, angle, hinge);
    if (edge || vertical) {
      element.setAttribute("x1", px);
      element.setAttribute("y1", py);
      const [endX, endY] = edge ? project(right, distance, angle, hinge) : [x, hinge];
      element.setAttribute("x2", endX);
      element.setAttribute("y2", endY);
    } else {
      element.setAttribute("transform", `translate(${px} ${py})`);
      const hide = visibility < .25 || mirror && value > .91;
      element.setAttribute("tabindex", hide ? "-1" : "0");
      element.style.visibility = hide ? "hidden" : "visible";
      element.style.opacity = mirror ? Math.min(visibility, (1 - value) * 4) : visibility;
      if (neutrino) {
        const marker = element.querySelector(".node-label");
        marker.setAttribute("y", value > .5 ? "-11" : dy);
        const leader = element.querySelector("line");
        if (leader) leader.style.display = value > .5 ? "none" : "";
      }
    }
  }

  $("landing").style.opacity = Math.min(1, Math.max(0, (value - .75) * 5));
  $("edge-caption").style.opacity = Math.max(0, 1 - Math.abs(value - .5) * 24);
  $("angle").value = Math.round(value * 180) + "° / " + value.toFixed(2);
  $("fold").setAttribute("aria-valuetext", Math.round(value * 180) + " degrees");
  const phase = value === 0 ? "Flat sheet" : value === 1 ? "Folded reflection" : value === .5 ? "Edge-on" : "Sheet in motion";
  if ($("phase").textContent !== phase || !$("phase-text").textContent) {
    $("phase").textContent = phase;
    $("phase-text").textContent = {
      "Flat sheet": "Violet outlines show proposed states. Gold dashes trace extrapolated mirror positions of charged matter. Select any mark for details.",
      "Edge-on": "The symmetric sanctum passes through 90°. Its face collapses to the active hinge while the particle masses below stay fixed.",
      "Folded reflection": "N₁, the heaviest partner, lands at the cross for ν₁, the lightest neutrino. N₃, the lightest partner, lands at the cross for ν₃, the heaviest neutrino.",
      "Sheet in motion": "The upper sheet rotates about the selected Dirac mass. The electroweak band keeps its position on the mass axis."
    }[phase];
  }
  for (const button of document.querySelectorAll("[data-fold]")) {
    button.setAttribute("aria-pressed", Number(button.dataset.fold) === value);
  }
}

function moveTo(target) {
  cancelAnimationFrame(animation);
  const start = fold;
  const origin = performance.now();
  const duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 440;
  function step(now) {
    const progress = duration ? Math.min(1, (now - origin) / duration) : 1;
    const eased = progress * progress * (3 - 2 * progress);
    const value = progress === 1 ? target : start + (target - start) * eased;
    $("fold").value = value;
    render(value);
    if (progress < 1) animation = requestAnimationFrame(step);
  }
  animation = requestAnimationFrame(step);
}

function populateLedger() {
  $("ledger").replaceChildren();
  const table = add($("ledger"), "table");
  const heading = add(add(table, "thead"), "tr");
  for (const title of ["Particle", "Sheet", "Status and mass", "Mirror relation", "Theory and attribution"]) {
    add(heading, "th", { scope: "col" }, title);
  }
  const body = add(table, "tbody");
  for (const particle of data.particles) {
    const row = add(body, "tr");
    const [status, title, reason] = data.gaps[particle.gap];
    add(row, "th", { scope: "row" }, particle.name + " (" + particle.label + (particle.conjugate ? " / " + particle.conjugate : "") + ")");
    const regions = { top: "Symmetric sanctum", hinge: "Electroweak band", bottom: "Shattered realm" };
    add(row, "td", {}, regions[particle.side]);
    add(row, "td", {}, massText(currentMass(particle)) + " · " + particle.status + ". " + particle.mass_basis + ".");
    add(row, "td", {}, title + " · " + status + ". " + reason +
      (particle.pair ? " Image " + byId.get(particle.pair).label + "." : ""));
    add(row, "td", {}, [data.groups[particle.group][0], ...particle.proposer].join(" · "));
  }
}

function populateSources() {
  for (const [id, [heading, sources]] of Object.entries(data.groups)) {
    const section = add($("citations"), "section", { id: "source-" + id });
    add(section, "h3", {}, heading);
    const list = add(section, "ul");
    for (const source of sources) sourceLink(add(list, "li"), source);
  }
  document.querySelector('a[href="#sources"]').addEventListener("click", () => { $("sources").open = true; });
}

function showHinge(choice, value) {
  hingeChoice = choice;
  const hinge = yForMass(choice.mass_gev);
  for (const id of ["backdrop", "water", "scale", "light", "sky-lines", "heavy", "seam", "landing", "captions"]) {
    $(id).replaceChildren();
  }
  topNodes.length = 0;
  nodes.length = 0;
  lightPositions.clear();
  populateChart();
  populateLedger();
  const massFactor = (choice.mass_gev / data.pivot_gev) ** 2;
  const comparison = massFactor > 1 ? " Each heavy neutrino is " + massFactor.toFixed(2) + " times as massive as in the top-like case." : "";
  $("hinge-note").textContent = choice.assumption + comparison + " The electroweak band and unrelated model masses stay fixed.";
  const heavy = data.particles.filter(particle => particle.side === "top" && particle.pair);
  $("spectrum").textContent = heavy.map(particle => particle.label + " " + massText(currentMass(particle))).join(" · ");
  const mirrorVisible = selectedMirror && yForMass(byId.get(selected).mass_gev) > hinge;
  inspect(selected, mirrorVisible);
  render(value);
}

populateSources();
const param = new URLSearchParams(location.search).get("fold");
const initial = ["0", "0.5", "1"].includes(param) ? Number(param) : 0;
$("fold").value = initial;
const hingeControls = document.querySelectorAll('input[name="hinge"]');
for (const control of hingeControls) {
  control.checked = control.value === hingeChoice.id;
  control.addEventListener("change", () => {
    if (!control.checked) return;
    cancelAnimationFrame(animation);
    showHinge(data.hinges.find(choice => choice.id === control.value), fold);
  });
}
showHinge(hingeChoice, initial);
$("fold").addEventListener("input", event => {
  cancelAnimationFrame(animation);
  render(Number(event.currentTarget.value));
});
for (const button of document.querySelectorAll("[data-fold]")) {
  button.addEventListener("click", () => moveTo(Number(button.dataset.fold)));
}
