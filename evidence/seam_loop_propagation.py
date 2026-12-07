"""Vacuum disappearance in the fitted loop, with the archived finite contacts."""
import numpy as np
from scipy.optimize import brentq
from scipy.special import roots_legendre

from seam_contact_checks import fitted_loop
from seam_geometry_checks import GAP31


def propagate(width, cutoff, order):
    (a, b, k0, k1), first, second = fitted_loop()
    # Positive even modes have Robin boundary conditions on the half-circle.
    waves = np.array([brentq(lambda q: np.pi*q + np.arctan(a/q) + np.arctan(b/q) - j*np.pi,
                              j-1, j) for j in range(2, cutoff+1)])
    coeff = a/waves
    norms = np.sqrt(np.pi*(1+coeff**2) + (1-coeff**2)*np.sin(2*np.pi*waves)/(2*waves)
                    -2*coeff*np.sin(np.pi*waves)**2/waves)
    odd = np.arange(1, cutoff+1)
    energies = np.r_[-k0**2, -k1**2, odd**2, waves**2]
    gaps = GAP31*(energies+k0**2)/(1+k0**2)
    low = np.argsort(energies)[:3]
    fourth = np.argsort(energies)[3]
    nodes, weights = roots_legendre(order)
    rows = []
    for family in range(3):
        center = .23221892914 + family*2*np.pi/3
        cuts = sorted([-width, width]+[j*np.pi-center for j in range(-1, 4) if abs(j*np.pi-center)<width])
        overlaps = np.zeros(len(energies))
        for left, right in zip(cuts,cuts[1:]):
            t = (right+left)/2 + (right-left)*nodes/2
            x = (center+t+np.pi)%(2*np.pi)-np.pi
            y = abs(x)
            basis = np.column_stack([first(y), second(y), np.sin(np.outer(x,odd))/np.sqrt(np.pi),
                                     (np.cos(np.outer(y,waves))-coeff*np.sin(np.outer(y,waves)))/norms])
            overlaps += (weights*np.cos(np.pi*t/(2*width))*(right-left)/(2*np.sqrt(width))) @ basis
        rows.append(overlaps)
    strengths = np.asarray(rows)**2
    missing = 1-strengths.sum(axis=1)
    assert np.all(missing > -1e-10)
    print('width, cutoff, max omitted weight',width,cutoff,max(missing))
    results = []
    for fraction in (.5, 1, 2):
        phases = np.exp(-1j*np.pi*fraction*gaps/GAP31)
        survival = abs(strengths @ phases)**2
        projected = abs((strengths[:,low] @ phases[low])/strengths[:,low].sum(axis=1))**2
        merged = phases.copy()
        merged[fourth] = phases[low[2]]
        merged_survival = abs(strengths @ merged)**2
        results.append(np.r_[survival,projected,survival-merged_survival])
    return np.array(results)


if __name__ == '__main__':
    for width in (np.pi/6,np.pi/3):
        coarse = propagate(width, 64, 96)
        fine = propagate(width, 128, 160)
        assert np.max(abs(coarse-fine)) < 1e-4
        print('full e, mu, tau / conditional three / fourth-phase effect')
        print(np.round(fine,6))
