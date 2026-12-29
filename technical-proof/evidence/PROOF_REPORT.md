# Technical Proof Report

**Date:** 2026-08-29  
**Outcome:** PARTIAL — local automated gates pass; human/browser/device gates are incomplete.

## Passed evidence

| Check | Result |
|---|---|
| Source archive | Exact SHA-256 verified; ZIP test clean; 1,258 OBJ entries |
| Derived GLB | 2,294,848 bytes; 5 mapped structures |
| Full-body GLB | 4,901,152 bytes; 102,467 vertices; 203,382 triangles |
| Major-muscle GLB | 18,177,836 bytes; 16 selectable groups; 652,844 triangles |
| Major-bone GLB | 12,614,180 bytes; 17 selectable groups; 500,078 triangles |
| Khronos glTF Validator | 0 errors, 0 warnings, 0 infos, 0 hints |
| Automated tests | 33 of 33 passed across content, quiz, viewer-state, and legacy visibility suites |
| Type check | Passed |
| Production build | Passed |
| Built HTML/CSS/JS gzip | About 172.74 kB combined; below 500 kB target |
| GLB budget | 2.29 MB; below 8 MB target |
| Local HTTP | HTML, metadata, and GLB returned HTTP 200 |
| Dependency audit | 0 known vulnerabilities at all severities |
| Dependency licences | Only Apache-2.0, MIT, MPL-2.0, ISC, and BSD-3-Clause detected |
| External cost | Exactly zero |

Vite reports that the uncompressed JavaScript chunk is above its default 500 kB advisory threshold. The proof's accepted budget is based on compressed delivery size, which passes; code splitting remains a future optimization.

## Implemented behaviors

- WebGL2 detection and a clear unsupported-browser message
- 3D rotate, zoom, pointer/touch selection, and stable mesh-to-content linkage
- Hide, isolate, restore, full reset, and semantic anatomy-list selection
- Keyboard shortcuts, visible focus, skip navigation, reduced-motion styling, and non-color selection cues
- Responsive desktop/phone layout and local performance counters
- Visible attribution and “not medically approved” disclosure
- No backend, accounts, analytics, CDN, remote fonts, or hosted runtime services
- Dedicated entry experience plus whole-body rotation, panning, zoom, reset, and front/side/back presets
- Neutralized body surface plus direct/list selection, dimming, emphasis, and linked naming for 16 major muscle groups
- A matching Bones page with 17 selectable Foundation-level groups, linked naming, and cyan visual emphasis
- Draft Foundation role/movement/memory content for all 33 current groups
- Outline/anatomy visibility, selected-structure isolation, and an identification practice loop with immediate feedback
- Runtime validation enforcing exact content coverage for all 33 current display groups
- Explicit answer submission, first-attempt history, reviewed-content clues, and bounded six-item Practice rounds
- Serializable tested viewer state for body/anatomy visibility, selection, isolation, context restoration, and camera/full-view reset semantics
- Priority mobile/accessibility corrections for landmark structure, viewer order, focus, status visibility, touch targets, selected-state semantics, type size, and contrast

## Still incomplete

- Direct visual and click-path inspection in a functioning controlled browser
- Chrome, Safari, Firefox, iPhone, and Android device matrix
- Screen-reader verification and full WCAG 2.2 AA audit
- 200% zoom, 320 CSS-pixel reflow, high-contrast, and reduced-motion manual checks
- Cold-load, sustained FPS, memory, heat, and endurance measurements on representative phones
- Browser network trace proving zero third-party runtime calls
- Human anatomy review of geometry, laterality, naming, and content
- Performance optimization of the 18.18 MB major-muscle asset; it exceeds the earlier narrow-proof GLB budget
- Performance optimization of the 12.61 MB major-bone asset; it also exceeds the earlier narrow-proof GLB budget
- Formal resolution of the source files' legacy licence header before distribution
- Standard SBOM generation

The in-app browser automation runtime was unavailable during this run, so no visual result is claimed. A missing gate is recorded as incomplete, never as a pass.

## Decision

The implementation is ready for direct local inspection and later device testing. It demonstrates that the proposed architecture and asset pipeline are viable at this narrow scale. It does not authorize the full MVP, establish medical accuracy, select the release asset, or permit public deployment.
