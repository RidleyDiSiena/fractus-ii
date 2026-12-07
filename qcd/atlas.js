'use strict';
const atlas = globalThis.qcdAtlas;
const by = id => document.getElementById(id);
const mapping = text => `<p class="mapping"><strong>Visual mapping.</strong> ${text}</p>`;
const source = key => {
  const [title, href] = atlas.sources[key];
  return `<a href="${href}">${title}</a>`;
};
const label = {stable:'Stable in context',weak:'Weak decay',electromagnetic:'Electromagnetic decay',strong:'Strong decay',mixed:'Mixed or flavour state'};
const colour = (text, index) => `<span class="chip" style="--accent:${atlas.colour.css[index]}">${text}</span>`;
const number = n => Number(n.toPrecision(7)).toString();
const superscript = exponent => String(exponent).replace(/[-+0-9]/g, c => '⁻⁺⁰¹²³⁴⁵⁶⁷⁸⁹'['-+0123456789'.indexOf(c)]);
const scientific = n => {
  const [mantissa, exponent] = n.toExponential(3).split('e');
  return `${mantissa} × 10${superscript(Number(exponent))}`;
};
const lifetime = h => h.life ?? (h.width ? atlas.hbar / h.width : null);
const width = h => h.width ?? (h.life ? atlas.hbar / h.life : null);
const stableContext = 'In stable ⁴He the neutron is bound. Neutron β⁻ conversion in that nucleus is energetically forbidden. The 878.4 s mean life applies to a free neutron.';
const qcdMap = 'Colours code basis labels. The geometry does not describe position, size or a clock inside a hadron.';
let selected = 'p';

function matter(layer) {
  function nucleon(name, flavour) {
    const showCloud = layer === 'dressed';
    return `<article class="nucleon"><h3>${name}</h3><div class="chips">${[...flavour].map(colour).join('')}</div>
      ${showCloud ? '<div class="dressing"><span>Sea pairs · uū, dd̄, ss̄</span><span>Interacting gluon fields</span><span>Long-distance pion cloud</span></div>' : ''}</article>`;
  }
  const pair = `${nucleon('Proton · uud','uud')}${layer === 'nuclear' ? '<span class="exchange">⟷ π ⟷</span>' : ''}${nucleon('Neutron · udd','udd')}`;
  const descriptions = {
    valence: 'The three letters give net valence flavour. Every nucleon is a colour singlet.',
    dressed: 'Sea quark and antiquark pairs and gluons participate in the nucleon state. A pion cloud is an effective picture of its long-distance structure. Kaons belong to the strange sector and enter descriptions such as kaon–nucleon scattering.',
    nuclear: 'At long range in nuclear effective field theory, one-pion exchange contributes to the force between colour-singlet nucleons. Its characteristic range ℏ/(mπc) is about 1.4 fm. Shorter-range terms and, where relevant, many-nucleon forces also enter. Confinement acts within each hadron.'
  };
  by('matter-view').innerHTML = `<div class="nucleons">${pair}</div><p>${descriptions[layer]}</p>
    ${layer !== 'valence' ? `<p>${source('nuclear')}</p>` : ''}
    ${mapping(layer === 'nuclear' ? 'The bridge represents the long-range exchange term in nuclear EFT.' : qcdMap)}`;
}
by('matter-controls').addEventListener('click', event => {
  const layer = event.target.dataset.layer;
  if (!layer) return;
  for (const button of by('matter-controls').querySelectorAll('button')) button.setAttribute('aria-pressed', button.dataset.layer === layer);
  matter(layer);
});
matter('valence');

const [up, down] = atlas.quarks;
by('mass-comparison').innerHTML = `
<article class="panel"><h3>Running mass</h3><p>Higgs Yukawa couplings supply quark mass terms. In the PDG QCD convention, mᵤ = ${up.mass} and mᵈ = ${down.mass.toFixed(2)} MeV/c² in MS̄ at μ = 2 GeV. The proton's valence arithmetic gives ${(2*up.mass+down.mass).toFixed(2)} MeV/c².</p><p>${source('running')}</p></article>
<article class="panel"><h3>Dressed quark</h3><p>A quark propagator can define a momentum-dependent mass function M(p). Lattice Landau-gauge calculations illustrate its infrared enhancement. This function depends on the gauge and prescription. It has no free-particle rest-mass marker here.</p><p>${source('dressed')}</p></article>
<article class="panel"><h3>Hadron rest mass</h3><p>The proton is 938.272 MeV/c². A lattice energy–momentum-tensor decomposition gives 9(2)(1)% from the u, d and s scalar mass terms, with quoted statistical and systematic uncertainties. Its renormalised decomposition uses MS̄ at 2 GeV. The 9.02 MeV arithmetic is a separate comparison, outside the tensor decomposition.</p><p>${source('mass')}</p></article>`;

