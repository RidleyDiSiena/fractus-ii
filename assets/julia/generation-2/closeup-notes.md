# Julia close-up calculations

The three signed fields are recomputed on each 1,600 × 1,100 grid with the same c values and a 4,096-step budget. Counts at the cap are displayed at the upper end. Every thirteenth row and column was independently checked against the integer escape kernel.

Refine integer escape count n with n + 1 − log₂(log|zₙ| / log 2). The local logarithmic gradient maps the 1st percentile to black and the 99.5th to full intensity. The limits are pooled across all three channels, and the extremes are clipped. The local view uses the generation palette. The common-scale option uses the fixed transfer and charge primaries on the same fractional data.

| Window | Center | Real span | Local tone limits | Maximum integer steps | Samples at cap |
|---|---:|---:|---:|---:|---:|
| Pale central lobe | (-0.520, -0.055) | 0.144 | 299.4 to 2274.7 | 4,096 | 533 |
| Inner green spiral | (-0.290, +0.215) | 0.155 | 17.1 to 1983.9 | 4,096 | 305 |
| Outer color boundary | (+0.960, -0.255) | 0.165 | 5.6 to 1806.4 | 4,096 | 190 |
