# Atlas of the Body — Content Model and Illustrative Samples

**Status:** Planning framework; not production content  
**Date:** 2026-08-29  
**Scope:** Approved whole-body overview plus detailed shoulder-and-arm MVP boundary  
**Authority:** `BODY_ATLAS_SOURCE_OF_TRUTH.md` remains authoritative  

## 1. Purpose and boundaries

This document defines a reusable content framework for structures, explanations, sources, lessons, questions, cases, feedback, mastery, and review. It is designed to let content, 3D, learning, accessibility, localization, and engineering work refer to the same stable records later.

It does not authorize application construction, external contact, asset acquisition, medical publication, or any product-scope change.

All sample records below are **illustrative schema tests**. They are not approved learner content. A qualified anatomy reviewer must confirm every anatomical claim, term mapping, relationship, and structure-to-mesh mapping before publication. Clinical content would require additional qualified clinical review.

## 2. Governing principles

1. Every anatomical concept and left/right instance receives a stable Atlas of the Body ID independent of names, sources, languages, and 3D vendors.
2. The anatomy model is a graph: one structure may belong to several systems, regions, views, lessons, movements, and relationships.
3. Foundation and Student/MED explanations share one reviewed anatomical truth; they differ in learning depth, not in factual meaning.
4. Claims are smaller than articles. Each independently checkable claim carries its own source and review trail.
5. Content and 3D representations are versioned separately and published only as a verified release bundle.
6. Free Explore records exploration, not mastery. Mastery evidence is objective-level, unaided, delayed, and representation-aware.
7. Every visual task has semantic text, keyboard, and nonvisual requirements defined with it.
8. Localization is based on stable IDs and message fields, never on replacing hardcoded English inside records.
9. The first body is a documented reference configuration, not a universal or “normal” body.
10. The product remains educational and does not collect health information or provide diagnosis, treatment, or patient-specific guidance.

## 3. Core record families

| Record family | Purpose | Main links |
|---|---|---|
| Anatomical concept | Language-neutral identity shared across sides or variants | instances, terminology, sources |
| Anatomical instance | A specific left, right, midline, paired, grouped, or variant entity | concept, mesh, relationships |
| Term | Preferred name, synonym, Latin term, pronunciation, or search alias | concept, locale, terminology version |
| Relationship | Directional anatomical or functional connection | source instance, target instance, claim |
| Claim | One reviewable statement of fact or bounded educational interpretation | source, explanation, reviewer |
| Explanation | Profile- and locale-specific presentation of approved claims | concept/instance, claims, profile |
| Source | Bibliographic and rights/provenance record | claims, terminology, review |
| Lesson | Ordered Guided Spatial Retrieval experience | objectives, structures, activities |
| Learning objective | Observable performance to be learned and assessed | lessons, items, mastery rule |
| Assessment item | Retrieval, comparison, transfer, or explanation task | objective, structures, feedback |
| Decision challenge | Multi-stage anatomical decision and justification | objective, item stages, feedback |
| Feedback | Corrective explanation and visual/semantic demonstration | item, misconception, claims |
| Misconception | Reviewed incorrect model linked to evidence and remediation | distractors, feedback, retry |
| Attempt/evidence | Immutable learner interaction used for progress or mastery | objective, item version, assistance |
| Review | Named decision within a defined expert scope | any publishable record/version |
| Release bundle | Compatible versions of content, mesh, animation, and mappings | published experience |

## 4. Identifier and version conventions

### 4.1 Stable identifiers

Production IDs should be opaque, immutable, and never reused. Human-readable labels belong in separate fields.

Required ID namespaces:

- Concept: `AOT-CON-…`
- Anatomical instance: `AOT-STR-…`
- Claim: `AOT-CLM-…`
- Source: `AOT-SRC-…`
- Relationship: `AOT-REL-…`
- Explanation: `AOT-EXP-…`
- Objective: `AOT-OBJ-…`
- Lesson: `AOT-LES-…`
- Item: `AOT-ITM-…`
- Decision challenge: `AOT-CASE-…`
- Misconception: `AOT-MIS-…`
- Review: `AOT-REV-…`
- Release bundle: `AOT-RELSET-…`

IDs used in Section 16 are explicitly non-production examples.

### 4.2 Laterality

Keep a shared concept and distinct instances:

- Concept: scapula
- Instance: left scapula, `laterality = left`
- Instance: right scapula, `laterality = right`

