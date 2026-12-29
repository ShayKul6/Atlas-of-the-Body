# Atlas of the Body — Local Technical Proof

**Status:** Implemented for local inspection; automated gates pass; visual, accessibility, and real-device gates remain incomplete.  
**Scope:** Product entry page, full-body muscle and bone explorers, and the earlier right-shoulder proof assets. This is not the MVP and is not approved for public release.

## What this proves

- A real anatomical OBJ subset can be converted into compact local GLBs.
- A complete body surface can support rotation, vertical orbit, panning, zoom, reset, and front/side/back presets.
- Sixteen major muscle groups support direct 3D selection, list selection, visual emphasis, and linked common/anatomical names.
- Seventeen major bone groups support the same selection and learning interaction.
- Every current muscle and bone group has Foundation draft content covering role, movement context, and a memory cue.
- The explorer includes outline/anatomy visibility, selected-structure isolation, and a first identification practice loop.
- Practice uses explicit answer checking, retains first-attempt evidence, and ends after six structures with a calm summary.
- Active viewer state and Foundation content coverage are now serializable/validated and protected by automated tests.
- Five stable Atlas IDs remain available in the earlier shoulder proof assets for future structure-linkage work.
- The proof uses no backend, account, analytics, hosted API, remote font, CDN, or paid service.

The active explorer uses a single full-body surface with 102,467 vertices and 203,382 triangles. The earlier five proof structures are right clavicle, scapula, humerus, pectoralis major, and serratus anterior. None represents the final anatomy inventory.

## Run locally

With a normal current Node.js and pnpm installation:

```sh
pnpm install
pnpm test
pnpm build
pnpm preview
```

Then open the local address printed by Vite. Use `pnpm dev` while actively editing; use `pnpm preview` for the production-style local experience. The app makes only same-origin requests for its bundled data and model.

## Asset regeneration and validation

From the project root:

```sh
python3 scripts/build_proof_asset.py
python3 scripts/build_body_viewer_asset.py
python3 scripts/build_major_muscles_asset.py
python3 scripts/build_major_bones_asset.py
```

From this directory:

```sh
node scripts/validate-glb.mjs
```

The converter verifies the immutable source archive checksum before producing the GLB and data manifests.

## Important limits

- The content and geometry are not medically approved.
- The reduced source lacks several desired shoulder muscles and is not the selected release asset.
- Public distribution is blocked until the current CC BY 4.0 statement and legacy CC BY-SA header in source files receive appropriate review.
- Browser interaction, screen-reader, real-phone, performance endurance, and network-trace evidence are not yet complete.
- Full MVP development and public deployment remain unauthorized.

See `evidence/PROOF_REPORT.md`, `../assets/ASSET_PROVENANCE.md`, and `THIRD_PARTY_NOTICES.md`.
