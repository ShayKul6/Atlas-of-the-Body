# Whole-Body Foundation — Technical Review

**Date:** 2026-08-29  
**Scope:** Content schema, quiz state, active `BodyViewer` visibility/isolation, tests, performance, and the path to guest progress and optional accounts  
**Constraint:** Review only; no application code changed

## Verdict

The Foundation implementation is a sound local prototype, but it is not yet a safe base for saved learning progress. The 33 display groups and content records currently match, the project type-checks, all four GLBs validate, and the six existing unit tests pass. Before adding progress, the active viewer state, quiz session, and content identities must become explicit, versioned domain state instead of UI-local variables and grouped mesh IDs.

## Critical findings

### P1 — The tests validate an inactive visibility implementation

`VisibilityState` supports hide/isolate/restore/reset and is tested (`visibility-state.ts:1–48`), but only the legacy `ShoulderViewer` imports it. The current application imports `BodyViewer` (`main.ts:2,337`), which uses an independent `isolateSelected` boolean and direct object visibility (`body-viewer.ts:32–34,143–174`). Therefore the passing visibility tests do not protect the active whole-body behavior.

Consequences:

- body, anatomy, selection, and isolation state have no single source of truth;
- UI buttons own some state while `BodyViewer` owns other state (`main.ts:366–376`);
- Reset changes only the camera (`body-viewer.ts:204–208`, `main.ts:388`), despite proof evidence claiming full reset;
- anatomy can be hidden while isolation/selection remains active, producing contradictory state;
- future restoration and persistence would have to infer state from DOM and Three.js objects.

**Required direction:** Create one pure, serializable viewer-state model used by the active viewer. It should contain body visibility, anatomy visibility, selected ID, isolated ID, and any hidden IDs. The Three.js class should render a state snapshot; buttons should dispatch state changes. Define whether Reset means camera-only or full-view reset, name it honestly, and test both semantics.

### P1 — Current `atlasId` values are display-group IDs, not safe progress identities

Foundation intentionally groups paired and composite anatomy: for example `aot-bone-clavicles`, `aot-muscle-deltoids`, and whole hand/foot groups. A group can map to multiple FMA concepts and bilateral source meshes (`muscle-manifest.json:25–39,68+`; `bone-manifest.json:1–45`). This is valid for beginner presentation, but progress or mastery stored against these IDs would become ambiguous when laterality and individual structures are introduced.

**Required direction:** Separate three identities before saving progress:

1. **Anatomical entity/concept** — stable, laterality-aware structure ID.
2. **Display group** — the Foundation selection target that may aggregate entities.
3. **Learning objective/item** — versioned evidence target used by quiz attempts and mastery.

Keep mesh binding separate from all three. Guest progress should reference objective/item versions, never a node name or a temporary grouped mesh ID alone.

### P1 — Content is cast, not validated, and lacks claim-level governance

Fetched JSON is accepted through TypeScript casts (`main.ts:338–345`); TypeScript does not validate runtime data. `FoundationContentManifest` has no schema/content version, locale, profile, objective mapping, or constrained review status, and each record contains only function/movement/fact (`types.ts:95–105`). Three broad sources and one global draft label cover all 33 records (`foundation-content.json:2–8`), with no per-record source, reviewer, approval, or revision.

The current manifests and content are perfectly matched—33 unique group IDs, no missing or orphan records—but that parity is not enforced by a test. Missing content would silently disappear (`main.ts:281–287`).

**Required direction:** Add a versioned schema and runtime validation at the content boundary. Each published fact/item should carry source references, content revision, profile, locale, medical-review status, and review metadata. Validate unique IDs, mesh bindings, complete content coverage, allowed regions/statuses, and no orphan records during CI. Draft content must fail closed for any future public/published mode.

## Important findings

### P2 — Quiz helpers are separated; quiz state is not

`quiz-state.ts` contains only random target selection and ID equality. Target, answered flag, score, and attempts remain mutable locals in `main.ts:218–223`; selection, content display, popup behavior, and quiz evaluation are coupled in `setSelected` (`main.ts:258–305`). This makes independent restore, replay, migration, and trustworthy first-attempt evidence difficult.