Content may inherit from a bilateral concept only when a reviewer confirms equivalence. Side-specific relationships, variants, meshes, labels, and assessment answers remain instance-specific.

### 4.3 Version types

| Version | Changes when | Example consequence |
|---|---|---|
| Record version | Any field or relationship changes | re-review affected record |
| Claim version | Meaning, qualification, or citation changes | revalidate explanations/items |
| Explanation version | Wording or profile presentation changes | learning/localization review |
| Item version | Stem, answer, distractor, cue, view, scoring, or feedback changes | keep attempt tied to old version |
| Mesh mapping version | Node, segmentation, orientation, or side mapping changes | rerun structure-to-mesh QA |
| Animation version | Pose, sequence, timing, or anatomical motion changes | anatomy and motion review |
| Locale version | Translated or localized field changes | specialist language review |
| Release-bundle version | Any compatible component set changes | reproducible publication/rollback |

Major, minor, and patch severity follow the medical memo: meaning-bearing changes require relevant expert review; formatting-only corrections still require an audit entry.

## 5. Anatomical concept and instance template

### 5.1 Identity

- Stable concept ID
- Stable instance ID
- Entity type
- Reference configuration, variant, context-only, grouped, or omitted status
- Laterality: left, right, midline, bilateral concept, paired, or not applicable
- Selectability: independently selectable, grouped selection, semantic-only, or context-only
- Lifecycle: draft, active, superseded, retired

### 5.2 Terminology

- Frozen terminology baseline and version: TA2 v2.07
- TA2 identifier: exact value or `pending terminology review`
- Official Latin term
- Preferred Student/MED term
- Foundation display name
- UK/US variants
- Accepted synonyms, abbreviations, plurals, and deprecated terms
- Eponyms as search aliases only
- Pronunciation text, phonetic representation, audio asset, dialect, and reviewer
- Terminology conflict or migration note

### 5.3 Classification

- Primary region and additional regions
- Anatomical system memberships
- Entity type
- Learner-facing anatomy views
- MVP inclusion: core selectable, contextual, or excluded
- Knowledge-profile availability

### 5.4 Relationships

Each relationship is its own directional, sourced record:

- Relationship ID
- Source instance ID
- Relationship type
- Target instance ID
- Side and pose conditions
- Population/reference-configuration scope
- Claim ID and source ID
- Certainty/qualification
- Review status

Supported relationship types include `part_of`, `located_in`, `continuous_with`, `articulates_with`, `attaches_to`, `originates_from`, `inserts_on`, `innervates`, `supplies`, `drains_to`, `passes_through`, directional spatial relations, `stabilizes`, `moves`, `acts_at_joint`, `forms_boundary_of`, `variant_of`, `commonly_confused_with`, and representation mappings.

### 5.5 Representation and interaction

- Mesh asset ID and mesh node IDs
- Mesh-mapping version
- Left/right validation status
- Pose and animation compatibility
- Visibility group and physical layer
- Canonical camera views
- Selection target and hit-area policy
- Label anchor and collision priority
- Color-independent selection cue
- Semantic navigator location
- Nonvisual spatial description
- Known representational limitations

### 5.6 Governance

- Author and date
- Claim IDs
- Source IDs and pinpoint references
- Terminology review
- Anatomy review
- Mesh/animation review
- Learning review
- Accessibility review
- Localization review by locale
- Change history and downstream dependencies

## 6. Claim, source, and explanation templates

### 6.1 Claim template

- Claim ID and version
- Claim type: identity, classification, attachment, relationship, function, movement, variation, clinical context, or representation limitation
- One atomic statement
- Applicable concept/instance IDs
- Side, pose, population, method, or reference-configuration limits
- Source ID plus page, section, table, or figure
- Evidence tier and any disagreement note
- Author interpretation, if any, clearly separated from sourced fact
- Required reviewer scope
- Review decision and date
- Explanations, questions, relationships, meshes, and animations that depend on it

### 6.2 Source template

- Source ID
- Full title, authors/editors, publisher/journal/organization
- Edition/version and publication date
- Source class and hierarchy tier
- Stable URL, DOI, ISBN, or catalog identifier
- Access date
- Relevant pages/sections/figures
- Intended use: terminology, canonical anatomy, curriculum, variation, biomechanics, clinical context, or open beginner verification
- Rights/provenance status for quotations, illustrations, or embedded media
- Superseded-by relationship
- Source-quality or applicability limitation

