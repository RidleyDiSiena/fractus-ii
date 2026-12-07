const sources = {
  vortex: ["J. A. Mickley, C. Allton, R. Bignell and D. B. Leinweber, “Centre vortex evidence for a second finite-temperature QCD transition,” Phys. Rev. D 111, 034508 (2025).", "https://arxiv.org/abs/2411.19446"],
  hot: ["A. Bazavov et al. (HotQCD), “Chiral crossover in QCD at zero and non-zero chemical potentials,” Phys. Lett. B 795, 15–21 (2019).", "https://arxiv.org/abs/1812.08235"],
  ding: ["H.-T. Ding et al. (HotQCD), “Chiral Phase Transition Temperature in (2+1)-Flavor QCD,” Phys. Rev. Lett. 123, 062002 (2019).", "https://arxiv.org/abs/1903.04801"],
  phil: ["O. Philipsen, “Lattice Constraints on the QCD Chiral Phase Transition at Finite Temperature and Baryon Density,” Symmetry 13, 2079 (2021).", "https://arxiv.org/abs/2111.03590"],
  kara: ["R. Kara et al., “The upper right corner of the Columbia plot with staggered fermions,” PoS LATTICE2021, 185 (2022).", "https://arxiv.org/abs/2112.04192"],
  mono: ["M. Cardinali, M. D’Elia and A. Pasqui, “Thermal monopole condensation in QCD with physical quark masses,” Phys. Rev. D 104, 054504 (2021).", "https://arxiv.org/abs/2107.02745"],
  hanada: ["M. Hanada and H. Watanabe, “On Thermal Transition in QCD,” Prog. Theor. Exp. Phys. 2024, 043B02 (2024).", "https://doi.org/10.1093/ptep/ptae033"],
  inst: ["P. Petreczky, H.-P. Schadler and S. Sharma, “The topological susceptibility in finite temperature QCD and axion cosmology,” Phys. Lett. B 762, 498–505 (2016).", "https://arxiv.org/abs/1606.03145"],
  fast: ["G. Aarts et al., “Properties of the QCD thermal transition with Nf = 2+1 flavors of Wilson quark,” Phys. Rev. D 105, 034504 (2022).", "https://arxiv.org/abs/2007.04188"],
  digal: ["S. Digal, P. Petreczky and H. Satz, “Quarkonium feed-down and sequential suppression,” Phys. Rev. D 64, 094015 (2001), Table 3.", "https://arxiv.org/abs/hep-ph/0106017"],
  br17: ["S. Kim, P. Petreczky and A. Rothkopf, “High statistics study of in-medium S- and P-wave quarkonium states in lattice non-relativistic QCD,” Nucl. Phys. A 967, 605–608 (2017).", "https://arxiv.org/abs/1704.05221"],
  br15: ["S. Kim, P. Petreczky and A. Rothkopf, “Lattice NRQCD study on in-medium bottomonium spectra using a novel Bayesian reconstruction approach,” arXiv:1411.3137 (2014).", "https://arxiv.org/abs/1411.3137"],
  mem: ["G. Aarts et al., “The bottomonium spectrum at finite temperature from Nf = 2+1 lattice QCD,” JHEP 07, 097 (2014).", "https://arxiv.org/abs/1402.6210"],
  extended: ["H.-T. Ding et al., “In-medium bottomonium properties from lattice NRQCD calculations with extended meson operators,” JHEP 05, 149 (2025), with downloadable figure data.", "https://arxiv.org/abs/2501.11257"],
  jamal: ["M. Y. Jamal, F.-P. Li, L.-G. Pang and G.-Y. Qin, “Melting of heavy quarkonia in QGP using deep neural networks,” Phys. Rev. C 113, 034915 (2026), Table 1.", "https://arxiv.org/abs/2509.14970"],
  pure: ["J. A. Mickley, W. Kamleh and D. B. Leinweber, “Centre vortex geometry at finite temperature,” Phys. Rev. D 110, 034516 (2024).", "https://arxiv.org/abs/2405.10670"],
  pureShort: ["J. A. Mickley, W. Kamleh and D. B. Leinweber, “SU(3) centre vortex geometry at finite temperature,” PoS QCHSC24 (2025).", "https://arxiv.org/abs/2503.22153"],
  glue: ["C. J. Morningstar and M. Peardon, “The glueball spectrum from an anisotropic lattice study,” Phys. Rev. D 60, 034509 (1999), Table VII.", "https://arxiv.org/abs/hep-lat/9901004"],
  glueRanges: ["Y. Huang, “Discovery of a Glueball-like particle X(2370) at BESIII,” arXiv:2503.13286 (2025), Fig. 1 and accompanying lattice compilation.", "https://arxiv.org/abs/2503.13286"],
  bes: ["M. Ablikim et al. (BESIII), “Determination of Spin-Parity Quantum Numbers of X(2370) as 0⁻⁺ from J/ψ → γK⁰ₛK⁰ₛη′,” Phys. Rev. Lett. 132, 181901 (2024).", "https://doi.org/10.1103/PhysRevLett.132.181901"],
  yang: ["Y.-B. Yang et al., “Proton Mass Decomposition from the QCD Energy Momentum Tensor,” Phys. Rev. Lett. 121, 212001 (2018).", "https://arxiv.org/abs/1808.08677"],
  pdg: ["F. Takahashi et al. (Particle Data Group), light-quark listings, Review of Particle Physics, Int. J. Mod. Phys. A 41, 2630011 (2026).", "https://pdg.lbl.gov/2026/listings/rpp2026-list-light-quarks.pdf"]
};

