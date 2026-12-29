# Body Atlas — Codex Workspace and Task Map

**Status:** Research and planning only  
**Last updated:** 2026-08-28  

## Governing rules

1. **Master & Product** is the authoritative coordination task.
2. `BODY_ATLAS_SOURCE_OF_TRUTH.md` contains accepted product decisions.
3. `BODY_ATLAS_RISK_REGISTER.md` contains operational risk ownership and release gates.
4. Specialist tasks research, analyze, and recommend; they do not independently change product scope.
5. The master task resolves conflicts between specialist recommendations.
6. No task may start building the application until the product owner explicitly lifts the build hold.
7. Research may inspect public information, but may not purchase assets, accept licenses, create vendor accounts, contact organizations, file registrations, or make external commitments without authorization.
8. Medical, legal, privacy, licensing, security, and release conclusions require accountable human review appropriate to their risk.

## Persistent task structure

### 1. Master & Product

**Purpose:** Product leadership and portfolio coordination.  
**Task ID:** `01a049ad-d4fe-7d41-b855-e59b1decd167`  
**Owns:** Vision, source-of-truth, priorities, scope, decision log, assignments, synthesis, and final acceptance.  
**Does not delegate:** Final product decisions and authorization to begin building.

### 2. Medical & Anatomy Research

**Purpose:** Establish the medically trustworthy foundation.  
**Task ID:** `01a04a23-f731-79f3-9dfc-22e732582cde`  
**Owns:** Source hierarchy, terminology, body taxonomy, shoulder/arm inventory, relationships, movement, anatomical variation, clinical-content boundaries, and medical review/versioning.

### 3. Learning Science & Assessment

**Purpose:** Ensure Body Atlas produces learning rather than only exploration.  
**Task ID:** `01a04a23-f8f2-7460-a5db-bd96576d1b76`  
**Owns:** Learning objectives, Foundation/Student-MED depth, cognitive load, spatial learning, retrieval, spacing, feedback, decision cases, mastery, pilot measurement, and Exam Mode.

### 4. 3D Assets & Licensing

**Purpose:** Find a legally and technically viable anatomical asset strategy.  
**Task ID:** `01a04a23-fac7-7cf3-8b89-09794481c087`  
**Owns:** Candidate research, rights matrix, mesh/ID requirements, model QA, Blender/glTF pipeline, animation requirements, levels of detail, compression, streaming, and phone asset performance.

### 5. UX, Visual & Accessibility

**Purpose:** Define an understandable, joyful, inclusive interaction model.  
**Task ID:** `01a04a23-fc7f-7900-9da4-9f45d7c3d7ac`  
**Owns:** First learner journey, desktop/mobile interaction, view/activity controls, visibility layers, selection and labels, holographic direction, visual comfort, onboarding, error states, and accessibility.

### 6. Architecture, Data & Security

**Purpose:** Define a future-ready technical foundation without implementing it.  
**Task ID:** `01a04a23-fe34-7db3-b413-a8d44d4d0da1`  
**Owns:** Architecture options, accounts, roles, database entities, progress, content publishing, APIs, asset delivery, offline synchronization, security, privacy engineering, backups, observability, cost controls, and scaling.

### 7. Product, Market & Legal

**Purpose:** Validate the external product and business environment.  
**Task ID:** `01a04a24-0002-7270-90a3-593f68c700a6`  
**Owns:** Personas, competitors, customer/business-model hypotheses, validation experiments, temporary-name collision research, IP, privacy and age issues, claim boundaries, institutional requirements, and release-blocking legal questions.

## How the master assigns work

Every assignment should contain:

1. The question or decision required
2. Why the answer matters
3. In-scope and out-of-scope boundaries
4. Required source quality
5. Desired output format
6. Deadline or milestone, if relevant
7. Whether the task may edit shared documentation

## How specialist tasks report back

Each report should separate:

- Verified facts with direct sources
- Inferences
- Product recommendations
- Alternatives and tradeoffs
- Unknowns
- Questions requiring a human specialist
- Proposed source-of-truth changes
- Risks affected

## Decision flow

```text
Product question
      ↓
Master assigns bounded research
      ↓
Specialist task returns evidence and recommendation
      ↓
Master compares dependencies and conflicts
      ↓
Product owner accepts, rejects, or requests more work
      ↓
Master updates source-of-truth and decision log
```

## Current phase: Foundation research

Authorized work:

- Medical and anatomy research
- Learning-science research
- 3D asset and licensing research
- UX and accessibility research
- Architecture and security planning
- Market, validation, IP, and legal-issue research
- Documentation and decision preparation

Not authorized:

- Application code
- Repository scaffolding
- UI or 3D prototype construction
- Dependency installation for the application
- Cloud/service account creation or configuration
- Asset purchases or license acceptance
- Vendor contact
- App-store registration or submission
- Production data collection

## Research synthesis process

1. Collect initial specialist memos.
2. Check source quality and conflicts.
3. Build a consolidated research index.
4. Propose product decisions in the master task.
5. Record only accepted decisions in the source-of-truth.
6. Update risk status only when required evidence exists.
7. Define the first learner journey and MVP checklist before any build authorization.
