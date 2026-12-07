# The Mirror Fold · Input notes

The map accompanies “The neutrino fold” in Fractus-II Version 8. It follows the W family schematic’s log-mass axis, signed lanes, centerline and paired charge conjugates. Particle inputs come from the W schematic’s PDG reference snapshot. Light-neutrino mass eigenstates replace the schematic’s weak-flavour labels. The photon and gluon share an off-axis shelf because zero has no logarithm. The November 24 synopsis and particle-ladder prompt supply the sky/lake concept and hinge annotation. The December 5 handoff supplies the left-right and two-term context.

## Higher-hinge comparison

The pivot is the common Dirac mass in the aligned three-pair type I example. It is the geometric mean of each heavy and light mass to leading order. Both settings use the same illustrative light mass eigenvalues. The top-like 172.56 GeV and larger 500 GeV inputs correspond to illustrative Yukawa couplings of about 0.99 and 2.9 with one Higgs doublet and v = 246 GeV. The latter is an input chosen to compare the tree-level scaling. [PDG oscillation review, §14.2.2](https://pdg.lbl.gov/2025/reviews/rpp2025-rev-neutrino-mixing.pdf)

| Common Dirac mass | N₁ (GeV) | N₂ (GeV) | N₃ (GeV) |
|---|---:|---:|---:|
| 172.56 GeV | 1.10 × 10¹⁵ | 1.05 × 10¹⁵ | 5.24 × 10¹⁴ |
| 500 GeV | 9.26 × 10¹⁵ | 8.82 × 10¹⁵ | 4.40 × 10¹⁵ |

The higher setting multiplies each heavy mass by 8.40. The electroweak reference and independent left-right model masses stay on the same coordinates in the flat view. The gold dashed marks give geometric reflections for charged fermions below the chosen hinge. The open-state marker leaves the particle content and scale unspecified. The flat, edge-on and folded PNGs archive the earlier review.

## Checked for this review

- With the illustrated Dirac mass of 172.56 GeV, the leading one-family seesaw gives about 5.96 × 10¹⁴ GeV at 0.05 eV and 9.93 × 10¹⁴ GeV at 0.03 eV. This checks the arithmetic behind the December 6 benchmark. A pole-like top mass is a choice for the drawing. The running top Yukawa and an independently specified neutrino Dirac coupling could give different pivots. [PDG top-quark review](https://pdg.lbl.gov/2026/reviews/rpp2026-rev-top-quark.pdf)
- The light benchmark uses normal ordering, a chosen lightest mass of 0.027 eV, and rounded oscillation splittings. The common aligned Dirac mass gives the inverse ordering and exact log reflection in the display. In mixed models the Dirac mass is a matrix. In a two-term left-right seesaw the direct contribution changes the mapping. [PDG oscillation review](https://pdg.lbl.gov/2025/reviews/rpp2025-rev-neutrino-mixing.pdf) · [Akhmedov and Frigerio](https://arxiv.org/abs/hep-ph/0509299)
- The proposer links in the page give the early type I, left-right and triplet lineages. Glashow’s attribution uses the 1979 lectures and 1980 publication. Yanagida’s uses the 1979 KEK workshop and links to the 1980 journal treatment. The bidoublet attribution follows the early left-right model builders and links to later scalar-spectrum calculations. [Glashow record](https://inspirehep.net/literature/144466) · [Yanagida journal treatment](https://doi.org/10.1143/PTP.64.3.1103) · [Left-right scalar spectrum](https://arxiv.org/abs/1612.09146)

## Earlier numeric inputs still open

- **Right-handed W scale and coincidence.** The handoff's approximate Wᵣ scale and the idea that it shares the illustrated seesaw fold scale need specified couplings and a model fit. The plot uses 8 × 10¹⁴ GeV to put its projection near the neutrinos. The three light masses do not determine its mass.
- **Z′/Wᵣ ratio.** The earlier ≈1.7 TeV-scale ratio and ≈2.4–2.5 high-scale ratio assume the specified triplet setup and running. The latter running was flagged for verification in the handoff. The map uses 2.5 as a scenario choice.
- **Extra bidoublet Higgs scale.** Above roughly 10 TeV can be motivated by flavour constraints in studied minimal scenarios. The original note's value and its extension to all three bidoublet-like states remain dependent on the scalar parameters, flavour assumptions and mass relations. The 20–24 TeV positions are illustrative. The neutral and doubly charged triplet positions are also illustrative. [Scalar mass scales and perturbativity](https://doi.org/10.1103/PhysRevD.94.035008)
- **Other pivots and spectrum choices.** The lightest mass, common Dirac scale and absolute heavy masses on the main sheet are benchmark inputs. The optional generation-by-generation pivots, thermal leptogenesis floor and selection of two leading two-term branches from the handoff are outside this visual check.

## Data

`particles.js` is the offline data source. The JSON exports both hinge inputs. Its particle records give the top-like benchmark, and the page derives the alternate heavy spectrum from the fixed light masses. To regenerate the JSON, run this from the mirror-fold directory.

```sh
node -e 'const fs = require("node:fs"); const data = require("node:vm").runInNewContext(fs.readFileSync("particles.js", "utf8") + "\nmirrorFoldData"); fs.writeFileSync("particles.json", JSON.stringify(data, null, 2) + "\n");'
```
