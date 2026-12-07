# Julia close-up calculations

The three signed fields are recomputed on each 1,600 × 1,100 grid with the same c values and a 4,096-step budget. Counts at the cap are displayed at the upper end. Every thirteenth row and column was independently checked against the integer escape kernel.

Refine integer escape count n with n + 1 − log₂(log|zₙ| / log 2). The local logarithmic gradient maps the 1st percentile to black and the 99.5th to full intensity. The limits are pooled across all three channels, and the extremes are clipped. The local view uses the generation palette. The common-scale option uses the fixed transfer and charge primaries on the same fractional data.

| Window | Center | Real span | Local tone limits | Maximum integer steps | Samples at cap |
|---|---:|---:|---:|---:|---:|
| Pale central lobe | (-0.520, -0.055) | 0.144 | 607.2 to 4096.0 | 4,096 | 2,272,432 |
| Green spiral edge | (-0.280, +0.220) | 0.160 | 18.0 to 4096.0 | 4,096 | 1,783,196 |
| Outer magenta branch | (+0.920, +0.370) | 0.155 | 4.7 to 4096.0 | 4,096 | 762,615 |
