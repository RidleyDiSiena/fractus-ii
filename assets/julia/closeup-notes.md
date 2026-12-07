# Julia close-up calculations

The three signed fields are recomputed on each 1,600 × 1,100 grid with the same c values and a 4,096-step budget. Counts at the cap are displayed at the upper end. Every thirteenth row and column was independently checked against the integer escape kernel.

Refine integer escape count n with n + 1 − log₂(log|zₙ| / log 2). The local logarithmic gradient maps the 1st percentile to black and the 99.5th to full intensity. The limits are pooled across all three channels, and the extremes are clipped. The local view uses the generation palette. The common-scale option uses the fixed transfer and charge primaries on the same fractional data.

| Window | Center | Real span | Local tone limits | Maximum integer steps | Samples at cap |
|---|---:|---:|---:|---:|---:|
| Pale central lobe | (-0.520, -0.055) | 0.144 | 108.5 to 741.8 | 1,797 | 0 |
| Upper filament fork | (-0.240, +0.480) | 0.156 | 11.5 to 448.5 | 1,802 | 0 |
| Outer spiral | (-0.970, +0.140) | 0.176 | 19.5 to 408.0 | 1,404 | 0 |