Wikipedia, unsourced websites, study blogs, generative-AI output, and competitor content are never authoritative sources.

### 6.3 Explanation template

Common fields:

- Explanation ID and version
- Concept/instance ID
- Locale
- Profile
- Approved claim IDs used
- Reading/terminology assumptions
- Display context: structure card, lesson, feedback, glossary, or comparison
- Short label, summary, full text, key clue, memory support, and optional analogy
- Related structures and commonly confused structures
- Animation/illustration references
- Nonvisual equivalent
- Source disclosure
- Review and localization status

Foundation depth should contain:

- Everyday and anatomical name
- Location and orientation in plain language
- Primary function or relationship
- Essential technical term introduced in context
- One useful comparison or memory cue
- One-step retrieval/application prompt

Student/MED depth may additionally contain:

- Formal terminology and precise relationships
- Origin/insertion/action where applicable
- Innervation and blood supply where applicable
- Pathways and multi-structure relationships
- Relevant variants and limitations
- Introductory, fictional, anatomy-centered clinical relevance
- Confusable structures and cross-representation transfer

The two explanations must never contradict each other. Simpler language may reduce detail, not change the underlying claim.

## 7. Learning objective template

- Objective ID and version
- Observable learner performance
- Profile: shared core, Foundation-only, or Student/MED extension
- Region, system, structure IDs, relationship IDs, and laterality
- Knowledge/skill demand: identity, orientation, relationship, function, pathway, discrimination, transfer, consequence, or case decision
- Conditions: visible context, canonical/novel view, cues, representation, and response method
- Success evidence required
- Prerequisite objective IDs
- Common misconceptions
- Accessibility construct statement: what must remain invariant across response methods
- Allowed accommodations and equivalent nonvisual task
- Mastery rule and review schedule hypothesis
- Source, anatomy review, learning review, and accessibility review

Good objectives describe performance. “Understand the shoulder” is invalid; “Identify the right glenohumeral joint in context from a canonical and a novel view” is testable.

## 8. Lesson template

- Lesson ID, title, version, profile, estimated active time
- Approved objective IDs and prerequisites
- Included structure and relationship IDs
- Required content, mesh, animation, and locale versions
- Entry knowledge check
- Guided Spatial Retrieval sequence:
  1. Orient: body side, region, axes, pose, and objective
  2. Guided explore: staged reveal and specified manipulation
  3. Retrieve: answer hidden; learner commits
  4. Explain/compare: learner identifies decisive clue
  5. Decide: meaningful anatomical choice and justification
  6. Visual and semantic feedback
  7. Spaced return scheduled with a different representation
- Hint ladder and orientation reset behavior
- Misconception handling
- Completion rule, distinct from mastery
- Nonvisual/keyboard/touch path
- Reduced-motion behavior
- Captions/transcripts and reading alternatives
- Analytics events limited to learning and usability needs
- Source/review status and downstream dependencies

## 9. Retrieval-question template

- Item ID and version
- Objective ID
- Practice/Exam eligibility
- Profile and provisional difficulty
- Demand type and reasoning-step count
- Structure, region, system, relationship, and laterality tags
- Representation: 3D in situ, isolated 3D, diagram, text relationship, section/image, or mixed
- Camera/view, pose, visibility, cue, and hint conditions
- Stem/prompt
- Response format: direct selection, ordered selection, multi-select, label, short answer, matching, explanation, or accessible equivalent
- Correct response and acceptable variants
- Distractors and the reviewed misconception represented by each
- Scoring rule and partial-credit rule
- Feedback ID
- Confidence prompt, if used
- Assistance used: none, orientation reset, cue, hint, answer exposure, or accommodation
- Source and reviewer fields
- Empirical fields reserved for later: difficulty, discrimination, response time, distractor functioning, subgroup fairness

An item may count toward mastery only when the answer was not exposed, no instructional hint supplied the answer, and the evidence matches the objective’s construct.

## 10. Decision-challenge template

- Case ID, version, title, profile, and fictional-education label
- One primary objective plus optional prerequisite objectives
- Short situation with no personal health input
- Decisions required: region, view, layer, structure, relationship, movement, pathway, or explanation
- Ordered stages, allowed actions, and commit points
- Plausible alternatives tied to reviewed misconceptions
- Correct reasoning path and acceptable alternate path
- Visible consequence and semantic/nonvisual equivalent
- Required anatomical justification
- Worked, completion, scaffolded, independent, or transfer stage
- Feedback and later transfer variant
- Medical/anatomy review; clinical review if clinical context appears
- Accessibility and learning review

