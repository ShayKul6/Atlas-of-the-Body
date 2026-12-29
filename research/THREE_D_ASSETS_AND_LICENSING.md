# Body Atlas — 3D Assets and Licensing Research

**Research date:** 2026-08-28  
**Status:** Planning research; no asset purchase, restricted download, vendor contact, account creation, term acceptance, prototype, or application code was performed.  
**Scope:** Medically accurate, selectable human anatomy assets for a web-first product with possible future iPhone and Android distribution.

## Research labels

- **FACT:** Verified from the cited public source.
- **INFERENCE:** Technical or product conclusion drawn from the available evidence.
- **UNKNOWN:** The necessary term or capability is not established by public documentation.
- **LEGAL REVIEW:** Requires review of the exact license or contract by an appropriate human legal professional.
- **RECOMMENDATION:** Proposed Body Atlas approach; not yet an accepted product decision.

## Executive recommendation

**RECOMMENDATION:** Use a two-track asset proof of concept:

1. **Open technical baseline:** the official BodyParts3D 4.0 shoulder/upper-limb subset, subject to confirming that the archive's current CC BY 4.0 license applies to the exact files used. It offers source geometry, FMA-linked identifiers, modification rights, and no vendor runtime dependency.
2. **Commercial quality benchmark:** later request contract and sample evaluations from **SciePro first** and **Zygote second**, specifically for a shoulder-and-arm Real-Time/Software license. They appear strongest for polished anatomy, but their complete platform, offline, derivative, protection, and distribution rights require written contracts.

Do not make Z-Anatomy, a marketplace model, BioDigital, or a consumer anatomy subscription the initial raw-asset foundation:

- Z-Anatomy has mixed downstream provenance and ShareAlike complications.
- Marketplace licenses commonly require protection against model extraction, which is difficult to guarantee for browser-delivered GLB files.
- BioDigital is a credible SDK alternative, but it is a hosted-platform decision rather than a portable raw-asset pipeline.
- Visible Body, Primal Pictures, Anatomyka, and similar subscriptions do not grant product-development rights under their ordinary licenses.

## Supplier and licensing comparison

