# Fractus-II

**One Shape, Folded at Every Depth**

By Ridley DiSiena

**Version 9 · Working draft for review · December 20, 2026**

Start with the local [reader](index.html), [what’s new](whats-new.html), [guided tour](tour.html) or [light chapter](light.html). Use the Contents menu or turn a page with the arrows. The manuscript and new illustrations on this branch are unpublished. [Positronium](light-atom.html) includes three ways of picturing the pair, a separate comparison of internal orientations, and a [72-second film](assets/v9/light/orientation/states.mp4). The PDF, DOI, release metadata, citation, checksums, [changes in Version 8](changes.html) and older companion pages refer to Version 8.

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24129274.svg)](https://doi.org/10.5281/zenodo.24129274)

It is a thought experiment, not a finished theory. A dynamical law for the substrate remains to be written. The appendices use equations from established physics and worked models to test particular assumptions. What it offers is a single way of seeing, followed as far as it will go, with an honest account kept along the way of what it borrows from known physics, what it is guessing at, and what would still have to be proven before any of it counted as science.

Picture spacetime not as an empty stage that things happen on top of, and not as a fine grid of tiny pixels either, but as a single folded shape with real structure inside it. A particle is a knot tied in it. A force is a channel running through it. Gravity is the shape flexing as a whole. Light is a ripple traveling along its surface. Beneath all of it the substrate is never still, and between one depth and the next it winds from one dimensional order into another.

- Read it on the website: https://ridleydisiena.github.io/fractus-ii/
- Download the PDF: [fractus-ii.pdf](fractus-ii.pdf)
- Follow the [Guided Tour](https://ridleydisiena.github.io/fractus-ii/tour.html).
- Explore the [full Julia atlas](https://ridleydisiena.github.io/fractus-ii/assets/julia/index.html) and the [original Quaternion Lab](https://ridleydisiena.github.io/fractus-ii/assets/julia/experiments/volume-lab/index.html).
- Read the source file: [fractus-ii.md](fractus-ii.md)

Fractus-II is the second work in the series. The first, [Fractus](https://github.com/RidleyDiSiena/fractus) ([website](https://ridleydisiena.github.io/fractus/), DOI [10.5281/zenodo.23457481](https://doi.org/10.5281/zenodo.23457481)), remains available and archived.

## Status

This is a thought experiment, not a finished theory.

## Credit and license

See the [Notice of Authorship](NOTICE.md) for what is original to the author and how to credit it. The text is licensed under CC BY-NC 4.0. See [LICENSE](LICENSE) for the full legal text.

## How to cite the published work

The DOI for this work is [10.5281/zenodo.24129274](https://doi.org/10.5281/zenodo.24129274). It always points to the newest archived version. Citation details are in [CITATION.cff](CITATION.cff). GitHub also shows a "Cite this repository" button on the repository page, built from that file.

## Website files

GitHub Pages serves the checked-in static Version 8 site. The manuscript, PDF, Guided Tour, and supporting data ship together. See the [change log](CHANGELOG.md) and [site checksums](SHA256SUMS). For the draft, run `python3 build/reader.py` with Pandoc 3 on PATH. It turns the manuscript into static HTML with MathML. The original canvas controls and link inventory are in `build/plates.json`. Open `index.html` directly. No server is required.

For offline validation run `python3 build/check_reader.py` and `node build/check_controls.cjs` from the repository root. These check static links and selected control logic. Run `node build/check_positronium.cjs` with FFmpeg and ffprobe available to check both films, the position samples and scene controls. The experiments include ideal comparisons and conjectural paths. Three larger sets of field samples load on request in the embedded views.
