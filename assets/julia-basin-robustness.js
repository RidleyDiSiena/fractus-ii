(() => {
  "use strict";
  const section = document.querySelector("#basin-robustness");
  const {rows, shifted} = window.fractus3DBasinRobustness;
  const control = (name) => section.querySelector(`[data-robustness="${name}"]`);
  const grid = control("grid");
  const slice = control("slice");
  const distance = control("distance");
  const counts = control("counts");
  const diagnosis = control("diagnosis");
  const series = [
    ["charm", "Charm", "#67d1eb"], ["tau", "Tau", "#f393c0"],
    ["bottom", "Bottom", "#f4b961"], ["top", "Top fixed point", "#c5bbfa"],
  ];
  const captureRate = (row) => 100 * row.captured / row.starts;
  const captureLimit = 10 * Math.ceil(Math.max(...rows.map(captureRate)) / 10);

  function draw(canvas, values, selected, capture) {
    const ctx = canvas.getContext("2d");
    const left = 66, right = canvas.width - 24;
    const top = 46, bottom = canvas.height - 52;
    const x = (value) => left + (right - left) * value / .92;
    const y = (value) => capture
      ? bottom - (bottom - top) * value / captureLimit
      : bottom - (bottom - top) * Math.log2(Math.max(16, value) / 16) / 10;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.textAlign = "left";
    ctx.fillStyle = "#eef6ff";
    ctx.font = "600 20px system-ui";
    ctx.fillText(capture ? "Capture rate" : "Median settling step · log scale", 17, 30);
    ctx.font = "15px system-ui";
    ctx.textAlign = "right";
    const ticks = capture ? Array.from({length: captureLimit / 10 + 1}, (_, index) => 10 * index)
      : [16, 128, 1024, 8192, 16384];
    for (const tick of ticks) {
      const ordinate = y(tick);
      ctx.fillStyle = "#c4d0e1";
      ctx.fillText(capture ? `${tick}%` : tick.toLocaleString(), left - 9, ordinate + 5);
      ctx.strokeStyle = "#354761";
      ctx.beginPath();
      ctx.moveTo(left, ordinate);
      ctx.lineTo(right, ordinate);
      ctx.stroke();
    }
    ctx.textAlign = "center";
    for (const tick of [0, .23, .46, .69, .92]) {
      ctx.fillText(String(tick), x(tick), bottom + 21);
    }
    ctx.fillText("Distance |j| from the complex plane", (left + right) / 2, bottom + 43);
    ctx.strokeStyle = "#91a3bd";
    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    ctx.moveTo(x(selected), top);
    ctx.lineTo(x(selected), bottom);
    ctx.stroke();
    for (const [particle, , color] of series) {
      const points = values.filter((row) => row.particle === particle);
      ctx.strokeStyle = ctx.fillStyle = color;
      ctx.setLineDash(particle === "top" ? [6, 4] : []);
      ctx.lineWidth = 2;
      ctx.beginPath();
      let previous = false;
      for (const row of points) {
        const value = capture ? captureRate(row) : row.median;
        // A map without a verified attracting cycle has no capture curve.
        if (value === null || (slice.value === "shifted" && shifted[particle]?.criticalEscape)) {
          previous = false;
          continue;
        }
        const px = x(row.distance), py = y(value);
        if (previous) ctx.lineTo(px, py);
        else ctx.moveTo(px, py);
        previous = true;
      }
      ctx.stroke();
      const row = points.find((item) => item.distance === selected);
      const value = capture ? captureRate(row) : row.median;
      if (value !== null && !(slice.value === "shifted" && shifted[particle]?.criticalEscape)) {
        ctx.beginPath();
        ctx.arc(x(selected), y(value), 3.5, 0, 2 * Math.PI);
        ctx.fill();
      }
    }
    ctx.lineWidth = 1;
    ctx.setLineDash([]);
  }

  function update() {
    const selected = Number(distance.value);
    const values = rows.filter((row) => row.grid === grid.value &&
      (row.slice === slice.value || row.slice === "control"));
    counts.replaceChildren();
    for (const [particle, name] of series) {
      const row = values.find((item) => item.particle === particle && item.distance === selected);
      const tr = counts.insertRow();
      const title = document.createElement("th");
      title.scope = "row";
      title.textContent = name;
      tr.append(title);
      for (const value of [
        row.starts, row.captured, row.escaped, row.unresolved,
        slice.value === "shifted" && shifted[particle]?.criticalEscape ? "—" : `${captureRate(row).toFixed(2)}%`,
        row.median ?? "—",
      ]) tr.insertCell().textContent = value.toLocaleString();
    }
    diagnosis.textContent = slice.value === "matched"
      ? "All three period-31 cycles attract on the matched slice. Top’s full-rule fixed point is the same control on both slices."
      : `Bottom’s period-31 cycle still attracts, with a return multiplier of ${shifted.bottom.multiplier.toFixed(5)}. The critical orbits for charm and tau escape at steps ${shifted.charm.criticalEscape} and ${shifted.tau.criticalEscape}, respectively. Their tracked cycles cannot attract, so their capture rates and settling medians are omitted.`;
    draw(section.querySelector('[data-basin-chart="capture"]'), values, selected, true);
    draw(section.querySelector('[data-basin-chart="median"]'), values, selected, false);
  }

  function updateGrid() {
    const previous = Number(distance.value || .23);
    const positions = rows.filter((row) => row.grid === grid.value && row.slice === "control")
      .map((row) => row.distance);
    distance.replaceChildren(...positions.map((value) => new Option(value ? value.toFixed(5) : "0 · Complex plane", value)));
    const nearest = positions.reduce((best, value) => Math.abs(value - previous) < Math.abs(best - previous) ? value : best);
    distance.value = nearest;
    update();
  }

  grid.addEventListener("change", updateGrid);
  slice.addEventListener("change", update);
  distance.addEventListener("change", update);
  updateGrid();
})();
