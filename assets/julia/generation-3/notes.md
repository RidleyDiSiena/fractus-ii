# Julia overlay notes

Used three fields on the same 4096 × 2304 grid with a 4,096-step budget. Clipping at 420 reproduced a separate lower-budget run on every thirteenth row and column. The common-orientation case reflects the two negative-charge fields. Independent recomputation checked reflected samples exactly. Every threshold mask was checked against its underlying integer field.

Visual mapping assigns blue to tau, green to top, and red to bottom. Threshold membership uses the same cutoff on all three fields. The denominator for three-way overlap is the union of the three masks. The continuous blend uses the same logarithmic intensity transfer for each channel. The generation pigments provide a display palette. The charge-primary option gives a common palette for direct brightness comparison.

| Particle | Samples above original budget | Samples at new cap | Maximum count |
|---|---:|---:|---:|
| tau | 1,380,778 | 2,557 | 4,096 |
| top | 2,827,732 | 2,827,732 | 4,096 |
| bottom | 2,022,798 | 121,773 | 4,096 |

The common-orientation control keeps mass and absolute-charge offsets together while removing sign-dependent reflection. The overlap varies strongly with the selected threshold. The next controlled calculation varies mass and charge magnitude independently.