| Candidate/category | Anatomy and technical evidence | Modification and segmentation | Web/mobile/runtime | Offline and asset control | Assessment |
|---|---|---|---|---|---|
| **BodyParts3D 4.0 / DBCLS** | **FACT:** The official archive contains adult male whole-body OBJ geometry, FMA-linked concept and representation IDs, and separately downloadable element meshes. The two 99%-reduced packages contain 2,234 and 1,258 element entries. [Archive and datasets](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html) | **FACT:** The current archive license, updated 27 February 2025, is CC BY 4.0 and permits redistribution and derivative works, including commercial use with attribution and change notices. [Official license](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html) | **FACT:** Format conversion, decimation, segmentation, and commercial distribution are permitted by CC BY 4.0. | **FACT:** Raw geometry can be self-hosted and cached offline. **UNKNOWN / LEGAL REVIEW:** Confirm that the 2025 license applies to the precise 2013 Release 4.0 archives and capture the license/version contemporaneously. | **RECOMMENDATION:** Best no-purchase POC baseline. Medical fidelity, shoulder completeness, topology, textures, and animation readiness remain unproven. |
| **Z-Anatomy** | **FACT:** Blender-based atlas derived substantially from BodyParts3D; the project claims more than 5,000 structures. | **FACT:** The main project claims CC BY-SA 4.0, allowing commercial adaptation but requiring ShareAlike. | **FACT:** Technically exportable from Blender. **LEGAL REVIEW:** BY-SA restrictions, including no additional technological restrictions, may conflict with asset protection or closed distribution. | **UNKNOWN / LEGAL REVIEW:** The README lists incorporated/reference material under CC BY, CC BY-NC, and CC BY-NC-SA licenses, including inner-ear and kidney assets. A per-object provenance audit would be mandatory. [Project README](https://github.com/Z-Anatomy/Models-of-human-anatomy/blob/master/Readme.md) | **RECOMMENDATION:** Do not use as an undifferentiated bundle. Potentially useful only after a clean, object-level provenance manifest excludes noncommercial material. |
| **SciePro** | **FACT, vendor claim:** More than 3,600 labelled structures in the full male model; medical review; clean quad topology; real-time versions; FBX, OBJ, and Blender delivery. The full male model currently starts at EUR 29,900. [SP ONE](https://www.sciepro.com/model-male) | **FACT:** The Real-Time 3D license description includes modification. | **FACT:** The public license page explicitly includes commercial runtime distribution and Unity, Unreal, and WebGL integration. [Licensing terms](https://www.sciepro.com/licensing-terms) | **UNKNOWN / LEGAL REVIEW:** Exact iOS/Android, offline caching, CDN, GLB exposure, end-user extraction, derivative ownership, screenshots, marketing, subcontractor, and termination rights are not published. | **RECOMMENDATION:** Preferred commercial benchmark, subject to a region-specific license and technical sample rather than committing to the full collection. |
| **Zygote** | **FACT:** The full male collection is approximately 4.87 million triangles, grouped and named, with UVs/textures; a lower-resolution option exists. Skeleton, muscle, connective-tissue, nervous, and circulatory products show substantial shoulder/arm coverage. [Full male collection](https://www.zygote.com/poly-models/3d-human-collections/3d-male-anatomy-collection) | **FACT:** Zygote permits customer modifications, but modified 3D data may not be distributed without specific permission. | **FACT:** A Real-Time Software license can permit end-user software distribution; Zygote generally charges royalties or subscriptions and requires protection against extraction. [Licensing FAQ](https://www.zygote.com/help) | **UNKNOWN / LEGAL REVIEW:** Web CDN, mobile stores, offline caching, encryption standard, regional streaming, screenshots, updates, and derivative ownership must be negotiated. | **RECOMMENDATION:** Strong commercial candidate, especially where detailed shoulder connective tissue, nerves, and vessels matter. Contract and browser-extraction requirements are the main risks. |
| **BioDigital Human SDK/platform** | **FACT:** Professional male/female anatomy, selectable object IDs, isolation, dissection, animation, and custom UI APIs. | **FACT:** Platform tools permit scene customization; ordinary terms prohibit extraction and derivative use unless a separate agreement permits it. [Terms](https://www.biodigital.com/terms) | **FACT:** Viewer API plus iOS and Android SDKs; business plans include Web API, Content API, and mobile SDKs. [Business plans](https://pricing.biodigital.com/business.html) | **FACT:** Mobile SDKs can download licensed models for offline access. [Android SDK](https://developer.biodigital.com/docs/android-sdk%2Fandroid-overview) **UNKNOWN:** No raw portable asset ownership is established. Validation and content access depend on BioDigital services and plan terms. | **RECOMMENDATION:** Viable buy-vs-build fallback, not the preferred asset backbone where Blender/glTF portability and vendor-independent IDs are requirements. |
| **MotionCow** | **FACT, vendor claim:** Medically named anatomy organized by system, rigged variants, Blender/FBX/OBJ formats, and prior use in anatomy applications. [Supplier site](https://motioncow.com/) | **FACT:** The site advertises a royalty-free license; exact operative terms were not publicly visible. | **UNKNOWN / LEGAL REVIEW:** Real-time app, browser, app-store, and derivative rights require the full license. | **UNKNOWN:** Offline, CDN, extraction protection, versioning, and mesh IDs are unspecified. | **RECOMMENDATION:** Secondary candidate only after full-license inspection and expert anatomy review. |
| **OpenHuman Atlas** | **FACT:** Offers partner embedding, anatomy metadata APIs, white-label viewing, and atlas-data licensing. [Partner offering](https://www.openhumanatlas.com/en/become-a-partner) | **FACT:** Ordinary service terms prohibit copying, modification, and derivative works without written permission. | **FACT:** The current web atlas requires WebGPU and reports no fallback when WebGPU is unavailable. | **UNKNOWN / LEGAL REVIEW:** Partner data rights, native mobile, offline, exports, and stable IDs require a custom agreement. | **RECOMMENDATION:** Emerging hosted/white-label option, currently with higher platform and browser-coverage risk. |
| **TurboSquid / CGTrader / Fab / Sketchfab** | **FACT:** Large selection, but anatomy quality, provenance, naming, and medical review are asset-specific. Sketchfab expressly disclaims metadata accuracy. | **FACT:** Standard/Royalty-Free licenses generally permit modification inside a larger creation. | **FACT:** TurboSquid and CGTrader permit games/software only when the model is incorporated and unavailable as an open or extractable asset. [TurboSquid license](https://www.turbosquid.com/licensing), [CGTrader terms](https://www.cgtrader.com/pages/terms-and-conditions), [Fab EULA](https://www.fab.com/eula?lang=en) | **LEGAL REVIEW:** A browser must transmit geometry to the client; whether compression, packaging, and access controls satisfy "non-extractable" conditions is uncertain. | **RECOMMENDATION:** Use only for isolated gaps, never as the anatomical backbone without seller provenance, medical review, and legal approval. |
| **Visible Body / Primal / Anatomyka / similar end-user products** | **FACT:** Strong reference and competitor products with detailed selectable anatomy. | **FACT:** Ordinary Visible Body terms prohibit extraction, redistribution, alteration, and derivative works. [Visible Body agreement](https://www.visiblebody.com/legal/visible-body-user-agreement) | **FACT:** Their own products support web/mobile, but that is not a right to embed their assets in Body Atlas. | **UNKNOWN:** Bespoke custom-content arrangements may exist, but are not public asset licenses. | **RECOMMENDATION:** Reference/benchmark only unless a separate B2B development license is offered. |

## Detailed license-category findings

### 1. Open attribution license: BodyParts3D

**FACT:** BodyParts3D is a dictionary-type anatomical database in which anatomical concepts are represented by segments of a three-dimensional whole-body model of an adult human male. Its concept mapping uses FMA identifiers and separate representation identifiers. The current archive download includes Release 4.0 OBJ packages, name/ID tables, part-of and is-a relationships, and definitions of compound structures. [Database description](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html?lang=en&page=1&target_node=archive_en&target_node_type=category)

**FACT:** The official license page was changed on 27 February 2025 from the historically displayed CC BY-SA 2.1 Japan license to CC BY 4.0. The current page authorizes access, redistribution, and derivative works and specifies the attribution: "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International." [Official license](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html)

**INFERENCE:** If confirmed for the exact source package, CC BY 4.0 is the most roadmap-compatible publicly documented license reviewed because it does not impose ShareAlike, noncommercial, proprietary SDK, view-count, or per-platform restrictions.

**UNKNOWN:** Public archive documentation does not demonstrate that the upper limb is complete at the granularity required by the Body Atlas shoulder curriculum, that its geometry meets current medical-illustration standards, or that its topology is animation ready.

**LEGAL REVIEW:** Confirm how the 2025 license update applies to an older Release 4.0 archive, which license evidence should be stored with the downloaded files if a future build is authorized, and how the CC prohibition on additional technological restrictions applies to normal CDN/app protections.

### 2. Open ShareAlike and mixed provenance: Z-Anatomy

**FACT:** Z-Anatomy distributes a Blender template and states that its code and content are CC BY-SA 4.0. It attributes the original model to BodyParts3D.

**FACT:** The same README identifies other referenced, included, or adapted sources under several licenses, including CC BY, CC BY-NC, and CC BY-NC-SA. It also states that much of its definition text relies on Wikipedia and warns of automatic-translation errors. [Z-Anatomy README](https://github.com/Z-Anatomy/Models-of-human-anatomy/blob/master/Readme.md)

**INFERENCE:** A top-level CC BY-SA statement is not enough to prove that every mesh, texture, definition, and supporting asset can be used commercially. Body Atlas would need a machine-readable object-level provenance manifest and a clean subset that excludes all NC material.

**LEGAL REVIEW:** Determine whether a GLB or offline pack adapted from Z-Anatomy would have to be distributed under CC BY-SA 4.0, whether that is compatible with Body Atlas end-user and app-store terms, and whether any asset protection would be prohibited.

### 3. Direct commercial raw-asset licenses: SciePro and Zygote

**FACT:** SciePro publicly distinguishes Educational, 3D Print, Rendered Media, and Real-Time 3D licenses. Its Real-Time license description includes app integration, Unity/Unreal/WebGL support, commercial use, runtime distribution, and modifications. [SciePro licensing](https://www.sciepro.com/licensing-terms)

**FACT, vendor claim:** SciePro offers high-resolution and real-time models, standard source formats, quad-oriented topology, UVs, textures, male/female and other reference bodies, and medical review. [SciePro FAQ](https://www.sciepro.com/faq)

**FACT:** Zygote distinguishes animation/illustration licenses from Real-Time Software Model licenses. Animation/illustration licenses do not permit distribution of 3D source or derivatives; Real-Time Software licenses can allow content in software distributed to end users, generally with royalties or subscription fees and reasonable protection against extraction. [Zygote FAQ](https://www.zygote.com/help)

**FACT:** Zygote's full male collection lists WebGL and game-engine use, an available optimized version, approximately 4.87 million triangles, UVs/textures, hierarchical grouping, and an optional male rig available for Maya. [Zygote male collection](https://www.zygote.com/poly-models/3d-human-collections/3d-male-anatomy-collection)

**UNKNOWN / LEGAL REVIEW:** Public summaries from both vendors do not establish the complete rights Body Atlas needs. The binding agreement must explicitly address source delivery, derivative geometry, platform distribution, web exposure, CDN and offline storage, screenshots, marketing, contractors, updates, termination, and Body Atlas ownership of its production work.

### 4. Hosted SDK and platform licenses: BioDigital and OpenHuman Atlas

**FACT:** BioDigital offers web APIs, a Content API, and native iOS and Android SDKs. SDK functions expose selectable object IDs, object lists, isolation, dissection, animation, labels, screenshots, and model downloads for offline use. Its July 2026 Android SDK update added a forced offline mode. [BioDigital developer platform](https://developer.biodigital.com/), [Android changelog](https://developer.biodigital.com/docs/android-sdk/android-changelog)

**FACT:** BioDigital business pricing is usage based: plans describe users/page views, published models, creators, APIs, mobile SDKs, and custom content services. Exact monetary pricing is quote-based. [Business plans](https://pricing.biodigital.com/business.html)

**FACT:** BioDigital's general terms prohibit significant storage, modification, derivative works, and distribution of content except where a separate agreement expressly permits them. [BioDigital terms](https://www.biodigital.com/terms)

**INFERENCE:** BioDigital could shorten viewer and content integration, but would make Body Atlas dependent on vendor object IDs, SDK behavior, authentication/validation services, usage pricing, and the availability of vendor content. It would not validate the independent Blender-to-glTF pipeline required by R15.

**FACT:** OpenHuman advertises embeddable viewers, metadata/label APIs, white-label viewing, custom modules, and atlas-data licensing for partners. Its ordinary terms reserve all 3D models and prohibit copying, modification, distribution, and derivatives without written permission. [Partner offering](https://www.openhumanatlas.com/en/become-a-partner), [Terms](https://www.openhumanatlas.com/en/terms)

**UNKNOWN:** Public information does not establish OpenHuman's object stability, raw model formats, offline rights, mobile SDKs, phone coverage, asset optimization, or binding partner license terms.

### 5. Marketplaces

**FACT:** TurboSquid grants broad rights to adapt models within authorized creations and permits distribution in software when the model is part of a larger creation and not supplied in an open format that exposes the model data. [TurboSquid license](https://www.turbosquid.com/licensing)

**FACT:** CGTrader's Royalty Free license limits use to an Incorporated Product from which the model cannot be extracted and reused as a stand-alone object without reverse engineering. [CGTrader terms](https://www.cgtrader.com/pages/terms-and-conditions)

**FACT:** Fab's Standard License allows commercial projects and modification but prohibits resale or redistribution of the asset on a stand-alone basis. [Fab EULA](https://www.fab.com/eula?lang=en)

**FACT:** Sketchfab Standard assets cannot be distributed in a way that lets a third party use, download, extract, or access the asset as a stand-alone file. Sketchfab does not warrant the accuracy of descriptions or metadata. [Sketchfab license](https://sketchfab.com/licenses)

**INFERENCE:** Because a web application necessarily sends geometry to an end-user device, a normal GLB on a public CDN may not satisfy these restrictions. Compression is not encryption, and determined users can inspect browser memory or network traffic.

**RECOMMENDATION:** Marketplace models should be excluded from the foundation asset and considered only for an isolated missing structure when provenance, medical accuracy, rights, and the browser-delivery interpretation have been independently approved.

## Rights that must be explicit in writing

A usable commercial license must cover all of the following; "commercial use" alone is insufficient:

- Source-file access and preservation.
- Retopology, decimation, segmentation, renaming, UV changes, texture baking, compression, and conversion to glTF/GLB/KTX2.
- Addition of rigs, animations, labels, metadata, stable IDs, and medically reviewed corrections.
- Commercial web delivery, public or access-controlled CDN hosting, and end-user browser rendering.
- Apple App Store, Google Play, and other native/mobile packaging.
- Offline caching, downloadable regional lesson packs, and backup copies.
- Distribution of modified or derived geometry at runtime.
- Reasonable anti-extraction measures and the standard applicable to browser delivery.
- Screenshots, recordings, course materials, social media, advertising, and store listings.
- Use by employees, contractors, medical reviewers, hosting/CDN providers, and build services.
- Ownership of Body Atlas-specific retopology, animations, metadata, and corrections.
- Rights after contract expiration, vendor failure, acquisition, or product discontinuation.
- Update entitlement, correction handling, and whether model IDs/names may change.
- Territorial scope, language/localization rights, user or view limits, royalties, and audit rights.
- Vendor warranties concerning ownership, contributor rights, medical provenance, and infringement.

**FACT:** CC BY 4.0 permits sharing and adaptation for commercial purposes with attribution and change notices. It prohibits applying legal terms or effective technological measures that legally restrict a recipient from exercising the licensed rights. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

**FACT:** CC BY-SA 4.0 adds the requirement that adapted material be distributed under the same or a compatible license and has the same no-additional-restrictions rule. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

**LEGAL REVIEW:** Whether normal application security, asset encryption, app-store terms, or access-control rules constitute prohibited downstream restrictions must be decided for the actual distribution design.

## Stable structure and mesh IDs

**FACT:** The glTF specification states that optional object names are intended for application-specific display and are not guaranteed to be unique. glTF indices are internal positional references and therefore are also unsuitable as durable content identifiers. [glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)

**RECOMMENDATION:** Body Atlas IDs must never be filenames, Blender object names, glTF array positions, or vendor IDs. The mapping record should contain:

- Immutable `bodyAtlasStructureId`.
- Canonical anatomical term and laterality.
- Region, system, and physical layer.
- External identifiers such as FMA or UBERON where approved.
- Vendor, product, source release, and vendor object ID.
- One-to-many mesh-node mappings for compound structures and LOD variants.
- Mapping version and reviewer approval.
- Source and output asset hashes.
- Deprecated/superseded mappings rather than ID reuse.

Store the immutable ID in both a validated sidecar manifest and `node.extras`. Treat the visible glTF node name as diagnostic information only. Every export should fail acceptance if IDs are missing, duplicated, or unexpectedly changed.

### Mapping patterns that must be supported

- One medical structure to one mesh node.
- One structure to several geometry nodes, such as a muscle belly and tendon components.
- One compound medical structure to multiple atomic meshes.
- One source mesh split into several independently selectable Body Atlas structures.
- Separate LOD meshes sharing the same structure ID but having unique asset-node IDs.
- Vendor version changes in which an old node is replaced, divided, or merged.
- Bilateral structures with explicit left/right identity rather than inferred position.

## Shoulder-and-arm acceptance inventory

The exact distal boundary remains a product decision. If "arm" means the complete upper limb, a supplier should be audited for the following.

### Bones and landmarks

- Sternum and upper ribs for context.
- Relevant cervical and upper thoracic vertebrae where nerve or muscle relationships require them.
- Clavicle, scapula, humerus, radius, and ulna.
- Carpals, metacarpals, and phalanges if forearm/hand are within the MVP boundary.
- Educationally necessary bony landmarks, either as selectable substructures or mapped surface landmarks.

### Joints and connective tissue

- Sternoclavicular and acromioclavicular joints.
- Glenohumeral joint and functional scapulothoracic articulation.
- Elbow and proximal/distal radioulnar joints.
- Wrist and hand joints if included.
- Glenoid labrum, joint capsules, principal ligaments, bursae, retinacula, tendon sheaths, and interosseous membrane.

### Muscles and tendons

- Rotator cuff: supraspinatus, infraspinatus, teres minor, and subscapularis.
- Deltoid regions where teaching requires meaningful subdivision.
- Biceps brachii heads and tendons, triceps heads and tendon, brachialis, and coracobrachialis.
- Trapezius, serratus anterior, rhomboids, levator scapulae, pectoralis major/minor, latissimus dorsi, and teres major.
- Relevant forearm and hand groups if included.
- Separate muscle-belly and tendon identity where origin/insertion teaching requires it.

### Nerves

- Brachial plexus roots, trunks, divisions, cords, and terminal branches at the teaching granularity selected by the medical task.
- Suprascapular, axillary, musculocutaneous, radial, median, ulnar, long thoracic, dorsal scapular, and thoracodorsal nerves.
- Major cutaneous branches when included in the Student/MED content scope.

### Vessels

- Subclavian-to-axillary-to-brachial pathway.
- Thoracoacromial, subscapular, suprascapular, anterior/posterior circumflex humeral, and profunda brachii branches.
- Radial and ulnar vessels and major hand arches if the distal upper limb is included.
- Corresponding major veins at the approved level of detail.

### Optional or phased layers

- Skin and surface landmarks.
- Fascia and fat compartments.
- Superficial and deep lymphatics and axillary nodes.
- Common anatomical variants.

**REQUIREMENT:** Vendor grouping is insufficient unless exported parts remain independently selectable, consistently named, and mapped. For example, Zygote describes its circulatory model as a single-mesh treatment with grouped and named segments; a sample export would need to prove that those segment boundaries survive the Blender and glTF pipeline.

## Geometry requirements

- Separate selectable node or verifiable geometry range per learning structure.
- Correct anatomical position, laterality, scale, orientation, and spatial alignment between systems.
- Manifold or intentionally open surfaces; no inverted normals, unexplained internal faces, floating fragments, or visible rest-pose intersections.
- Clean indexed geometry with deliberate smoothing, normals, and tangents.
- UVs without unacceptable overlap for any texture that requires unique mapping.
- A minimal reusable material set that permits system colors, selection outlines, and holographic styling.
- LODs that preserve silhouette, attachment areas, openings, joint surfaces, and structure identity rather than merely minimizing triangle count.
- A clear distinction between visual surface landmarks and genuinely separate anatomical structures.
- Compatibility between system layers so bones, muscles, connective tissues, nerves, and vessels occupy the same reference body.
- Predictable origin, orientation, and bounding boxes so region streaming and camera framing remain stable.

## Texture and material requirements

- Portable glTF metallic-roughness materials or a documented conversion path.
- Correct color-space treatment for color versus non-color texture data.
- Texture atlases organized by region/system rather than thousands of unique images.
- Support for runtime recoloring without requiring duplicate texture sets for the holographic mode.
- Mipmaps and phone-appropriate resolution tiers.
- A license covering every texture, photograph-derived map, normal/bump map, and material—not only the geometry.
- A realistic anatomical option and a restrained, non-gruesome holographic option derived from the same approved geometry.

**FACT:** KHR_texture_basisu allows glTF assets to use KTX2 images with Basis Universal supercompression. The format is designed for efficient transmission and reduced GPU memory because the runtime transcodes to a GPU-supported block format. [KHR_texture_basisu](https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_texture_basisu/README.md)

**FACT:** Khronos guidance recommends ETC1S primarily for color textures where stronger compression is valuable and UASTC for non-color data such as normal and metallic/roughness maps where higher fidelity is needed. [KTX artist guidance](https://github.com/KhronosGroup/3D-Formats-Guidelines/blob/main/KTXArtistGuide.md)

## Animation requirements

- Static selection, isolation, hiding, fading, and content mapping must work without an armature.
- A documented anatomical-position bind pose.
- Medically placed pivots and joint axes.
- Stable joint names and IDs independent of the supplier's display names.
- Skin weights that do not collapse joint surfaces or pull vessels/nerves through adjacent anatomy.
- Separate, self-contained animation clips for individual educational actions.
- Deterministic start/end poses and a reduced-motion alternative.
- Expert-reviewed interaction between humerus, scapula, and clavicle.
- Explicit behavior for muscles, tendons, vessels, nerves, skin, and connective tissue during movement.
- No reliance on unsupported Blender constraints or material animations after glTF export.

**FACT:** glTF 2.0 supports node-transform animation, linear-blend skinning, joint hierarchies, and morph-target weights. It does not define application runtime behavior such as autoplay, loop policy, or clip sequencing. [glTF animation and skins](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)

**RECOMMENDATION:** The first movement acceptance test should be shoulder abduction including coordinated humerus, scapula, and clavicle movement. Later tests should cover shoulder flexion/extension, internal/external rotation, elbow flexion/extension, and pronation/supination. Every movement must be reviewed at multiple intermediate frames, not merely at its endpoints.

## Blender-to-glTF/GLB production pipeline

1. Preserve an immutable source package, full license, invoice/contract, attribution, source URL, version, and checksums.
2. Import to Blender in a quarantined source collection; never overwrite the original.
3. Normalize units, orientation, transforms, reference pose, and collection structure. glTF uses meters, a right-handed coordinate system, and +Y up.
4. Audit, split, or merge objects against the approved anatomical inventory.
5. Apply Body Atlas IDs and generate the source-to-structure mapping manifest.
6. Repair topology, normals, UVs, and rest-pose intersections without altering approved anatomy.
7. Produce high, medium, and low LODs separately; re-run medical silhouette and attachment QA after each reduction.
8. Bake portable glTF PBR materials and consolidate texture atlases.
9. Add a validated armature and animation clips only after the static structure mapping passes.
10. Export region/system GLBs rather than a single whole-body file. Keep a small overview shell independent from detailed regional assets.
11. Post-process and benchmark geometry compression—Meshopt or Draco—rather than selecting either by assumption.
12. Convert suitable textures to KTX2/Basis Universal and include mip levels.
13. Run Khronos glTF validation, Body Atlas ID/manifest validation, visual comparisons, and automated size/count reports.
14. Obtain anatomical, interaction, and performance approval for the exact exported output—not merely the Blender source.

**FACT:** Blender's glTF exporter supports meshes, materials, skins, morph targets, animation, cameras, lights, and relevant extensions. Discontinuous UVs and flat-shaded edges may increase glTF vertex counts because vertices must be split during export. [Blender 5.1 glTF manual](https://docs.blender.org/manual/en/5.1/addons/import_export/scene_gltf2.html)

**FACT:** Draco can reduce transmitted geometry size but adds client decoding work. It compresses geometry attributes rather than materials, textures, animations, or hierarchy; when used with glTF, those other elements remain in the glTF container. [Three.js DRACOLoader](https://threejs.org/docs/pages/DRACOLoader.html)

**FACT:** The official Khronos glTF Compressor supports KTX2, Draco, Meshopt, and mesh quantization, enabling controlled comparison instead of committing to one compression technique prematurely. [Khronos glTF Compressor](https://github.com/KhronosGroup/glTF-Compressor)

## LOD, compression, streaming, and phone performance

The following are **INFERENCE / RECOMMENDATION** starting budgets for a proof of concept, not accepted product requirements.

| Measure | Initial POC target |
|---|---|
| Whole-body overview transfer | 5–10 MB compressed |
| First interactive shoulder package | 15–30 MB compressed |
| Complete optional shoulder/arm offline pack | Preferably below 50–80 MB |
| Visible overview geometry | 100,000–250,000 triangles |
| Focused shoulder geometry | 300,000–750,000 triangles; higher detail only on demand |
| Draw calls | Preferably below 100 in the normal focused view |
| Textures | 1K/2K KTX2 for phones; 4K only for optional high quality |
| Frame rate | Sustained 30 fps minimum on the minimum supported phone; 45–60 fps on typical devices |
| Selection response after load | Under 100 ms |
| Stability | No browser reload, memory warning, overheating spiral, or progressive slowdown during a 15-minute session |

### Region and system streaming

- Initial overview: coarse skin/silhouette plus major skeletal context.
- Shoulder core: clavicle, scapula, proximal humerus, principal joint structures, and major muscles.
- Deeper musculoskeletal pack: tendons, ligaments, bursae, deeper muscles, elbow/forearm as required.
- Neurovascular pack: brachial plexus, peripheral nerves, arteries, and veins.
- Optional packs: lymphatic, skin/fascia, high-detail textures, and animations.
- Preload only structures adjacent to the current lesson or selected anatomy.
- Unload non-current regions rather than merely hiding them.
- Cache versioned regional packages and invalidate them by manifest/hash, not filename convention.

### LOD behavior

- At least overview, regional, and close-study geometry tiers.
- LOD selection should consider projected screen size and educational importance, not only camera distance.
- Use hysteresis to prevent rapid switching near thresholds.
- Preserve selectable identity across LODs.
- Keep a selected structure at a higher LOD than faded context when helpful.
- Never allow an LOD to remove a landmark needed by the current question or lesson.

### Compression and phone considerations

- Benchmark Meshopt and Draco on representative iPhone and Android devices for transfer size, decode time, worker load, peak memory, and first interaction.
- Use KTX2 to reduce GPU texture memory; JPEG/PNG transfer size alone does not predict runtime memory.
- Avoid thousands of materials and small textures, which increase draw calls and upload overhead.
- Transparent holographic layers can cause severe overdraw on phones. Prefer selective fades, outlines, dithered transitions, or limited transparency rather than rendering the complete body as multiple overlapping transparent shells.
- Measure compressed transfer size, decoded CPU memory, GPU texture memory, decode time, first interaction, steady-state frame time, and thermal behavior separately.
- Test real low-, mid-, and high-tier phones; desktop emulation is insufficient evidence.

## Anatomical QA gate

Supplier claims are not release evidence. The shoulder slice should pass the following process.

1. Automated inventory, Body Atlas ID uniqueness, and mapping-completeness checks.
2. Technical-artist review for topology, normals, UVs, fragments, intersections, and LOD damage.
3. Independent anatomy review in standard anterior, posterior, lateral, medial, superior/inferior, and sectional views where relevant.
4. Structure-by-structure laterality, naming, attachment, surface, and relationship verification.
5. Neurovascular course and branching review.
6. Isolation and selection test for every MVP structure.
7. Movement review at multiple frames, including collisions and deformation.
8. Cross-check between mesh, labels, content, questions, and animations.
9. Recorded source, reviewer, review date, vendor/asset version, output hash, findings, and disposition.
10. Regression review after every vendor update, retopology pass, segmentation change, LOD generation, rig change, or compression change.

**REQUIREMENT:** Release requires 100% mapping of the structures included in the MVP, not a percentage of the vendor's full catalogue.

### Medical QA questions for the shoulder/arm

- Is the reference body explicitly described and does the product avoid implying universal anatomy?
- Are joint surfaces, cartilage, labrum, capsules, and bursae represented consistently?
- Are muscle origins and insertions spatially correct?
- Do tendons continue to their expected attachments without gaps or implausible intersections?
- Are brachial plexus roots, trunks, divisions, cords, and branches positioned correctly relative to the clavicle, scalene muscles, axillary artery, and pectoralis minor?
- Do major nerves follow correct compartments and relationships through the arm?
- Are axillary, brachial, circumflex, profunda, radial, and ulnar vessels correctly related to adjacent muscles, bones, and nerves?
- Are left/right meshes genuine laterality rather than accidental mirrored geometry that introduces anatomical errors?
- Do movement animations respect joint axes and coordinated shoulder-girdle movement?
- Are known simplifications and excluded variants documented?

## Vendor evaluation checklist

### Licensing and ownership

- Complete license and order form supplied before payment.
- Licensor's legal identity and authority to license every component.
- Exact assets, systems, structures, textures, rigs, and formats covered.
- Commercial web, PWA, iOS, Android, app-store, offline, and CDN rights.
- Runtime redistribution and browser-delivery rights.
- Modification, segmentation, retopology, decimation, compression, conversion, and animation rights.
- Ownership/license of Body Atlas-created derivatives and corrections.
- Screenshot, recording, advertising, store-listing, and learner-output rights.
- Contractor, reviewer, cloud host, CDN, backup, and build-service permissions.
- Required protection against extraction and measurable compliance standard.
- Territory, language, audience, seat, user, view, download, and platform restrictions.
- One-time, subscription, royalty, usage, maintenance, and update charges.
- Audit and reporting obligations.
- Termination, cure, survival, archival, and already-distributed-user rights.
- Warranty, indemnity, provenance, and infringement procedures.

### Anatomy and medical review

- Complete per-structure bill of materials for the requested shoulder/arm scope.
- Terminology standard and laterality conventions.
- Reference sources and imaging/cadaver inputs.
- Reviewer names/qualifications or review-governance evidence.
- Review dates and correction/change history.
- Reference body characteristics, idealization, variants, and exclusions.
- Documentation of any mirrored anatomy or inferred structures.
- Process and turnaround for reported medical errors.

### Technical asset quality

- Representative sample with the same topology, naming, grouping, UV, texture, and export conventions as production delivery.
- Source and available optimized formats.
- Triangle, vertex, object, material, texture, animation, and file-size counts.
- Separate addressability of every required structure.
- Stable source identifiers and version-change policy.
- Alignment across systems.
- Rig, skeleton, pivots, bind pose, weights, and animation availability.
- LOD availability and how each LOD was medically reviewed.
- Texture resolutions, formats, atlasing, and color-space documentation.
- Blender compatibility and known glTF export limitations.
- Existing web/mobile performance measurements and the exact devices used.

### Operations and lock-in

- Delivery and acceptance procedure.
- Support level and response times.
- Technical/anatomical update policy.
- Ability to remain on a validated release instead of taking forced updates.
- Stable identifiers across updates or a vendor-provided migration table.
- Replacement access after data loss.
- Continuity plan if the product or supplier is discontinued.
- Right to export all Body Atlas mappings, annotations, and vendor-associated metadata.

## Questions requiring legal review

1. Does BodyParts3D's February 2025 CC BY 4.0 change legally cover the exact Release 4.0 geometry files proposed for use?
2. What attribution and modification notices must appear in-app, in offline packs, app-store listings, documentation, and screenshots?
3. Do CDN controls, GLB compression, offline encryption, end-user terms, or app-store terms constitute prohibited downstream restrictions under CC BY or CC BY-SA?
4. Can any clean subset of Z-Anatomy be proven free of NC or incompatible components?
5. Does ShareAlike apply only to distributed adapted model files or more broadly to manifests, textures, animations, or the application bundle?
6. What browser-side protection satisfies Zygote, TurboSquid, CGTrader, Sketchfab, or similar anti-extraction clauses?
7. Do vendor runtime rights expressly include web, responsive mobile web, PWA, iOS, Android, offline packs, and future native wrappers?
8. Who owns retopology, segmentation, mappings, animations, and medically corrected derivatives?
9. Are marketing images, learner screenshots, recordings, exports, and course materials included?
10. Can employees, contractors, reviewers, CDNs, hosting providers, backup systems, and build services possess or process source and runtime assets?
11. What rights survive expiration, non-renewal, acquisition, insolvency, or service shutdown?
12. Are royalties or user/view fees compatible with institutional, consumer, freemium, and offline use?
13. Are warranties and indemnities sufficient for reliance on the vendor's ownership and component provenance?
14. Does licensing a single reference body permit future morphs, representation variants, or derived body configurations?
15. Do changes in a website license bind previously acquired assets, and what evidence must be retained to establish the governing version?

## Recommended proof-of-concept asset strategy

### Phase A — Open technical baseline

**RECOMMENDATION:** After build authorization and legal confirmation—not during the current research hold—use only the official BodyParts3D archive as the initial technical source.

Scope:

- Small whole-body overview.
- One shoulder/upper-limb side plus necessary torso/neck context.
- Initial skeleton and principal muscles.
- Add connective tissue, nerves, and vessels only after their available detail is inventoried.
- Generated neutral/holographic materials rather than unrelated third-party textures.
- No mixing with Z-Anatomy or marketplace geometry.

Purpose:

- Validate source-to-Body-Atlas stable IDs.
- Validate separate selection, isolation, hiding, fading, and layer controls.
- Exercise Blender-to-GLB conversion, LOD, compression, KTX2, region streaming, and offline packaging.
- Establish actual phone budgets.
- Discover which structures or geometry qualities require a commercial replacement.

This is a technical and mapping proof, not an assumption that BodyParts3D is medically or visually sufficient for release.

### Phase B — Commercial quality benchmark

When vendor contact and evaluation are explicitly authorized:

1. Ask SciePro for a shoulder/arm-specific Real-Time license, complete structure manifest, binding rights matrix, representative optimized sample, and Blender/glTF compatibility evidence.
2. Ask Zygote for the equivalent shoulder subset across skeleton, muscle, connective tissue, nervous, and circulatory systems under a Real-Time Software license, including written browser/offline/mobile rights and extraction-protection requirements.
3. Process each sample in a separate, provenance-clean evaluation workspace using the same acceptance tests and performance measurements.
4. Compare medical completeness, mapping labor, optimization labor, visual quality, animation readiness, phone performance, total rights, and lifetime cost.

### Phase C — Platform fallback comparison

Evaluate BioDigital separately as a buy-vs-build alternative if the raw-asset pipeline proves too slow or expensive. It should be assessed as a platform architecture with recurring usage and vendor-dependency implications, not compared as though it were a source-model purchase.

### Excluded from the recommended POC

- Z-Anatomy as a complete bundle, pending provenance/legal clearance.
- Marketplace models as the principal anatomy source.
- Visible Body, Primal, Anatomyka, or other end-user subscription content.
- Combining models from several licenses before each source independently passes rights and anatomy review.
- Animation before stable static mapping and selection are proven.
- Full-body maximum detail before the shoulder slice meets the gates.

## Decision gates

Proceed beyond the open baseline only if one candidate demonstrates:

1. Written platform-complete rights.
2. Full shoulder/arm inventory with acceptable selection granularity.
3. Stable vendor-to-Body-Atlas mapping.
4. Expert anatomical approval.
5. Acceptable Blender-to-GLB conversion without material or identity loss.
6. Phone performance within agreed budgets.
7. A correction/update process that does not silently break IDs.
8. Sustainable pricing without unacceptable vendor lock-in.

## Risk implications

- **R02 — 3D model licensing and IP:** Remains critical. Public summaries are not sufficient evidence for a commercial candidate; the precise license must pass legal review.
- **R03 — 3D structure quality and mapping:** Remains critical. Body Atlas needs an independent ID system, a frozen shoulder inventory, and 100% structure-to-mesh verification.
- **R04 — Phone performance and download size:** Remains critical. Vendor claims and desktop polygon counts are inadequate; region assets must be benchmarked on real phones.
- **R08 — Anatomical variation and representation:** Any selected model must disclose its reference body and known limitations.
- **R15 — Vendor lock-in and maintainability:** Portable GLB/KTX2 assets and independent mappings favor raw-asset ownership; hosted SDK options need explicit exit and export analysis.
- **R18 — App-store/platform policy:** Mobile distribution rights must be contractual even though native store release is outside the MVP.

## Conclusion

**RECOMMENDATION:** BodyParts3D is the strongest legally and technically plausible open starting point, but only as a proof-of-concept baseline after confirming the 2025 CC BY 4.0 license applies to the exact files. SciePro and Zygote are the leading commercial candidates for a release-quality shoulder/arm model, with SciePro currently presenting the clearest public Real-Time rights summary and Zygote presenting strong documented shoulder-system coverage. BioDigital is the best-developed hosted SDK fallback but would materially alter the portability, pricing, and ownership strategy.

This approach controls the three critical asset risks independently: BodyParts3D can prove the portable technical pipeline; SciePro and Zygote can establish the commercial anatomical and visual quality ceiling; and BioDigital remains a separated platform alternative rather than an accidental dependency.
