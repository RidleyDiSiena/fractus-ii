"use strict";

(() => {
  const widthPlots = document.querySelectorAll("[data-width-plot]");
  const polePlots = document.querySelectorAll("[data-pole-plot]");
  if (!widthPlots.length && !polePlots.length) return;

  const threshold = 80.3625;
  const fermi = 1.1663787e-5;
  const byId = id => document.getElementById(id);

  function partialWidth(mass, coupling) {
    if (mass <= threshold) return 0;
    const x = (threshold / mass) ** 2;
    return fermi * coupling ** 2 * mass ** 3 * (1 - x) ** 2 * (1 + 2 * x) / (8 * Math.PI * Math.SQRT2);
  }

  function line(ctx, points, color, width = 1, dash = []) {
    ctx.beginPath();
    points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash(dash);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function label(ctx, text, x, y, {color = "#cfdef0", align = "left", size = 25} = {}) {
    ctx.textAlign = align;
    ctx.fillStyle = color;
    ctx.font = `500 ${size}px system-ui`;
    ctx.fillText(text, x, y);
  }

  function dot(ctx, x, y, color) {
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function drawWidth(canvas, mass, coupling) {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const x = energy => 120 + 16.2 * (energy - 75);
    const y = width => 306 - 500 * width;
    for (const height of [0, .1, .2, .3, .4, .5]) {
      line(ctx, [[x(75), y(height)], [x(125), y(height)]], "#2d4057");
      label(ctx, height.toFixed(1), 108, y(height) + 8, {align: "right"});
    }
    for (const energy of [75, 85, 95, 105, 115, 125]) {
      label(ctx, energy, x(energy), 339, {align: "center"});
    }
    const curve = u => Array.from({length: 201}, (_, i) => {
      const energy = 75 + i / 4;
      return [x(energy), y(partialWidth(energy, u))];
    });
    line(ctx, [[x(threshold), 55], [x(threshold), 306]], "#f5c66d", 2, [7, 6]);
    line(ctx, curve(1), "#9baeca", 4, [8, 5]);
    line(ctx, curve(coupling), "#6ce5d6", 4);
    const gamma = partialWidth(mass, coupling);
    dot(ctx, x(mass), y(gamma), "#6ce5d6");
    label(ctx, "Γ Wν (GeV)", x(75), 34);
    label(ctx, "W opening", x(threshold) + 9, 78, {color: "#f5c66d"});
    label(ctx, "Illustrative parent mass (GeV)", 525, 374, {align: "center"});
    label(ctx, `${mass.toFixed(1)} GeV · Γ = ${gamma < .001 ? gamma.toExponential(2) : gamma.toFixed(3)} GeV`, 925, 34, {align: "right", color: "#6ce5d6"});
  }

  function drawPoles(canvas, mass) {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const gold = "#f5c66d";
    const lavender = "#d9a7ff";
    for (const [index, title] of ["Pre-existing charged mode", "Continuum-only example"].entries()) {
      const x = energy => 54 + 498 * index + (energy - 75) * 8.4;
      const left = x(75);
      const right = x(125);
      label(ctx, title, left, 48, {size: 31});
      label(ctx, "Real energy (GeV)", right, 274, {align: "right", size: 23});
      line(ctx, [[left, 152], [right, 152]], "#6c829c", 1.5);
      line(ctx, [[x(threshold), 152], [right, 152]], gold, 4);
      dot(ctx, x(threshold), 152, gold);
      label(ctx, "Wν branch point", x(threshold), 125, {color: gold, size: 22});
      for (const energy of [75, 95, 125]) {
        label(ctx, energy, x(energy), 180, {align: "center", size: 20});
      }
      if (index === 0) {
        line(ctx, [[x(mass), 156], [x(mass), 213]], lavender, 1.5, [5, 5]);
        dot(ctx, x(mass), 218, lavender);
        label(ctx, "Pole on the continued sheet", left, 309, {color: lavender, size: 24});
      } else {
        label(ctx, "No nearby pole in this example", left, 309, {size: 24});
      }
    }
  }

  const form = byId("charged-controls");
  function draw() {
    const mass = form ? Number(byId("charged-mass").value) : 105;
    const coupling = form ? Number(byId("charged-coupling").value) : 1;
    widthPlots.forEach(canvas => drawWidth(canvas, mass, coupling));
    polePlots.forEach(canvas => drawPoles(canvas, mass));
    if (!form) return;

    const gamma = partialWidth(mass, coupling);
    byId("charged-mass-value").textContent = mass.toFixed(1);
    byId("charged-coupling-value").textContent = coupling.toFixed(2);
    byId("charged-width").textContent = gamma.toPrecision(4) + " GeV";
    byId("charged-position").textContent = `${mass.toFixed(1)} − ${(gamma / 2).toPrecision(4)}i`;
    byId("charged-vertex").textContent = "|U|² = " + (coupling ** 2).toFixed(4);
  }

  if (form) {
    form.addEventListener("input", draw);
    form.addEventListener("reset", () => requestAnimationFrame(draw));
  }
  draw();
})();