const all = [...atlas.hadrons].sort((a,b) => a.mass - b.mass);
const axes = {
  mass:{name:'MeV/c²', domain:[0,1200], ticks:[0,300,600,900,1200], get:h=>h.mass, format:number},
  life:{name:'Mean life · s',domain:[-24,3],ticks:[-24,-18,-12,-6,0,3],get:lifetime, format:scientific, log:true},
  width:{name:'Decay width · MeV',domain:[-25,3],ticks:[-25,-18,-11,-4,3],get:width, format:scientific, log:true}
};
function position(value, domain) {
  return Math.max(0, Math.min(100, (value-domain[0])*100/(domain[1]-domain[0])));
}
function chartRow(name, value, accent, mark = '') {
  return `<div class="list-row" style="--accent:${accent}">${name}<div class="track" aria-hidden="true">${mark}</div><span class="value">${value}</span></div>`;
}
function detail(h) {
  selected = h.id;
  by('particle-detail').innerHTML = `<h3>${h.label} · ${h.valence}</h3><p><strong>${label[h.mode]}</strong> · charge ${h.charge} e · ${number(h.mass)} MeV/c²</p><p>${h.decay}</p>
  ${h.id === 'n' ? `<p>${stableContext} ${source('helium')}</p>` : ''}
  <p>${source(h.source)}${h.massSource ? ' · '+source(h.massSource) : ''}</p>`;
}
function spectrum() {
  const type = by('quantity').value, axis = axes[type];
  const rows = by('expand').checked ? all : all.filter(h => h.family === 'Nucleons');
  if (!rows.some(h => h.id === selected)) selected = rows[0].id;
  const ticks = axis.ticks.map(t => `<span class="tick" style="left:${position(t,axis.domain)}%">${axis.log ? '10'+superscript(t) : t}</span>`).join('');
  by('spectrum-view').innerHTML = `<div class="axis" data-quantity="${type}"><span>Particle</span><div class="ruler">${ticks}</div><span>${axis.name}</span></div>` + rows.map(h => {
    const value = axis.get(h);
    let text = value === null ? (h.mode === 'stable' ? 'Stable in context' : 'No single value') : axis.format(value);
    if (type === 'life' && !h.life && h.width) text += ' · ℏ/Γ';
    if (type === 'width' && !h.width && h.life) text += ' · ℏ/τ';
    const marker = value === null ? '' : `<i class="marker" style="--x:${position(axis.log ? Math.log10(value) : value,axis.domain)}%"></i>`;
    const name = `<button type="button" data-particle="${h.id}" aria-current="${h.id===selected}" title="${h.family} · ${label[h.mode]}">${h.label}</button>`;
    return chartRow(name, text, `var(--${h.mode})`, marker);
  }).join('') + mapping('Horizontal position encodes the selected quantity. Marker tint codes the stability or decay category. Stable and unresolved entries have no finite time or width marker.');
  detail(rows.find(h => h.id === selected));
}
by('quantity').addEventListener('change', spectrum);
by('expand').addEventListener('change', spectrum);
by('spectrum-view').addEventListener('click', event => {
  const id = event.target.dataset.particle;
  if (!id) return;
  for (const button of by('spectrum-view').querySelectorAll('button')) button.setAttribute('aria-current', button.dataset.particle === id);
  detail(all.find(h => h.id === id));
});
spectrum();

