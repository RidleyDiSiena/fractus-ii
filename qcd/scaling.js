'use strict';

(() => {
  const { curves, momentum, scaledMomentum, summaries } = globalThis.qcdScaling;
  const flavours = { chiral: ['Chiral limit', '#e8edf5'], ud: ['u/d', '#a9c7ff'],
    s: ['Strange', '#ffbd83'], c: ['Charm', '#91dfbe'], b: ['Bottom', '#d0acff'] };
  const labels = Object.keys(flavours);
  const muted = '#aebed2', grid = '#38475d', mint = '#91dfbe', amber = '#ffbd83';
  const hbarC = 197.326980459;
  const pion = atlas.hadrons.find(h => h.id === 'pi0').mass;
  const proton = atlas.hadrons.find(h => h.id === 'p').mass;
  const neutron = atlas.hadrons.find(h => h.id === 'n').mass;
  const wMass = 80369.2; // MeV, PDG reference pinned in w-manifold/data/particles.yaml.
  const pionMeasurements = [ // Meyer et al. (1992), Table 1.
    [285, .56, .03], [290, 1.31, .04], [294.9, 2.06, .06],
    [300, 2.99, .06], [308, 4.47, .11], [319, 6.18, .20], [325.6, 7.71, .26]
  ];

  function canvas(id, height) {
    const node = by(id);
    const w = node.getBoundingClientRect().width;
    const ratio = window.devicePixelRatio || 1;
    node.width = Math.max(1, Math.round(w * ratio));
    node.height = Math.round(height * ratio);
    node.style.height = height + 'px';
    const context = node.getContext('2d');
    context.scale(ratio, ratio);
    context.font = '11px system-ui';
    return { context, w, height };
  }

  function axes(id, height, xDomain, yDomain, xTicks, yTicks, title, log = false) {
    const { context, w } = canvas(id, height);
    const left = 46, right = w - 12, top = 12, bottom = height - 34;
    const convert = log ? Math.log10 : value => value;
    const [x0, x1] = xDomain.map(convert);
    const [y0, y1] = yDomain;
    const x = value => left + (convert(value) - x0) * (right - left) / (x1 - x0);
    const y = value => bottom - (value - y0) * (bottom - top) / (y1 - y0);
    context.fillStyle = muted;
    context.strokeStyle = grid;
    context.textBaseline = 'middle';
    context.textAlign = 'right';
    for (const tick of yTicks) {
      const position = y(tick);
      context.beginPath();
      context.moveTo(left, position);
      context.lineTo(right, position);
      context.stroke();
      context.fillText(String(tick), left - 6, position);
    }
    context.textAlign = 'center';
    for (const tick of xTicks) {
      const position = x(tick);
      context.beginPath();
      context.moveTo(position, top);
      context.lineTo(position, bottom);
      context.stroke();
      context.fillText(String(tick), position, bottom + 12);
    }
    context.fillText(title, (left + right) / 2, height - 6);
    return { context, x, y, left, right, top, bottom };
  }

  function line(plot, points, colour, dash = []) {
    const { context, x, y } = plot;
    context.save();
    context.beginPath();
    context.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
    context.clip();
    context.beginPath();
    context.strokeStyle = colour;
    context.lineWidth = 2;
    context.setLineDash(dash);
    for (const [a, b] of points) context.lineTo(x(a), y(b));
    context.stroke();
    context.restore();
  }

  function marker(plot, a, b, colour, error = 0) {
    const { context, x, y } = plot;
    context.fillStyle = colour;
    context.strokeStyle = colour;
    if (error) {
      context.beginPath();
      context.moveTo(x(a), y(b - error));
      context.lineTo(x(a), y(b + error));
      context.stroke();
    }
    context.beginPath();
    context.arc(x(a), y(b), 3.5, 0, Math.PI * 2);
    context.fill();
  }

  function heatmap(kernels, convention) {
    const rows = kernels.flatMap(kernel => labels.slice(1).map(flavour => [kernel, flavour]));
    const rowHeight = 23;
    const height = rows.length * rowHeight + 32;
    const { context, w } = canvas('dressing-residual', height);
    const left = 46, width = w - left - 12;
    const domain = scaledMomentum;
    const step = width / domain.length;
    let index = 0;
    for (const [kernel, flavour] of rows) {
      const values = curves[kernel][flavour][convention].scaled;
      const reference = curves[kernel].chiral[convention].scaled;
      const row = index++ * rowHeight;
      context.fillStyle = muted;
      context.textBaseline = 'middle';
      context.textAlign = 'right';
      context.fillText(kernels.length === 1 ? flavour : `${kernel} ${flavour}`, left - 5, row + 9);
      for (let i = 0; i < domain.length; i++) {
        const residual = values && reference ? values[i] - reference[i] : null;
        if (residual === null) {
          context.fillStyle = '#3c4453';
        } else {
          const strength = Math.min(1, Math.abs(residual) / .15);
          context.fillStyle = residual > 0
            ? `rgb(${24 + 229 * strength} ${32 + 146 * strength} ${44 + 62 * strength})`
            : `rgb(${24 + 91 * strength} ${32 + 142 * strength} ${44 + 211 * strength})`;
        }
        context.fillRect(left + i * step, row, step + .5, rowHeight - 3);
      }
    }
    context.fillStyle = muted;
    context.textAlign = 'center';
    for (const [tick, fraction] of [['0.1', 0], ['1', .5], ['10', 1]]) {
      context.fillText(tick, left + fraction * width, rows.length * rowHeight + 7);
    }
    context.fillText('p / p₅₀', left + width / 2, height - 6);
  }

  function dressing() {
    const kernel = by('scaling-kernel').value;
    const kernels = kernel === 'both' ? ['MT', 'QC'] : [kernel];
    const convention = by('scaling-reference').value;
    const mode = by('scaling-axes').value;
    const aligned = mode === 'scaled';
    const xValues = aligned ? scaledMomentum : momentum;
    const series = kernels.flatMap(k => labels.map(f => [k, f, curves[k][f][convention][mode]]));
    const points = series.flatMap(row => row[2] ?? []);
    const ymin = Math.min(0, ...points), ymax = Math.max(1, ...points);
    const tickStep = aligned ? .25 : 250;
    const low = Math.floor(ymin / tickStep) * tickStep, high = Math.ceil(ymax / tickStep) * tickStep;
    const yTicks = Array.from({ length: Math.round((high - low) / tickStep) + 1 }, (_, i) => low + i * tickStep);
    const plot = axes('dressing-plot', 225, aligned ? [.1, 10] : [.01, 10], [low, high],
      aligned ? [.1, .3, 1, 3, 10] : [.01, .1, 1, 10], yTicks,
      aligned ? 'p / p₅₀' : 'Euclidean momentum p (GeV)', true);
    if (aligned) marker(plot, 1, .5, muted);
    for (const [k, f, values] of series) {
      if (values) line(plot, xValues.map((x, i) => [x, values[i]]), flavours[f][1], k === 'QC' ? [5, 3] : []);
    }
    heatmap(kernels, convention);
    const unavailable = kernels.flatMap(k => labels
      .filter(f => !curves[k][f][convention].scaled).map(f => `${k} ${flavours[f][0]}`));
    by('scaling-status').textContent = `${aligned ? 'Dynamical mass / its value at zero momentum' : 'Dynamical mass difference Δ (MeV)'}. MT solid, QC dashed.` +
      (unavailable.length ? ` No positive half-height alignment for ${unavailable.join(' and ')}.` : '');
    by('dressing-key').innerHTML = Object.values(flavours).map(([name, colour]) =>
      `<span style="--plot-key:${colour}">${name}</span>`).join('');
    by('scale-summary').textContent = 'Peak absolute residual over 0.3 ≤ p/p₅₀ ≤ 3 across usable settings · ' +
      summaries.map(row => `${flavours[row.flavour][0]} ${row.peakRange.map(v => (v*100).toFixed(2) + '%').join('–')}`).join(' · ') + '.';
  }

  function crossover() {
    const size = Number(by('crossover-volume').value);
    const length = size / hbarC;
    const condensate = 270 ** 3;
    const energy = 92 ** 2 / (condensate * length ** 2);
    const spacing = Math.PI / (condensate * length ** 4);
    by('crossover-result').textContent =
      `L = ${size.toFixed(1)} fm · Eₜₕ = ${energy.toFixed(3)} MeV · Δ = ${spacing.toFixed(3)} MeV · Eₜₕ/Δ = ${(energy/spacing).toFixed(2)}` +
      (energy <= spacing ? ' · one spacing or less' : '');
    const plot = axes('crossover-plot', 175, [2, 12], [0, 9], [2, 4, 6, 8, 10, 12], [0, 1, 4, 9], 'Box side L (fm)');
    const samples = Array.from({ length: 101 }, (_, i) => 2 + i / 10);
    line(plot, samples.map(L => [L, (4/L)**2]), mint);
    line(plot, samples.map(L => [L, (L/4)**2]), amber);
    marker(plot, size, (4/size)**2, mint);
    marker(plot, size, (size/4)**2, amber);
  }

  const propagator = x => 1 / (1 + x*x);

  function exchange() {
    const isPion = by('exchange-boson').value === 'pion';
    const x = Number(by('exchange-momentum').value);
    const compact = isPion && by('compact-enabled').checked;
    by('compact-control').hidden = !isPion;
    by('compact-radius').disabled = !compact;
    const radius = Number(by('compact-radius').value);
    const excited = Math.hypot(pion, hbarC / radius);
    const baseline = x => isPion ? x*x*propagator(x) : propagator(x)**2;
    const modified = x => x*x*(.9*propagator(x) + .1*propagator(x*pion/excited));
    const title = isPion ? 'Pion-exchange amplitude factor' : 'Normalised W propagator squared';
    const upper = compact ? 1.25 : 1;
    const ticks = compact ? [0, .25, .5, .75, 1, 1.25] : [0, .25, .5, .75, 1];
    const plot = axes('exchange-plot', 180, [0, 2], [0, upper], [0, .5, 1, 1.5, 2], ticks, 'Q / mediator mass');
    const samples = Array.from({ length: 101 }, (_, i) => i / 50);
    line(plot, samples.map(q => [q, baseline(q)]), mint);
    marker(plot, x, baseline(x), mint);
    if (compact) {
      line(plot, samples.map(q => [q, modified(q)]), amber);
      marker(plot, x, modified(x), amber);
    }
    by('exchange-result').textContent = `Q = ${(x*(isPion ? pion : wMass)/1000).toPrecision(3)} GeV · ${title} ${baseline(x).toFixed(4)}.`;
    by('compact-result').textContent = compact
      ? `R = ${radius.toFixed(2)} fm · heavy mode ${excited.toFixed(1)} MeV · benchmark amplitude factor ${modified(x).toFixed(4)} · at Q = mπ, ${(100*(modified(1)/baseline(1)-1)).toFixed(2)}% above the static pion factor.`
      : '';
    const betaCorrection = 2*((neutron-proton)/wMass)**2;
    by('exchange-context').innerHTML = isPion
      ? 'Mint gives the leading static factor Q²/(Q²+mπ²) with the spin and isospin factors held fixed. The elastic centre-of-mass example has zero energy transfer and finite momentum transfer. Amber shows the optional compact-mode benchmark.'
      : `At the end of the free-neutron timelike range, even the propagator-squared correction is about ${betaCorrection.toExponential(2)}. The spacelike curve isolates the W denominator. <a href="#weak">Examples in the weak bridge</a> · <a href="../w-manifold/review.html">W manifold</a>.`;
  }

  const productionThreshold = mass => 2*mass + mass*mass/(2*proton);
  const threshold = productionThreshold(pion);
  const excess = (beam, mass = pion) => Math.sqrt(4*proton*proton + 2*proton*beam) - (2*proton + mass);
  const productionControl = beam => 2.99 * (Math.max(0, excess(beam)) / excess(300)) ** 2;
  const extraMass = 100;
  const extraRate = beam => .05 * (Math.max(0, excess(beam, extraMass)) / excess(threshold, extraMass)) ** 2;

  function production() {
    const beam = Number(by('production-beam').value);
    const energy = excess(beam);
    const extra = by('production-extra').checked;
    const plot = axes('production-plot', 200, [180, 326], [0, 16], [180, 220, 260, 300, 326], [0, 4, 8, 12, 16], 'Fixed-target proton beam kinetic energy (MeV)');
    const samples = Array.from({ length: 293 }, (_, i) => 180 + i / 2);
    line(plot, [[threshold, 0], [threshold, 16]], muted, [3, 3]);
    line(plot, samples.map(value => [value, productionControl(value)]), mint);
    marker(plot, beam, productionControl(beam), mint);
    for (const [energy, sigma, error] of pionMeasurements) marker(plot, energy, sigma, amber, error);
    const extraResult = by('production-extra-result');
    extraResult.hidden = !extra;
    if (extra) {
      const violet = '#d0acff';
      const onset = productionThreshold(extraMass);
      line(plot, [[onset, 0], [onset, 16]], violet, [3, 3]);
      line(plot, samples.map(value => [value, extraRate(value)]), violet);
      marker(plot, beam, extraRate(beam), violet);
      extraResult.textContent = `Violet · hypothetical 100 MeV final state · threshold ${onset.toFixed(2)} MeV · rate at selected beam energy ${extraRate(beam).toFixed(3)} μb. The example is anchored to an assumed 0.05 μb at the pion threshold. The proposed signature is an additional missing-mass peak.`;
    }
    const sigma = productionControl(beam);
    by('production-result').textContent = `Threshold ${threshold.toFixed(2)} MeV · ${energy < 0 ? 'channel closed' : 'channel open'} · centre-of-mass excess ${energy.toFixed(2)} MeV · phase-space control ${sigma.toFixed(2)} μb · minimum pion energy flux per luminosity in this control ${(pion*sigma).toFixed(1)} MeV μb.`;
  }

  for (const [ids, render] of [
    [['scaling-kernel', 'scaling-reference', 'scaling-axes'], dressing],
    [['crossover-volume'], crossover],
    [['exchange-boson', 'exchange-momentum', 'compact-radius', 'compact-enabled'], exchange],
    [['production-beam', 'production-extra'], production]
  ]) {
    for (const id of ids) by(id).addEventListener('input', render);
    render();
  }
  window.addEventListener('resize', () => {
    dressing();
    crossover();
    exchange();
    production();
  });
})();
