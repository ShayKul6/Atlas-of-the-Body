# Atlas of the Body — Zero-Cost Technical Proof Specification

**Status:** Approved proof planning; no installation or implementation has begun  
**Source baseline:** `BODY_ATLAS_SOURCE_OF_TRUTH.md` version 0.9  
**Date:** 2026-08-29  
**Owner:** Architecture, Data & Security  
**Authorizer:** Product owner  

## 1. Purpose

This document defines the smallest local technical proof needed to answer one question:

> Can a browser-based, WebGL2 shoulder viewer provide reliable structure selection, visibility control, content linkage, accessible alternative navigation, and acceptable real-phone performance using only zero-cost components?

This proof is not the MVP. It is an engineering experiment with explicit pass/fail evidence.

## 2. Non-negotiable constraints

- Work only in `/Users/shaykulnevsky/Documents/ChatGPT/Atlas of the Body`.
- Use WebGL2 as the required rendering baseline.
- Run locally on the development computer and, for phone/tablet tests, over a private local network.
- Use only components that require no payment, subscription, paid API, usage credit, credit-card trial, or purchase.
- Do not use a backend, database, authentication, learner account, analytics service, cloud storage, CDN, hosted SDK, remote font, or remote runtime dependency.
- Do not host or publicly deploy the proof.
- Do not collect personal, medical, device-fingerprint, or learner data.
- Do not implement offline/PWA behavior. The MVP has no guaranteed offline mode.
- Do not treat proof geometry or sample copy as medically approved product content.
- Do not expand into a whole-body viewer, lesson system, progress system, CMS, Exam Mode, native app, AR, VR, or full MVP.
- No installation or code is authorized by this specification itself.

## 3. Exact proof scope

### 3.1 Anatomy boundary

Use one side of one shoulder region with enough torso context to orient the viewer. The minimum proof package contains five independently selectable structures if the approved source asset includes them as defensible geometry:

1. Scapula
2. Clavicle
3. Proximal humerus
4. Deltoid
5. Supraspinatus

If one named structure is absent or inseparable in the chosen source, substitute one nearby structure from the accepted inventory, record the reason, and keep the total at five or more. Substitution does not change the product inventory.

The proof does not require joints, tendons, ligaments, nerves, vessels, animation, bilateral anatomy, or the full arm. Those may be added only if technically necessary to prove selection or context and do not threaten the budgets.

### 3.2 Required user capabilities

- Load one real shoulder GLB package.
- Rotate and zoom the view.
- Select a structure by pointer/touch.
- Select the same structure through semantic HTML navigation.
- Visually identify the selection using more than color alone.
- Hide one structure and restore it.
- Isolate one structure and restore the complete view.
- Link a selected mesh to a static content record through a stable Atlas ID.
- Reset camera and visibility state.
- Use the required controls by mouse, touch, and keyboard.
- Resize and change orientation without distortion or lost state.
- Recover or degrade clearly when WebGL2, an asset, or a graphics context fails.

### 3.3 Static content boundary

Each of the five structures receives one local JSON record containing only:

- Stable Atlas proof ID
- Display name
- Source-asset identifier
- Mesh-node mapping
- Region and structure type
- One explicitly marked placeholder description
- Source/license reference
- Review status: `TECHNICAL PROOF — NOT MEDICALLY APPROVED`

No diagnosis, treatment, symptoms, clinical cases, learner input, or unreviewed medical explanation is permitted.

## 4. Free/open-source stack options

| Option | Verified support and license | Strengths for this proof | Costs/risks | Decision |
|---|---|---|---|---|
| **Three.js + TypeScript + Vite** | Three.js `WebGLRenderer` now uses WebGL2 and Three.js is MIT licensed. Official `GLTFLoader`, `Raycaster`, and `OrbitControls` cover GLB loading, picking, rotation, zoom, mouse, touch, and keyboard foundations. TypeScript is Apache-2.0; Vite is MIT. | Small conceptual surface; direct control over canvas, semantic HTML, picking, materials, and measurement; no framework required | Atlas must own state, accessibility UI, error handling, and disposal | **Recommended** |
| **Babylon.js + TypeScript + Vite** | Babylon.js is Apache-2.0 and officially lists WebGL2, glTF, scene picking, cameras, materials, and WebGPU/WebGL side-by-side support. | More built-in engine facilities and a strong fallback if Three.js asset handling fails | Larger engine abstraction and more features than this proof needs | Fallback only |
| **Raw WebGL2 + TypeScript** | WebGL2 is an open web standard with no runtime library fee | Maximum control and minimum third-party runtime code | Reimplementing camera, glTF, picking, materials, lifecycle, and recovery would test plumbing rather than the product risk | Reject |

