# Julia overlay notes

Used three fields on the same 4096 × 2304 grid with a 4,096-step budget. Clipping each new count field at 420 reproduced its Stage 5 array exactly. The common-orientation case reflects the two negative-charge fields. Independent recomputation checked reflected samples exactly. Every threshold mask was checked against its underlying integer field.

Visual mapping assigns blue to electron, green to up, and red to down. Threshold membership uses the same cutoff on all three fields. The denominator for three-way overlap is the union of the three masks. The continuous blend uses the same logarithmic intensity transfer for each channel. The generation pigments provide a display palette. The charge-primary option gives a common palette for direct brightness comparison.

| Particle | Samples above original budget | Samples at new cap | Maximum count |
|---|---:|---:|---:|
| electron | 7,030 | 0 | 949 |
| up | 31,765 | 0 | 1,547 |
| down | 45,393 | 0 | 1,559 |

The common-orientation control keeps mass and absolute-charge offsets together while removing sign-dependent reflection. The overlap varies strongly with the selected threshold. The next controlled calculation varies mass and charge magnitude independently.