const methods = { lattice: "Lattice simulation", potential: "Lattice-informed model", effective: "Effective model", experiment: "Experiment", compilation: "Lattice literature" };
const masses = {
  physical: "Physical", heavy: "Heavier than physical", glue: "Pure glue",
  chiral: "Chiral limit", mixed: "Mixed ensembles", na: "Physical spectrum"
};
const confidence = { established: "Established", reported: "Reported", model: "Model estimate" };

function result(label, value, note, method, mass, certainty, refs, plot = {}) {
  return { label, value, note, method, mass, certainty, refs, ...plot };
}

const columbia = [
  result("Physical point", "156.5 ± 1.5 MeV", "Smooth crossover at physical pion and kaon masses.", "lattice", "physical", "established", ["hot"], {xy:[216, 211]}),
  result("Massless u, d", "132 (+3, −6) MeV", "Physical strange mass. Chiral-limit extrapolation uses critical scaling. The order is under study.", "lattice", "chiral", "reported", ["ding", "phil"], {xy:[75, 211]}),
  result("Infinite quark masses", "≈290 MeV", "First-order pure SU(3) transition associated with Z(3) center symmetry.", "lattice", "glue", "established", ["vortex"], {xy:[604, 48]}),
  result("Heavy critical boundary", "Mass under study", "Expected second-order Z(2) boundary. The three-flavor critical mass in Kara et al. is at fixed lattice spacing.", "lattice", "heavy", "reported", ["kara", "phil"], {xy:[492, 101]}),
  result("Three massless flavors", "Unsettled", "The putative first-order region shrinks on finer lattices and may vanish.", "lattice", "chiral", "reported", ["phil"], {xy:[75, 326]})
];

