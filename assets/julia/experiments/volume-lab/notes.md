# Quaternion overlay lab

All fields share the same 204 × 116 × 113 lattice and 512-step cap. Charm, tau and bottom use Im(c) = 0.10108 for the three-color comparison. Their central slices were compared pointwise with the exact 2D count kernel and with the published 512-step escape images on the same sample nodes. The derived Shared and Spread planes were checked independently.

At 96 steps, all three fields overlap at 9.00% of all voxels and 24.38% of the sampled central plane. Outside that shared core, the 32-step spread shell covers 1.91% of all voxels and 3.19% of the central plane. The denominator is the whole selected window or volume in each case. Both fractions describe the chosen domain and cutoff.

A voxel is a starting point of the quaternion iteration with k = 0. The linear display interpolation between samples is visual mapping. Orbit playback is computed from the picked coordinates, with its own 32,768-step budget. The 3D trap distances are encoded with 16-bit log spacing for display. The diagonal 2D line extends to a plane. The ring and two point centers stay in the central plane. The mirror compares independently computed fields after reversing the imaginary coordinate.