Difficulty comes from reasoning, similarity, cue reduction, or representation change—not tiny targets, poor contrast, obscure trivia, inaccessible interaction, or time pressure.

## 11. Feedback and misconception templates

### 11.1 Feedback

- Feedback ID and version
- Item/case and response path
- Correct/incorrect/partially correct classification
- Correct answer and decisive anatomical clue
- Specific relationship implied by the learner’s answer
- Non-shaming correction
- Visual demonstration steps
- Equivalent text/structured relationship demonstration
- Approved claims and sources
- Suggested next action: retry later, compare, review prerequisite, or continue
- Reduced-motion alternative
- Anatomy, learning, and accessibility review

### 11.2 Misconception

- Misconception ID and version
- Incorrect learner model stated neutrally
- Structures and relationships involved
- Evidence source or observed learner pattern; never intuition alone
- Diagnostic item
- Correct model and refutation wording
- Visual and nonvisual demonstrations
- Follow-up transfer item
- Frequency/persistence fields reserved for learner data
- Reviewer and status

“Wrong” alone is invalid feedback. A distractor is invalid if it is merely silly, accidentally true under another condition, or unsupported as a plausible misconception.

## 12. Mastery-evidence template

Every scorable attempt is immutable and records:

- Attempt/evidence ID
- Privacy-preserving learner ID
- Objective ID and version
- Item/case ID and exact version
- Content/mesh/animation/release-bundle versions
- Timestamp and session ID
- Profile and locale
- Representation, view, side, and response format
- Correctness and partial-credit components
- Confidence, if requested
- Assistance and accommodations used
- Response latency only when educationally justified
- Error/misconception classification
- Whether evidence is eligible for mastery and why

Provisional objective states:

1. Not introduced
2. Introduced
3. Practicing
4. Secure now
5. Mastered
6. Review due

The research starting hypothesis for “Mastered” is at least four scorable opportunities across at least two sessions, at least three successful unaided responses, one successful retrieval at least seven days after introduction, one successful transfer representation, and no unresolved repeated misconception. These thresholds remain open for expert judgment and pilot calibration.

Exploration, answer exposure, hint-assisted completion, immediate identical retries, and lesson completion do not independently count as mastery.

## 13. Review and publication workflow

### 13.1 Review statuses

1. Draft
2. Source registered
3. Claim/source checked
4. Terminology reviewed
5. Anatomy reviewed
6. Clinical reviewed, when required
7. Learning reviewed
8. Mesh/animation mapping reviewed, when required
9. Accessibility reviewed
10. Localization reviewed per locale
11. Approved for release bundle
12. Published
13. Suspended for correction
14. Superseded or retired

Authors cannot self-approve. Each review records reviewer identity, credentials/scope, decision, date, comments, and resolution.

### 13.2 Publication gates

A record cannot publish unless:

- Every learner-facing factual statement resolves to approved claim IDs.
- Every claim has an appropriate source and pinpoint reference.
- Required terminology and anatomy reviews are approved.
- Clinical context, if present, has clinical review and a fictional education label.
- Foundation and Student/MED texts preserve the same approved meaning.
- Every selectable structure has verified mesh, side, pose, and label mappings.
- Every scored task has a reviewed answer, distractors, feedback, and objective mapping.
- Accessibility alternatives and focus/keyboard behavior are defined.
- Required locale fields are complete and reviewed.
- The release bundle passes dependency and stale-version checks.

## 14. Validation rules

### 14.1 Identity and graph integrity

- IDs are unique, immutable, and never derived from labels or vendor names.
- A left/right instance must reference one concept and have explicit laterality.
- No relationship may point to a missing, retired, or wrong-side instance without a recorded reason.
- Directional relationships must have an inverse or an explicit inverse-not-applicable rule.
- Required relationship conditions such as side, pose, or movement are not omitted.
- A reference configuration and a variant are never silently merged.

### 14.2 Medical and content integrity

- Atomic claims have sources and pinpoint citations.
- Source disagreements are preserved and resolved through qualified review.
- No range, prevalence, “prime mover,” or fixed movement ratio appears without defined conditions and evidence.
- Clinical wording remains generic, fictional, educational, and non-diagnostic.
- Foundation simplification cannot introduce a false absolute.
- Student/MED fields such as origin, insertion, action, innervation, and blood supply are present only when applicable and reviewed.

