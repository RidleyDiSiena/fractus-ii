"""Render source-pinned B1 and B2 comparisons as one offline Chrome review."""
from html import escape
import csv
import json
from math import hypot
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE.parents[1] / "visuals-comp" / "qcd-boundry" / "thermal-comparison.html"
DATA = json.loads((HERE / "thermal-data.json").read_text())
SOURCES = DATA["sources"]
GREEN, ORANGE, INK = "#80e4bc", "#ffbc74", "#f1f4ef"


def cite(key):
    title, url = SOURCES[key]
    return f'<a href="{escape(url)}">{escape(title)}</a>'


def table(headers, rows):
    title = "".join(f'<th scope="col">{escape(column)}</th>' for column in headers)
    body = "".join(
        "<tr>" + f'<th scope="row">{row[0]}</th>'
        + "".join(f"<td>{value}</td>" for value in row[1:]) + "</tr>"
        for row in rows
    )
    return f'<div class="table-scroll"><table><thead><tr>{title}</tr></thead><tbody>{body}</tbody></table></div>'


def binding(state):
    _, flavor, mass = DATA["states"][state]
    return sum(DATA["open_pair"][flavor]) - mass


def ratio(row):
    a, a_lo, a_hi = row["chiral"]
    b, b_lo, b_hi = row["other"]
    r = b / a
    if b_lo is None:
        return r, None, None
    return r, hypot(b_lo / a, r * a_hi / a), hypot(b_hi / a, r * a_lo / a)


def line(x, y, xx, yy, color, width=1, extra=""):
    return f'<line x1="{x:.2f}" y1="{y:.2f}" x2="{xx:.2f}" y2="{yy:.2f}" stroke="{color}" stroke-width="{width}" {extra}/>'


def axis(xrange, yrange, xticks, yticks, xname, yname):
    sx = lambda value: 78 + 636 * (value - xrange[0]) / (xrange[1] - xrange[0])
    sy = lambda value: 304 - 266 * (value - yrange[0]) / (yrange[1] - yrange[0])
    grid = [f'<text x="78" y="22">{escape(yname)}</text>',
            f'<text x="396" y="351" text-anchor="middle">{escape(xname)}</text>']
    for tick in xticks:
        x = sx(tick)
        grid.extend((line(x, 38, x, 304, "#39534a"),
                     f'<text x="{x}" y="326" text-anchor="middle">{tick:g}</text>'))
    for tick in yticks:
        y = sy(tick)
        grid.extend((line(78, y, 714, y, "#39534a"),
                     f'<text x="65" y="{y+4}" text-anchor="end">{tick:g}</text>'))
    return sx, sy, grid


def point(x, y, color, shape, details):
    title = f"<title>{escape(details)}</title>"
    if shape == "square":
        return f'<rect x="{x-4}" y="{y-4}" width="8" height="8" fill="{color}">{title}</rect>'
    if shape == "diamond":
        return f'<path d="M{x} {y-6}l6 6 -6 6 -6 -6z" fill="{color}">{title}</path>'
    fill = "none" if shape == "open" else color
    return f'<circle cx="{x}" cy="{y}" r="4.5" fill="{fill}" stroke="{color}" stroke-width="2">{title}</circle>'


def arrow(x, y, direction, color):
    end = y + 14 * direction
    neck = end - 4 * direction
    return line(x, y, x, end, color, 2) + f'<path d="M{x-4} {neck}l4 {4*direction} 4 {-4*direction}" fill="none" stroke="{color}" stroke-width="2"/>'


def svg(label, content):
    return f'<div class="chart-scroll" tabindex="0" role="region" aria-label="{escape(label)}"><svg viewBox="0 0 755 365" role="img" aria-label="{escape(label)}">{"".join(content)}</svg></div>'


def binding_chart(kind):
    plateaus = kind == "model"
    span = (0, 2.5) if plateaus else (120, 440)
    ticks = [0, .5, 1, 1.5, 2, 2.5] if plateaus else [150, 200, 250, 300, 350, 400]
    sx, sy, draw = axis((0, 1200), span, range(0, 1201, 200), ticks,
                        "Vacuum open-flavour threshold gap (MeV)",
                        "Dissociation temperature ÷ study Tc" if plateaus else "Lattice temperature (MeV)")
    rows = []
    for state, source, method, values, qualifier in DATA[kind]:
        name, flavor, _ = DATA["states"][state]
        color = GREEN if flavor == "c" else ORANGE
        x = sx(binding(state))
        value = "–".join(f"{t:g}" for t in values)
        prefix = {"upper": "≤", "lower": "≥", "remnant": "≈"}.get(qualifier, "")
        details = f"{name} · {method} · {prefix}{value}"
        shape = {"digal": "square", "kim15": "square", "mem": "diamond"}.get(source, "circle")
        if qualifier == "remnant":
            shape = "open"
        if len(values) == 2:
            draw.append(line(x, sy(values[0]), x, sy(values[1]), color, 2,
                             'stroke-dasharray="3 3"' if method == "Hadronic channel" else ""))
        for t in values:
            draw.append(point(x, sy(t), color, shape, details))
        if qualifier in ("upper", "lower"):
            draw.append(arrow(x, sy(values[0]), 1 if qualifier == "upper" else -1, color))
        rows.append([name, f"{binding(state):.1f}", escape(method), prefix + value, cite(source)])
    return svg("Quarkonium binding gap comparison", draw), table(
        ["State", "Vacuum gap (MeV)", "Criterion", "T/Tc" if plateaus else "T (MeV)", "Source"], rows
    )


