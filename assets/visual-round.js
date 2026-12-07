"use strict";

(() => {
  const tau = 2 * Math.PI;
  const strandColors = ["#62e7f4", "#ec91f9", "#96eea8"];
  const coneCanvases = document.querySelectorAll("[data-cone]");
  const byId = id => document.getElementById(id);
  const branchMasses = {
    "−++": [[8e9, 1.1e11, 4.5e12], [8.1e11, 1.2e13, 3.9e13]],
    "+++": [[8e9, 1.1e11, 4.7e12], [7.4e11, 9.6e12, 5.4e13]],
    "+−+": [[9.1e8, 5.5e10, 4.6e12], [9.2e8, 5.7e12, 4.7e13]],
    "−−+": [[9e8, 5.5e10, 4.6e12], [9.2e8, 5.8e12, 4.5e13]],
    "++−": [[5.7e4, 5.9e10, 4.7e12], [5.7e4, 4.9e12, 5.4e13]],
    "+−−": [[5.7e4, 3.4e9, 4.6e12], [5.7e4, 3.6e9, 4.7e13]],
    "−+−": [[5.7e4, 6.1e10, 4.5e12], [5.7e4, 6.4e12, 4e13]],
    "−−−": [[5.7e4, 3.4e9, 4.6e12], [5.7e4, 3.6e9, 4.5e13]]
  };

  function line(ctx, points, color, width = 1) {
    ctx.beginPath();
    points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function label(ctx, value, x, y, options = {}) {
    const {size = 23, color = "#c5d5e7", align = "left", weight = 500} = options;
    ctx.fillStyle = color;
    ctx.font = `${weight} ${size}px system-ui`;
    ctx.textAlign = align;
    ctx.fillText(value, x, y);
  }

  function plotCone(canvas, angle, projection, pigment, gradient) {
    const ctx = canvas.getContext("2d");
    const {width, height} = canvas;
    const backdrop = ctx.createRadialGradient(width / 2, height / 2, 25, width / 2, height / 2, width / 2);
    backdrop.addColorStop(0, "#0d1929");
    backdrop.addColorStop(1, "#020409");
    ctx.fillStyle = backdrop;
    ctx.fillRect(0, 0, width, height);

    const yaw = angle * Math.PI / 180;
    const pitch = {oblique: .34, front: 0, axial: Math.PI / 2}[projection];
    function project([x, y, z]) {
      const horizontal = x * Math.cos(yaw) - z * Math.sin(yaw);
      const depth = x * Math.sin(yaw) + z * Math.cos(yaw);
      return [width / 2 + 189 * horizontal, height / 2 - 204 * (y * Math.cos(pitch) - depth * Math.sin(pitch))];
    }

    function ring(y, radius) {
      return Array.from({length: 73}, (_, i) => {
        const theta = tau * i / 72;
        return project([radius * Math.cos(theta), y, radius * Math.sin(theta)]);
      });
    }

    const radius = y => .15 + .76 * Math.abs(y);
    const meshColor = y => gradient === "uniform" ? "rgba(120,192,236,.23)" :
      `hsla(${208 + 65 * y}, 92%, 68%, .25)`;
    for (const side of [-1, 1]) {
      for (let i = 1; i <= 12; i++) {
        const y = side * i / 12;
        line(ctx, ring(y, radius(y)), meshColor(y), i === 12 ? 2 : 1);
      }
      for (let i = 0; i < 30; i++) {
        const a = i * tau / 30;
        const radial = y => [radius(y) * Math.cos(a), y, radius(y) * Math.sin(a)];
        line(ctx, [project(radial(0)), project(radial(side))], meshColor(side), 1);
      }
    }

    ctx.save();
    ctx.shadowBlur = 20;
    ctx.shadowColor = "#ffbc55";
    for (const y of [-.045, -.025, 0, .025, .045]) {
      const hinge = ring(y, .18);
      line(ctx, hinge, "#ffb45455", 6);
      line(ctx, hinge, "#ffe4a0", 1.6);
    }
    ctx.restore();

    const seam = [[-.42, .22, -.31], [.42, .22, -.31], [.42, .22, .31], [-.42, .22, .31]].map(project);
    ctx.beginPath();
    seam.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath();
    ctx.fillStyle = "#bdd6f133";
    ctx.fill();
    line(ctx, [...seam, seam[0]], "#d4e6fc9a", 1.4);

    for (let i = 0; i < 3; i++) {
      const end = (i - 1) * .19;
      const depth = (i - 1) * .12;
      ctx.setLineDash([5, 9]);
      line(ctx, [[end, -.88, depth], [0, 0, 0], [-end, .93, -depth]].map(project), "#98a4c35c", 1.4);
      ctx.setLineDash([]);
    }

    const fold = canvas.dataset.cone === "fold";
    for (let i = 0; i < 3; i++) {
      const through = fold && i === 0;
      const from = [(i - 1) * .22, -.94, (i - 1) * .16];
      const heights = fold ? [.97, .72, .84] : [.60, .78, .94];
      const to = [(i - 1) * .36, heights[i], through ? .13 : (1 - i) * .23];
      const junction = through ? [-.024, 0, -.025] : [(i - 1) * .31, .22, -.17 + i * .14];
      const interpolate = (a, b, t) => a.map((start, axis) => start * (1 - t) + b[axis] * t);
      const bypass = [(i === 2 ? 1 : -1) * (.23 + .06 * i), 0, -.24 + .07 * i];
      const path = through ? [from, junction, to] : [from, bypass, junction, to];
      const paths = path.slice(1).map((point, index) => [path[index], point]);
      const ribbonColor = t => pigment === "strand" ? strandColors[i] : `hsl(${182 + i * 27 + 300 * t} 94% 72%)`;
      ctx.save();
      ctx.shadowBlur = 9;
      for (let part = 0; part < paths.length; part++) {
        const [a, b] = paths[part];
        for (let step = 0; step < 64; step++) {
          const t = step / 64;
          const next = (step + 1) / 64;
          function edge(s, sign) {
            const p = interpolate(a, b, s);
            const twist = tau * (s * .72 + part * .72) + i;
            const w = .035 * Math.sin(Math.PI * s) * sign;
            p[0] += w * Math.cos(twist);
            p[2] += w * Math.sin(twist);
            return project(p);
          }
          const color = ribbonColor((part + t) / paths.length);
          ctx.shadowColor = color;
          ctx.fillStyle = color;
          const quad = [edge(t, -1), edge(t, 1), edge(next, 1), edge(next, -1)];
          if (step % 6 === 0) line(ctx, [edge(t, -1), edge(next, -1)], color, 2);
          ctx.beginPath();
          quad.forEach(([x, y], k) => k ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
          ctx.closePath();
          ctx.fill();
        }
      }
      const [x, y] = project(to);
      ctx.beginPath();
      ctx.arc(x, y, 11, 0, tau);
      ctx.strokeStyle = ribbonColor(1);
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.restore();
      const [lx, ly] = project(from);
      label(ctx, ["ν₁", "ν₂", "ν₃"][i], lx, ly + 27, {align: "center", color: strandColors[i], size: 19});
    }
    label(ctx, "HYPOTHETICAL HEAVY PARTNERS", width / 2, 42, {align: "center", size: 19});
    label(ctx, "LIGHT NEUTRINOS", width / 2, height - 25, {align: "center", size: 19});
  }

  function drawSpectra() {
    const canvas = byId("cone-spectra");
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const scaleIndex = byId("cone-scale").value === "high" ? 1 : 0;
    const x = mass => 130 + (Math.log10(mass) - 4) * 79;
    const superscripts = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"];
    const exponent = n => String(n).split("").map(digit => superscripts[digit]).join("");
    for (let i = 4; i <= 14; i += 2) {
      line(ctx, [[x(10 ** i), 50], [x(10 ** i), 415]], "#31465e");
      label(ctx, "10" + exponent(i), x(10 ** i), 447, {align: "center"});
    }
    ctx.setLineDash([7, 7]);
    line(ctx, [[x(5e8), 48], [x(5e8), 415]], "#f8c978", 2);
    ctx.setLineDash([]);
    label(ctx, "5 × 10⁸ GeV mass floor", x(5e8) + 10, 35, {color: "#f8c978"});

    const rows = Object.entries(branchMasses).map(([branch, values], index) => {
      const masses = values[scaleIndex];
      const y = 77 + index * 44;
      const color = index < 2 ? "#79e8e5" : "#b4c0d1";
      label(ctx, branch, 26, y + 8, {color, size: 26});
      line(ctx, [[x(masses[0]), y], [x(masses[2]), y]], color, 2);
      masses.forEach((mass, i) => {
        const m = x(mass);
        ctx.fillStyle = color;
        ctx.beginPath();
        if (i === 0) ctx.arc(m, y, 6, 0, tau);
        if (i === 1) ctx.rect(m - 6, y - 6, 12, 12);
        if (i === 2) {
          ctx.moveTo(m, y - 8);
          ctx.lineTo(m + 8, y);
          ctx.lineTo(m, y + 8);
          ctx.lineTo(m - 8, y);
        }
        ctx.fill();
      });
      const row = document.createElement("tr");
      for (const value of [branch, ...masses.map(mass => mass.toExponential(1)), masses[0] > 5e8 ? "Pass" : "Below"]) {
        row.insertCell().textContent = value;
      }
      return row;
    });
    byId("cone-values").replaceChildren(...rows);
  }

  function drawMixing() {
    const [a, b, c] = [33.4, 49.0, 8.6].map(angle => angle * Math.PI / 180);
    const [s12, s23, s13] = [a, b, c].map(Math.sin);
    const [c12, c23, c13] = [a, b, c].map(Math.cos);
    const mix = [
      [c12 * c13, s12 * c13, s13],
      [-s12 * c23 - c12 * s23 * s13, c12 * c23 - s12 * s23 * s13, s23 * c13],
      [s12 * s23 - c12 * c23 * s13, -c12 * s23 - s12 * c23 * s13, c23 * c13]
    ];
    const byMass = byId("cone-mixing").value === "mass";
    const mass = ["ν₁", "ν₂", "ν₃"];
    const flavor = ["electron", "muon", "tau"];
    const bars = (byMass ? mass : flavor).map((name, row) => {
      const panel = document.createElement("div");
      panel.className = "mix-row";
      const heading = document.createElement("strong");
      heading.textContent = name;
      const bar = document.createElement("div");
      bar.className = "mix-bar";
      bar.setAttribute("aria-hidden", "true");
      const key = document.createElement("div");
      key.className = "mix-key";
      (byMass ? flavor : mass).forEach((kind, col) => {
        const percent = 100 * (byMass ? mix[col][row] : mix[row][col]) ** 2;
        const block = document.createElement("span");
        block.style.width = percent + "%";
        block.style.backgroundColor = strandColors[col];
        bar.append(block);
        const entry = document.createElement("span");
        const dot = document.createElement("i");
        dot.style.backgroundColor = strandColors[col];
        entry.append(dot, `${kind} ${percent.toFixed(1)}%`);
        key.append(entry);
      });
      panel.append(heading, bar, key);
      return panel;
    });
    byId("mixing-bars").replaceChildren(...bars);
  }

  const coneControls = byId("cone-controls");
  if (coneControls) {
    function drawCones() {
      const angle = Number(byId("cone-angle").value);
      byId("cone-angle-value").textContent = angle + "°";
      coneCanvases.forEach(canvas => plotCone(canvas, angle, byId("cone-projection").value,
        byId("cone-pigment").value, byId("cone-gradient").value));
    }
    coneControls.addEventListener("input", drawCones);
    coneControls.addEventListener("reset", () => requestAnimationFrame(drawCones));
    byId("cone-scale").addEventListener("change", drawSpectra);
    byId("cone-mixing").addEventListener("change", drawMixing);
    drawCones();
    drawSpectra();
    drawMixing();
  } else {
    coneCanvases.forEach(canvas => plotCone(canvas, 18, "oblique", "phase", "spectral"));
  }
})();