### 14.3 Learning integrity

- Every lesson activity and scored item maps to an approved objective.
- Every distractor is factually valid as an option but incorrect under the stated conditions.
- Feedback explains the decisive clue and does not reveal unsupported claims.
- Difficulty is not inferred solely from an author label; empirical fields remain separate.
- Practice and future Exam behavior are distinct.
- Mastery excludes answer exposure, instructional hints, and immediate duplicates.
- Transfer evidence changes angle, representation, relationship, or case surface while preserving the objective.

### 14.4 Representation and accessibility integrity

- Mesh-to-instance mapping is complete and laterality-checked.
- Selection never relies on color alone.
- Semantic navigator labels and spatial descriptions match the current visible state.
- Every 3D action required for learning has a keyboard path.
- Motion has pause/replay and reduced-motion alternatives.
- A nonvisual alternative measures the same construct when equivalence is claimed.
- If an objective is inherently visual-spatial and no equivalent exists, the limitation is explicit rather than hidden.

### 14.5 Version and dependency integrity

- Attempts retain exact historical item and release versions.
- A changed claim flags every dependent explanation, relationship, lesson, item, case, animation, and translation.
- Major medical or mapping changes invalidate affected approvals until re-review.
- Publication uses a reproducible release bundle and supports rollback.

## 15. Accessibility, nonvisual, and localization fields

### 15.1 Required accessibility fields

- Semantic name and role
- Concise and extended structure description
- Region, side, depth, and neighboring-structure description
- Current visibility and selection state
- Keyboard focus order and shortcut
- Touch target and alternative control
- Non-color selection and correctness cues
- Reduced-motion presentation
- Captions, transcript, and audio-description fields
- Screen-reader announcement for reveal, hide, isolate, rotate, and answer feedback
- Equivalent response format and construct-equivalence note
- Known limitation and approved accommodation

### 15.2 Localization readiness

- All learner text is stored by locale and stable message/content ID.
- Anatomical terms, explanatory prose, search synonyms, UI labels, and pronunciations are separate fields.
- Locale supports script, text direction, pluralization, grammatical gender where relevant, number/date formatting, and line expansion.
- UK/US English differences are terminology variants, not duplicate structures.
- Latin terms remain linked but do not replace reviewed local-language terms.
- Search aliases include accents, common spelling variants, and approved abbreviations.
- Translators see source claims, context, character guidance, and screenshots/semantic descriptions.
- A medical-language reviewer approves every locale before publication.
- Localized content versions can be updated independently while retaining dependency links.
- Missing translations use an explicit fallback and are never silently machine-published.

## 16. Illustrative schema-test records

The IDs and wording in this section are placeholders. `REVIEW REQUIRED` means the record cannot be treated as approved medical content.

### 16.1 Right scapula — bone instance

**Identity**

- Concept ID: `AOT-CON-EX-001`
- Instance ID: `AOT-STR-EX-001-R`
- Laterality: right
- Entity type: bone
- Region: pectoral girdle; shoulder
- System/view: skeletal; musculoskeletal
- MVP status: core selectable
- Review status: illustrative draft — REVIEW REQUIRED

**Terminology**

- Foundation name: shoulder blade
- Student/MED name: scapula
- Latin and TA2 identifier: pending terminology review

**Illustrative sourced claims**

