"""Test the full e-tau texture against NuFIT v6.1 normal-ordering projections."""
import argparse
from itertools import product
import lzma

import numpy as np
from scipy.interpolate import RegularGridInterpolator
from scipy.optimize import differential_evolution, minimize

from step_angle_check import SOLAR, REACTOR, DM21, DM31


NAMES = ('T13', 'T12', 'T23', 'DMS', 'DMA', 'DCP')


def read_profiles(path):
    opener = lzma.open if path.endswith('.xz') else open
    sections = {}
    with opener(path, 'rt') as stream:
        assert 'Normal Ordering' in next(stream)
        for line in stream:
            if line.startswith('# '):
                rows = sections.setdefault(line.split()[1], [])
            elif line.strip() and not line.startswith('#'):
                rows.append(line)
    profiles = {}
    for tag, rows in sections.items():
        data = np.loadtxt(rows)
        axes = tuple(np.unique(col) for col in data[:, :-1].T)
        indices = tuple(np.searchsorted(axis, col)
                        for axis, col in zip(axes, data[:, :-1].T))
        grid = np.full(tuple(map(len, axes)), np.nan)
        grid[indices] = data[:, -1]
        assert grid.size == len(data) and np.isfinite(grid).all()
        if 'DCP' in tag:
            dim = tag.split('/').index('DCP')
            assert np.allclose(grid.take(0, dim), grid.take(-1, dim), atol=2e-5)
        profiles[tag] = (axes, grid, RegularGridInterpolator(axes, grid))
    assert len(profiles) == 22
    return profiles


def masses(s, d21, d31):
    ratio = s / (1 - s)
    m2_sq = d21 / (1 - ratio**2)
    return np.array([ratio*np.sqrt(m2_sq), np.sqrt(m2_sq),
                     np.sqrt(ratio**2*m2_sq + d31)])


def coefficient(s, d21, d31):
    # Equivalent to m1*m2/(m3**2-m1*m2) under the solar rule.
    return (s*(1-s)*d21) / ((1-2*s)*d31 - s*(1-2*s)*d21)


def floor(z, s, d21, d31):
    return np.degrees(np.arctan(np.sqrt(z / coefficient(s, d21, d31))))


def complex_terms(theta):
    z, s, b, log21, milli31, delta = theta
    m1, m2, m3 = masses(s, 10**log21, milli31*1e-3)
    atmospheric = np.sqrt(s*(1-s)*b/(1-b))
    reactor = np.sqrt(z)*np.exp(1j*np.deg2rad(delta))
    return np.array([m1*(atmospheric-(1-s)*reactor),
                     -m2*(atmospheric+s*reactor), m3*reactor.conjugate()])


def triangle(theta):
    lengths = np.abs(complex_terms(theta))
    return 1 - 2*lengths/lengths.sum()


def verify_zero(theta):
    a, b, c = complex_terms(theta)
    cosine = (abs(c)**2-abs(a)**2-abs(b)**2)/(2*abs(a*b))
    alpha = np.arccos(np.clip(cosine, -1, 1)) + np.angle(a) - np.angle(b)
    partial = a + b*np.exp(1j*alpha)
    beta = np.angle(-partial/c)
    assert abs(partial + c*np.exp(1j*beta)) < 1e-9


def screen_plane(profiles, scales, factor):
    axes, _, interpolate = profiles['T13/T23']
    dense_axes = [
        np.r_[(axis[:-1, None] + np.diff(axis)[:, None] *
               (np.arange(factor)/factor)).ravel(), axis[-1]]
        for axis in axes
    ]
    z, full_b = dense_axes
    for octant, b in [('lower', full_b[full_b <= .5]), ('upper', full_b[full_b >= .5])]:
        zz, bb = np.meshgrid(z, b, indexing='ij')
        value = interpolate((zz, bb))
        minimum = np.unravel_index(np.argmin(value), value.shape)
        print(octant, 'plane unrestricted', value[minimum], zz[minimum], bb[minimum])
        corner_min = np.minimum.reduce([value[:-1, :-1], value[1:, :-1],
                                        value[:-1, 1:], value[1:, 1:]])
        for label, k in scales.items():
            allowed = zz <= k*bb/(1-bb)
            idx = np.unravel_index(np.argmin(np.where(allowed, value, np.inf)), value.shape)
            # A multilinear cell has its minimum at a corner. Keep every cell
            # touched by the monotone texture envelope, including partial cells.
            touched = z[:-1, None] <= k*b[None, 1:]/(1-b[None, 1:])
            print(octant, label, 'plane minimum bracket', corner_min[touched].min(),
                  value[idx], 'sample point', zz[idx], bb[idx])
            for level in (2.30, 4.61, 6.18, 9., 9.21, 11.83):
                inside = allowed & (value <= level)
                if inside.any():
                    print(f'  {level:g}: b={bb[inside].min():.5f}..{bb[inside].max():.5f}'
                          f' z={zz[inside].min():.5f}..{zz[inside].max():.5f}')


