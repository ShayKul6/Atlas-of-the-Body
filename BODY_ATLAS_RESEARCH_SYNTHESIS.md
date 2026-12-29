# Body Atlas — Foundation Research Synthesis

**Status:** Master synthesis; proposed decisions are not automatically accepted  
**Research completed:** 2026-08-28  
**Synthesis updated:** 2026-08-29  
**Build status:** On hold  

## 1. Research coverage

Six persistent Codex tasks completed the initial pre-build research pass:

1. [Medical and anatomy foundation](research/MEDICAL_AND_ANATOMY_FOUNDATION.md)
2. [Learning science and assessment](research/LEARNING_SCIENCE_AND_ASSESSMENT.md)
3. [3D assets and licensing](research/THREE_D_ASSETS_AND_LICENSING.md)
4. [UX, visual experience, and accessibility](research/UX_VISUAL_AND_ACCESSIBILITY.md)
5. [Architecture, data, and security](research/ARCHITECTURE_DATA_AND_SECURITY.md)
6. [Product, market, and legal](research/PRODUCT_MARKET_AND_LEGAL.md)

These are research memos, not medical, legal, security, or commercial approvals.

## 2. What the master task now knows

### 2.1 Medical and anatomical foundation

- The current formally approved international terminology baseline recommended for the product is FIPAT Terminologia Anatomica, second edition, version 2.07.
- Body Atlas needs its own stable internal anatomical IDs. They must not depend on one terminology edition, language, textbook, or 3D vendor.
- Anatomy cannot be modeled as one simple tree. The useful information model is a graph connecting region, system, structure type, laterality, spatial relationships, movement, nerves, vessels, sources, content, and meshes.
- The proposed detailed MVP boundary is the pectoral girdle, shoulder complex, axilla, arm, elbow, and proximal radioulnar joint, with only the contextual neck, thorax, back, radius, and ulna required for continuity.
- Detailed forearm, wrist, and hand anatomy should remain outside the MVP unless scope is explicitly expanded.
- Shoulder motion must be modeled as a coordinated complex, not as movement of the humerus alone.
- Every claim, structure relationship, animation, question, variant, and mesh mapping needs source and review records.
- The initial body must be described as a documented reference configuration, not as a universal or “normal” body.
- Clinical material must remain generic, fictional, educational, and non-diagnostic unless the project later authorizes a separately reviewed medical scope.

### 2.2 Learning model

- 3D visualization can help spatial understanding, but a learner does not master anatomy by viewing or rotating it.
- Beginners need guided goals, signaling, orientation anchors, staged reveals, and worked examples before independent discovery.
- Durable learning should be driven by retrieval, explanation, comparison, application, spacing, and carefully chosen interleaving.
- The recommended Body Atlas cycle is:

> Orient → Guided Explore → Retrieve → Explain or Decide → Visual Feedback → Spaced Return

- Free Explore remains available and valuable, but Free Explore activity alone should never count as mastery.
- Mastery should be attached to a learning objective and require unaided evidence across time and at least one changed representation or transfer task.
- Practice and Exam Mode need separate rules. Difficulty must be defined through cue level, structure similarity, representation, and reasoning steps—not labels chosen by intuition.
- Delayed retention and transfer should be the primary educational pilot outcomes. Satisfaction and immediate scores are secondary.

### 2.3 UX, visual experience, and accessibility

- The application should feel like a calm science exhibit rather than a professional 3D editor.
- Anatomy View and Learning Activity should remain independent controls with preserved state.
- Selection, hide/fade/isolate, Undo/Redo, and scoped Reset must be visible and reversible.
- The semantic anatomy navigator—search, region/system hierarchy, structure list, relationships, and activities—must be a co-equal route, not a weak fallback for people who cannot use the canvas.
- WCAG 2.2 Level AA is the recommended accessibility baseline for complete critical journeys, with reduced interaction animation treated as an additional product requirement.
- Every gesture needs a visible control alternative.
- Holographic should be the only MVP realism style. Anatomical realism should wait for comfort, learning, performance, and medical review.
- The first learner journey can fit an eight-minute sequence: welcome, choose depth, orient, select, isolate, observe movement, retrieve, decide, and finish with agency.

### 2.4 3D asset and licensing strategy

- Raw assets and hosted anatomy platforms are fundamentally different strategies.
- Raw assets provide more control over stable IDs, rendering, optimization, offline use, and vendor independence, but require more medical, artistic, and engineering work.
- Hosted SDKs can start faster but introduce recurring pricing, vendor-defined identifiers, dependency on vendor services, and possible limitations on offline use and export.
- BodyParts3D is the leading open technical-baseline candidate, subject to confirming that its current CC BY 4.0 license applies to the exact files selected.
- BodyParts3D should be treated as a technical and mapping baseline, not presumed release-quality anatomy.
- SciePro and Zygote are leading commercial candidates for a later written-license and sample comparison.
- BioDigital is a credible hosted-platform fallback, but choosing it would be an architecture decision rather than an ordinary asset purchase.
- Models from marketplaces or consumer anatomy subscriptions should not be assumed to grant product-development or browser-distribution rights.
- Static structure mapping must be proven before animation.
- No asset should proceed without written platform-complete rights, expert anatomical approval, stable mapping, conversion testing, phone testing, and an update/correction process.

### 2.5 Technical foundation