- The scapula is part of the pectoral girdle. Source: [OpenStax, The Pectoral Girdle](https://openstax.org/books/anatomy-and-physiology-2e/pages/8-1-the-pectoral-girdle). REVIEW REQUIRED.
- It articulates with the clavicle at the acromioclavicular joint and with the humerus at the glenohumeral joint. Same source plus [OpenStax, selected synovial joints](https://openstax.org/books/anatomy-and-physiology-2e/pages/9-6-anatomy-of-selected-synovial-joints). REVIEW REQUIRED.

**Profile explanations**

- Foundation draft: “The shoulder blade is a flat bone on the upper back. It helps connect the arm to the trunk and provides part of the socket for the shoulder joint.” REVIEW REQUIRED.
- Student/MED draft: “The scapula forms part of the pectoral girdle. Its acromion articulates with the clavicle, and its glenoid cavity articulates with the humeral head.” REVIEW REQUIRED.

**Nonvisual field**

- “Right-sided flat bone of the pectoral girdle, posterior to the upper ribs; selected as the current structure. Its lateral glenoid region meets the humeral head.” REVIEW REQUIRED against mesh and pose.

**Sample relationships**

- `articulates_with → right clavicle`
- `articulates_with → right humerus`
- `part_of → right pectoral girdle`
- Exact landmarks and all attachment relationships pending inventory and expert approval.

### 16.2 Right glenohumeral joint — joint instance

**Identity**

- Concept ID: `AOT-CON-EX-002`
- Instance ID: `AOT-STR-EX-002-R`
- Laterality: right
- Entity type: synovial joint
- Region: shoulder
- System/view: articular; musculoskeletal
- MVP status: core selectable
- Review status: illustrative draft — REVIEW REQUIRED

**Illustrative sourced claims**

- The joint is formed between the humeral head and glenoid cavity. Sources: [OpenStax](https://openstax.org/books/anatomy-and-physiology-2e/pages/9-6-anatomy-of-selected-synovial-joints) and [NCBI Bookshelf glenohumeral anatomy](https://www.ncbi.nlm.nih.gov/books/NBK537018/). REVIEW REQUIRED.
- Mobility is accompanied by relatively limited bony stability; the labrum, capsule, ligaments, and dynamic muscular structures contribute to stability. NCBI source above. REVIEW REQUIRED for exact wording and scope.

**Profile explanations**

- Foundation draft: “This is the main shoulder joint, where the rounded top of the upper-arm bone meets a shallow socket on the shoulder blade. Its shape allows movement in many directions.” REVIEW REQUIRED.
- Student/MED draft: “The glenohumeral joint links the humeral head and glenoid cavity. Its mobility depends on coordinated static and dynamic stabilizers; no single structure should be presented as providing all stability.” REVIEW REQUIRED.

**Representation warning**

- Animation must not depict arm elevation as humeral motion alone or teach a rigid universal 2:1 scapulohumeral ratio. Kinematics and pose require specialist approval.

### 16.3 Right deltoid — muscle instance

**Identity**

- Concept ID: `AOT-CON-EX-003`
- Instance ID: `AOT-STR-EX-003-R`
- Laterality: right
- Entity type: muscle
- Region: shoulder
- System/view: muscular; musculoskeletal
- MVP status: core selectable
- Review status: illustrative draft — REVIEW REQUIRED

**Illustrative sourced claims**

- The deltoid is an intrinsic shoulder muscle and participates in shoulder movement. Source: [OpenStax, pectoral-girdle and upper-limb muscles](https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs). REVIEW REQUIRED.
- Its action depends on fiber region, joint position, load, and coordination with other muscles; a universal “single prime mover” label is not approved. This qualification follows the medical research memo and requires biomechanics review.

**Fields intentionally pending**

- Origin, insertion, actions by fiber region, innervation, and blood supply must be claim-level records approved by an anatomist.
- Mesh must distinguish muscle belly and any educationally necessary aponeurotic/tendon components.

**Foundation draft**

- “The deltoid forms the rounded shape of the shoulder and helps move the arm. Different parts contribute differently depending on the movement.” REVIEW REQUIRED.

### 16.4 Right axillary nerve — nerve instance

**Identity**

- Concept ID: `AOT-CON-EX-004`
- Instance ID: `AOT-STR-EX-004-R`
- Laterality: right
- Entity type: peripheral nerve
- Region: axilla; shoulder
- System/view: nervous
- MVP status: core selectable
- Review status: illustrative draft — REVIEW REQUIRED

**Illustrative sourced claims**

- The axillary nerve is a named branch within the brachial-plexus framework. Source: [NCBI Bookshelf brachial-plexus review](https://www.ncbi.nlm.nih.gov/books/NBK531473/). REVIEW REQUIRED.
- Its spatial relationship to the quadrangular space, posterior circumflex humeral vessels, and surgical neck is a high-priority relationship identified in the medical memo. Exact path, fibers, branches, motor/sensory territory, and variant wording require expert approval.

**Foundation draft**

- “The axillary nerve carries signals between the nervous system and parts of the shoulder. Its path is closely related to the upper humerus.” REVIEW REQUIRED and deliberately non-diagnostic.

**Accessibility field**

- Route must be available as an ordered semantic path through named regions and neighboring structures, not only as a colored line.

### 16.5 Right brachial artery — artery instance

**Identity**

- Concept ID: `AOT-CON-EX-005`
- Instance ID: `AOT-STR-EX-005-R`
- Laterality: right
- Entity type: artery
- Region: arm; cubital-fossa boundary context
- System/view: cardiovascular; arterial
- MVP status: core selectable
- Review status: illustrative draft — REVIEW REQUIRED

**Illustrative sourced claims**

- The axillary artery continues as the brachial artery at the inferior border of teres major. Source: [NCBI Bookshelf, brachial artery](https://www.ncbi.nlm.nih.gov/books/NBK537145/). REVIEW REQUIRED.
- The brachial artery gives off profunda brachii and collateral branches and divides into radial and ulnar arteries near the elbow region. Same source. Exact boundary and variable branching language require review.

**Variation field**

- Reference pattern must be labeled as the configuration shown. High division and superficial arterial courses require separate sourced variant records rather than being treated as errors or pathology.

## 17. Illustrative learning records

### 17.1 Shared objective

- Objective ID: `AOT-OBJ-EX-001`
- Draft performance: “Identify the right glenohumeral joint in anatomical context and name the two bones forming it from a canonical and a novel view.”
- Profile: shared core; Student/MED extension may require named articular surfaces
- Structures: right scapula, right humerus, right glenohumeral joint
- Demand: identity, composition, novel-view transfer
- Accessibility construct: knowledge of joint composition and location; a structured relationship map may be equivalent to direct 3D selection for the composition portion
- Mastery: use general provisional rule; exact threshold open
- Status: illustrative draft — anatomy, learning, and accessibility review required

### 17.2 Guided lesson outline

- Lesson ID: `AOT-LES-EX-001`
- Title: “Build the shoulder joint”
- Objective: `AOT-OBJ-EX-001`
- Orient: right shoulder, anatomical position, anterior/posterior and medial/lateral anchors
- Guided explore: reveal scapula and humerus while preserving trunk context
- Retrieve: select the joint without its label
- Explain: identify the two bones and the decisive surfaces
- Decide: choose which surrounding structure to preserve to maintain spatial orientation
- Feedback: show both articular surfaces and restate their relationship in text
- Spaced return: novel camera view and relationship-map alternative after a delay
- Status: illustrative draft; not a finished lesson

### 17.3 Retrieval items

**Item `AOT-ITM-EX-001` — direct identification**

- Prompt: “Select the right glenohumeral joint.”
- Conditions: right shoulder in context, canonical view, labels hidden
- Correct response: reviewed mesh mapped to `AOT-STR-EX-002-R`
- Accessible equivalent: choose the joint relationship linking the right humeral head and right scapular glenoid region from a semantic relationship list
- Mastery eligibility: yes only if unaided and mapping/version checks pass
- Status: illustrative; terminology, mesh, and accessibility review required

**Item `AOT-ITM-EX-002` — composition retrieval**

- Prompt: “Which two bones form the main shoulder joint shown?”
- Response: right scapula and right humerus
- Distractors: only reviewed structures tied to observed misconceptions may be added later
- Feedback: “The humeral head meets the glenoid region of the scapula; the clavicle participates in the shoulder complex but does not form this articulation.” REVIEW REQUIRED.
- Status: illustrative; anatomy and learning review required

**Item `AOT-ITM-EX-003` — transfer**

- Prompt: identify the same joint from a reasonable unfamiliar view or an approved 2D diagram
- Answer: same instance/concept relationship
- Purpose: transfer evidence, not increased difficulty through poor visibility
- Status: representation assets and equivalence rule pending

### 17.4 Decision challenge

- Case ID: `AOT-CASE-EX-001`
- Title: “Explain a sideways arm raise”
- Label: fictional educational anatomy scenario
- Primary objective: pending approved movement objective
- Stage 1: choose the right shoulder region and musculoskeletal view
- Stage 2: select the glenohumeral joint, scapula, humerus, and relevant approved muscle contributors
- Stage 3: add the relevant nervous structure only if the approved objective includes innervation
- Stage 4: justify the relationships using approved claims
- Feedback: animate or describe coordinated structures, preserve scapular context, and explicitly avoid a rigid universal movement ratio
- Transfer variant: altered view or movement phase, not a personal injury scenario
- Status: schema test only — movement, muscle contribution, nerve role, animation, and wording all require anatomy/biomechanics/learning review

### 17.5 Feedback example

- Feedback ID: `AOT-FBK-EX-001`
- Trigger: learner selects the acromioclavicular joint for `AOT-ITM-EX-001`
- Draft correction: “You selected a real joint in the shoulder complex, but it connects the clavicle and scapula. The requested glenohumeral joint connects the humeral head and scapular glenoid region.” REVIEW REQUIRED.
- Visual action: retain both joints, outline each with distinct non-color cues, then focus the requested articulation
- Nonvisual action: compare the two relationship triples in a structured list
- Retry: a different-view item after a delay, not an immediate identical repeat
- Misconception status: do not create a formal misconception record until educator or learner evidence supports this confusion pattern

### 17.6 Illustrative mastery evidence

For `AOT-OBJ-EX-001`, eligible evidence might include:

1. Unaided direct selection in context
2. Unaided composition response in a separate attempt
3. Delayed identification after at least seven days
4. Novel-view or diagram/relationship-map transfer

Lesson completion, free exploration, an answer shown by feedback, or a hint identifying the joint remains ineligible. Exact thresholds require later approval and calibration.

## 18. Failure cases the model must prevent

| Failure | Why it matters | Required prevention |
|---|---|---|
| A label or vendor mesh name becomes the permanent ID | Renaming or asset replacement breaks data | opaque stable IDs and mapping records |
| Left/right records silently share a wrong relationship | Anatomical and assessment error | explicit laterality validation and side-aware graph tests |
| Foundation says an absolute that Student/MED later contradicts | Mislearning and loss of trust | shared claim IDs and cross-profile consistency review |
| A whole paragraph has one broad citation | Individual claims cannot be audited | atomic claim records with pinpoint sources |
| Question answer changes after a mesh remap | Historical score becomes uninterpretable | versioned item, mapping, release bundle, and attempt |
| A plausible distractor is accidentally correct in another pose or condition | Invalid assessment | condition-aware item and expert distractor review |
| “Wrong” feedback supplies no relationship correction | Error may persist | decisive clue, misconception response, delayed transfer retry |
| Immediate repetition creates mastery | Inflated confidence and weak retention | delayed, unaided, varied evidence rule |
| Accessible alternative tests easier factual recognition instead of the intended relationship | Scores are not comparable | construct statement and equivalence review |
| Screen-reader description disagrees with current visibility or pose | Learner receives false spatial information | state-linked semantic descriptions and QA |
| Translation changes anatomical meaning or loses search synonyms | Medical and discovery error | stable term records and specialist locale review |
| Clinical case invites users to interpret their own symptoms | Product crosses approved safety boundary | fictional label, no health inputs, non-diagnostic review gate |
| One reference configuration is labeled “normal” | Variation is misrepresented | explicit reference/variant status and learner-facing limitation |
| Movement animation teaches a rigid universal ratio | Oversimplified biomechanics | qualified claim, pose/condition fields, specialist review |
| Source or terminology edition changes silently | Content cannot be reproduced | frozen versions, migration record, dependency re-review |

## 19. Open decisions

1. Final production ID format and whether IDs are generated centrally or by record type.
2. Exact approved shoulder-and-arm concept and instance inventory.
3. Which fields are mandatory for every entity type versus conditionally required.
4. Exact shared-core and Student/MED learning objectives.
5. Which objectives are inherently visual-spatial and which support equivalent nonvisual evidence.
6. Whether Student/MED includes introductory sectional/imaging transfer in the MVP.
7. First reviewed misconception candidates.
8. Exact provisional mastery thresholds, decay behavior, and review intervals.
9. Which content fields a non-technical editor may change without reopening medical review.
10. Review credentials and final medical authority when experts disagree.
11. Initial launch locale and terminology variants.
12. Which source excerpts or media may be displayed under their licenses rather than only cited.
13. Exact mesh granularity for landmarks, tendons, ligaments, spaces, vessels, and plexus components.
14. Whether any introductory clinical case belongs in Foundation, Student/MED, or neither for the MVP.
15. How accessibility-equivalent evidence contributes to one mastery state when assessed constructs differ.

## 20. Acceptance checklist for the next content-planning stage

- Templates cover every required record family.
- Ten to twenty real structure records are drafted only after the exact inventory is approved.
- Every real claim has a registered source and pinpoint citation.
- Foundation and Student/MED samples pass cross-profile meaning review.
- At least one objective, lesson, retrieval set, decision challenge, feedback path, and delayed transfer variant form a complete learning cycle.
- Laterality and nonvisual fields are tested on both sides.
- Named anatomy, learning, accessibility, and required clinical reviewers are identified before approval.
- No record is called production-ready until content-to-source and content-to-mesh verification both pass.