### 4.1 Recommendation

Implement one renderer path only:

- Plain semantic HTML and CSS
- TypeScript
- Vite local development/build tooling
- Three.js `WebGLRenderer`
- Three.js `GLTFLoader`, `OrbitControls`, and `Raycaster`
- Native browser APIs for resize, performance marks, input, and error states
- Static JSON for content and mesh mapping

Do not add React, Vue, Svelte, Next.js, a UI kit, a state-management package, a physics engine, a shader framework, or a component library. The proof is too small to justify them.

Keep renderer calls behind a narrow local adapter with these operations:

- `initialize`
- `loadPackage`
- `selectByAtlasId`
- `hide`
- `isolate`
- `restoreVisibility`
- `resetCamera`
- `resize`
- `getMetrics`
- `dispose`

Babylon.js is evaluated only if Three.js fails a gate for a renderer-specific reason. A fallback comparison must use the same GLB, content records, interactions, test devices, and budgets.

## 5. Verified component baseline

Verification date: 2026-08-29. Exact package versions must be selected from stable releases, pinned in the selected package manager's lockfile (`pnpm-lock.yaml` here), and rechecked immediately before any authorized installation.

| Component | Purpose | Current official evidence | License posture |
|---|---|---|---|
| Three.js | WebGL2 rendering, GLB loading, camera control, picking | [WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html), [GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html), [Raycaster](https://threejs.org/docs/pages/Raycaster.html), [OrbitControls](https://threejs.org/docs/pages/OrbitControls.html) | [MIT](https://threejs.org/license/); allowed |
| Babylon.js | Renderer fallback | [Engine specifications](https://www.babylonjs.com/specifications/), [official repository license](https://github.com/BabylonJS/Babylon.js/blob/master/license.md) | Apache-2.0; allowed as fallback |
| TypeScript | Typed source | [Official repository](https://github.com/microsoft/TypeScript), [package metadata](https://github.com/microsoft/TypeScript/blob/main/package.json) | Apache-2.0; allowed |
| Vite | Local server and static build | [Official guide](https://vite.dev/guide/), [official license](https://github.com/vitejs/vite/blob/main/packages/vite/LICENSE.md) | MIT; allowed |
| glTF 2.0 / GLB | Runtime asset format | [Khronos glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) | Open standard |
| Khronos glTF Validator | Structural validation | [Official validator repository](https://github.com/KhronosGroup/glTF-Validator) | Apache-2.0; allowed |
| glTF Transform | Optional local inspection/optimization | [Official project repository](https://github.com/donmccurdy/glTF-Transform) | MIT core/CLI; allowed after package-level recheck |
| Blender | Optional local source inspection/export | [Official license explanation](https://www.blender.org/about/license/) | GPL application; allowed as a separate tool. Blender states that user-created artwork and data files remain the user's property |
| Playwright | Optional automated browser smoke tests | [Official repository](https://github.com/microsoft/playwright), [license](https://github.com/microsoft/playwright/blob/main/LICENSE) | Apache-2.0; allowed after package-level recheck |
| npm SBOM | Dependency inventory | [Official `npm sbom` documentation](https://docs.npmjs.com/cli/commands/npm-sbom/) | Built-in tooling; no service required |

No component above requires a paid API or hosted account for the proposed local use.

## 6. Asset source and licensing gate

### 6.1 Candidate

BodyParts3D Release 4.0 is the preferred proof candidate because its official archive exposes polygon mesh packages and the database license page states CC BY 4.0, permits acquisition, redistribution, and derivative works, and gives the required attribution wording. See the official [download page](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html) and [license page](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html).

### 6.2 Before any asset download

The implementation phase must record:

- Exact source URL and archive filename
- Download date
- License URL, license text, and page update date
- SHA-256 of the untouched archive and each produced GLB
- Required attribution
- Original BodyParts3D identifiers
- Every modification, deletion, simplification, split, rename, and conversion
- Confirmation that the selected archive is covered by the displayed CC BY 4.0 license

If coverage of the exact archive is unclear, stop. Do not download a different asset, accept marketplace terms, contact a vendor, or use an account-gated model without new authorization.

### 6.3 Proof attribution

Every local proof screen and evidence report that displays the asset must include:

> BodyParts3D, © The Database Center for Life Science, licensed under CC BY 4.0. Modified for a local technical proof; not medically approved product content.

This wording must be adjusted if the exact source requires a different notice.

## 7. Interaction specification

### 7.1 Mouse and trackpad

- Primary drag: rotate around the shoulder target.
- Wheel/trackpad pinch: zoom within safe minimum and maximum distance.
- Primary click without meaningful drag: select the nearest selectable structure.
- Dedicated visible buttons: Hide, Isolate, Restore, Reset view.
- A selection click must not also produce an unintended camera jump.

### 7.2 Touch

- One-finger drag: rotate.
- Single tap: select.
- Two-finger pinch: zoom.
- Two-finger drag/pan is optional and disabled if it causes gesture conflict.
- Visible actions use at least 44 × 44 CSS-pixel touch targets; WCAG's 24 × 24 CSS-pixel minimum remains the hard floor.
- Gestures are confined to the viewer. Normal page scrolling remains possible outside it, and browser page zoom must not be disabled.
- A touch target and its selected state must remain stable through orientation change.

### 7.3 Keyboard

Keyboard shortcuts apply only while the viewer or its controls have focus and must be documented beside the viewer.

| Key | Action |
|---|---|
| Left/Right Arrow | Rotate horizontally in fixed increments |
| Up/Down Arrow | Rotate vertically in fixed increments |
| `+` / `=` | Zoom in |
| `-` | Zoom out |
| Tab / Shift+Tab | Move through semantic controls and structure list |
| Enter / Space | Select or activate the focused control/list item |
| `H` | Hide selected structure |
| `I` | Isolate selected structure |
| `R` | Reset camera and visibility |
| Escape | Exit isolation or clear selection |

Single-letter shortcuts must not fire while focus is in any editable field. All actions also require visible controls; shortcuts are never the only route.

### 7.4 Selection and visibility behavior

- Selection resolves through the stable Atlas ID mapping, not a filename or display name.
- Selected geometry receives an outline or silhouette plus a restrained material change; color alone is insufficient.
- The semantic structure item receives matching selected state and is scrolled into view without stealing focus.
- Hidden structures are removed from picking.
- Isolate stores the prior visibility set and restores it exactly.
- Reset returns the defined anatomical view, clears selection, and restores all proof structures.
- Repeated hide/isolate/reset cycles must not leak geometry, materials, textures, or event listeners.

## 8. Content-to-mesh linkage

Use three separate local records:

1. `structures.json`: stable IDs and placeholder display content
2. `mesh-map.json`: stable ID to GLB node/primitive mapping
3. `asset-manifest.json`: package revision, hash, byte size, license, attribution, structure IDs, and validation status

Rules:

- A GLB node name is an external mapping value, never the stable Atlas ID.
- Every selectable mesh maps to exactly one proof structure or an explicitly documented grouped selection.
- Every proof structure maps to at least one existing mesh node or selection proxy.
- Duplicate Atlas IDs, missing nodes, orphan selectable meshes, and duplicate mappings fail startup validation.
- Content panels render text from `structures.json`, never from mesh names.
- Mapping errors show a local error panel and do not expose guessed content.

## 9. Canvas, layout, resize, and quality behavior

- Use `ResizeObserver` on the viewer container rather than assuming full-window size.
- Update renderer dimensions and camera aspect after container resize and orientation change.
- Preserve camera, selection, visibility, and focused semantic item across resize.
- Cap device pixel ratio provisionally at 2.0 on desktop and 1.5 on the minimum phones; quality may step down further to protect frame rate.
- Do not create a new renderer or reload the GLB during an ordinary resize.
- A resize settles without stretched rendering, blank frames lasting over 250 ms, or cumulative layout shift above budget.
- The information panel moves below the viewer on narrow screens and remains semantic HTML.
- Holographic styling is intentionally simple: opaque or mostly opaque materials, limited transparency, no post-processing, no real-time shadows, and no full-scene glow. This avoids phone overdraw before the core interaction is proven.

## 10. Loading and error states

### 10.1 Loading

- Render the semantic shell immediately.
- Show asset download progress when total bytes are known.
- Keep the structure list visible but disabled until mapping validation succeeds.
- Announce major state changes through a polite `aria-live` region.
- Allow retry after a recoverable asset error.

### 10.2 Required failure simulations

| Failure | Required behavior |
|---|---|
| WebGL2 unavailable or hardware acceleration blocked | Do not attempt WebGL1. Show a plain-language explanation, device/browser facts, retry action, and fully usable semantic structure/content list |
| GLB 404 or local server unavailable | Show asset-unavailable state and retry; keep semantic content available |
| Invalid or truncated GLB | Stop loading, identify technical failure without exposing a stack trace, and keep the semantic route available |
| Mapping record references a missing node | Fail validation; do not silently guess or drop the structure |
| WebGL context lost | Pause interaction, preserve logical selection/visibility state, attempt one controlled reinitialization, and show semantic fallback if recovery fails |
| Resize/orientation during loading | Continue or restart deterministically without duplicate loaders or corrupt state |
| Memory/performance pressure | Step down pixel ratio/quality once, announce reduced visual quality non-disruptively, and retain selection accuracy |
| Reduced-motion preference | Disable damping, animated camera transitions, pulsing, and non-essential motion |

No error state sends data externally.

## 11. Accessibility requirements

WCAG 2.2 AA remains the standard. The official [WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/) applies across desktop and mobile web content.

The proof must include:

- A co-equal semantic HTML structure list outside the canvas
- Selection, hide, isolate, restore, and reset available without pointer gestures
- Logical heading, landmark, label, and focus order
- Visible focus indicators
- Status/error text programmatically associated with the viewer
- Structure identity expressed through text and outline/pattern, not color alone
- Text and control contrast meeting WCAG 2.2 AA
- 200% browser text zoom without clipped controls or lost content
- Reflow at 320 CSS pixels without two-dimensional page scrolling, excluding the intrinsically two-dimensional canvas itself
- `prefers-reduced-motion` support
- No keyboard trap in the canvas
- No disabled browser zoom
- Accessible names for every icon-only action
- Selection announcements that are concise and do not fire continuously during rotation

The canvas itself may be focusable for camera shortcuts, but it is never the only representation of structures or content.

## 12. Exact test matrix

### 12.1 Required real-device matrix

The proof cannot pass using emulation alone. Record exact model, RAM, OS build, browser version, screen resolution, device-pixel ratio, and WebGL renderer string for each run.

| ID | Device | OS | Browser baseline | Input | Role |
|---|---|---|---|---|---|
| P1 | Apple iPhone 11 | iOS 26.6 | Safari 26.6 | Touch | Minimum iPhone |
| P2 | Samsung Galaxy A54 5G, 6 GB RAM | Android 15 | Chrome 151.0.7922.83 or newer 151 security patch | Touch | Minimum Android/mid-tier phone |
| T1 | Apple iPad, 9th generation | iPadOS 26.6 | Safari 26.6 | Touch | Tablet/reflow/orientation |
| D1 | Apple Silicon Mac, 8 GB RAM minimum | macOS 26.6 | Safari 26.6 | Mouse, trackpad, keyboard | Safari desktop |
| D2 | Windows 11 24H2 PC with integrated GPU and 8 GB RAM | Windows 11 24H2 | Edge 151.0.4129.101 or newer 151 security patch | Mouse, keyboard | Minimum Windows desktop |
| D3 | Same D2 hardware | Windows 11 24H2 | Chrome 151.0.7922.173 or newer 151 security patch | Mouse, keyboard | Chromium cross-check |
| D4 | D1 or D2 hardware | Matching current OS | Firefox 154.x stable | Mouse, keyboard | Independent engine cross-check |

The August 2026 baselines are grounded in official release records: [Chrome desktop 151](https://chromereleases.googleblog.com/2026/08/stable-channel-update-for-desktop.html), [Chrome Android 151](https://chromereleases.googleblog.com/2026/08/chrome-for-android-update.html), [Edge 151](https://learn.microsoft.com/en-us/deployedge/microsoft-edge-relnotes-security), and [Safari 26.6](https://developer.apple.com/documentation/safari-release-notes/safari-26_6-release-notes).

If an exact physical device is unavailable, its row is **not tested**, not passed. A substitute may provide exploratory data but cannot replace the stated gate without a product-owner decision recorded in Source of Truth.

### 12.2 Automated local browser matrix

When implementation is authorized, Playwright may run local smoke tests against its bundled Chromium, Firefox, and WebKit. This supports repeatability but does not replace official browsers or real-device performance tests. Playwright's official project documents cross-browser support and is Apache-2.0 licensed.

### 12.3 Assistive-technology checks

- macOS/iOS: VoiceOver with Safari
- Windows: NVDA with Firefox or Chrome; NVDA is free
- Keyboard-only pass on D1 and D2
- Browser zoom and text resize on D1 and D2
- Reduced-motion pass on one desktop and both phones

The proof establishes technical operability, not full accessibility conformance or equivalence of spatial learning for nonvisual learners. Human accessibility review remains a later gate.

## 13. Exact network profiles

All traffic is local. The browser loads the proof from a development computer on a trusted private LAN. No cloud device farm or public tunnel is permitted.

| Profile | Down | Up | Added RTT | Packet loss | Purpose | Required result |
|---|---:|---:|---:|---:|---|---|
| N0 Local-fast | Unshaped LAN | Unshaped LAN | None added | 0% | Debug/reference | Functional baseline only |
| N1 Primary | 10 Mbps | 2 Mbps | 100 ms | 0% | Acceptance profile | All hard load budgets pass |
| N2 Constrained | 3 Mbps | 1 Mbps | 150 ms | 0% | Slow-network behavior | Progress, cancellation/error clarity, and eventual successful load; shoulder selectable within 35 s |
| N3 Interrupted | N1, then block for 5 s mid-GLB, then restore | — | — | Simulated interruption | Recovery | One retry succeeds without duplicate scene or corrupted state |
| N4 Unavailable | 0 Mbps | 0 Mbps | — | 100% | No-network behavior | Honest unavailable state; no promise of offline operation |

Use only free local shaping available in browser developer tools, the operating system, or the local router. Record the shaping method. Desktop DevTools throttling is not evidence for phone CPU/GPU performance; phone rows still require real hardware.

## 14. Provisional performance and experience budgets

These are proof gates, not final MVP budgets.

| Measure | Target | Hard gate |
|---|---:|---:|
| Compressed HTML/CSS/JS/fonts before anatomy | ≤500 KB | ≤750 KB |
| Initial shoulder GLB transfer | ≤8 MB | ≤12 MB |
| Total requests before first selectable shoulder | ≤12 | ≤20 |
| LCP on N1 | ≤2.5 s | ≤3.0 s on every required device |
| CLS | ≤0.05 | ≤0.1 |
| INP for semantic controls | ≤150 ms | ≤200 ms |
| First selectable shoulder on N1 cold cache | ≤8 s | ≤12 s |
| First selectable shoulder on N2 cold cache | ≤25 s | ≤35 s |
| Warm reload to selectable state on N1 | ≤3 s | ≤5 s |
| Pointer/touch selection feedback after load | median ≤100 ms | p95 ≤200 ms |
| Visibility action feedback | median ≤100 ms | p95 ≤200 ms |
| Frame rate during scripted ten-minute session | 45–60 FPS typical | ≥30 FPS for ≥95% of sampled frames on P1 and P2 |
| Worst sustained frame-rate window | ≥30 FPS | No 5-second window below 24 FPS |
| Draw calls in normal complete view | ≤75 | ≤100 |
| Visible triangles | ≤500,000 | ≤750,000 |
| Phone decoded working set | ≤250 MB | ≤300 MB, with no tab reload/context loss |
| Desktop decoded working set | ≤350 MB | ≤450 MB |
| Resize/orientation blank or stretched interval | ≤100 ms | ≤250 ms |
| Endurance | Stable 30 min | No crash, reload, context loss, listener growth, progressive slowdown, or unrecoverable state |

Google's current Core Web Vitals guidance defines good thresholds as LCP ≤2.5 s, INP ≤200 ms, and CLS ≤0.1 at the 75th percentile. See [Web Vitals](https://web.dev/articles/vitals). Because this proof has few runs, it uses those values as per-device hard checks rather than claiming statistically valid field percentiles.

### 14.1 Measurement rules

- Run three cold-cache N1 loads per device; report all values and the median.
- Run three warm loads per device.
- Run one scripted ten-minute interaction per required device.
- Run one 30-minute endurance session on P1, P2, D1, and D2.
- Use the same asset hash and application commit for a comparison set.
- Record transfer bytes, decode time, first render, mapping validation, first selectable time, first selection, frame times, draw calls, triangle count, long tasks, quality changes, context loss, and approximate memory.
- Store metrics locally in downloadable JSON or copied evidence; do not transmit telemetry.
- Where a browser does not expose exact memory, record available Web Inspector/DevTools evidence and use no reload/context loss plus asset-derived memory estimates. Do not invent precision.

## 15. Functional, robustness, and acceptance tests

### 15.1 Functional gates

- **F1:** WebGL2 is feature-detected before renderer creation.
- **F2:** The exact validated GLB and manifests load with matching hashes.
- **F3:** All five proof structures pass two-way stable-ID/mesh mapping validation.
- **F4:** Pointer/touch selection and semantic-list selection produce the same Atlas ID.
- **F5:** The selected structure remains correct from at least front, back, superior, and oblique views.
- **F6:** Hide excludes the structure from rendering and picking; Restore returns it.
- **F7:** Isolate shows only the selected structure plus explicitly approved context; Restore reconstructs prior visibility.
- **F8:** Reset returns the defined view and complete visibility.
- **F9:** Rotation and zoom work with mouse, touch, and keyboard as specified.
- **F10:** Selected content always comes from the static record associated with the selected Atlas ID.
- **F11:** Resize and orientation preserve state and correct aspect ratio.
- **F12:** No application request leaves the private host after dependencies/assets are locally available.

### 15.2 Robustness gates

- **R1:** Invalid GLB and missing-asset simulations show recoverable errors.
- **R2:** Mapping errors stop unsafe linkage rather than guessing.
- **R3:** WebGL context-loss simulation restores logical state once or provides semantic fallback.
- **R4:** Ten consecutive hide/isolate/restore/reset cycles produce the same final state.
- **R5:** Twenty resize/orientation events do not create duplicate canvases, render loops, loaders, or listeners.
- **R6:** N3 interruption recovers with one explicit retry and one scene instance.
- **R7:** N4 accurately states that offline use is unsupported.
- **R8:** Thirty-minute endurance passes the stability budget.

### 15.3 Accessibility gates

- **A1:** Every structure and viewer action is reachable and operable by keyboard.
- **A2:** Focus is always visible and returns predictably after actions.
- **A3:** A screen reader can identify structure list, selection, visibility state, content heading, loading status, and errors.
- **A4:** Pointer-only gestures have visible control alternatives.
- **A5:** Color is never the sole selection/visibility signal.
- **A6:** Reduced-motion mode removes non-essential animation.
- **A7:** 200% zoom and 320 CSS-pixel reflow retain content and controls.
- **A8:** The canvas is not a keyboard trap and page scrolling remains available.

### 15.4 License and zero-cost gates

- **L1:** Every dependency has an exact version, source, SPDX license, and allowed-use decision.
- **L2:** The exact dependency lockfile (`pnpm-lock.yaml` here), a generated SBOM, and third-party notices are present.
- **L3:** The asset ledger contains source URL, archive name, hash, license snapshot, attribution, and modification history.
- **L4:** No NC, ND, unclear, account-gated, paid, trial, metered, or hosted-service component exists.
- **L5:** Browser network logs show no third-party runtime calls.
- **L6:** Total external monetary cost is exactly zero.

### 15.5 Proof outcome

The proof passes only when every F, R, A, and L gate passes and every required device meets all hard budgets. A missing device, unavailable measurement, unexplained license, or waived failure is an incomplete proof—not a pass.

If it fails, record which response is indicated:

- Reduce geometry/material complexity
- Split or recompress the shoulder package
- Fix mapping/content architecture
- Improve accessible non-canvas controls
- Compare Babylon.js using the same evidence protocol
- Reconsider web-native rendering only after both renderer paths fail for demonstrated reasons

## 16. Proposed implementation folder structure

The future proof should be isolated from planning documents:

```text
technical-proof/
├── README.md
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── vite.config.ts
├── THIRD_PARTY_NOTICES.md
├── src/
│   ├── main.ts
│   ├── app/
│   │   ├── state.ts
│   │   ├── controls.ts
│   │   └── errors.ts
│   ├── viewer/
│   │   ├── renderer-adapter.ts
│   │   ├── three-renderer.ts
│   │   ├── selection.ts
│   │   ├── visibility.ts
│   │   ├── resize.ts
│   │   └── metrics.ts
│   ├── content/
│   │   ├── structures.json
│   │   ├── mesh-map.json
│   │   └── schema.ts
│   └── styles/
│       └── main.css
├── public/
│   └── assets/
│       └── shoulder/
│           ├── shoulder.glb
│           ├── asset-manifest.json
│           ├── ATTRIBUTION.md
│           └── validation-report.json
├── asset-source/
│   ├── README.md
│   ├── LICENSE-SNAPSHOT.txt
│   └── provenance.json
├── tests/
│   ├── mapping/
│   ├── unit/
│   ├── browser/
│   └── manual/
└── evidence/
    ├── sbom.spdx.json
    ├── device-matrix.md
    ├── performance/
    ├── accessibility/
    ├── network/
    └── proof-report.md
```

Raw archives and large editable source assets should not be committed automatically. Their hashes, provenance, license snapshot, and reproducible transformation steps must be committed. The exact storage decision occurs only after checking repository size and redistribution duties.

## 17. Dependency and license policy

### 17.1 Admission process

Before adding any dependency or asset:

1. State the exact technical need.
2. Confirm the need cannot be met simply with the selected stack or browser API.
3. Verify the official repository/package owner.
4. Capture exact version, source URL, license, notices, and transitive dependencies.
5. Confirm there is no account, key, payment, trial, metering, remote runtime, telemetry, or future-charge condition.
6. Pin the exact version in the lockfile.
7. Generate an SPDX SBOM with `npm sbom` after installation is separately authorized.
8. Generate and review Vite's dependency license output.
9. Reject the component if license or provenance is unclear.

### 17.2 Default allowlist

Runtime/development code may use MIT, Apache-2.0, BSD-2-Clause, BSD-3-Clause, ISC, Zlib, or CC0-1.0 after notice obligations are recorded.

Asset content may use CC0 or CC BY 4.0 after provenance, attribution, modification notices, and exact-file coverage are verified.

### 17.3 Default denylist

Reject without a new written decision:

- Noncommercial (`NC`) assets
- No-derivatives (`ND`) assets
- ShareAlike assets whose downstream effect has not been reviewed
- Custom marketplace or “royalty-free” terms
- Unlicensed code, copied snippets, or assets with unclear provenance
- Hosted SDKs, vendor viewers, remote model APIs, or API-key services
- Packages with post-install downloads from unverified sources
- Dependencies that introduce telemetry or remote fonts/assets by default
- Copyleft runtime libraries that would be distributed with the application

GPL desktop tools such as Blender may be used separately. Do not bundle Blender or Blender-dependent scripts into the web proof without a specific license review.

## 18. Security and privacy boundaries

- Serve static files only; no request body, upload, form submission, cookies, or account state.
- Bind the local server only as broadly as required for the trusted LAN test and close it after testing.
- Do not use a public tunnel, port forwarding, public DNS, or public certificate service.
- Bundle all dependencies and assets locally; no CDN imports.
- Use no secrets, tokens, API keys, `.env` credentials, or third-party connections.
- Use a restrictive local Content Security Policy compatible with the chosen renderer; start with `default-src 'self'`, allow only the minimum script/style/image/worker directives demonstrated as necessary, and forbid frames, objects, forms, and remote connections.
- Treat GLB and JSON as untrusted input: enforce maximum byte/count limits, validate schema and glTF, reject external URIs, and prevent path traversal.
- Do not render asset metadata or content using unsafe HTML.
- Keep shader error details and stack traces in local developer evidence, not learner-facing messages.
- Record performance evidence without IP address, user agent fingerprinting, names, or stable device IDs.
- Use a clean browser profile for evidence when practical.
- Run dependency audit and license/SBOM checks locally after installation is authorized; unresolved high/critical vulnerabilities block the proof report.
- Delete transient browser data and stop the local server after each test session.

## 19. Minimal authorized implementation sequence

This sequence becomes actionable only after separate permission to install and code:

1. Confirm access to the exact real-device matrix.
2. Recheck Source of Truth and this specification.
3. Freeze exact stable package versions and complete the dependency/license ledger.
4. Verify the exact BodyParts3D archive license coverage before downloading.
5. Create the isolated `technical-proof/` folder and lockfile.
6. Build the semantic shell and WebGL2 unsupported state first.
7. Validate and convert the smallest five-structure shoulder package.
8. Implement stable-ID mapping and startup validation.
9. Implement rotation, zoom, selection, hide/isolate/restore, and reset.
10. Add semantic navigation, keyboard behavior, reduced motion, resize, and errors.
11. Add local instrumentation and automated smoke tests.
12. Run the exact functional, robustness, accessibility, network, and device matrix.
13. Produce the local evidence package and proof report.
14. Stop. Do not begin the MVP without a new product-owner decision.

## 20. Required evidence package

The final technical-proof report must contain:

- Exact application commit and asset hash
- Exact dependency lockfile, SBOM, licenses, and notices
- Exact asset provenance and attribution
- GLB validation report and stable-ID mapping report
- Screenshots of desktop, phone portrait, phone landscape, semantic fallback, and major errors
- Functional/robustness/accessibility checklist results
- Raw local performance JSON and summarized table for every matrix row
- Network trace proving no third-party runtime requests
- Known limitations and failed measurements
- Three.js decision, or fair Babylon.js comparison evidence if fallback was triggered
- Explicit recommendation: proceed, revise and retest, compare fallback, or stop

## 21. Stop conditions

Stop implementation and return to the product owner if:

- Any required component is not genuinely zero-cost.
- A credit card, trial, purchase, subscription, API key, hosted account, or public deployment becomes necessary.
- The exact asset license is unclear.
- The proof would require personal or medical data.
- The work expands beyond one shoulder region or begins implementing MVP systems.
- A required device cannot be tested and someone proposes treating emulation as equivalent.
- WebGL2 failure would be hidden rather than handled honestly.
- Passing requires weakening a hard budget without evidence and a recorded decision.

## 22. Planning conclusion

The smallest defensible proof is a plain TypeScript/Vite page with Three.js WebGL2 rendering, one locally served GLB, five stable-ID-linked structures, semantic HTML navigation, and a strict real-device evidence matrix. It requires no backend, account, analytics, hosting, paid service, or public deployment.

Three.js should be used first. Babylon.js is a controlled, zero-cost fallback—not a parallel implementation. The proof is successful only if it works accessibly and within budget on the stated iPhone, Android, tablet, Mac, and Windows configurations while preserving a complete zero-cost and license evidence trail.