by('scales').innerHTML = `<div class="grid">
<article class="panel running-mass"><h3>Running quark mass parameters</h3><p>MS̄ at μ = 2 GeV, MeV/c². Quoted uncertainties are at 90% confidence.</p>
<div class="axis"><span>Quark</span><div class="ruler"><span class="tick" style="left:0%">0</span><span class="tick" style="left:50%">50</span><span class="tick" style="left:100%">100</span></div><span>MeV/c²</span></div>
${atlas.quarks.map(q=>chartRow(q.label+' / '+q.anti, `${q.mass} ± ${q.uncertainty}`, 'var(--accent)', `<i class="marker" style="--x:${q.mass}%"></i>`)).join('')}
<p>${source('quarks')}</p></article>
<article class="panel"><h3>Interaction scale · MeV</h3>
${atlas.scales.map(s=>{
 const start = position(Math.log10(s.min),[1,4.5]), end = position(Math.log10(s.max),[1,4.5]);
 return `<p><strong>${s.label}</strong><br>${s.min.toLocaleString('en-GB')}–${s.max.toLocaleString('en-GB')} MeV · ${s.detail}</p><div class="track" aria-hidden="true"><i class="span" style="--begin:${start}%;--length:${end-start}%"></i></div>`;
}).join('')}
${mapping('The overlapping scale bands orient the reader. Their ends are illustrative, with no sharp boundaries implied.')}</article></div>`;

const spinColours = ['r','g','b'];
by('generator').innerHTML = atlas.colour.generators.map(([id,pair]) => `<option>${id} · ${pair}</option>`).join('');
function gluon(index) {
  const [id, pair, first, second, entry] = atlas.colour.generators[index];
  const diagonal = entry.startsWith('diagonal');
  const diagonalValues = id === 'λ₃' ? [1,-1,0] : [1,1,-2];
  const diagram = diagonal ? spinColours.map((c,i) =>
    diagonalValues[i] ? colour(c+' → '+c+' · '+diagonalValues[i],i) : '').join('') :
    `${colour(spinColours[first],first)} <span class="exchange">⇄ gᵃ ⇄</span> ${colour(spinColours[second],second)}`;
  by('gluon-view').innerHTML = `<div class="diagram">${diagram}</div><p><strong>${id} · ${pair}</strong> · ${entry}.</p>
  <p>Six off-diagonal generator directions pair colour–anticolour transitions. Two diagonal directions are traceless combinations. The equal diagonal combination is the singlet outside the gluon octet.</p>
  <details><summary>Gluons interact with gluons</summary><p>QCD also has three-gluon and four-gluon vertices. The three-gluon vertex has colour factor fᵃᵇᶜ, from [Tᵃ,Tᵇ] = i fᵃᵇᶜTᶜ. The four-gluon vertex contains products of these structure constants. The vertex diagrams specify terms in amplitudes.</p></details>
  ${mapping(qcdMap)}<p>${source('qcd')}</p>`;
}
by('generator').addEventListener('change', event => gluon(event.target.selectedIndex));
gluon(0);
by('singlets').innerHTML = `<p><strong>Meson.</strong> (r r̄ + g ḡ + b b̄)/√3</p><div class="chips">${spinColours.map((c,i)=>colour(c+' '+c+'̄',i)).join('')}</div>
<p><strong>Baryon.</strong> The six permutations of rgb with alternating signs, normalised by √6.</p><div class="chips">${spinColours.map(colour).join('')}</div>
<p>The singlets are invariant under SU(3) colour rotations. Flavour labels and electric charge are separate.</p>${mapping('The coloured chips illustrate basis terms in the singlet superpositions.')}`;

// Weak bridge and the crossed W channels use stable IDs from the W manifold.
by('weak-process').innerHTML = atlas.weak.map(w => `<option value="${w.id}">${w.title}</option>`).join('');
function weakBridge() {
  const mode = by('weak-scale').value;
  const w = atlas.weak.find(row => row.id === by('weak-process').value);
  by('weak-view').innerHTML = `<h3>${w.title}</h3>
<p class="formula">${mode === 'nuclear' ? w.nuclear : w.steps.join('<br>')}</p>
<p><strong>Available energy.</strong> ≈ ${w.q.toFixed(4)} MeV. ${w.detail}</p>
<p><strong>Low energy.</strong> W* denotes the virtual exchange in the charged-current amplitude.</p>
<p><strong>On-shell W references.</strong> ${w.channels.map(id => `<a href="../w-manifold/out/stage2/channels.html#${id}">${id}</a>`).join(' · ')} · <a href="../w-manifold/review.html#schematic">Open the W schematic</a>.</p>
<p>The parton link is the crossed quark vertex. In electron capture the lepton vertex is crossed too. Neither on-shell branching fraction gives the nuclear rate. ${source(w.source)}</p>
${mapping('The two levels show the same charged-current process at different resolutions.')}`;
}
const weakToggle = by('weak-toggle');
function syncWeakPanel() {
  by('weak-panel').hidden = !weakToggle.checked;
}
function revealLinkedWeakPanel() {
  if (location.hash === '#weak') weakToggle.checked = true;
  syncWeakPanel();
}
weakToggle.addEventListener('change', syncWeakPanel);
window.addEventListener('hashchange', revealLinkedWeakPanel);
revealLinkedWeakPanel();
by('weak-process').addEventListener('change', weakBridge);
by('weak-scale').addEventListener('change', weakBridge);
weakBridge();

