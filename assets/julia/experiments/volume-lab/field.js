/* Voxel indexing, transfer functions and the independent picked-orbit kernel. */
(() => {
  function index(shape, x, y, z) {
    return (z * shape[1] + y) * shape[0] + x;
  }

  function gridPosition(config, sample) {
    return sample.map((v, axis) => config.low[axis] +
      v * (config.high[axis] - config.low[axis]) / (config.shape[axis] - 1));
  }

  function memberList(mask, group) {
    return group.filter((_, i) => mask & (1 << i));
  }

  const counts = Uint8Array.from({length:512}, (_, n) => {
    let count = 0;
    while (n) { n &= n - 1; count++; }
    return count;
  });

  function toneLookup(palette, cap) {
    const [anchors, levels] = palette.curve;
    let segment = 0;
    return Uint8Array.from({length:cap+1}, (_, n) => {
      const x = Math.max(n, anchors[0]);
      while (segment < anchors.length-2 && x > anchors[segment+1]) segment++;
      const mix = Math.log(x / anchors[segment]) / Math.log(anchors[segment+1] / anchors[segment]);
      return Math.round(levels[segment] + mix * (levels[segment+1] - levels[segment]));
    });
  }

  function colorVolume(config, state, fields) {
    const [nx, ny, nz] = config.shape;
    const output = new Uint8Array(nx*ny*nz*4);
    const palette = config.palettes[state.palette];
    const tones = toneLookup(palette, config.cap);
    const color = palette.colors;
    const trap = new Uint8Array(65536);
    if (state.view === "traps") {
      for (let v = 0; v < trap.length; v++) {
        const d = Math.max(0, Math.min(1, (v*13/65535 - 1 - .38)/3.8));
        trap[v] = Math.round(255*d**.74);
      }
    }
    const minOverlap = Number(state.minimum);
    const level = Number(state.level);
    const gap = Number(state.gap);
    const member = Number(state.member);
    const isTrio = state.view === "trio";
    const isTrap = state.view === "traps";
    for (let i = 0, at = 0; at < output.length; i++, at += 4) {
      const a = fields[0][i];
      if (state.view === "overlap") {
        const n = counts[a];
        if (n < minOverlap) continue;
        output[at] = 30 + 25*n;
        output[at+1] = 225 - 12*n;
        output[at+2] = 245 - 10*n;
        output[at+3] = 26 + 12*n;
        continue;
      }
      if (state.view === "mirror") {
        const row = Math.floor(i/nx) % ny;
        const yMirror = i + (ny-1-2*row)*nx;
        const b = fields[1][i];
        const registered = fields[1][yMirror];
        const value = state.mode === "pair" ? (row < ny/2 ? a : b) : Math.min(a, registered);
        const difference = Math.abs(a-registered);
        if ((state.mode === "difference" ? difference === 0 : value < level)) continue;
        const hue = state.mode === "pair" ? (row < ny/2 ? color[2] : color[1])
          : state.mode === "difference" ? [255,180,82] : [127,232,221];
        const s = state.mode === "difference" ? Math.min(1,difference/24) : .55+tones[value]/570;
        output[at] = hue[0]*s; output[at+1] = hue[1]*s; output[at+2] = hue[2]*s;
        output[at+3] = state.mode === "difference" ? 105 : 54;
        continue;
      }
      if (state.view === "orbit") {
        if (a < level) continue;
        const s = .5+tones[a]/540;
        output[at] = 106*s; output[at+1] = 170*s; output[at+2] = 218*s;
        output[at+3] = 30;
        continue;
      }
      if (!isTrio && !isTrap) continue;
      const b = isTrio ? fields[1][i] : 0;
      const c = isTrio ? fields[2][i] : 0;
      const low = Math.min(a,b,c), high = Math.max(a,b,c);
      const values = isTrio ? [a,b,c] : [a,0,0];
      if (isTrap) {
        if (fields[1][i] < level) continue;
        const s = trap[a]/255;
        output[at] = 25 + 230*s*s; output[at+1] = 30 + 209*s;
        output[at+2] = 85 + 168*Math.min(1,2.1*s) - 149*s*s;
        output[at+3] = 20 + 100*s;
      } else if (state.mode === "shared" || (state.mode === "core-shell" && low >= level)) {
        if (low < level) continue;
        const s = .48+tones[low]/550;
        output[at] = (color[0][0]+color[1][0]+color[2][0])*s/3;
        output[at+1] = (color[0][1]+color[1][1]+color[2][1])*s/3;
        output[at+2] = (color[0][2]+color[1][2]+color[2][2])*s/3;
        output[at+3] = state.mode === "core-shell" ? 27 : 72;
      } else {
        const spread = state.mode === "spread" || state.mode === "core-shell";
        if (spread && (high < level || high-low < gap)) continue;
        let r = 1, g = 1, blue = 1, on = 0;
        let peak = -1, tied = 0, peakR = 0, peakG = 0, peakB = 0;
        for (let p = 0; p < 3; p++) {
          if (member >= 0 && !spread && member !== p) continue;
          if (spread ? values[p]-low < gap : values[p] < level) continue;
          const v = spread ? values[p]-low : values[p];
          const s = .42+tones[v]/480;
          if(v>peak){peak=v;tied=0;peakR=0;peakG=0;peakB=0;}
          if(v===peak){
            tied++;peakR+=color[p][0];peakG+=color[p][1];peakB+=color[p][2];
          }
          r *= 1 - s*color[p][0]/255;
          g *= 1 - s*color[p][1]/255;
          blue *= 1 - s*color[p][2]/255;
          on++;
        }
        if (!on) continue;
        const tint=spread?.55:.30, strength=tint*(.42+tones[peak]/480)/tied;
        const screen=255*(1-tint);
        output[at]=screen*(1-r)+strength*peakR;
        output[at+1]=screen*(1-g)+strength*peakG;
        output[at+2]=screen*(1-blue)+strength*peakB;
        output[at+3] = state.mode === "core-shell" ? 65 : 55+10*on;
      }
    }
    return output;
  }

  function traceOrbit(start, preset, budget=32768) {
    let [a,b,d] = start;
    const [cr,ci] = preset.c;
    const trace = [];
    for (let n = 0; n <= budget; n++) {
      trace.push([a,b,d]);
      if (a*a+b*b+d*d > 4) return {trace,outcome:"escaped",step:n};
      if (n%16 === 0) {
        for (const [x,y] of preset.orbit) {
          if ((a-x)**2+(b-y)**2+d*d < 1e-12) {
            return {trace,outcome:preset.period===1?"approached the fixed point":"approached period 31",step:n};
          }
        }
      }
      [a,b,d] = [a*a-b*b-d*d+cr,2*a*b+ci,2*a*d];
    }
    return {trace,outcome:"unresolved at budget",step:budget};
  }

  const api={index,gridPosition,memberList,counts,toneLookup,colorVolume,traceOrbit};
  if (typeof module !== "undefined") module.exports=api;
  else window.volumeField=api;
})();
