# Fractus-II

**One Shape, Folded at Every Depth**

By Ridley DiSiena

**Version 9 · Public draft · December 21, 2026**

Start with the [reader](https://ridleydisiena.github.io/fractus-ii/), [what’s new](https://ridleydisiena.github.io/fractus-ii/whats-new.html), [guided tour](https://ridleydisiena.github.io/fractus-ii/tour.html) or [light chapter](https://ridleydisiena.github.io/fractus-ii/light.html). Use the Contents menu or turn a page with the arrows. [Positronium](https://ridleydisiena.github.io/fractus-ii/light-atom.html) includes three ways of picturing the pair, a comparison of internal orientations and a [72-second film](https://ridleydisiena.github.io/fractus-ii/assets/v9/light/orientation/states.mp4). [Changes in Version 8](https://ridleydisiena.github.io/fractus-ii/changes.html) remain available.

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24129274.svg)](https://doi.org/10.5281/zenodo.24129274)

It is a thought experiment, not a finished theory. A dynamical law for the substrate remains to be written. The appendices use equations from established physics and worked models to test particular assumptions. What it offers is a single way of seeing, followed as far as it will go, with an honest account kept along the way of what it borrows from known physics, what it is guessing at, and what would still have to be proven before any of it counted as science.

Picture spacetime not as an empty stage that things happen on top of, and not as a fine grid of tiny pixels either, but as a single folded shape with real structure inside it. A particle is a knot tied in it. A force is a channel running through it. Gravity is the shape flexing as a whole. Light is a ripple traveling along its surface. Beneath all of it the substrate is never still, and between one depth and the next it winds from one dimensional order into another.

- Read it on the website: https://ridleydisiena.github.io/fractus-ii/
- Download the [Version 9 text-only Markdown](fractus-ii-text-only.md).
- Download the [Version 9 illustrated PDF](fractus-ii-v9.pdf) or browse the [Visual Atlas](https://ridleydisiena.github.io/fractus-ii/atlas.html).
- Download the [Version 8 illustrated PDF](fractus-ii.pdf).
- Follow the [Guided Tour](https://ridleydisiena.github.io/fractus-ii/tour.html).
- Explore the [full Julia atlas](https://ridleydisiena.github.io/fractus-ii/assets/julia/index.html) and the [original Quaternion Lab](https://ridleydisiena.github.io/fractus-ii/assets/julia/experiments/volume-lab/index.html).
- Read the source file: [fractus-ii.md](fractus-ii.md)

Fractus-II is the second work in the series. The first, [Fractus](https://github.com/RidleyDiSiena/fractus) ([website](https://ridleydisiena.github.io/fractus/), DOI [10.5281/zenodo.23457481](https://doi.org/10.5281/zenodo.23457481)), remains available and archived.

## Status

This is a thought experiment, not a finished theory.

## Credit and license

See the [Notice of Authorship](NOTICE.md) for what is original to the author and how to credit it. The text is licensed under CC BY-NC 4.0. See [LICENSE](LICENSE) for the full legal text.

## How to cite the published work

The concept DOI for the series of Fractus-II editions is [10.5281/zenodo.24129274](https://doi.org/10.5281/zenodo.24129274). It points to the latest archived version. Cite the Version 9 public draft by its web address and publication date. Citation details are in [CITATION.cff](CITATION.cff). GitHub also shows a "Cite this repository" button on the repository page, built from that file.

## Website files

GitHub Pages serves the checked-in static Version 9 public draft. Both Markdown editions, the Guided Tour, supporting data and the Version 9 and Version 8 PDFs ship together. See the [change log](CHANGELOG.md) and [site checksums](SHA256SUMS). For the draft, run `python3 build/reader.py` with Pandoc 3 on PATH. It turns the manuscript into static HTML with MathML. The original canvas controls and link inventory are in `build/plates.json`. Open `index.html` directly. No server is required.

For offline validation run `python3 build/check_reader.py` and `node build/check_controls.cjs` from the repository root. These check static links and selected control logic. Run `node build/check_positronium.cjs` with FFmpeg and ffprobe available to check both films, the position samples and scene controls. The experiments include ideal comparisons and conjectural paths. Three larger sets of field samples load on request in the embedded views.
