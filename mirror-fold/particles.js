// Canonical inputs for the offline page. Masses are in GeV and lanes follow the
// W-manifold layout. The page exports the resolved records as a JSON data file.
const mirrorFoldData = (() => {
  const pivot = 172.56;
  const hinges = [
    { id: "top-like", mass_gev: pivot,
      assumption: "Each aligned pair uses the same top-like Dirac mass. With one Higgs doublet and v = 246 GeV, this corresponds to an illustrative neutrino Yukawa coupling of about 0.99." },
    { id: "larger-dirac", mass_gev: 500,
      assumption: "Use a larger common Dirac mass and the same light spectrum. With one Higgs doublet and v = 246 GeV, this would take a neutrino Yukawa coupling of about 2.9. This is a tree-level comparison." }
  ];
  const references = {
    pdg: ["Particle Data Group (2026)", "https://pdg.lbl.gov/2026/listings/particle_properties.html"],
    oscillation: ["PDG · Neutrino masses, mixing and oscillations (2025 update)", "https://pdg.lbl.gov/2025/reviews/rpp2025-rev-neutrino-mixing.pdf"],
    ew: ["PDG · Top quark and the electroweak scale (2026)", "https://pdg.lbl.gov/2026/reviews/rpp2026-rev-top-quark.pdf"],
    minkowski: ["Minkowski (1977)", "https://doi.org/10.1016/0370-2693(77)90435-X"],
    yanagida: ["Yanagida (1979 workshop, 1980 journal treatment)", "https://doi.org/10.1143/PTP.64.3.1103"],
    grs: ["Gell-Mann, Ramond and Slansky (1979)", "https://arxiv.org/abs/1306.4669"],
    glashow: ["Glashow (1979 lectures, 1980 proceedings)", "https://inspirehep.net/literature/144466"],
    ms80: ["Mohapatra and Senjanović (1980)", "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.44.912"],
    ps: ["Pati and Salam (1974)", "https://doi.org/10.1103/PhysRevD.10.275"],
    mp: ["Mohapatra and Pati (1975)", "https://doi.org/10.1103/PhysRevD.11.2558"],
    sm: ["Senjanović and Mohapatra (1975)", "https://doi.org/10.1103/PhysRevD.12.1502"],
    mw: ["Magg and Wetterich (1980)", "https://doi.org/10.1016/0370-2693(80)90825-4"],
    sv: ["Schechter and Valle (1980)", "https://doi.org/10.1103/PhysRevD.22.2227"],
    lsw: ["Lazarides, Shafi and Wetterich (1981)", "https://doi.org/10.1016/0550-3213(81)90354-0"],
    ms81: ["Mohapatra and Senjanović (1981)", "https://doi.org/10.1103/PhysRevD.23.165"],
    scalar: ["Maiezza, Senjanović and Vasquez · Left-right Higgs spectrum (2017)", "https://arxiv.org/abs/1612.09146"],
    flavor: ["Maiezza, Nemevšek and Nesti · Perturbativity and scalar mass scales (2016)", "https://doi.org/10.1103/PhysRevD.94.035008"],
    fy: ["Fukugita and Yanagida · Leptogenesis (1986)", "https://inspirehep.net/literature/226949"],
    duality: ["Akhmedov and Frigerio · Left-right seesaw duality (2006)", "https://arxiv.org/abs/hep-ph/0509299"]
  };
  const groups = {
    standard: ["Established physics", ["pdg", "oscillation", "ew"]],
    seesaw: ["Type I seesaw", ["minkowski", "yanagida", "grs", "glashow", "ms80"]],
    gauge: ["Left-right gauge symmetry", ["ps", "mp", "sm"]],
    triplet: ["Left-right triplet and type II seesaw lineage", ["mw", "sv", "lsw", "ms81"]],
    bidoublet: ["Left-right scalar bidoublet", ["ps", "mp", "sm", "ms81", "scalar", "flavor"]],
    context: ["Leptogenesis and the two-term seesaw", ["fy", "duality"]]
  };
  const gaps = {
    paired: ["Model", "Seesaw image", "This pair reflects exactly in the aligned type I benchmark. The heavy state has yet to be observed."],
    chiral: ["Geometric extrapolation", "Mirror position", "Gold dashes trace where a lower charged fermion would land if reflected across the chosen hinge. The charged fermion already has left- and right-chiral components linked by its Dirac mass."],
    unseen: ["Model", "Unobserved seesaw partner", "The aligned seesaw supplies the pair. In a left-right realization, symmetry breaking can make the right-handed Majorana state heavy. Its mass and detectability depend on the model."],
    unpaired: ["Model", "Unpaired by the mass fold", "Left-right breaking can make this state heavy. The neutrino seesaw supplies no light mass image for it."],
    massless: ["Established + Unknown", "Zero mass lies off the log axis", "The Standard Model has this massless gauge field. A finite reflected mass is undefined and this fold gives no separate partner."],
    hinge: ["Established", "Electroweak band", "This state sits in the electroweak reference band, which gathers masses set by the electroweak vacuum value and their respective couplings."],
    open: ["Unknown", "Other states are open", "Additional states and their possible masses depend on the theory. The marker leaves both open."]
  };
  const colors = { quark: "#e8b273", lepton: "#79d9db", neutrino: "#d7ccff", gauge: "#e4efff", scalar: "#f6a9dc" };
  const known = [
    ["t", "t", "t̄", "Top quark", 172.56, .70, "quark", "hinge", "chiral", "#cbd5e7", "Direct reconstruction. The reference value also sets the example Dirac pivot."],
    ["H", "h", null, "Higgs boson", 125.20, 0, "scalar", "hinge", "hinge", "#f0e5d1", "The SM-like Higgs sits in the electroweak band. The triplet and bidoublet scalars have distinct field roles."],
    ["Z", "Z", null, "Z boson", 91.1876, 0, "gauge", "hinge", "hinge", "#ef8bb6", "Z′ is an extra neutral gauge boson in left-right theory."],
    ["Wm", "W⁻", "W⁺", "W boson", 80.3692, -.49, "gauge", "hinge", "hinge", "#8bb8ff", "Wᵣ is a gauge analogue in left-right theory."],
    ["b", "b", "b̄", "Bottom quark", 4.183, -.76, "quark", "bottom", "chiral", null, "MS-bar mass at its own scale."],
    ["taum", "τ⁻", "τ⁺", "Tau", 1.77693, -.39, "lepton", "bottom", "chiral", "#c294fd"],
    ["c", "c", "c̄", "Charm quark", 1.273, .68, "quark", "bottom", "chiral", null, "MS-bar mass at its own scale."],
    ["mum", "μ⁻", "μ⁺", "Muon", .1056583755, -.32, "lepton", "bottom", "chiral", "#69d6ad"],
    ["s", "s", "s̄", "Strange quark", .0935, -.62, "quark", "bottom", "chiral", null, "MS-bar mass at 2 GeV."],
    ["d", "d", "d̄", "Down quark", .00470, -.72, "quark", "bottom", "chiral", null, "MS-bar mass at 2 GeV."],
    ["u", "u", "ū", "Up quark", .00216, .80, "quark", "bottom", "chiral", null, "MS-bar mass at 2 GeV."],
    ["em", "e⁻", "e⁺", "Electron", .00051099895, -.28, "lepton", "bottom", "chiral"],
    ["gamma", "γ", null, "Photon", 0, 0, "gauge", "bottom", "massless", null, "Massless in the Standard Model."],
    ["g", "g", null, "Gluon", 0, 0, "gauge", "bottom", "massless", null, "Eight massless QCD gauge fields. Confinement precludes a free gluon mass measurement."]
  ];
  const particles = known.map(([id, label, conjugate, name, mass_gev, lane, kind, side, gap, color, note]) => ({
    id, label, conjugate, name, mass_gev, lane, kind, side, gap, color: color ?? colors[kind],
    status: "established", mass_basis: mass_gev ? "W manifold PDG snapshot" : "Standard Model massless gauge field",
    group: "standard", note: note ?? ""
  }));
  const lightest = .027;
  const splittings = [0, 7.4e-5, 2.5e-3];
  const lanes = [.20, .35, .52];
  for (const [index, digit] of [..."₁₂₃"].entries()) {
    const number = index + 1;
    const light = Math.sqrt(lightest ** 2 + splittings[index]) * 1e-9;
    const common = { conjugate: null, lane: lanes[index], kind: "neutrino", color: colors.neutrino };
    particles.push({
      ...common, id: "nu" + number, pair: "N" + number, label: "ν" + digit, name: "Light neutrino " + number,
      side: "bottom", status: "established", group: "standard", gap: "paired", mass_gev: light,
      mass_basis: "Illustrative absolute mass with oscillation splittings", mass_range: "Absolute mass unresolved.",
      note: "A mass eigenstate. The three weak flavour states are mixtures of mass eigenstates."
    }, {
      ...common, id: "N" + number, pair: "nu" + number, label: "N" + digit, name: "Heavy neutrino " + number,
      side: "top", status: "proposed", group: "seesaw", gap: "unseen", mass_gev: pivot ** 2 / light,
      mass_basis: "Derived type I benchmark", mass_range: "Theory-dependent. Other sterile-neutrino scenarios span much lower scales.",
      note: "Mostly right-handed Majorana mass eigenstate in this aligned example. Indices follow the light state each N reflects onto."
    });
  }
  const proposed = [
    ["WR", "Wᵣ⁻", "Wᵣ⁺", "Right-handed W", 8e14, -.80, "gauge", "gauge",
     "A charged right-handed gauge boson. Its mass and the heavy neutrino masses depend on separate couplings. Its benchmark mass stays fixed when the Dirac input changes."],
    ["ZR", "Z′", null, "Extra neutral gauge boson", 2e15, -.44, "gauge", "gauge",
     "Its mass depends on the gauge couplings and breaking sector. The ratio of 2.5 drawn here is a scenario choice from the handoff."],
    ["D0", "Δᵣ⁰", null, "Right-handed neutral triplet scalar", 3e14, -.15, "scalar", "triplet",
     "The neutral right-triplet vacuum value helps generate Wᵣ and Z′ masses and gives heavy neutrinos Majorana masses through Yukawa couplings. The plotted scalar mass is a free benchmark."],
    ["Dpp", "Hᵣ⁺⁺", "Hᵣ⁻⁻", "Right-handed doubly charged scalar", 1e13, -.58, "scalar", "triplet",
     "The right triplet contains a doubly charged physical scalar. In the minimal benchmark the singly charged right-triplet direction is mostly eaten by Wᵣ. The left triplet can supply the direct type II term."],
    ["BH", "H", null, "Extra CP-even bidoublet Higgs", 2e4, -.90, "scalar", "bidoublet",
     "This heavy bidoublet-like scalar can mediate flavour-changing processes. The illustrated mass is a free choice."],
    ["BA", "A", null, "Extra CP-odd bidoublet Higgs", 2.4e4, 0, "scalar", "bidoublet",
     "The pseudoscalar label assumes a CP-conserving spectrum. The illustrated mass is a free choice."],
    ["BC", "H⁻", "H⁺", "Extra charged bidoublet Higgs", 2.2e4, -.53, "scalar", "bidoublet",
     "Predominantly bidoublet-like in the minimal decoupling picture. The illustrated mass is a free choice."]
  ];
  for (const [id, label, conjugate, name, mass_gev, lane, kind, group, note] of proposed) {
    particles.push({
      id, label, conjugate, name, mass_gev, lane, kind, side: "top", status: "proposed", group, note, gap: "unpaired",
      color: colors[kind], mass_basis: "Illustrative placement only", mass_range: "Unknown, model-dependent."
    });
  }
  for (const particle of particles) {
    const ids = groups[particle.group][1];
    const attribution = particle.group === "bidoublet" ? ids.slice(0, 4) : ids;
    particle.proposer = particle.status === "proposed" ? attribution.map(id => references[id][0]) : [];
    particle.source_ids = ids;
    particle.gap_reason = gaps[particle.gap][2];
  }
  return {
    pivot_gev: pivot, electroweak_vev_gev: 246,
    hinges,
    origin: "../w-manifold/data/{layout,particles}.yaml",
    benchmark: {
      ordering: "normal", lightest_ev: lightest, delta_m21_squared_ev2: splittings[1], delta_m31_squared_ev2: splittings[2],
      alignment: "Common diagonal Dirac input at the top-quark reference mass. Extra left-right masses are independent illustrative choices."
    },
    references, groups, gaps, particles
  };
})();