- The recommended starting architecture is a portable, web-native PWA with a responsive semantic interface around a WebGL2 3D viewer.
- WebGPU may be an optional enhancement, but should not be the required baseline while browser support remains incomplete.
- The frontend should call a same-origin backend/API; the browser should not receive direct unrestricted database access.
- A managed relational database such as PostgreSQL should be the system of record.
- Large immutable 3D assets should live in object storage and a CDN, versioned separately from content and user data.
- Medical publishing needs a controlled state machine and immutable releases, not ordinary page editing.
- Managed authentication and OpenID Connect are preferred over a custom password system.
- The initial backend should be a modular monolith, not microservices.
- Offline use should mean explicitly selected regional packages and a synchronized operation queue, not a maximum-detail full-body download.
- App-store packaging should remain a later gate after the actual assets pass phone-browser and native-container tests.
- A technical proof must use no production accounts or personal learner data.

### 2.6 Product, market, name, and legal posture

- A broad “anyone interested in anatomy” vision is useful long term but too broad for first-product validation.
- The strongest preliminary beachhead is self-paying adult first-year physiotherapy, occupational-therapy, and allied-health students learning upper-limb anatomy for a current course or exam.
- The differentiation hypothesis is not “another 3D atlas.” It is a guided upper-limb reasoning loop connecting structure, movement, function, decisions, and visual feedback.
- Individual-first validation avoids the procurement, tenancy, privacy, and support complexity of institutional sales.
- An 18+ pilot, accountless core experience where feasible, optional pseudonymous progress, and no personal health input reduce early privacy risk.
- Advertising, data brokerage, cross-app tracking, invasive session replay, symptoms, patient data, personalized treatment, and clinical decision support should be excluded.
- “Body Atlas” has concrete existing commercial and publishing usage. It should remain an internal codename until naming work and professional clearance are complete.
- Native stores, minors, and institutional customers must remain separate release gates.

## 3. Risks and their practical solutions

The complete operational controls are maintained in `BODY_ATLAS_RISK_REGISTER.md`. The cross-cutting solution pattern is:

1. Assign a named accountable owner.
2. Define the prevention and correction process.
3. Collect evidence rather than relying on confidence.
4. Require a gate before exposing users, data, money, or public claims.
5. Keep the risk open until the evidence exists.

No current critical risk is “solved.” The research has made each risk controllable by specifying the work and evidence required.

## 4. Product-owner decisions accepted on 2026-08-29

The product owner accepted the following direction:

1. Adopt FIPAT TA2 version 2.07 as the frozen terminology baseline.
2. Use stable Atlas of the Body IDs independent of terms, languages, sources, and 3D vendors.
3. Fix the detailed MVP boundary at shoulder/arm through the elbow and proximal radioulnar joint; exclude detailed forearm, wrist, and hand.
4. Adopt the Guided Spatial Retrieval learning cycle.
5. State that Free Explore never counts by itself as mastery.
6. Define mastery through unaided evidence across time and representation.
7. Adopt WCAG 2.2 AA and a co-equal semantic anatomy navigator.
8. Use Holographic as the sole MVP realism style.
9. Use WebGL2 as the technical baseline, with WebGPU optional.
10. Use a web-native PWA and modular-monolith planning baseline.
11. Validate first with 18+ PT/OT/allied-health students.
12. Replace Body Atlas with **Atlas of the Body** as the temporary working name; formal naming clearance remains later.

The product owner subsequently approved excluding personal health input, diagnosis, treatment, clinical decision support, advertising, data brokerage, and invasive tracking. Guest-first access, bilateral anatomy, preparation-only validation work, and no guaranteed offline support in the MVP were also approved.

## 5. Open decisions that should remain open

- Exact minimum device/browser/network matrix
- Exact approved shoulder-and-arm structure inventory
- Which nonvisual assessment tasks are equivalent for mastery
- Final terminology migration process when standards change
- Medical and clinical reviewers
- Final 3D asset and license
- Final CMS, authentication, hosting, and database vendors
- Whether a guide character adds sufficient value
- Final product name
- Pricing and business model
- Launch countries and legal entity

## 6. Pre-build sequence

The recommended order before application construction is:

1. Product owner reviews the proposed decisions in Section 4.
2. Confirm the 18+ allied-health beachhead or choose a different first learner.
3. Approve a no-code validation plan: interviews, competitor teardown, concept comparison, and facilitated lesson with delayed retrieval.
4. Appoint or identify an anatomy reviewer and accessibility/learning reviewers.
5. Freeze the exact vertical-slice inventory and reference-body statement.
6. Begin naming exploration while retaining Body Atlas only as a codename.
7. Define the minimum phone, tablet, desktop, browser, and network test matrix.
8. Complete written license checks for one technically inspectable asset candidate.
9. Define provisional load, memory, frame-rate, and interaction budgets.
10. Only after those steps, ask the product owner whether to authorize a technical proof of concept.

## 7. Current status

- Research task structure: complete
- Initial medical/anatomy research: complete
- Initial learning-science research: complete
- Initial 3D asset/licensing research: complete
- Initial UX/accessibility research: complete
- Initial architecture/security research: complete
- Initial product/market/legal research: complete
- Risk-control planning: complete
- Human expert approval: not started
- External validation: not started and not authorized
- Asset download/purchase/license acceptance: not started and not authorized
- App building: not started and explicitly on hold