def threshold_chart():
    sx, sy, draw = axis((100, 500), (.65, 2.1), range(100, 501, 50),
                        [.7, 1, 1.2, 1.4, 1.6, 1.8, 2],
                        "Zero-temperature pion mass (MeV)", "Observable temperature ÷ chiral temperature")
    draw.append(line(78, sy(1), 714, sy(1), INK, 1, 'stroke-dasharray="4 4"'))
    styles = {"entropy": (GREEN, "circle"), "polyakov": (ORANGE, "square"),
              "vortex": ("#bdb9ff", "diamond"), "monopole": ("#eab8fa", "open")}
    rows = []
    thermal_rows = list(DATA["thermal"])
    for ensemble, spacing, mass, _, condensate, _, loop, entropy in DATA["burger_table_ii"]:
        t, stat, systematic = condensate
        error = hypot(stat, systematic)
        for kind, observation in (("polyakov", loop), ("entropy", entropy)):
            if observation is None:
                continue
            other, stat, systematic = observation
            uncertainty = hypot(stat, systematic)
            thermal_rows.append({
                "name": f"Twisted mass {ensemble} · {kind}",
                "mpi": [mass, 0],
                "chiral": [t, error, error],
                "other": [other, uncertainty, uncertainty],
                "kind": kind,
                "matching": f"Same 2+1+1 ensemble at {spacing:g} fm. Subtracted-condensate denominator.",
                "refs": ["burger"],
            })
    for row in thermal_rows:
        m, dm = row["mpi"]
        r, lo, hi = ratio(row)
        color, shape = styles[row["kind"]]
        x, y = sx(m), sy(r)
        if lo is not None:
            opacity = .45 if row["refs"] == ["burger"] else .9
            draw.append(line(x, sy(max(.65, r-lo)), x, sy(min(2.1, r+hi)), color, 2,
                             f'opacity="{opacity}"'))
        if dm:
            draw.append(line(sx(m-dm), y, sx(m+dm), y, color, 2))
        draw.append(point(x, y, color, "open" if row["refs"] == ["burger"] else shape,
                          f'{row["name"]} · {r:.3f}'))
        t_chi, _, _ = row["chiral"]
        t_obs, _, _ = row["other"]
        estimate = f"{r:.3f} (+{hi:.3f}, −{lo:.3f})" if lo is not None else f"≈{r:.2f}"
        mpi = f"{m} ± {dm}" if dm else f"{m}" if row["refs"] == ["burger"] else f"≈{m}"
        rows.append([escape(row["name"]), mpi, f"{t_chi:g}",
                     f"{t_obs:g}", estimate, escape(row["matching"]), "<br>".join(map(cite, row["refs"]))])
    return svg("Ratios across pion masses and observables", draw), table(
        ["Observable", "Pion mass (MeV)", "Chiral (MeV)", "Other (MeV)", "Ratio", "Matching", "Sources"], rows
    )


