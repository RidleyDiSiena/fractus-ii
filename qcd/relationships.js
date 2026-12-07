'use strict';

(() => {
  const { portraits, products, channels } = atlas.relationships;
  const hadrons = new Map(all.map(hadron => [hadron.id, hadron]));
  const primary = by('relationship-primary');
  const comparison = by('relationship-other');
  const groupBy = by('relationship-group');
  const timeTrack = by('relationship-time');
  const matchBy = by('relationship-match');
  const portraitGroups = by('portrait-groups');
  const pathways = by('pathway-pair');
  const modes = { weak: 'Weak', strong: 'Strong', electromagnetic: 'Electromagnetic' };
  const groups = {
    family: h => h.family,
    spin: h => spinLabel(h),
    charge: h => `Charge ${signedCharge(h)} e`,
    flavour: h => portraits[h.id].flavour,
    interaction: h => label[h.mode]
  };
  const kaons = new Set(['k0', 'ks', 'kl']);
  const presets = {
    pions: { pair: ['pi0', 'pic'], group: 'family', match: 'all', mode: 'pion' },
    leptonic: { pair: ['pic', 'kc'], group: 'spin', match: 'daughter', mode: 'weak' },
    kaons: { pair: ['ks', 'kl'], group: 'flavour', match: 'all', mode: 'kaon' },
    twoPions: { pair: ['ks', 'rho0'], group: 'interaction', match: 'daughter', mode: 'kaon' }
  };
  let pair = [selected, 'n'];
  let preset = '';

  function spinLabel(h) {
    const spin = portraits[h.id].spin;
    return `J = ${spin === .5 ? '½' : spin}`;
  }

  function signedCharge(h) {
    return h.charge === 1 ? '+1' : h.charge;
  }

  function logLabel(value) {
    return '10' + superscript(value);
  }

  function track(axis, value, name, valueText) {
    const missing = value === null;
    const positionOnTrack = missing ? 0 : position(axis.log ? Math.log10(value) : value, axis.domain);
    return `<span class="portrait-scale">
      <span class="portrait-measure"><span>${name}</span><span>${valueText}</span></span>
      <span class="track${missing ? ' track-missing' : ''}" aria-hidden="true">${missing ? '' : `<i class="marker" style="--x:${positionOnTrack}%"></i>`}</span>
    </span>`;
  }

  function timing(h) {
    const type = timeTrack.value;
    const axis = axes[type];
    const value = axis.get(h);
    const derived = type === 'life' ? !h.life && h.width : !h.width && h.life;
    const name = type === 'life' ? derived ? 'ℏ/Γ' : 'Mean life' : derived ? 'ℏ/τ' : 'Decay width';
    const missing = h.mode === 'stable' ? 'Stable in context' : 'No single value';
    return track(axis, value, name, value === null ? missing : `${axis.format(value)} ${type === 'life' ? 's' : 'MeV'}`);
  }

  function rangeText() {
    const type = timeTrack.value;
    const axis = axes[type];
    const [min, max] = axis.domain.map(logLabel);
    return `${type === 'life' ? 'Mean life' : 'Decay width'} scale ${min}–${max} ${type === 'life' ? 's' : 'MeV'}`;
  }

  function renderPortraits() {
    const grouped = new Map();
    for (const h of all) {
      const key = groups[groupBy.value](h);
      if (!grouped.has(key)) grouped.set(key, []);
      grouped.get(key).push(h);
    }
    portraitGroups.innerHTML = `<p class="mapping">${rangeText()} · ℏ/Γ is a characteristic time for resonances.</p>` +
      Array.from(grouped, ([key, members]) => `<section class="portrait-group">
        <h4>${key}</h4><div class="portrait-cards">${members.map(h => {
          const role = h.id === pair[0] ? 'Particle' : h.id === pair[1] ? 'Comparison' : '';
          const baryon = h.family === 'Other baryons' || h.family === 'Nucleons';
          const colourTerms = (baryon ? ['r', 'g', 'b'] : ['rr̄', 'gḡ', 'bb̄'])
            .map((term, index) => `<span style="color:${atlas.colour.css[index]}">${term}</span>`)
            .join(baryon ? '' : ' + ');
          const singlet = baryon ? `six antisymmetrised ${colourTerms} terms` : `(${colourTerms})/√3`;
          return `<button type="button" class="portrait-card" data-portrait="${h.id}" data-role="${role}" aria-pressed="${Boolean(role)}" style="--accent:var(--${h.mode})">
            <span class="portrait-head"><strong>${h.label}</strong><span>${role}</span></span>
            <span class="portrait-traits">${spinLabel(h)} · Q = ${signedCharge(h)} e · ${h.valence}</span>
            <span class="portrait-colour">Colour singlet · ${singlet}</span>
            ${track(axes.mass, h.mass, 'Mass', `${number(h.mass)} MeV/c²`)}
            ${timing(h)}
          </button>`;
        }).join('')}</div></section>`).join('');
  }

  function sharedWith(branches, otherBranches, property) {
    const values = branches.flatMap(property);
    const others = new Set(otherBranches.flatMap(property));
    return new Set(values.filter(value => others.has(value)));
  }

  function productMarkup(id, shared) {
    const [name, , hadron] = products[id];
    const attributes = shared ? ' class="path-product shared" title="Shared daughter"' : ' class="path-product"';
    return hadron
      ? `<button type="button"${attributes} data-daughter="${hadron}" aria-label="Select daughter ${name}">${name}</button>`
      : `<span${attributes}>${name}</span>`;
  }

  function pathway(h, sharedDaughters, sharedModes) {
    const entries = channels[h.id] ?? [];
    const visible = entries.filter(branch =>
      matchBy.value === 'all' ||
      (matchBy.value === 'daughter' && branch.states.flat().some(id => sharedDaughters.has(id))) ||
      (matchBy.value === 'interaction' && sharedModes.has(branch.interaction)));
    const representative = h.charge === '±1' ? h.label.replace('±', '⁺') : h.label;
    const ref = source(h.id === 'n' ? h.source : portraits[h.id].source);
    let missing = 'No channels in this comparison.';
    if (h.mode === 'stable') missing = 'Stable in this atlas. No observed decay pathways.';
    if (h.id === 'k0') missing = 'Flavour preparation. Follow the K⁰S and K⁰L pathways or the vacuum phase model.';
    const branches = visible.map(branch => {
      const fraction = branch.percent === null ? 'Fraction not quoted here'
        : `${branch.precision === 'approximate' ? '≈ ' : ''}${branch.percent}%`;
      const interaction = modes[branch.interaction];
      return `<li class="decay-branch" style="--accent:var(--${branch.interaction})">
        <div class="branch-label"><strong>${interaction}</strong><span>${fraction}</span></div>
        ${branch.percent === null ? '' : `<span class="branch-fraction" aria-hidden="true"><i style="width:${branch.percent}%"></i></span>`}
        <div class="branch-path">
          <span class="branch-dot" aria-hidden="true"></span>
          <div class="branch-states">${branch.states.map(state => `<div class="branch-state">${state.map(id => productMarkup(id, sharedDaughters.has(id))).join('<span aria-hidden="true">+</span>')}</div>`).join('')}</div>
        </div>
        ${branch.note ? `<small>${branch.note}</small>` : ''}
      </li>`;
    }).join('');
    return `<article class="panel pathway-card" style="--accent:var(--${h.mode})">
      <h4>${representative} <small>Parent</small></h4>
      ${h.charge === '±1' ? `<p class="mapping">${representative} reference. The negative partner has charge-conjugate daughters.</p>` : ''}
      ${timing(h)}
      ${branches ? `<ol class="decay-paths" aria-label="Decay channels of ${representative}">${branches}</ol>` : `<p>${missing}</p>`}
      <p>${ref}</p>
    </article>`;
  }

  function renderPaths() {
    const particles = pair.map(id => hadrons.get(id));
    const branches = pair.map(id => channels[id] ?? []);
    const sharedDaughters = sharedWith(...branches, branch => branch.states.flat());
    const sharedModes = sharedWith(...branches, branch => [branch.interaction]);
    const daughters = Array.from(sharedDaughters, id => products[id][0]).join(', ') || 'None in the displayed set';
    const interactions = Array.from(sharedModes, id => modes[id]).join(', ') || 'None in the displayed set';
    by('pathway-summary').innerHTML = `<strong>Shared daughters.</strong> ${daughters}. <strong>Shared interactions.</strong> ${interactions}. ${rangeText()}.`;
    pathways.innerHTML = particles.map(h => pathway(h, sharedDaughters, sharedModes)).join('');
  }

  function pairDifference() {
    const [a, b] = pair.map(id => hadrons.get(id));
    const gap = Math.abs(a.mass - b.mass);
    const times = [lifetime(a), lifetime(b)];
    const factor = times.every(value => value !== null) ? Math.max(...times) / Math.min(...times) : null;
    const characteristic = (a.width || b.width) ? 'characteristic times' : 'mean lifetimes';
    const latter = factor === null ? 'A finite time ratio is unavailable for this pair.'
      : `Their ${characteristic} differ by a factor of ${Number(factor.toPrecision(4)).toLocaleString('en-GB')}.`;
    return `${a.label} and ${b.label} · displayed mass gap ${Number(gap.toFixed(5))} MeV/c². ${latter}`;
  }

  function findings() {
    const pion = channels.pic[0].percent;
    const kaon = channels.kc[0].percent;
    const shortKaon = channels.ks[0].percent;
    const notes = {
      pions: `The neutral pion’s leading γγ channel is electromagnetic. The charged pion’s leading μν channel is weak. ${source('pionZero')} · ${source('pionPlus')}`,
      leptonic: `Both spin-zero charged parents decay through the weak charged current to μ⁺νμ. The reference fractions are ${pion}% and ${kaon}%. Helicity suppression favours the muon over the electron in these leptonic modes, and the kaon has substantial competing modes. ${source('pseudoscalar')} · ${source('kaonPlus')}`,
      kaons: `The atlas gives these propagation states the same nominal plotted mass. Approximate CP symmetry favours two-pion decays for K⁰S. K⁰L has leading semileptonic and three-pion channels. ${source('kaonShort')} · ${source('kaonLong')}`,
      twoPions: `The same π⁺π⁻ final state accounts for ${shortKaon}% of K⁰S decays through the weak interaction and nearly all ρ⁰ decays through the strong interaction. Grouping by interaction separates the parents while the daughter match survives. ${source('kaonShort')} · ${source('rhoModes')}`
    };
    by('pattern-result').innerHTML = pairDifference() + (preset ? ' ' + notes[preset] : '');
  }

  function syncDynamics(changeMode) {
    const [a, b] = pair.map(id => hadrons.get(id));
    const recommended = kaons.has(a.id) ? 'kaon' : a.family === 'Pions' ? 'pion' : a.mode === 'weak' ? 'weak' : 'colour';
    if (changeMode) {
      const mode = presets[preset]?.mode ?? recommended;
      if (by('process').value !== mode) {
        by('process').value = mode;
        processView();
      }
    }
    const mode = by('process').value;
    const context = mode === 'kaon' && pair.some(id => kaons.has(id))
      ? 'The selected neutral-kaon entries identify the system. The preparation control sets the initial flavour.'
      : 'The selected hadrons provide comparison context. The controls below specify the state used in the calculation.';
    by('dynamics-selection').innerHTML = `<a href="#relationships">Selected comparison</a> · ${a.label} and ${b.label}. ${context}`;
  }

  function renderPair({ updateSpectrum = false, changeMode = false } = {}) {
    [primary.value, comparison.value] = pair;
    if (updateSpectrum && pair[0] !== selected) {
      selected = pair[0];
      if (hadrons.get(selected).family !== 'Nucleons') by('expand').checked = true;
      spectrum();
    }
    renderPortraits();
    renderPaths();
    findings();
    syncDynamics(changeMode);
  }

  function select(who, id, updateSpectrum = true) {
    if (!hadrons.has(id) || id === pair[who]) return false;
    if (id === pair[1 - who]) pair[1 - who] = pair[who];
    pair[who] = id;
    preset = '';
    renderPair({ updateSpectrum, changeMode: who === 0 });
    return true;
  }

  primary.innerHTML = comparison.innerHTML = all.map(h => `<option value="${h.id}">${h.label} · ${h.family}</option>`).join('');
  primary.addEventListener('change', () => select(0, primary.value));
  comparison.addEventListener('change', () => select(1, comparison.value));
  by('spectrum-view').addEventListener('click', event => select(0, event.target.dataset.particle, false));
  by('expand').addEventListener('change', () => select(0, selected, false));
  groupBy.addEventListener('change', renderPortraits);
  timeTrack.addEventListener('change', () => { renderPortraits(); renderPaths(); });
  matchBy.addEventListener('change', renderPaths);
  by('process').addEventListener('change', () => syncDynamics(false));
  portraitGroups.addEventListener('click', event => {
    const id = event.target.closest('button[data-portrait]')?.dataset.portrait;
    if (select(0, id)) portraitGroups.querySelector(`[data-portrait="${id}"]`).focus({ preventScroll: true });
  });
  pathways.addEventListener('click', event => {
    const id = event.target.closest('button[data-daughter]')?.dataset.daughter;
    if (select(0, id)) primary.focus();
  });
  by('pattern-presets').addEventListener('click', event => {
    const key = event.target.dataset.pattern;
    if (!Object.hasOwn(presets, key)) return;
    const result = presets[key];
    preset = key;
    pair = [...result.pair];
    groupBy.value = result.group;
    matchBy.value = result.match;
    timeTrack.value = 'life';
    renderPair({ updateSpectrum: true, changeMode: true });
  });
  renderPair();
})();