def bound_intersection(profiles, octant, seed, method, start=None):
    """Minimize the maximum released profile at a common six-coordinate point."""
    maps = []
    for tag, (axes, grid, linear) in profiles.items():
        evaluate = linear if method == 'linear' else RegularGridInterpolator(axes, grid, method=method)
        indices = [NAMES.index(key) for key in tag.split('/')]
        maps.append((tag, indices, evaluate))
    b_bounds = (.42, .5) if octant == 'lower' else (.5, .60)
    lo, hi = np.array([(.018, .027), (.275, .345), b_bounds, (-4.17, -4.08),
                       (2.40, 2.63), (-180., 180.)]).T

    def coordinates(x):
        return lo + x[:6]*(hi-lo)

    def profiles_at(x):
        point = coordinates(x)
        return np.array([float(np.asarray(call(point[idx])).item())
                         for _, idx, call in maps])

    def constraint(x):
        return np.r_[triangle(coordinates(x)), x[-1]-profiles_at(x)]

    def score(x):
        violation = np.minimum(triangle(coordinates(x)), 0).sum()
        return profiles_at(x).max() - 1000*violation

    if start is None:
        search = differential_evolution(score, [(0., 1.)]*6, rng=seed,
                                        popsize=10, maxiter=300, tol=2e-6, polish=False)
        start = search.x
    polished = minimize(lambda x: x[-1], np.r_[start, score(start)], method='SLSQP',
                        bounds=[(0., 1.)]*6 + [(0., None)],
                        constraints={'type': 'ineq', 'fun': constraint},
                        options={'ftol': 1e-10, 'maxiter': 250})
    assert np.min(constraint(polished.x)) >= -1e-7, polished.message
    x = polished.x
    verify_zero(coordinates(x))
    order = np.argsort(profiles_at(x))[-4:][::-1]
    print(octant, method, seed, 'maximum-profile minimum', x[-1],
          'point', coordinates(x), 'triangle', triangle(coordinates(x)),
          'active', [(maps[i][0], profiles_at(x)[i]) for i in order], flush=True)
    return x[:6]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('grid', help='NuFIT v61.release-TByes-NO.txt or .txt.xz')
    args = parser.parse_args()
    s, d, a = SOLAR[0], DM21[0], DM31[0]
    z_db = (1-np.sqrt(1-.0833))/2
    assert abs(floor(z_db, s, d, a)-48.28) < .005
    print('masses (meV)', 1000*masses(s, d, a))
    print('reference z, floor', z_db, floor(z_db, s, d, a))
    print('global reactor z, floor', REACTOR[0], floor(REACTOR[0], s, d, a))
    scales = {'central': coefficient(s, d, a)}
    for label, level in [('1sigma box', 1), ('3sigma box', 2)]:
        extrema = [coefficient(*p) for p in product(SOLAR[level], DM21[level], DM31[level])]
        scales[label] = max(extrema)
        f = [floor(*p) for p in product(REACTOR[level], SOLAR[level], DM21[level], DM31[level])]
        print(label, 'coefficient min/max', min(extrema), max(extrema),
              'floor all min/max', min(f), max(f),
              'floor Daya center min/max', floor(z_db, max(SOLAR[level]), max(DM21[level]), min(DM31[level])),
              floor(z_db, min(SOLAR[level]), min(DM21[level]), max(DM31[level])))
    print('JUNO 207-day central floor with NuFIT reactor',
          floor(REACTOR[0], .3036, 7.388e-5, 2.509e-3))
    profiles = read_profiles(args.grid)
    for tag, (axes, grid, _) in profiles.items():
        print(tag, grid.shape, [(a[0], a[-1]) for a in axes], 'min', grid.min())
    # Include every published solar/splitting 1D profile point at level 9.
    # Linear crossing coordinates give an exact enclosing box for these profiles.
    ranges = {}
    for tag in ('T12', 'DMS', 'DMA'):
        (axis,), value, _ = profiles[tag]
        roots = np.flatnonzero((value[:-1] <= 9) != (value[1:] <= 9))
        assert len(roots) == 2
        r = roots
        ranges[tag] = axis[r]+(9-value[r])*np.diff(axis)[r]/np.diff(value)[r]
    scales['native level-9 envelope'] = coefficient(
        ranges['T12'][1], 10**ranges['DMS'][1], ranges['DMA'][0]*1e-3)
    print('native level-9 ranges', ranges, 'envelope coefficient', scales['native level-9 envelope'])
    for factor in (8, 24):
        print('plane refinement', factor)
        screen_plane(profiles, scales, factor)
    for octant in ('lower', 'upper'):
        for seed in (4, 18):
            start = bound_intersection(profiles, octant, seed, 'linear')
        bound_intersection(profiles, octant, 18, 'pchip', start=start)


if __name__ == '__main__':
    main()