// The hypothesis changes only the annotation and styling of the same reserved slot.
by('hypothesis-note').innerHTML = `<p><strong>Speculative Fractus mapping.</strong> The fourth labelled slot groups e⁻ with νₑ. This atlas supplies no new force, carrier or predicted rate. Pati–Salam uses an enlarged SU(4) quark–lepton gauge symmetry with the lepton direction alongside three quark colours. The slot in this drawing is a geometric analogy. ${source('ps')}</p>`;
by('fourth-toggle').addEventListener('change', event => {
  const on = event.target.checked;
  by('colour-slots').dataset.hypothesis = String(on);
  by('lepton-slot').textContent = on ? 'Proposed slot · e⁻, νₑ' : 'e⁻, νₑ · colour singlets';
  by('hypothesis-note').hidden = !on;
});

let animation = null;
function stopPhase() {
  if (animation !== null) cancelAnimationFrame(animation);
  animation = null;
}
function controls(id, title, min, max, initial, step) {
  return `<label for="${id}">${title}</label><input id="${id}" type="range" min="${min}" max="${max}" value="${initial}" step="${step}"><output id="calc-output" for="${id}" aria-live="polite"></output>`;
}
function amplitude(id, name) {
  return `<div class="amplitude-bar" id="${id}"><strong>${name}</strong><span id="${id}-value"></span>
    <div class="amplitude-track" aria-hidden="true"><i></i></div></div>`;
}
function showAmplitude(id, magnitude) {
  const bar = by(id);
  by(`${id}-value`).textContent = `|a| = ${magnitude.toFixed(3)}`;
  bar.style.setProperty('--magnitude', `${magnitude * 100}%`);
}
function kaonPhasor(id, name) {
  return `<div class="kaon-component"><strong>${name}</strong>
    <div class="phase-dial" id="${id}" aria-hidden="true"><i></i></div>
    <output id="${id}-value"></output></div>`;
}
function showKaonPhasor(id, magnitude, angle) {
  const dial = by(id);
  dial.style.setProperty('--phase', `${angle}deg`);
  dial.style.setProperty('--phasor-length', `${magnitude * 60}%`);
  dial.style.setProperty('--phasor-opacity', magnitude * Math.SQRT2);
  by(`${id}-value`).textContent = `|a| = ${magnitude.toFixed(3)} · ${angle.toFixed(1)}°`;
}
function processView() {
  stopPhase();
  const mode = by('process').value, panel = by('dynamics-view');
  const definitions = '<p><strong>Chirality</strong> is a field projection. <strong>Helicity</strong> is spin projected on momentum. <strong>Relative phase</strong> controls interference between amplitudes. <strong>Colour</strong> is a QCD gauge index.</p>';
  function show(content) { panel.innerHTML = content + definitions; }
  if (mode === 'colour') {
    show(`<h3>QCD colour flow</h3><p class="formula">qᵢ + gᵃ ↔ qⱼ · vertex ∝ gₛ(Tᵃ)ⱼᵢ</p>
    <p>Select a basis direction in <a href="#colour">Three colours</a>. QCD couples vectorially to left- and right-chiral quark components. This colour-basis vertex has no standalone time rate inside a hadron. ${source('qcd')}</p>${mapping('The exchange arrow is an untimed vertex diagram.')}`);
    return;
  }
  if (mode === 'weak') {
    show(`<h3>Charged-current chirality</h3><p>Prepare a positive-energy massive fermion with definite momentum and helicity h = ±1. The W couples to the left-chiral fermion field and its conjugate. The left-chiral norm fraction is (1 − hβ)/2, with β = |p|c/E.</p>
    <label>Helicity sign <select id="helicity"><option value="-1">−1 · opposite momentum</option><option value="1">+1 · along momentum</option></select></label>
    ${controls('beta-value','Speed β = v/c',0,1,.8,.01)}
    <div class="amplitude-pair">${amplitude('left-amplitude','Left-chiral amplitude')}${amplitude('right-amplitude','Right-chiral amplitude')}</div>
    <meter id="observable" min="0" max="1" aria-label="Left-chiral fraction"></meter>
    <p>These controls compare prepared states. Each free momentum eigenstate keeps its left and right weights in time. ${source('weak')}</p>${mapping('Bar length encodes amplitude magnitude. The meter encodes the left-chiral norm fraction.')}`);
    const update = () => {
      const beta = Number(by('beta-value').value), h = Number(by('helicity').value);
      const value = (1-h*beta)/2;
      by('observable').value = value;
      showAmplitude('left-amplitude', Math.sqrt(value));
      showAmplitude('right-amplitude', Math.sqrt(1-value));
      const momentum = beta === 1 ? 'ultrarelativistic limit' : `|p|/(mc) = ${(beta / Math.sqrt(1-beta*beta)).toFixed(2)}`;
      by('calc-output').textContent = `β = ${beta.toFixed(2)} · ${momentum} · left ${(value*100).toFixed(1)}% · right ${((1-value)*100).toFixed(1)}%`;
    };
    by('helicity').addEventListener('change',update);
    by('beta-value').addEventListener('input',update);
    update();
    return;
  }
  if (mode === 'pion') {
    show(`<h3>Chiral symmetry and the pion</h3><p>In the two-flavour chiral limit, the light-quark chiral symmetry is spontaneously broken to the vector subgroup. Pions are the resulting Goldstone modes in that limit. Small nonzero quark masses give them mass. At leading order in chiral perturbation theory, mπ² ∝ mᵤ + mᵈ.</p>
    ${controls('mass-ratio','Light-quark mass sum relative to the reference',0,2,1,.01)}
    <meter id="observable" min="0" max="1.4143" aria-label="Leading-order pion mass ratio"></meter>
    <p>Leading-order scaling at fixed other parameters, with electromagnetic effects omitted. ${source('nuclear')}</p>${mapping('The meter encodes a mass ratio, with no time evolution assigned.')}`);
    const update = () => {
      const ratio = Number(by('mass-ratio').value), pion = Math.sqrt(ratio);
      by('observable').value = pion;
      by('calc-output').textContent = `Quark-mass sum ×${ratio.toFixed(2)} · pion mass ×${pion.toFixed(3)}`;
    };
    by('mass-ratio').addEventListener('input',update);
    update();
    return;
  }
  if (mode === 'kaon') {
    const short = all.find(h => h.id === 'ks').life;
    const long = all.find(h => h.id === 'kl').life;
    show(`<h3>Neutral-kaon interference</h3><p>Prepare a neutral kaon flavour state in vacuum. In the CP-conserving approximation each flavour is an equal-magnitude superposition of the short and long propagation states. The weak mixing and decay parameters determine their relative phase and unequal attenuation.</p>
    <label>Prepared flavour <select id="kaon-preparation"><option value="kaon">K⁰</option><option value="anti">K̄⁰</option></select></label>
    ${controls('kaon-time','Proper time t in ns',0,1,0,.001)}
    <div class="amplitude-pair">${kaonPhasor('short-kaon-phase','K⁰S amplitude')}${kaonPhasor('long-kaon-phase','K⁰L amplitude')}</div>
    <meter id="observable" min="0" max="1" aria-label="Probability of surviving as K zero"></meter>
    <meter id="antikaon" min="0" max="1" aria-label="Probability of surviving as antikaon zero"></meter>
    <p>The calculation uses PDG lifetimes and Δm·c²/ℏ = ${atlas.kaonSplittingSI / 1e9} × 10⁹ s⁻¹. Probabilities are relative to the prepared population. Their sum is the surviving fraction. ${source('mesons')}</p>
    ${mapping('Arrow length and brightness give amplitude magnitude. The K⁰S arrow sets the phase reference and the K⁰L angle is its relative phase. Both meters use the entire initial population.')}`);
    const update = () => {
      const time = Number(by('kaon-time').value);
      const seconds = time * 1e-9;
      const a = Math.exp(-seconds/(2*short)), b = Math.exp(-seconds/(2*long));
      const initialPhase = by('kaon-preparation').value === 'anti' ? Math.PI : 0;
      const phase = initialPhase - atlas.kaonSplittingSI*seconds;
      const interference = 2*a*b*Math.cos(phase);
      const kaon = Math.max(0,(a*a+b*b+interference)/4);
      const anti = Math.max(0,(a*a+b*b-interference)/4);
      const degrees = (phase*180/Math.PI + 360) % 360;
      showKaonPhasor('short-kaon-phase', a/Math.SQRT2, 0);
      showKaonPhasor('long-kaon-phase', b/Math.SQRT2, degrees);
      by('observable').value = kaon;
      by('antikaon').value = anti;
      by('calc-output').textContent = `${time.toFixed(3)} ns · K⁰ ${(kaon*100).toFixed(1)}% · K̄⁰ ${(anti*100).toFixed(1)}%`;
    };
    by('kaon-preparation').addEventListener('change',update);
    by('kaon-time').addEventListener('input',update);
    update();
    return;
  }
  show(`<h3>Relative spin phase</h3><p class="formula">|ψ⟩ = (|↑z⟩ + e<sup>iφ</sup>|↓z⟩)/√2</p>
<p>A spin measurement along +x gives P(+x) = (1 + cos φ)/2. Changing the relative phase changes that probability. A common phase on both amplitudes leaves it unchanged.</p>
<div class="phase-dial" id="phase-dial" aria-hidden="true"><i></i><span>+x</span></div>
${controls('phase','Relative phase φ in degrees',0,360,0,1)}
<meter id="observable" min="0" max="1" aria-label="Probability of spin plus along x"></meter>
<button id="play-phase" type="button" aria-pressed="false">Sweep phase</button>
${mapping('The optional sweep changes a preparation parameter. Playback speed is a display setting, with no physical precession frequency assigned.')}`);
  const phase = by('phase'), play = by('play-phase');
  const update = () => {
    const angle = Number(phase.value), p = (1+Math.cos(angle*Math.PI/180))/2;
    by('phase-dial').style.setProperty('--phase', `${-angle}deg`);
    by('observable').value = p;
    by('calc-output').textContent = `φ = ${angle}° · P(+x) = ${(p*100).toFixed(1)}%`;
  };
  phase.addEventListener('input',update);
  play.addEventListener('click',() => {
    if (animation !== null) {
      stopPhase();
      play.textContent = 'Sweep phase';
      play.setAttribute('aria-pressed','false');
      return;
    }
    play.textContent = 'Pause sweep';
    play.setAttribute('aria-pressed','true');
    const initial = Number(phase.value);
    let start;
    function step(time) {
      start ??= time;
      phase.value = Math.round((initial + (time-start)*0.06)%360);
      update();
      animation = requestAnimationFrame(step);
    }
    animation = requestAnimationFrame(step);
  });
  update();
}
by('process').addEventListener('change',processView);
processView();

