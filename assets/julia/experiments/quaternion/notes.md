# Quaternion Julia volume

A 241 × 145 × 145 grid samples the three coordinates of q with k held at zero. The escape cap is 384. The scalar and vector part of the quaternion square are used directly, so the j coordinate evolves as 2 Re(q) times its current value. The z = 0 slice exactly reproduces the complex Julia count field for both maps. The volume is symmetric under the sign of the third coordinate. The complex-conjugate reflection matches on a probe grid. Independent off-plane product checks passed.

PyVista extracts triangular surfaces at levels 23.5 and 95.5 from the voxel escape counts. Every vertex was checked against its originating grid edge and linear interpolation. The static and interactive views show the same source meshes. The largest displayed step-level scene is rendered in Blender when available.