def fastsum_chart():
    data = DATA["fastsum_gen2l_thresholds"]
    chiral, chiral_error, _ = data["chiral"]
    old, old_error = data["old_temporal_inverse_mev"]
    space, space_error = data["updated_spatial_fm"]
    anisotropy, anisotropy_error = data["anisotropy"]
    factor = 197.3269804 * anisotropy / (space * old)
    factor_error = hypot(old_error/old, space_error/space, anisotropy_error/anisotropy)
    poly = next(row["other"] for row in DATA["thermal"]
                if row["name"] == "FASTSUM Gen2L · Polyakov loop")
    converted = [poly[0]*factor, *(hypot(error*factor, poly[0]*factor*factor_error)
                                  for error in poly[1:])]
    entries = [
        ("Chiral condensate", data["chiral"], GREEN, "square", "Published"),
        ("Lower vortex inflection", data["vortex_low"], "#e2c2fa", "square", "Published"),
        ("Polyakov loop, Scheme A", converted, ORANGE, "open", "Derived rescaling"),
        ("Upper vortex inflection", data["vortex_high"], "#e2c2fa", "square", "Published"),
    ]
    x = lambda mev: 238 + 464 * (mev/chiral - .8) / 1.55
    draw = ['<text x="238" y="24">Temperature ÷ chiral reference</text>',
            '<text x="238" y="345">Temperature (MeV), updated Gen2L scale</text>']
    for tick in (.8,1,1.2,1.4,1.6,1.8,2,2.2):
        px = x(tick*chiral)
        draw.extend([line(px,57,px,275,"#39534a"),
                     f'<text x="{px}" y="48" text-anchor="middle">{tick:g}</text>',
                     f'<text x="{px}" y="303" text-anchor="middle">{tick*chiral:.0f}</text>'])
    rows = []
    for index, (label, (value, lo, hi), color, shape, origin) in enumerate(entries):
        y = 86 + index*41
        draw.extend([f'<text x="225" y="{y+4}" text-anchor="end">{label}</text>',
                     line(x(value-lo),y,x(value+hi),y,color,3),
                     point(x(value),y,color,shape,f"{label} · {origin} · {value:.1f} MeV")])
        uncertainty = (0,0) if index==0 else tuple(
            hypot(error/chiral, value*chiral_error/chiral**2) for error in (lo,hi))
        rows.append([label, origin, f"{value:.1f} (+{hi:.1f}, −{lo:.1f})",
                     f"{value/chiral:.3f} (+{uncertainty[1]:.3f}, −{uncertainty[0]:.3f})"])
    a = x(data["last_volume_independent_extent_mev"])
    b = x(data["first_volume_dependent_extent_mev"])
    draw.extend(['<text x="225" y="254" text-anchor="end">Cluster extent bracket</text>',
                 line(a,250,b,250,"#e2c2fa",2,'stroke-dasharray="4 4"'),
                 point(a,250,"#e2c2fa","square","304 MeV · no volume difference resolved"),
                 point(b,250,"#e2c2fa","square","380 MeV · volume dependence resolved")])
    return svg("FASTSUM Gen2L chiral, Polyakov and vortex temperatures", draw), table(
        ["Observable", "Provenance", "Temperature (MeV)", "T / chiral reference"], rows)


def dressed_mass_overlay():
    columns = ("delta_MeV", "old_convention_same_M_delta_MeV", "dressed_UV_trend_delta_MeV")
    rows = []
    for flavor, name, thermal in (
        ("chiral", "Chiral limit", f'132 (+3, −6) · {cite("chiral")}'),
        ("ud", "Light u/d", f'156.5 ± 1.5 · {cite("hot")}'),
        ("s", "Strange", "No matched disappearance scale"),
        ("c", "Charm", "No matched disappearance scale"),
        ("b", "Bottom", "No matched disappearance scale"),
    ):
        values = []
        for kernel in ("MT", "QC"):
            source = HERE.parent / "qcd" / "curves" / "results" / "csv" / f"{kernel}-{flavor}.csv"
            with source.open(newline="") as handle:
                row = next(csv.DictReader(handle))
            assert float(row["p_GeV"]) == 0
            values.append(" / ".join(f"{float(row[key]):.1f}" for key in columns))
        rows.append([name, *values, thermal])
    return table(["Flavour", "MT Δ(0) (MeV)", "QC Δ(0) (MeV)", "Related thermal scale (MeV)"], rows)