const rows = all.map(h=>[h.id,h.label,h.valence,h.charge,number(h.mass),
  h.life ? scientific(h.life)+' s' : h.width ? number(h.width)+' MeV width' :
    h.mode==='stable' ? 'Stable in context' : 'No single lifetime',label[h.mode],source(h.source)]);
for (const q of atlas.quarks) {
  for (const [id,name,charge] of [[q.id,q.label,q.charge3],[q.id+'bar',q.anti,-q.charge3]]) {
    rows.push([id,name,'Quark flavour',charge+'/3',number(q.mass)+' (MS̄ at 2 GeV)','Confined','Colour triplet or antitriplet',source('quarks')]);
  }
}
rows.push(['g','g','Gluon octet',0,'0 (Lagrangian)','Confined','Colour octet',source('qcd')]);
rows.push(['em','e⁻','Electron',-1,'0.510999','Stable in context','QCD colour singlet',source('constants')]);
rows.push(['nue','νₑ','Electron-neutrino flavour',0,'Flavour state','No single mass eigenstate','QCD colour singlet',source('weak')]);
by('particle-key').innerHTML = '<table><thead><tr>'+['ID','Particle','Flavour sketch','Charge / e','Mass / MeV/c²','Lifetime or width','Context','Source'].map(x=>`<th scope="col">${x}</th>`).join('')+'</tr></thead><tbody>'+
  rows.map(row=>`<tr id="particle-${row[0]}">${row.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')+'</tbody></table>';
by('sources').innerHTML = Object.keys(atlas.sources).map(key=>`<li>${source(key)}</li>`).join('');