const thresholds = [
  result("Pure SU(3)", "≈290 MeV", "Single first-order deconfinement transition. No dynamical quarks.", "lattice", "glue", "established", ["vortex"], { t:290 }),
  result("Chiral limit", "132 (+3, −6) MeV", columbia[1].note, "lattice", "chiral", "reported", ["ding"], { t:132, error:[126,135] }),
  result("Physical crossover", "156.5 ± 1.5 MeV", columbia[0].note, "lattice", "physical", "established", ["hot"], { t:156.5, error:[155,158] }),
  result("FASTSUM chiral", "167 ± 3 MeV", "Chiral crossover at pion mass 239 ± 1 MeV.", "lattice", "heavy", "reported", ["fast", "vortex"], { t:167, error:[164,170] }),
  result("FASTSUM vortices", "321 ± 6 MeV", "Inflection-point fit at the same pion mass, about 1.9 × the ensemble’s chiral scale. Gauge-projected vortex observable.", "lattice", "heavy", "reported", ["vortex"], { t:321, error:[315,327] }),
  result("Monopole condensation", "≈275 MeV", "Thermal wrapping fit after Abelian projection.", "lattice", "physical", "reported", ["mono"], { t:275 }),
  result("Partial deconfinement", "≈174–348 MeV", "Approximate bracket between sampled temperatures using Polyakov lines and topology. The light sea quarks are heavier than physical.", "lattice", "heavy", "reported", ["hanada", "vortex"], { span:[174,348] }),
  result("Dilute instanton gas", "≳250 MeV", "Approximate onset of agreement for topological susceptibility. Includes near-physical and heavier light-mass results.", "lattice", "mixed", "reported", ["inst", "vortex"], { t:250, bound:"right" }),
  result("Second-scale proposals", "≈200–500 MeV", "Literature spread across observables and ensembles.", "compilation", "mixed", "reported", ["vortex"], { span:[200,500] })
];

const ladder = [
  result("χc(1P)", "≲190 MeV", "Possible disappearance below the indicated temperature. Bayesian spectral reconstruction (BR).", "lattice", "heavy", "reported", ["br17"], { t:190, bound:"left", shape:"circle" }),
  result("χb(1P)", "≈270 MeV", "Disappearance of the reconstructed signal (BR).", "lattice", "heavy", "reported", ["br17"], { t:270, shape:"circle" }),
  result("χb₁(1P)", "≥249 MeV", "Signal survives to the study’s highest temperature (BR).", "lattice", "heavy", "reported", ["br15"], { t:249, bound:"right", shape:"circle" }),
  result("χb(1P)", "Just above T꜀", "Dissociation just above the crossover in maximum entropy spectra. The Table 1 runs immediately below and above T꜀ are at 176 and 201 MeV. Pion mass ≈400 MeV.", "lattice", "heavy", "reported", ["mem"], { span:[176,201], shape:"triangle", ratio:[0.95,1.09] }),
  result("J/ψ", "≈245 MeV", "Possible remnant up to this temperature (BR).", "lattice", "heavy", "reported", ["br17"], { t:245, bound:"right", shape:"circle" }),
  result("J/ψ", "1.10 T꜀", "Dissociation in the screened potential. Three degenerate sea quarks with m/T = 0.4. Table 3 gives a ratio.", "potential", "heavy", "model", ["digal"], { ratio:[1.1], shape:"square" }),
  result("ηb(1S) / Υ(1S)", "≥352 MeV", "Ground-state S-wave survival to the hottest ensemble in this maximum entropy study. Its 1.90 T꜀ endpoint is summarised as ≈2 T꜀. Pion mass ≈400 MeV.", "lattice", "heavy", "reported", ["mem"], { t:352, bound:"right", ratio:[1.90], shape:"triangle" }),
  result("Υ(1S)", "≈400 MeV", "Possible remnant up to this temperature (BR).", "lattice", "heavy", "reported", ["br17"], { t:400, bound:"right", shape:"circle" }),
  result("Υ(1S)", "≥249 MeV", "Signal survives to the study’s highest temperature (BR).", "lattice", "heavy", "reported", ["br15"], { t:249, bound:"right", shape:"circle" }),
  result("Υ(1S)", "2.31 T꜀", "Dissociation in the screened potential. Table 3 gives 2.31.", "potential", "heavy", "model", ["digal"], { ratio:[2.31], shape:"square" }),
  result("Υ(1S)", "1.38–1.99 T꜀", "Two criteria in the neural-network-informed potential. The model uses T꜀ = 150 MeV.", "potential", "physical", "model", ["jamal"], { span:[207,298.5], ratio:[1.38,1.99], tc:150, shape:"diamond" }),
  result("Bottomonium series", "133–250 MeV", "Coverage for Υ(1S–3S) and χb(1P–2P). Masses consistent with vacuum values, with nonzero thermal widths. Light-to-strange mass ratio 1/20.", "lattice", "heavy", "reported", ["extended"], { span:[133,250], shape:"cross" })
];

