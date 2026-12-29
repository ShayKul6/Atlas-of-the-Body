# Dependency Review

**Reviewed:** 2026-08-29  
**Cost:** Zero  
**Audit result:** Zero known vulnerabilities reported by `pnpm audit`.

## Direct packages

| Package | Version | Role | Licence |
|---|---:|---|---|
| Three.js | 0.185.1 | 3D renderer, GLB loading, controls, raycasting | MIT |
| @types/three | 0.185.4 | Type definitions | MIT |
| TypeScript | 7.0.2 | Static type checking | Apache-2.0 |
| Vite | 8.2.2 | Local development and static build | MIT |
| Vitest | 4.1.11 | Unit tests | MIT |
| gltf-validator | 2.0.0-dev.3.10 | Official Khronos GLB structural validation | Apache-2.0 |

The exact resolved graph is frozen in `pnpm-lock.yaml`. The licence scan reported only Apache-2.0, MIT, MPL-2.0, ISC, and BSD-3-Clause packages. No paid, non-commercial, proprietary, account-gated, or metered package was identified.

A standard-format SBOM remains a separate incomplete release gate.