def build():
    assert all(binding(state) > 0 for state in DATA["states"])
    assert all(key in SOURCES for rows in (DATA["model"], DATA["lattice"]) for _, key, *_ in rows)
    model_plot, model_table = binding_chart("model")
    lattice_plot, lattice_table = binding_chart("lattice")
    thermal_plot, thermal_table = threshold_chart()
    fastsum_plot, fastsum_table = fastsum_chart()
    by_kind = {row["name"]: ratio(row)[0] for row in DATA["thermal"]}
    assert abs(by_kind["FASTSUM Gen2L · vortex geometry"] - 1.923) < 0.001
    OUT.write_text(f"""<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Binding and thermal scales | Fractus QCD Atlas</title>
<link rel="stylesheet" href="guide.css">
</head>
<body>
<header class="hero"><div class="wrap">
<a class="back" href="review.html">← Confinement and mass thresholds</a>
<h1>Binding and thermal scales</h1>
<nav aria-label="Comparisons"><a href="#binding">Quarkonium binding</a><a href="#pion">Pion mass</a><a href="#fastsum">FASTSUM thresholds</a><a href="#dressing">Dressed mass</a></nav>
</div></header>
<main class="wrap">
<section id="binding">
<h2>Quarkonium binding and dissociation</h2>
<p>The vacuum proxy is twice the isospin-averaged D or B pseudoscalar mass minus the quarkonium mass. The lowest allowed open-flavour channel can depend on the state’s quantum numbers. {cite("pdg")}.</p>
<p>Mint shows charm. Amber shows bottom. Circles are Jamal’s model and squares are Digal’s screened-potential or hadronic-channel estimates. Downward arrows mark upper bounds.</p>
<figure>{model_plot}<figcaption>At gaps of 535.7 and 637.6 MeV, Υ(2S) and J/ψ have overlapping Jamal intervals and the same Digal screening estimate. The within-model ladder is compatible with a common increasing relationship over these states. There is too little overlap to resolve a flavour-dependent curve.</figcaption></figure>
<details><summary>Model data and sources</summary>{model_table}</details>
<h3>Lattice spectral observations</h3>
<p>Circles show Kim’s 2017 results. Open circles indicate possible remnants. Squares show Kim’s earlier survival limits. Diamonds show the maximum-entropy study by Aarts. Upward arrows mark lower bounds.</p>
<figure>{lattice_plot}<figcaption>Signal disappearance, a surviving remnant and the hottest temperature sampled are different outcomes. The 2025 extended-operator study reports widths across its temperature range. The 2018 Kim analysis reassesses the reconstruction sensitivity. {cite("ding")} · {cite("kim18")}.</figcaption></figure>
<details><summary>Lattice data and sources</summary>{lattice_table}</details>
</section>
<section id="pion">
<h2>Thermal scales versus pion mass</h2>
<p>Mint marks static-quark entropy, amber marks the Polyakov loop, lavender marks vortex geometry, and pink marks monopole wrappings. Open mint and amber circles are the twisted-mass ensembles. Bars propagate each source's quoted fit components with zero covariance. The lowest, most uncertain entropy bar extends below the plot.</p>
<figure>{thermal_plot}<figcaption>FASTSUM near a 239 MeV pion gives about 0.88 using entropy, 1.12 using the Polyakov loop, and 1.92 using vortex geometry. The first two use the scale convention of Aarts’s Table 4, where that ensemble has a 236 MeV pion. Different observables span a wider range than the same observable does across the two FASTSUM masses.</figcaption></figure>
<details><summary>Thermal pairs and sources</summary>{thermal_table}</details>
<p>At the chiral limit only the chiral scale is entered here. Pure SU(3) has a single deconfinement transition with no sea pion or chiral denominator. The partial-deconfinement paper gives temperature brackets on heavier ensembles without a matched chiral estimator. A physical-point finite-volume study compares the conventional crossover observables directly and finds close agreement at large volume. {cite("chiral")} · {cite("vortex")} · {cite("poly")} · {cite("volume")}.</p>
</section>
<section id="fastsum">
<h2>Two vortex scales in FASTSUM</h2>
<p>When do local vortex geometry and large-scale connectivity change on the same thermal ensembles?</p>
<p>The published lower vortex inflection lies near the chiral crossover. The upper vortex inflection is much hotter and falls between the last sampled temperature with no resolved volume dependence of cluster extent and the first with resolved volume dependence.</p>
<figure>{fastsum_plot}<figcaption>Squares are published. The open circle rescales the published Scheme A Polyakov fit to the updated temporal spacing. Bars show temperature errors with the chiral reference held fixed along the horizontal axis. The dashed bracket joins sampled temperatures, with no separate interval error quoted.</figcaption></figure>
<details><summary>Temperatures, uncertainties and sources</summary>{fastsum_table}
<p>The normalized errors use independent propagation with the chiral denominator. The chiral reference divided by itself is exactly one. Correlations between the different fit determinations are unavailable.</p>
<p>{cite("fast")} · {cite("vortex")} · <a href="../../research/qcd-boundry/thermal-data.json">Data</a> · <a href="../../research/qcd-boundry/build-thermal-comparison.py">Plot script</a></p></details>
</section>
<section id="dressing">
<h2>Zero-temperature dressing and thermal anchors</h2>
<p>Read each model cell as matched reference / old reference / ultraviolet-trend reference. These are the preserved zero-momentum Landau-gauge model outputs. The lattice temperatures mark the light chiral transition or crossover. A flavour-by-flavour thermal test would need the same renormalized propagator and subtraction across temperatures.</p>
{dressed_mass_overlay()}
<p><a href="../qcd/docs/scaling-and-channels-report.md">Dressed-mass calculation and reference conventions</a></p>
</section>
</main>
<footer class="wrap"><a href="review.html">← Confinement and mass thresholds</a><a href="../../research/qcd-boundry/thermal-comparison.md">Research record</a></footer>
</body>
</html>
""", encoding="utf-8")


if __name__ == "__main__":
    build()