const geometry = [
  result("Spatial vortex density", "1.9 → 0.6 fm⁻²", "Spatial slices expose space–time plaquettes.", "lattice", "glue", "reported", ["pure", "pureShort"], { before:1.9, after:0.6, unit:"fm⁻²" }),
  result("Temporal vortex density", "1.8 → 1.2 fm⁻²", "Temporal slices hold Euclidean time fixed.", "lattice", "glue", "reported", ["pure", "pureShort"], { before:1.8, after:1.2, unit:"fm⁻²" }),
  result("Spatial branching density", "≈2.9 → ≈0.5 fm⁻³", "Approximate values across the pure-glue transition.", "lattice", "glue", "reported", ["pure", "pureShort"], { before:2.9, after:0.5, unit:"fm⁻³" }),
  result("Spatial percolating cluster", "Present → absent", "Percolation through the spatial slice is lost.", "lattice", "glue", "reported", ["pure", "pureShort"])
];

const glueballs = [
  result("Scalar range", "1300–2000 MeV", "Range across the lattice studies collected by Huang.", "compilation", "mixed", "reported", ["glueRanges"], { span:[1300,2000] }),
  result("Scalar 0⁺⁺", "1730 ± 50 ± 80 MeV", "First error statistical. Second from setting the scale.", "lattice", "glue", "reported", ["glue"], { t:1730, error:[1636,1824] }),
  result("Tensor range", "2200–2800 MeV", "Range across the lattice studies collected by Huang.", "compilation", "mixed", "reported", ["glueRanges"], { span:[2200,2800] }),
  result("Tensor 2⁺⁺", "2400 ± 25 ± 120 MeV", "Same quenched spectrum and scale convention.", "lattice", "glue", "reported", ["glue"], { t:2400, error:[2277,2523] }),
  result("Pseudoscalar range", "2300–3000 MeV", "Range across the lattice studies collected by Huang.", "compilation", "mixed", "reported", ["glueRanges"], { span:[2300,3000] }),
  result("Pseudoscalar 0⁻⁺", "2590 ± 40 ± 130 MeV", "Same quenched spectrum and scale convention.", "lattice", "glue", "reported", ["glue"], { t:2590, error:[2454,2726] }),
  result("BESIII X(2370)", "2395 ± 11 (+26, −94) MeV", "Statistical and systematic errors in the 2024 channel. Jᴾᶜ = 0⁻⁺. Glueball interpretation remains open.", "experiment", "na", "reported", ["bes"], { t:2395, error:[2300,2423], shape:"diamond" })
];

const proton = [
  result("Quark mass terms", "9 ± 2%", "Scalar matrix elements for u, d and s in one lattice decomposition.", "lattice", "physical", "reported", ["yang"], { t:9 }),
  result("Quark energy", "32 ± 4 ± 4%", "Quark energy in the paper’s mass sum rule.", "lattice", "physical", "reported", ["yang"], { t:32 }),
  result("Gluon field energy", "36 ± 5 ± 4%", "Gluon field energy in the same convention.", "lattice", "physical", "reported", ["yang"], { t:36 }),
  result("Trace anomaly term", "23 ± 1 ± 1%", "One quarter of the trace anomaly contribution under this decomposition.", "lattice", "physical", "reported", ["yang"], { t:23 })
];
