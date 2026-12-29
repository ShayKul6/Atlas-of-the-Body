# Free 3D asset decision for the technical proof

**Decision date:** 2026-08-29  
**Decision scope:** One zero-cost, accountless input for the authorized narrow shoulder-region technical proof  
**Selected candidate:** BodyParts3D Release 4.0, 99%-reduced PART-OF-tree OBJ package  

## Decision

Use the official BodyParts3D `partof_BP3D_4.0_obj_99.zip` package plus its two official mapping tables as the technical-proof input.

This is the strongest free candidate because it combines:

- An official institutional source and direct, no-account downloads.
- A current, explicit CC BY 4.0 licence permitting commercial use, modification, format conversion, and derivative distribution with attribution.
- Raw, element-specific OBJ geometry rather than a hosted viewer or closed SDK.
- FMA concept and stable representation mappings that can be mapped to independent Atlas of the Body IDs.
- No purchase, subscription, paid trial, vendor contact, runtime dependency, or royalty. A legacy CC BY-SA 2.1 Japan header embedded in the source OBJ files creates a ShareAlike ambiguity that blocks public distribution until reviewed.
- The smallest official mesh package: 64,888,505 bytes and 1,258 OBJ elements, versus 136 MB and 2,234 elements for the IS-A package.

## Free-candidate comparison

| Candidate | Current public terms and access | Technical value | Decision |
|---|---|---|---|
| **BodyParts3D PART-OF 99%** | Official direct download; no account; current database licence CC BY 4.0; 62 MB advertised, 64,888,505 exact bytes | 1,258 element OBJs; concept/representation/element mappings; smallest useful official package | **Selected for proof** |
| **BodyParts3D IS-A 99%** | Same official source and CC BY 4.0; no account; 136 MB advertised | 2,234 entries may provide broader concept coverage, but more than doubles the acquisition size before the smaller package is evaluated | Defer unless PART-OF mapping proves insufficient |
| **Z-Anatomy Blender template** | Public GitHub repository; top-level CC BY-SA 4.0; README identifies incorporated/reference material under CC BY-NC and CC BY-NC-SA as well as other licences | Richer prepared atlas and Blender workflow, but lacks a clean object-level provenance manifest; ShareAlike and no-additional-restrictions obligations complicate distribution | Rejected as an undifferentiated proof source |
| **Free marketplace anatomy models** | Price may be zero, but licences and provenance are asset-specific; standard marketplace terms often prohibit extractable redistribution | Quality, medical review, naming, laterality, stable IDs, and browser-delivery rights are not consistently established | Rejected as foundation input |
| **Free demonstrations from consumer anatomy products or hosted viewers** | Demonstration access is not a raw-asset development licence | Cannot lawfully establish the portable OBJ-to-GLB pipeline | Rejected |

Official evidence checked on 2026-08-29:

- BodyParts3D download page: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html
- Selected package page and DOI: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/data-8.html
- BodyParts3D licence, updated 2025-02-27: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html
- BodyParts3D update history: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/update.html
- CC BY 4.0 legal code: https://creativecommons.org/licenses/by/4.0/legalcode.en
- Z-Anatomy licence and attribution README: https://github.com/Z-Anatomy/Models-of-human-anatomy/blob/master/Readme.md
- CC BY-SA 4.0 legal code: https://creativecommons.org/licenses/by-sa/4.0/legalcode.en

## Why the selection is proof-only

BodyParts3D has not passed the release gates and must not be described as an approved medical model.

- Release 4.0 geometry dates from 2013 and the selected package is reduced by 99%.
- Medical fidelity, topology, shoulder completeness, attachment accuracy, laterality, and alignment across systems remain unverified.
- The official metadata does not establish coverage of the exact bilateral inventory in `planning/MVP_ANATOMY_INVENTORY.md`; the first inspection already suggests missing or asymmetric shoulder-muscle records.
- The package provides OBJ meshes, not a modern production-ready rig, PBR material set, animation system, LOD family, or reviewed glTF mapping.
- It represents one adult male reference configuration and does not address anatomical variation or broader representation.
- The publisher's current CC BY 4.0 licence is sufficient for this internal proof acquisition, but source OBJ headers still name CC BY-SA 2.1 Japan. The 2025 licence update's application to the 2013 files and downstream technical restrictions remain review questions before distribution.
- Human anatomy review, structure-to-mesh mapping, phone performance, and accessible interaction tests remain mandatory.

## Proof boundary

The downloaded material may be used only to test source mapping, extraction, static OBJ-to-GLB conversion, selection, hiding/isolation, basic holographic presentation, and representative performance for a very small shoulder-region subset.

This decision does not authorize:

- Full MVP development or public deployment.
- Medical approval or publication of anatomical claims.
- Treating BodyParts3D as the release-quality asset.
- Downloading additional large packages before this package's mapping value is evaluated.
- Mixing in Z-Anatomy or marketplace geometry.
- Vendor contact, account creation, purchase, paid trials, or licence acceptance beyond the public CC BY 4.0 terms.
