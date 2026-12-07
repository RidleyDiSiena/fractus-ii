/* Render four matched close-ups from compressed smooth escape-time samples. */
(() => {
  const config = window.fractusLobeConfig;
  const { width, height, substeps, cap } = config;
  const size = width * height;
  const mode = document.getElementById("mode");
  const scheme = document.getElementById("scheme");
  const windowPicker = document.getElementById("lobe-window");
  const contrast = document.getElementById("lobe-contrast");
  const status = document.getElementById("lobe-status");
  const canvases = [...document.querySelectorAll("[data-lobe-canvas]")];
  const fields = new Map();
  const screenLevels = new Uint8Array(256 * 256);
  for (let a = 0; a < 256; a++) {
    for (let b = 0; b < 256; b++) {
      screenLevels[(a << 8) | b] = Math.round(a * (255 - b) / 255);
    }
  }
  let request = 0;

  function loadField(key) {
    if (fields.has(key)) return fields.get(key);
    const loading = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = config.windows[key].file;
      script.addEventListener("load", () => { script.remove(); resolve(); }, { once: true });
      script.addEventListener("error", () => {
        script.remove();
        reject(new Error("The local lobe data file could not be loaded."));
      }, { once: true });
      document.head.append(script);
    }).then(async () => {
      const encoded = window.fractusLobeData[key];
      delete window.fractusLobeData[key];
      const binary = atob(encoded);
      const compressed = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) compressed[i] = binary.charCodeAt(i);
      const inflated = new Blob([compressed]).stream().pipeThrough(new DecompressionStream("gzip"));
      const buffer = await new Response(inflated).arrayBuffer();
      if (buffer.byteLength !== 18 * size) throw new Error("Unexpected lobe data size.");
      const raw = new DataView(buffer);
      const counts = new Uint16Array(9 * size);
      for (let i = 0; i < counts.length; i++) counts[i] = raw.getUint16(2 * i, true);
      return counts;
    }).catch(error => {
      fields.delete(key);
      throw error;
    });
    fields.set(key, loading);
    return loading;
  }

  function toneLookup(windowInfo, palette, balanced) {
    const lut = new Uint8Array(cap * substeps + 1);
    const [anchors, levels] = palette.curve;
    const span = Math.log(windowInfo.high / windowInfo.low);
    const linearSpan = windowInfo.high - windowInfo.low;
    let segment = 0;
    for (let i = 0; i < lut.length; i++) {
      const count = i / substeps;
      if (balanced) {
        const logarithmic = Math.min(1, Math.max(0, Math.log(count / windowInfo.low) / span));
        const linear = Math.min(1, Math.max(0, (count - windowInfo.low) / linearSpan));
        lut[i] = Math.round(210 * (.55 * logarithmic + .45 * linear ** .78) ** 1.08);
      } else {
        const point = Math.max(count, anchors[0]);
        while (segment < anchors.length - 2 && point > anchors[segment + 1]) segment++;
        const amount = Math.log(point / anchors[segment]) / Math.log(anchors[segment + 1] / anchors[segment]);
        lut[i] = Math.round(levels[segment] + amount * (levels[segment + 1] - levels[segment]));
      }
    }
    return lut;
  }

  function addPigment(panel, offset, red, green, blue) {
    const { remaining, peaks } = panel;
    remaining[offset] = screenLevels[(remaining[offset] << 8) | red];
    remaining[offset + 1] = screenLevels[(remaining[offset + 1] << 8) | green];
    remaining[offset + 2] = screenLevels[(remaining[offset + 2] << 8) | blue];
    if (red > peaks[offset]) peaks[offset] = red;
    if (green > peaks[offset + 1]) peaks[offset + 1] = green;
    if (blue > peaks[offset + 2]) peaks[offset + 2] = blue;
  }

  function tint(color) {
    return color.map(channel => Uint8Array.from({ length: 256 },
      (_, intensity) => Math.round(intensity * channel / 255)));
  }

  function meanPigment(a, b, c, first, second, third, channel) {
    return Math.floor((first[channel][a] + second[channel][b] + third[channel][c] + 1) / 3);
  }

  function contribution(tone, floor, combination) {
    if (combination === "shared") return floor;
    if (combination === "spread") return tone - floor;
    return tone;
  }

  function render(counts, windowInfo, selectedScheme, combination, balanced) {
    const palette = config.schemes[selectedScheme];
    const lut = toneLookup(windowInfo, palette, balanced);
    const panels = Array.from({ length: 4 }, () => ({
      remaining: new Uint8Array(size * 3).fill(255),
      peaks: new Uint8Array(size * 3),
    }));
    for (let family = 0; family < 3; family++) {
      const offset1 = family * size;
      const offset2 = (3 + family) * size;
      const offset3 = (6 + family) * size;
      const [first, second, third] = palette.colors.map(generation => tint(generation[family]));
      const primary = [0, 0, 0];
      primary[2 - family] = 255;
      const standard = selectedScheme === "original" ? tint(primary) : second;
      for (let index = 0; index < size; index++) {
        const a = lut[counts[offset1 + index]];
        const b = lut[counts[offset2 + index]];
        const c = lut[counts[offset3 + index]];
        const floor = Math.min(a, b, c);
        const position = index * 3;
        const aa = contribution(a, floor, combination);
        const bb = contribution(b, floor, combination);
        const cc = contribution(c, floor, combination);
        addPigment(panels[0], position, first[0][aa], first[1][aa], first[2][aa]);
        addPigment(panels[1], position, second[0][bb], second[1][bb], second[2][bb]);
        addPigment(panels[2], position, third[0][cc], third[1][cc], third[2][cc]);
        if (combination === "hues") {
          addPigment(panels[3], position, meanPigment(a, b, c, first, second, third, 0),
                     meanPigment(a, b, c, first, second, third, 1),
                     meanPigment(a, b, c, first, second, third, 2));
        } else {
          let strength = Math.floor((a + b + c + 1) / 3);
          if (combination === "shared") strength = floor;
          if (combination === "spread") strength = Math.max(a, b, c) - floor;
          addPigment(panels[3], position, standard[0][strength], standard[1][strength],
                     standard[2][strength]);
        }
      }
    }
    panels.forEach(({ remaining, peaks }, panelIndex) => {
      const canvas = canvases[panelIndex];
      const context = canvas.getContext("2d");
      const frame = context.createImageData(width, height);
      const soften = panelIndex === 3 && combination !== "hues" && selectedScheme === "original"
        ? 0 : palette.soften;
      for (let i = 0; i < size; i++) {
        const source = 3 * i;
        const keep = 256 - soften;
        const red = ((255 - remaining[source]) * keep + peaks[source] * soften + 128) >> 8;
        const green = ((255 - remaining[source + 1]) * keep + peaks[source + 1] * soften + 128) >> 8;
        const blue = ((255 - remaining[source + 2]) * keep + peaks[source + 2] * soften + 128) >> 8;
        const neutral = Math.max(0, Math.min(red, green, blue) - 36);
        const highest = Math.max(red, green, blue);
        const reduction = (neutral * palette.neutralCompression + 128) >> 8;
        frame.data[4 * i] = red - reduction - Math.floor(((highest - red) * reduction + 96) / 192);
        frame.data[4 * i + 1] = green - reduction - Math.floor(((highest - green) * reduction + 96) / 192);
        frame.data[4 * i + 2] = blue - reduction - Math.floor(((highest - blue) * reduction + 96) / 192);
        frame.data[4 * i + 3] = 255;
      }
      context.putImageData(frame, 0, 0);
    });
  }

  const meanings = {
    hues: "Each generation shows its own colors. Combined averages the three hues within each charge family.",
    mean: "Each generation shows its own field. Combined averages their brightness within each charge family.",
    shared: "Every panel uses the common brightness floor. The generation panels color that floor with their own hues.",
    spread: "Each generation shows brightness above the common floor. Combined shows the full brightest-to-dimmest range.",
  };

  async function update() {
    const revision = ++request;
    const key = windowPicker.value;
    const options = config.windows[key];
    const selectedMode = mode.value;
    const selectedScheme = scheme.value;
    const balanced = contrast.value === "balanced";
    status.textContent = "Loading computed lobe…";
    try {
      const counts = await loadField(key);
      if (revision !== request) return;
      render(counts, options, selectedScheme, selectedMode, balanced);
      const range = balanced
        ? `Balanced range ${options.low.toFixed(1)} to ${options.high.toFixed(1)} smooth steps.`
        : "Using the full-field brightness curve.";
      status.textContent = `${meanings[selectedMode]} ${range} Center (${options.x.toFixed(3)}, ${options.y.toFixed(3)}) · span ${options.span.toFixed(3)}.`;
    } catch (error) {
      if (revision === request) status.textContent = error.message;
    }
  }

  for (const control of [mode, scheme, windowPicker, contrast]) {
    control.addEventListener("change", update);
  }
  update();
})();