Move the quiz to a pure, serializable reducer/state machine with explicit events such as start, select answer, correct, retry, next, and restart. Record first response separately from eventual completion. Keep quiz evaluation independent from ordinary Free Explore selection, and keep future Exam state separate from Practice state.

### P2 — Performance viability is not established on target devices

The muscle route loads roughly 23.08 MB and 856,226 triangles (body plus muscles); the bone route loads roughly 17.52 MB and 703,460 triangles. The muscle and bone GLBs exceed the earlier narrow-proof asset budget (`evidence/PROOF_REPORT.md:12–14,52–53`). The renderer runs continuously, caps pixel ratio at 2, uses transparent double-sided body rendering, and creates transparent anatomy materials (`body-viewer.ts:45–46,85–123,307–319`). These choices can be expensive on phones.

No Chrome/Safari/Firefox/iPhone/Android matrix, cold-network trace, sustained FPS, memory, heat, or endurance result exists (`PROOF_REPORT.md:43–57`). The local FPS number is a one-second average, not a release measurement.

Before wider Foundation expansion, run the agreed real-device matrix and optimize from evidence. Likely levers are asset segmentation or LOD, mesh/texture compression, adaptive pixel ratio, reduced transparency/overdraw, demand-driven rendering when idle, and route/code splitting. Do not pick a target until device traces show the bottleneck.

### P2 — Current evidence overstates coverage

The proof report says “State tests 3 of 3” and lists hide/restore/full reset as implemented (`PROOF_REPORT.md:16,32`), while the current suite has two files/six tests and the active whole-body viewer does not use the tested visibility state. Evidence should identify which implementation and revision a result covers.

### P3 — Rendering and lifecycle hardening

- Anatomy list markup is constructed with `innerHTML` from manifest strings (`main.ts:320–328`). Bundled JSON is trusted today, but future CMS content should be rendered with text-safe DOM APIs or strict sanitization.
- Replacing imported GLB materials does not dispose the originals (`body-viewer.ts:85–123`), causing avoidable memory retention across route changes.
- Reduced-motion styling does not disable JavaScript damping or the continuous render loop.
- Active viewer behavior has no component/integration tests for load failure, route disposal, reset, selection/isolation transitions, or WebGL context loss.

## Recommended state boundaries

Keep three separate scopes:

| Scope | Examples | Persistence now |
|---|---|---|
| Transient view | camera, hover, popup anchor, live FPS | Never |
| Learning/session | profile, objective/item version, attempts, completion, bookmarks, accessibility preferences | Later local guest store |
| Identity/sync | account ID, device registrations, server version/conflicts | No implementation in this phase |

For the next authorized step, define a small `ProgressStore` interface and a versioned guest-progress document. A local implementation can use browser storage and fall back to memory when unavailable. Do not add authentication, a database, API, or cloud service yet.

Future account attachment should be additive: identity remains separate from learning records; guest records receive client-generated event/attempt IDs; upload is idempotent; the server validates ownership and content versions; merge keeps first-attempt history rather than summing counters. Cancelled sign-in must leave local guest progress intact. This follows the source-of-truth requirement at `BODY_ATLAS_SOURCE_OF_TRUTH.md:468–492` without premature backend work.

## Minimum tests before guest progress

1. Runtime schema validation, unique IDs, exact 33-record parity, and valid mesh/content/objective links.
2. Active viewer reducer tests for hide/show, isolate, select/clear, hidden-anatomy interaction, restore, and both reset meanings.
3. Quiz reducer tests for restart, wrong-then-correct, first-attempt retention, correct lock, next target, bounded round, and Free Explore separation.
4. Persistence contract tests for save/load, schema migration, corrupt/blocked storage fallback, clear, and guest-to-account merge fixtures—without a backend.
5. Route/integration tests proving disposal, late fetch/load handling, error recovery, keyboard/list parity, and safe text rendering.
6. Real-browser/device measurements for download, usable load, p95 frame time/FPS, memory, heat, and 30-minute endurance.

## Verification performed

- TypeScript `tsc --noEmit`: passed.
- Vitest: 2 files, 6 tests passed.
- Khronos glTF validation: shoulder, body surface, major muscles, and major bones each returned 0 errors and 0 warnings.
- Manifest/content parity: 16 muscle groups + 17 bone groups = 33 unique IDs; 33 matching content records; no missing or orphan IDs.
- Application source was not edited.
