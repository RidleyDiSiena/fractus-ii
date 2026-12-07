const svgNS = "http://www.w3.org/2000/svg";
const $ = (id) => document.getElementById(id);
const width = 1080;
const tempTicks = [100, 150, 200, 250, 300, 350, 400, 450, 500];
const scale = (min, max, start = 267, end = 1038) =>
  (value) => start + (value - min) * (end - start) / (max - min);
const tempX = scale(100, 510);
const number = (n) => Number(n.toFixed(2)).toString();

function svgNode(tag, attrs, parent, text) {
  const el = document.createElementNS(svgNS, tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  if (text !== undefined) el.textContent = text;
  parent.append(el);
  return el;
}

function label(parent, x, y, text, attrs = {}) {
  return svgNode("text", {x, y, ...attrs}, parent, text);
}

function line(parent, x1, y1, x2, y2, className) {
  return svgNode("line", {x1, y1, x2, y2, class: className}, parent);
}

function rect(parent, x, y, w, h, attrs = {}) {
  return svgNode("rect", {x, y, width: w, height: h, ...attrs}, parent);
}

function chart(id, title, w, height) {
  const el = $(id);
  const svg = svgNode("svg", {viewBox: `0 0 ${w} ${height}`, role: "group", "aria-label": title}, el);
  const output = document.createElement("p");
  output.className = "readout";
  output.setAttribute("aria-live", "polite");
  output.textContent = "Hover, tap or focus a mark for its estimate and tags.";
  el.parentElement.after(output);
  return {svg, output};
}

function describe(row) {
  return `${row.label} · ${row.value} · ${methods[row.method]} · ${masses[row.mass]} · ${confidence[row.certainty]}`;
}

function tagged(graph, row) {
  const description = describe(row);
  const group = svgNode("g", {class: `point ${row.mass}`, tabindex: 0, role: "img", "aria-label": description}, graph.svg);
  svgNode("title", {}, group, description);
  const show = () => { graph.output.textContent = description; };
  group.addEventListener("pointerenter", show);
  group.addEventListener("focus", show);
  group.addEventListener("click", show);
  return group;
}

function mark(group, x, y, shape = "circle") {
  if (shape === "circle") {
    svgNode("circle", {cx: x, cy: y, r: 5, class: "mark"}, group);
    return;
  }
  if (shape === "square") {
    rect(group, x - 5, y - 5, 10, 10, {class: "mark"});
    return;
  }
  const path = {
    diamond: `M${x} ${y - 7}l6 7 -6 7 -6 -7z`,
    triangle: `M${x} ${y - 7}l6 11h-12z`,
    cross: `M${x - 6} ${y}h12m-6 -6v12`
  };
  svgNode("path", {d: path[shape], class: "mark"}, group);
}

function measure(graph, row, position, y) {
  const group = tagged(graph, row);
  if (row.span) {
    const [a,b] = row.span.map(position);
    rect(group, a - 5, y - 9, b - a + 10, 18, {rx: 4, class: "tag-focus"});
    line(group, a, y, b, y, "measure range");
    mark(group, a, y, row.shape);
    mark(group, b, y, row.shape);
    return;
  }
  const x = position(row.t);
  if (row.error) {
    const [a,b] = row.error.map(position);
    line(group, a, y, b, y, "measure");
    for (const end of [a,b]) line(group, end, y-4, end, y+4, "measure");
  }
  if (row.bound) {
    const sign = row.bound === "left" ? -1 : 1;
    const tip = x + sign * 22;
    const shoulder = tip - sign * 5;
    svgNode("path", {d: `M${x} ${y}H${tip}M${shoulder} ${y - 4}L${tip} ${y}L${shoulder} ${y + 4}`, class: "measure"}, group);
  }
  mark(group, x, y, row.shape);
}

function axis(svg, ticks, position, top, bottom, title) {
  for (const tick of ticks) {
    const x = position(tick);
    line(svg, x, top, x, bottom, "grid");
    label(svg, x, bottom + 20, tick, {class: "small", "text-anchor": "middle"});
  }
  line(svg, position(ticks[0]), bottom, position(ticks.at(-1)), bottom, "axis");
  label(svg, position(ticks[0]), bottom + 43, title, {class: "small"});
}

function drawColumbia() {
  const g = chart("columbia-plot", "Schematic Columbia plot", 680, 391);
  const s = g.svg;
  const defs = svgNode("defs", {}, s);
  const hatch = svgNode("pattern", {id: "uncertain", width: 8, height: 8, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)"}, defs);
  rect(hatch, 0, 0, 8, 8, {fill: "#343044"});
  line(hatch, 0, 0, 0, 8, "axis");
  rect(s, 75, 48, 529, 278, {class: "region"});
  svgNode("path", {d: "M430 48H604V169C554 150 518 132 492 101C461 77 446 65 430 48Z", fill: "#414366"}, s);
  svgNode("path", {d: "M75 269Q113 277 149 326H75Z", fill: "url(#uncertain)"}, s);
  svgNode("path", {d: "M430 48C446 65 461 77 492 101S554 150 604 169", class: "threshold glue", fill: "none"}, s);
  line(s, 75, 48, 75, 326, "axis");
  line(s, 75, 326, 604, 326, "axis");
  label(s, 23, 220, "Strange quark mass", {transform: "rotate(-90 23 220)", class: "small"});
  label(s, 75, 350, "0", {class: "small", "text-anchor": "middle"});
  label(s, 604, 350, "∞", {class: "small", "text-anchor": "middle"});
  label(s, 57, 54, "∞", {class: "small", "text-anchor": "middle"});
  label(s, 335, 371, "Equal up and down quark masses", {class: "small", "text-anchor": "middle"});
  label(s, 282, 156, "Smooth crossover", {"text-anchor": "middle"});
  label(s, 585, 77, "First order", {"text-anchor": "end"});
  label(s, 608, 30, "Pure glue ≈290 MeV", {"text-anchor": "end"});
  label(s, 474, 120, "Z(2) boundary", {"text-anchor": "end", class: "small"});
  label(s, 215, 240, "Physical · 156.5 MeV", {"text-anchor": "middle"});
  label(s, 88, 190, "Massless u, d");
  label(s, 88, 209, "132 MeV", {class: "small"});
  label(s, 159, 308, "Three-flavor chiral limit · unsettled", {class: "small"});
  for (const row of columbia) mark(tagged(g, row), ...row.xy);
}

function drawThresholds() {
  const g = chart("thresholds-plot", "QCD temperature scales from 100 to 510 MeV", width, 440);
  const s = g.svg;
  axis(s, tempTicks, tempX, 18, 387, "Temperature (MeV)");
  const fastChiral = thresholds[3].t;
  const fastVortex = thresholds[4].t;
  rect(s, tempX(fastChiral), 154, tempX(fastVortex) - tempX(fastChiral), 83, {fill: "#66482e", opacity: .49, rx: 6});
  label(s, (tempX(fastChiral) + tempX(fastVortex))/2, 171, "“Undressed but confined”", {class: "small", "text-anchor": "middle"});
  const lanes = [40, 92, 130, 191, 221, 260, 296, 332, 368];
  thresholds.forEach((row, i) => {
    const y = lanes[i];
    line(s, tempX(100), y, tempX(510), y, "row");
    label(s, 20, y+5, row.label);
    if (i === 8) rect(s, tempX(row.span[0]), y-10, tempX(row.span[1])-tempX(row.span[0]), 20, {fill: "#6c7772", opacity: .34, rx: 4});
    label(s, 249, y+5, row.value.replace(" MeV", ""), {class: "small", "text-anchor": "end"});
    measure(g, row, tempX, y);
  });
}

function drawLadder() {
  const g = chart("ladder-plot", "Quarkonium ladder on the shared MeV axis", width, 420);
  const s = g.svg;
  axis(s, tempTicks, tempX, 37, 365, "Temperature (MeV)");
  for (const i of [1, 2, 3, 4, 0, 5]) {
    const row = thresholds[i];
    const x = tempX(row.t);
    const guide = svgNode("g", {class: row.mass}, s);
    line(guide, x, 37, x, 365, "threshold");
    const above = [2, 0].includes(i);
    label(guide, x, above ? 15 : 32, number(row.t), {class: "small", "text-anchor": "middle"});
  }
  const plotted = ladder.filter((row) => row.t !== undefined || row.span);
  plotted.forEach((row, i) => {
    const y = 61 + i * 31;
    line(s, tempX(100), y, tempX(510), y, "row");
    label(s, 20, y + 5, row.label);
    label(s, 249, y + 5, row.value, {class: "small", "text-anchor": "end"});
    measure(g, row, tempX, y);
  });
}

function drawRatios() {
  const g = chart("ratios-plot", "Selected quarkonium estimates divided by each paper’s T c", width, 238);
  const s = g.svg;
  const ratioX = scale(.8, 2.45);
  const rows = ladder.filter((row) => row.ratio);
  axis(s, [.8, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.45], ratioX, 16, 185, "Temperature ÷ study T꜀");
  rows.forEach((row, i) => {
    const y = 29 + i * 32;
    line(s, ratioX(.8), y, ratioX(2.45), y, "row");
    label(s, 20, y + 5, row.label);
    label(s, 249, y + 5, row.value, {class: "small", "text-anchor": "end"});
    const [lo, hi] = row.ratio;
    measure(g, {...row, t: lo, span: hi === undefined ? undefined : [lo, hi]}, ratioX, y);
  });
}

function drawGlueballs() {
  const g = chart("glueballs-plot", "Glueball mass predictions and BESIII candidate", width, 330);
  const s = g.svg;
  const massX = scale(1200, 3000);
  axis(s, [1200, 1500, 1800, 2100, 2400, 2700, 3000], massX, 15, 275, "Mass (MeV/c²)");
  glueballs.forEach((row, i) => {
    const y = 30 + i * 36;
    label(s, 20, y + 5, row.label);
    measure(g, row, massX, y);
  });
}

function html(tag, parent, value, className) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (value !== undefined) el.textContent = value;
  parent.append(el);
  return el;
}

function bar(card, text, ratio, variant) {
  html("span", card, text, "bar-label");
  const track = html("div", card, undefined, "bar-track");
  track.setAttribute("aria-hidden", "true");
  const fill = html("div", track, undefined, `bar-fill ${variant}`);
  fill.style.setProperty("--width", `${100 * ratio}%`);
}

function drawBars(id, rows, addBars) {
  for (const row of rows) {
    const card = html("div", $(id), undefined, `bar-card ${row.mass}`);
    html("h3", card, row.label);
    addBars(card, row);
    html("span", card, `${methods[row.method]} · ${masses[row.mass]} · ${confidence[row.certainty]}`, "bar-tags");
  }
}

function evidence(id, rows, extraRefs = []) {
  const panel = $(id).querySelector(".evidence");
  const refs = [...new Set([...rows.flatMap((row) => row.refs), ...extraRefs])];
  const tableDetails = html("details", panel);
  html("summary", tableDetails, "Data table and evidence tags");
  const scroller = html("div", tableDetails, undefined, "table-scroll");
  scroller.tabIndex = 0;
  scroller.setAttribute("role", "region");
  scroller.setAttribute("aria-label", "Data table");
  const table = html("table", scroller);
  const header = html("tr", html("thead", table));
  for (const column of ["Result", "Value", "Measurement or interpretation", "Method", "Quark masses", "Confidence", "Sources"]) {
    html("th", header, column).scope = "col";
  }
  const body = html("tbody", table);
  for (const row of rows) {
    const tr = html("tr", body);
    html("th", tr, row.label).scope = "row";
    for (const item of [row.value, row.note, methods[row.method], masses[row.mass], confidence[row.certainty]]) html("td", tr, item);
    const links = html("td", tr);
    row.refs.forEach((ref, i) => {
      if (i) links.append(" ");
      const a = html("a", links, `[${refs.indexOf(ref) + 1}]`);
      a.href = sources[ref][1];
      a.title = sources[ref][0];
    });
  }
  const sourceDetails = html("details", panel);
  html("summary", sourceDetails, "Full citations");
  const list = html("ol", sourceDetails, undefined, "sources");
  for (const ref of refs) {
    const [citation, url] = sources[ref];
    html("a", html("li", list), citation).href = url;
  }
}

drawColumbia();
drawThresholds();
drawLadder();
drawRatios();
drawGlueballs();
drawBars("geometry-plot", geometry, (card, row) => {
  if (row.before === undefined) {
    html("p", card, "Present at 0.91 T꜀ · absent at 1.22 T꜀", "bar-label");
    return;
  }
  const maximum = row.unit === "fm⁻²" ? 2 : 3;
  bar(card, `0.91 T꜀ · ${row.before} ${row.unit}`, row.before / maximum, "before");
  bar(card, `1.22 T꜀ · ${row.after} ${row.unit}`, row.after / maximum, "after");
});
drawBars("proton-plot", proton, (card, row) => bar(card, row.value, row.t / 100, "fraction"));
evidence("columbia", columbia);
evidence("thresholds", thresholds);
evidence("ladder", ladder);
evidence("geometry", geometry);
evidence("glueballs", glueballs);
evidence("proton", proton, ["pdg"]);
