// Generated from atlas.json by build.py.
globalThis.qcdAtlas = (function freeze(value) {
  if (value && typeof value === "object") {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }
  return value;
})({
  "version": 1,
  "edition": "PDG 2025 update",
  "units": {
    "mass": "MeV/c²",
    "width": "MeV",
    "lifetime": "s",
    "scale": "MeV"
  },
  "hbar": 6.582119569e-22,
  "kaonSplittingSI": 5293000000.0,
  "sources": {
    "qcd": [
      "PDG 2025 · Quantum Chromodynamics",
      "https://pdg.lbl.gov/2025/reviews/rpp2025-rev-qcd.pdf"
    ],
    "quarks": [
      "PDG 2025 · Quark summary",
      "https://pdg.lbl.gov/2025/tables/rpp2025-sum-quarks.pdf"
    ],
    "running": [
      "PDG 2025 · Quark masses",
      "https://pdg.lbl.gov/2025/reviews/rpp2025-rev-quark-masses.pdf"
    ],
    "mesons": [
      "PDG 2025 · Meson summary",
      "https://pdg.lbl.gov/2025/tables/rpp2025-sum-mesons.pdf"
    ],
    "baryons": [
      "PDG 2025 · Baryon summary",
      "https://pdg.lbl.gov/2025/tables/rpp2025-sum-baryons.pdf"
    ],
    "neutron": [
      "PDG 2025 · Neutron properties",
      "https://pdg.lbl.gov/2025/AtomicNuclearProperties/neutron.html"
    ],
    "constants": [
      "PDG 2025 · Physical constants",
      "https://pdg.lbl.gov/2025/reviews/rpp2025-rev-phys-constants.pdf"
    ],
    "helium": [
      "CIAAW · Isotopic composition of helium",
      "https://ciaaw.org/helium.htm"
    ],
    "nuclear": [
      "Epelbaum 2024 · Chiral symmetry and nuclear interactions",
      "https://link.springer.com/article/10.1007/s00601-024-01918-0"
    ],
    "dressed": [
      "Bowman et al. 2005 · Landau-gauge quark propagator",
      "https://arxiv.org/abs/hep-lat/0501019"
    ],
    "mass": [
      "Yang et al. 2018 · QCD energy–momentum tensor",
      "https://doi.org/10.1103/PhysRevLett.121.212001"
    ],
    "be": [
      "ENSDF · ⁷Be electron capture, August 2001 evaluation",
      "https://www.nndc.bnl.gov/ensnds/7/Li/ec_decay.pdf"
    ],
    "f": [
      "ENSDF · ¹⁸F positron emission, October 1994 evaluation",
      "https://www.nndc.bnl.gov/ensnds/18/O/ec_decay.pdf"
    ],
    "beta": [
      "NNDC · Beta decay and atomic-mass Q conventions",
      "https://www.nndc.bnl.gov/nudat3/help/betadecay.jsp"
    ],
    "weak": [
      "PDG 2025 · Standard Model electroweak review",
      "https://pdg.lbl.gov/2025/reviews/rpp2025-rev-standard-model.pdf"
    ],
    "pionPlus": [
      "PDG 2025 · Charged pion",
      "https://pdg.lbl.gov/2025/tables/rpp2025-sum-mesons.pdf#page=1"
    ],
    "pionZero": [
      "PDG 2025 · Neutral pion",
      "https://pdg.lbl.gov/2025/tables/rpp2025-sum-mesons.pdf#page=2"
    ],
    "etaModes": [
      "PDG 2025 · η",
      "https://pdg.lbl.gov/2025/tables/rpp2025-sum-mesons.pdf#page=3"
    ],
    "rhoModes": [
      "PDG 2025 · ρ(770)",
      "https://pdg.lbl.gov/2025/tables/rpp2025-sum-mesons.pdf#page=4"
    ],
    "omegaModes": [
      "PDG 2025 · ω(782)",
      "https://pdg.lbl.gov/2025/tables/rpp2025-sum-mesons.pdf#page=5"
    ],
    "phiModes": [
      "PDG 2025 · ϕ(1020)",
      "https://pdg.lbl.gov/2025/tables/rpp2025-sum-mesons.pdf#page=7"
    ],
    "kaonPlus": [
      "PDG 2025 · Charged kaon",
      "https://pdg.lbl.gov/2025/tables/rpp2025-sum-mesons.pdf#page=27"
    ],
    "kaonShort": [
      "PDG 2025 · Short neutral kaon",
      "https://pdg.lbl.gov/2025/tables/rpp2025-sum-mesons.pdf#page=30"
    ],
    "kaonLong": [
      "PDG 2025 · Long neutral kaon",
      "https://pdg.lbl.gov/2025/tables/rpp2025-sum-mesons.pdf#page=32"
    ],
    "lambdaModes": [
      "PDG 2025 · Λ",
      "https://pdg.lbl.gov/2025/tables/rpp2025-sum-baryons.pdf#page=22"
    ],
    "pseudoscalar": [
      "PDG 2025 · Leptonic decays of charged pseudoscalar mesons",
      "https://pdg.lbl.gov/2025/reviews/rpp2025-rev-pseudoscalar-meson-decay-cons.pdf"
    ],
    "etaIsospin": [
      "Colangelo et al. · Dispersive analysis of η → 3π",
      "https://doi.org/10.1140/epjc/s10052-018-6377-9"
    ],
    "ps": [
      "Pati and Salam 1974 · Lepton number as the fourth colour",
      "https://doi.org/10.1103/PhysRevD.10.275"
    ]
  },
  "quarks": [
    {
      "id": "u",
      "label": "u",
      "anti": "ū",
      "mass": 2.16,
      "uncertainty": 0.07,
      "charge3": 2
    },
    {
      "id": "d",
      "label": "d",
      "anti": "d̄",
      "mass": 4.7,
      "uncertainty": 0.07,
      "charge3": -1
    },
    {
      "id": "s",
      "label": "s",
      "anti": "s̄",
      "mass": 93.5,
      "uncertainty": 0.8,
      "charge3": -1
    }
  ],
  "hadrons": [
    {
      "id": "pi0",
      "label": "π⁰",
      "family": "Pions",
      "valence": "(uū − dd̄)/√2",
      "charge": 0,
      "mass": 134.9768,
      "life": 8.43e-17,
      "mode": "electromagnetic",
      "decay": "Mostly γγ",
      "source": "mesons"
    },
    {
      "id": "pic",
      "label": "π±",
      "family": "Pions",
      "valence": "ud̄ / dū",
      "charge": "±1",
      "mass": 139.57039,
      "life": 2.6033e-08,
      "mode": "weak",
      "decay": "Mostly μ± and its neutrino or antineutrino",
      "source": "mesons"
    },
    {
      "id": "kc",
      "label": "K±",
      "family": "Kaons",
      "valence": "us̄ / sū",
      "charge": "±1",
      "mass": 493.677,
      "life": 1.238e-08,
      "mode": "weak",
      "decay": "Several weak decay modes",
      "source": "mesons"
    },
    {
      "id": "k0",
      "label": "K⁰ / K̄⁰",
      "family": "Kaons",
      "valence": "ds̄ / sd̄",
      "charge": 0,
      "mass": 497.611,
      "mode": "mixed",
      "decay": "Strangeness flavour states. Their propagation contains both K⁰S and K⁰L.",
      "source": "mesons"
    },
    {
      "id": "ks",
      "label": "K⁰S",
      "family": "Kaons",
      "valence": "K⁰ and K̄⁰ mixture",
      "charge": 0,
      "mass": 497.611,
      "life": 8.954e-11,
      "mode": "weak",
      "decay": "Mostly two pions. Listed mean life assumes CPT.",
      "source": "mesons"
    },
    {
      "id": "kl",
      "label": "K⁰L",
      "family": "Kaons",
      "valence": "K⁰ and K̄⁰ mixture",
      "charge": 0,
      "mass": 497.611,
      "life": 5.116e-08,
      "mode": "weak",
      "decay": "Semileptonic and multipion channels",
      "source": "mesons"
    },
    {
      "id": "eta",
      "label": "η",
      "family": "Other mesons",
      "valence": "Light isoscalar mixture with ss̄",
      "charge": 0,
      "mass": 547.862,
      "width": 0.00131,
      "mode": "mixed",
      "decay": "γγ and isospin-breaking three-pion modes",
      "source": "mesons"
    },
    {
      "id": "rhoc",
      "label": "ρ±",
      "family": "Other mesons",
      "valence": "ud̄ / dū",
      "charge": "±1",
      "mass": 775.11,
      "width": 149.1,
      "mode": "strong",
      "decay": "Broad strong resonance. Breit–Wigner mass and width.",
      "source": "mesons"
    },
    {
      "id": "rho0",
      "label": "ρ⁰",
      "family": "Other mesons",
      "valence": "(uū − dd̄)/√2",
      "charge": 0,
      "mass": 775.26,
      "width": 147.4,
      "mode": "strong",
      "decay": "Broad strong resonance. Breit–Wigner mass and width.",
      "source": "mesons"
    },
    {
      "id": "omega",
      "label": "ω",
      "family": "Other mesons",
      "valence": "Mainly (uū + dd̄)/√2",
      "charge": 0,
      "mass": 782.66,
      "width": 8.68,
      "mode": "strong",
      "decay": "Mostly three pions",
      "source": "mesons"
    },
    {
      "id": "p",
      "label": "p",
      "family": "Nucleons",
      "valence": "uud",
      "charge": 1,
      "mass": 938.27208943,
      "mode": "stable",
      "decay": "Free proton. No decay observed.",
      "source": "constants"
    },
    {
      "id": "n",
      "label": "n",
      "family": "Nucleons",
      "valence": "udd",
      "charge": 0,
      "mass": 939.56542194,
      "life": 878.4,
      "lifeUncertainty": 0.5,
      "mode": "weak",
      "decay": "Free neutron mean life. In stable ⁴He, neutron β⁻ conversion is energetically forbidden.",
      "source": "neutron",
      "massSource": "constants"
    },
    {
      "id": "phi",
      "label": "ϕ",
      "family": "Other mesons",
      "valence": "Mainly ss̄",
      "charge": 0,
      "mass": 1019.46,
      "width": 4.249,
      "mode": "strong",
      "decay": "Mostly kaon pairs",
      "source": "mesons"
    },
    {
      "id": "lambda",
      "label": "Λ",
      "family": "Other baryons",
      "valence": "uds",
      "charge": 0,
      "mass": 1115.683,
      "life": 2.617e-10,
      "mode": "weak",
      "decay": "Mostly Nπ",
      "source": "baryons"
    }
  ],
  "relationships": {
    "portraits": {
      "pi0": {
        "spin": 0,
        "flavour": "(uū − dd̄)/√2",
        "source": "pionZero"
      },
      "pic": {
        "spin": 0,
        "flavour": "ud̄ / dū",
        "source": "pionPlus"
      },
      "kc": {
        "spin": 0,
        "flavour": "us̄ / sū",
        "source": "kaonPlus"
      },
      "k0": {
        "spin": 0,
        "flavour": "ds̄ / sd̄ sector",
        "source": "kaonShort"
      },
      "ks": {
        "spin": 0,
        "flavour": "ds̄ / sd̄ sector",
        "source": "kaonShort"
      },
      "kl": {
        "spin": 0,
        "flavour": "ds̄ / sd̄ sector",
        "source": "kaonLong"
      },
      "eta": {
        "spin": 0,
        "flavour": "Light and strange isoscalar mixture",
        "source": "etaModes"
      },
      "rhoc": {
        "spin": 1,
        "flavour": "ud̄ / dū",
        "source": "rhoModes"
      },
      "rho0": {
        "spin": 1,
        "flavour": "(uū − dd̄)/√2",
        "source": "rhoModes"
      },
      "omega": {
        "spin": 1,
        "flavour": "Mainly (uū + dd̄)/√2",
        "source": "omegaModes"
      },
      "phi": {
        "spin": 1,
        "flavour": "Mainly ss̄",
        "source": "phiModes"
      },
      "p": {
        "spin": 0.5,
        "flavour": "uud",
        "source": "baryons"
      },
      "n": {
        "spin": 0.5,
        "flavour": "udd",
        "source": "baryons"
      },
      "lambda": {
        "spin": 0.5,
        "flavour": "uds",
        "source": "lambdaModes"
      }
    },
    "products": {
      "gamma": [
        "γ",
        0
      ],
      "em": [
        "e⁻",
        -1
      ],
      "ep": [
        "e⁺",
        1
      ],
      "mup": [
        "μ⁺",
        1
      ],
      "mum": [
        "μ⁻",
        -1
      ],
      "nue": [
        "νₑ",
        0
      ],
      "nuebar": [
        "ν̄ₑ",
        0
      ],
      "numu": [
        "νμ",
        0
      ],
      "numubar": [
        "ν̄μ",
        0
      ],
      "pi0": [
        "π⁰",
        0,
        "pi0"
      ],
      "pip": [
        "π⁺",
        1,
        "pic"
      ],
      "pim": [
        "π⁻",
        -1,
        "pic"
      ],
      "kp": [
        "K⁺",
        1,
        "kc"
      ],
      "km": [
        "K⁻",
        -1,
        "kc"
      ],
      "ks": [
        "K⁰S",
        0,
        "ks"
      ],
      "kl": [
        "K⁰L",
        0,
        "kl"
      ],
      "p": [
        "p",
        1,
        "p"
      ],
      "n": [
        "n",
        0,
        "n"
      ],
      "eta": [
        "η",
        0,
        "eta"
      ]
    },
    "channels": {
      "pi0": [
        {
          "interaction": "electromagnetic",
          "percent": 98.823,
          "states": [
            [
              "gamma",
              "gamma"
            ]
          ]
        },
        {
          "interaction": "electromagnetic",
          "percent": 1.174,
          "states": [
            [
              "ep",
              "em",
              "gamma"
            ]
          ]
        }
      ],
      "pic": [
        {
          "interaction": "weak",
          "percent": 99.9877,
          "states": [
            [
              "mup",
              "numu"
            ]
          ],
          "note": "Inclusive of radiative events"
        },
        {
          "interaction": "weak",
          "percent": 0.0123,
          "states": [
            [
              "ep",
              "nue"
            ]
          ],
          "note": "Inclusive of radiative events"
        }
      ],
      "kc": [
        {
          "interaction": "weak",
          "percent": 63.56,
          "states": [
            [
              "mup",
              "numu"
            ]
          ]
        },
        {
          "interaction": "weak",
          "percent": 20.67,
          "states": [
            [
              "pip",
              "pi0"
            ]
          ]
        },
        {
          "interaction": "weak",
          "percent": 5.07,
          "states": [
            [
              "pi0",
              "ep",
              "nue"
            ]
          ]
        }
      ],
      "ks": [
        {
          "interaction": "weak",
          "percent": 69.2,
          "states": [
            [
              "pip",
              "pim"
            ]
          ]
        },
        {
          "interaction": "weak",
          "percent": 30.69,
          "states": [
            [
              "pi0",
              "pi0"
            ]
          ]
        }
      ],
      "kl": [
        {
          "interaction": "weak",
          "percent": 40.55,
          "states": [
            [
              "pim",
              "ep",
              "nue"
            ],
            [
              "pip",
              "em",
              "nuebar"
            ]
          ]
        },
        {
          "interaction": "weak",
          "percent": 27.04,
          "states": [
            [
              "pim",
              "mup",
              "numu"
            ],
            [
              "pip",
              "mum",
              "numubar"
            ]
          ]
        },
        {
          "interaction": "weak",
          "percent": 19.52,
          "states": [
            [
              "pi0",
              "pi0",
              "pi0"
            ]
          ]
        },
        {
          "interaction": "weak",
          "percent": 12.54,
          "states": [
            [
              "pip",
              "pim",
              "pi0"
            ]
          ]
        }
      ],
      "eta": [
        {
          "interaction": "electromagnetic",
          "percent": 39.36,
          "states": [
            [
              "gamma",
              "gamma"
            ]
          ]
        },
        {
          "interaction": "strong",
          "percent": 32.56,
          "states": [
            [
              "pi0",
              "pi0",
              "pi0"
            ]
          ],
          "note": "Dominated by strong isospin breaking"
        }
      ],
      "rhoc": [
        {
          "interaction": "strong",
          "percent": 100,
          "states": [
            [
              "pip",
              "pi0"
            ]
          ],
          "note": "PDG lists ππ at approximately 100% for ρ(770).",
          "precision": "approximate"
        },
        {
          "interaction": "electromagnetic",
          "percent": 0.045,
          "states": [
            [
              "pip",
              "gamma"
            ]
          ]
        }
      ],
      "rho0": [
        {
          "interaction": "strong",
          "percent": 100,
          "states": [
            [
              "pip",
              "pim"
            ]
          ],
          "note": "PDG lists ππ at approximately 100% for ρ(770).",
          "precision": "approximate"
        },
        {
          "interaction": "electromagnetic",
          "percent": 0.047,
          "states": [
            [
              "pi0",
              "gamma"
            ]
          ]
        }
      ],
      "omega": [
        {
          "interaction": "strong",
          "percent": 89.2,
          "states": [
            [
              "pip",
              "pim",
              "pi0"
            ]
          ]
        },
        {
          "interaction": "electromagnetic",
          "percent": 8.33,
          "states": [
            [
              "pi0",
              "gamma"
            ]
          ]
        }
      ],
      "n": [
        {
          "interaction": "weak",
          "percent": null,
          "states": [
            [
              "p",
              "em",
              "nuebar"
            ]
          ]
        }
      ],
      "phi": [
        {
          "interaction": "strong",
          "percent": 49.9,
          "states": [
            [
              "kp",
              "km"
            ]
          ]
        },
        {
          "interaction": "strong",
          "percent": 33.6,
          "states": [
            [
              "kl",
              "ks"
            ]
          ]
        },
        {
          "interaction": "electromagnetic",
          "percent": 1.306,
          "states": [
            [
              "eta",
              "gamma"
            ]
          ]
        }
      ],
      "lambda": [
        {
          "interaction": "weak",
          "percent": 64.1,
          "states": [
            [
              "p",
              "pim"
            ]
          ]
        },
        {
          "interaction": "weak",
          "percent": 35.9,
          "states": [
            [
              "n",
              "pi0"
            ]
          ]
        }
      ]
    }
  },
  "scales": [
    {
      "label": "Low-energy nuclear EFT",
      "min": 20,
      "max": 350,
      "detail": "Typical nuclear momenta and pion degrees of freedom"
    },
    {
      "label": "Hadron structure",
      "min": 150,
      "max": 2000,
      "detail": "Nonperturbative quark and gluon dynamics"
    },
    {
      "label": "Short-distance QCD",
      "min": 2000,
      "max": 20000,
      "detail": "Increasingly perturbative as the hard scale grows"
    }
  ],
  "weak": [
    {
      "id": "neutron-beta",
      "title": "Free neutron β⁻",
      "nuclear": "n → p + e⁻ + ν̄ₑ",
      "steps": [
        "d → u + W⁻*",
        "W⁻* → e⁻ + ν̄ₑ"
      ],
      "q": 0.78233356,
      "detail": "Mean life 878.4 ± 0.5 s for the free neutron. Surrounding nuclear masses determine availability in a nucleus.",
      "source": "neutron",
      "channels": [
        "wm-e",
        "wm-du"
      ],
      "vertices": [
        [
          [
            "n"
          ],
          [
            "p",
            "em",
            "nuebar"
          ]
        ],
        [
          [
            "d"
          ],
          [
            "u",
            "Wm"
          ]
        ],
        [
          [
            "Wm"
          ],
          [
            "em",
            "nuebar"
          ]
        ]
      ]
    },
    {
      "id": "beryllium-capture",
      "title": "⁷Be electron capture",
      "nuclear": "⁷Be + e⁻ → ⁷Li + νₑ",
      "steps": [
        "u → d + W⁺*",
        "e⁻ + W⁺* → νₑ"
      ],
      "q": 0.861815,
      "detail": "Neutral-atom ground-state mass difference. Recoil and electron binding affect the neutrino energy. Evaluated half-life 53.22 d.",
      "source": "be",
      "channels": [
        "wp-e",
        "wp-du"
      ],
      "vertices": [
        [
          [
            "be7",
            "em"
          ],
          [
            "li7",
            "nue"
          ]
        ],
        [
          [
            "u"
          ],
          [
            "d",
            "Wp"
          ]
        ],
        [
          [
            "em",
            "Wp"
          ],
          [
            "nue"
          ]
        ]
      ]
    },
    {
      "id": "fluorine-beta",
      "title": "¹⁸F β⁺",
      "nuclear": "¹⁸F → ¹⁸O + e⁺ + νₑ",
      "steps": [
        "u → d + W⁺*",
        "W⁺* → e⁺ + νₑ"
      ],
      "q": 0.6335021,
      "detail": "Ground-state positron kinetic endpoint before recoil, from atomic mass difference minus 2mₑc². Evaluated half-life 109.77 min. Electron capture also occurs.",
      "source": "f",
      "channels": [
        "wp-e",
        "wp-du"
      ],
      "vertices": [
        [
          [
            "f18"
          ],
          [
            "o18",
            "ep",
            "nue"
          ]
        ],
        [
          [
            "u"
          ],
          [
            "d",
            "Wp"
          ]
        ],
        [
          [
            "Wp"
          ],
          [
            "ep",
            "nue"
          ]
        ]
      ]
    }
  ],
  "colour": {
    "labels": [
      "red",
      "green",
      "blue"
    ],
    "css": [
      "#ff827c",
      "#66d6aa",
      "#86aeff"
    ],
    "generators": [
      [
        "λ₁",
        "r ↔ g",
        0,
        1,
        "symmetric"
      ],
      [
        "λ₂",
        "r ↔ g",
        0,
        1,
        "antisymmetric with ±i"
      ],
      [
        "λ₃",
        "r and g",
        0,
        1,
        "diagonal · (1, −1, 0)"
      ],
      [
        "λ₄",
        "r ↔ b",
        0,
        2,
        "symmetric"
      ],
      [
        "λ₅",
        "r ↔ b",
        0,
        2,
        "antisymmetric with ±i"
      ],
      [
        "λ₆",
        "g ↔ b",
        1,
        2,
        "symmetric"
      ],
      [
        "λ₇",
        "g ↔ b",
        1,
        2,
        "antisymmetric with ±i"
      ],
      [
        "λ₈",
        "r, g and b",
        0,
        2,
        "diagonal · (1, 1, −2)/√3"
      ]
    ]
  }
});
