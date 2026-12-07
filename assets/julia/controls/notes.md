# Julia mapping controls

The current log-mass term is sufficient to reproduce the top field and its attracting fixed point.
The charge-magnitude-only and shared rules produce the same top field at the anchor.
For top, the charge-magnitude offset is zero by construction.

The matched overlays use a 2,048 × 1,152 grid and a 4,096-step cap. Three-way overlap is the intersection divided by the union of pixels that reach 48 steps.
Signed orientation conjugates negative charges after applying the selected rule. Independent reflection checks matched the sampled integer counts exactly.

| Top rule | c | Multiplier magnitude | Critical start escape step | Samples at cap |
|---|---|---:|---:|---:|
| Full rule | -0.740572919+0.1000000i | 0.998135341 | Held through 65,536 | 29.94% |
| Mass only | -0.740572919+0.1000000i | 0.998135341 | Held through 65,536 | 29.94% |
| Charge magnitude only | -0.750000000+0.1000000i | 1.007455107 | 33 | 0.00% |
| Shared parameter | -0.750000000+0.1000000i | 1.007455107 | 33 | 0.00% |

At Im(c) = 0.1, the fixed-point boundary lies at Re(c) = -0.7424557266. With the current anchor and top mass, the log-mass coefficient crosses it at 0.0014404981. The atlas coefficient is 0.0018000, about 25.0% above the crossing.
The fixed point satisfies z = z² + c. Its derivative is 2z. Attraction begins when the smaller multiplier magnitude is below one. This local stability criterion and the finite-grid cap measure different quantities.

Bottom is a useful control. Its capped fraction rises from 1.31% under the full rule to 16.73% under mass only. The mass-only fixed-point multiplier is 1.001016, above one. Its mass-only critical orbit approaches a period-31 cycle. A 65-digit numerical refinement gave multiplier 0.984487659, return residual 1.0e-65, and shortest earlier return distance 0.082.
On the same 640 × 360 grid at 32,768 steps, 16.55% of the mass-only bottom field remains at budget, compared with 0.00% under the full rule.

Sensitivity to the imaginary anchor with the real anchor and top mass fixed.

- Im(c) = 0.090 requires coefficient 0.0011655.
- Im(c) = 0.095 requires coefficient 0.0012993.
- Im(c) = 0.100 requires coefficient 0.0014405.
- Im(c) = 0.105 requires coefficient 0.0015891.
- Im(c) = 0.110 requires coefficient 0.0017452.
- Im(c) = 0.115 requires coefficient 0.0019087.

The sweep samples a separate 640 × 360 grid. A nonzero capped fraction outside the exact boundary describes finite-time survival there. The parameter rule is an exploratory visual mapping.

[Milnor’s account of quadratic fixed-point multipliers](https://arxiv.org/abs/math/9905169)
