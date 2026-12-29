# Atlas of the Body — Validation and Human-Review Plan

**Status:** Preparation only; external validation is not authorized  
**Version:** 0.1  
**Prepared:** 2026-08-29  
**Audience:** Product owner and persistent planning tasks  

## 1. Purpose and authority boundary

This plan defines how Atlas of the Body could test its core product and learning hypotheses with adults and how qualified humans must review high-risk work. It prepares experiments, materials, evidence, thresholds, and approval gates.

This document does **not** authorize anyone to:

- Recruit, invite, schedule, interview, observe, or test a participant
- Contact an instructor, reviewer, institution, vendor, or other third party
- Publish a recruitment post, survey, landing page, advertisement, or product claim
- Offer or pay an incentive
- Purchase, download, accept, or distribute a 3D asset
- Collect personal data, recordings, health information, or research results
- Build application code or a technical prototype

External activity requires a separate, explicit product-owner authorization after the readiness decisions in Section 10 are resolved.

This is product-planning guidance, not medical, legal, ethics, privacy, accessibility, or security approval.

## 2. Validation question

The first question is not whether people enjoy rotating a 3D body. It is:

> Do adult first-year PT, OT, and allied-health learners have a recurring upper-limb spatial-reasoning problem, and does a guided decision-and-feedback experience appear sufficiently clearer and more memorable than ordinary study approaches to justify a narrow MVP?

The initial proposition is:

> A guided upper-limb reasoning loop helps beginners connect structure, movement, and function: orient → explore → retrieve → decide → receive visual feedback → return later.

### 2.1 Hypotheses to test separately

1. **Problem:** Learners repeatedly struggle with spatial relationships, movement, and connected anatomy in shoulder-and-arm study.
2. **Audience:** This problem is important and timely for adult first-year PT/OT/allied-health learners.
3. **Experience:** The independent Anatomy View and Learning Activity controls are understandable.
4. **Differentiation:** Guided decisions and explanatory visual feedback offer value beyond a conventional atlas or quiz.
5. **Learning:** Learners can retrieve and transfer selected relationships after a delay, not only immediately after instruction.
6. **Usability and inclusion:** The proposed journey is understandable on desktop and phone and has a credible non-canvas route.
7. **Demand:** Qualified learners voluntarily request another session or indicate a concrete future study use.

These hypotheses must not be collapsed into one satisfaction score.

## 3. Participant definition

### 3.1 Intended first validation group

- Age 18 or older
- First-year physiotherapy, occupational-therapy, or related allied-health learner
- Currently studying, or studied within the previous six months, foundational upper-limb anatomy
- Able to understand the study language chosen by the product owner
- Participating voluntarily outside any grading or clinical-care relationship

### 3.2 Exclusions for the first round

- Anyone under 18
- Patients recruited through care or rehabilitation
- People asked to disclose symptoms, injuries, diagnoses, or medical histories
- Learners directly graded, supervised, employed, or clinically treated by the moderator
- Institutional rosters or student records supplied without a separately approved institutional arrangement

Disability is not an exclusion. Recruitment and materials should offer reasonable participation accommodations and accessible formats.

### 3.3 Data-minimization principle

Use a pseudonymous participant code. Collect only the minimum eligibility and scheduling information authorized for the study. Do not ask for health information, exact date of birth, student number, grades, patient cases, or unrelated demographics.

## 4. Preparation-only experiment sequence

The sequence deliberately moves from problem evidence to concept evidence and then to delayed learning evidence. Later experiments should not begin merely because earlier participants were enthusiastic.

### Experiment 1 — Problem interviews

**Purpose:** Determine whether the proposed problem is recurring, important, and already produces study workarounds.

**Proposed sample:** 12–15 qualified adult learners, recruited only after authorization. Use purposive sampling across PT, OT, and at least one adjacent allied-health course where feasible. This is formative product research, not a representative population estimate.

**Preparation materials:**

- Eligibility screener
- Neutral invitation and participant-information sheet
- Consent form
- 30-minute moderator guide
- Structured note template
- Pseudonymous participant-code log stored separately from notes
- Debrief and withdrawal/deletion instructions

**Core prompts:**

- Tell me about the last time you studied shoulder or arm anatomy.
- What were you trying to understand or remember?
- Which relationships or movements were difficult?
- What did you use, in what sequence, and how often?
- How did you know whether you understood it?
- What mistakes or confusions kept returning?
- What did you do when a diagram, video, atlas, or quiz was insufficient?

Do not pitch Atlas of the Body until the problem discussion is complete. Do not ask leading questions such as “Would a 3D game solve this?”

**Evidence to capture:** Recurring jobs, concrete recent examples, study frequency, current tools, workarounds, consequences, vocabulary used by learners, and contradictions or disconfirming cases.

**Preliminary proceed threshold:**

- At least 10 of 15 describe a recurring spatial, movement, or relationship problem without being led; and
- At least 8 of 15 report a relevant workaround used three or more times in a typical study week or repeatedly before an assessment; and
- At least two distinct courses or learner subgroups show the problem.

**Pivot signal:** The problem exists but is mainly content breadth, memorizing labels, or exam-question volume rather than spatial reasoning.

**Stop signal:** Fewer than 6 of 15 provide a recent recurring example, or the problem is already adequately solved with low effort.

### Experiment 2 — Competitor teardown

**Purpose:** Test whether the proposed learner journey is meaningfully different from what learners can already do with accessible incumbent experiences.

**Method:** An internal, public-source review first. Use only public pages, public videos, screenshots permitted for internal analysis, and no-account demonstrations. Do not purchase products, accept new terms, bypass access controls, copy protected content, or represent public descriptions as hands-on testing.

**Common tasks:**

1. Orient to the shoulder region.
2. Identify a selected structure and preserve spatial context.
3. Relate a muscle to a movement.
4. Trace one nerve or vessel relationship.
5. Receive feedback after an incorrect choice.
6. Repeat the task using keyboard or a semantic navigation route where available.

**Evidence:** Task steps, tool density, guidance, feedback quality, mobile path, accessibility path, pricing/access friction, and what remains unverified.

**Proceed threshold:** Identify at least three important learner jobs where the proposed journey could be measurably clearer, faster, more explanatory, or more inclusive, and convert each into a testable storyboard requirement.

**Pivot signal:** Differentiation appears to be presentation style only.

**Stop signal:** Existing products already deliver the same narrow experience well enough that Atlas of the Body has no credible learning or usability advantage.

### Experiment 3 — Concept and storyboard testing

**Purpose:** Test comprehension and preference before a coded prototype exists.

**Proposed sample:** 8–12 qualified adult learners, with some participants who did not join Experiment 1.

**Stimuli:** Equal-fidelity, nonfunctional storyboards showing the same anatomy content in three approaches:

1. Atlas-led free exploration
2. Guided explanation
3. Guided decision → visual feedback → retrieval

Desktop and phone frames must be represented. One storyboard must show the semantic anatomy navigator and reduced-motion behavior. Concepts must use identical visual polish so style does not determine the result.

**Tasks:** Explain what each control does, predict the next step, complete a paper/click-through task, compare concepts, identify confusing language, and describe when the preferred concept would be used.

**Evidence:** First-click or first-choice behavior, task interpretation, navigation errors, preference with reasons, perceived usefulness, comfort, accessibility barriers, and concrete intended use.

**Proceed threshold:**

- At least 8 of 12 correctly explain Anatomy View versus Learning Activity after one exposure;
- At least 7 of 12 prefer the decision-feedback concept and name a concrete study benefit; and
- At least 9 of 12 complete the critical storyboard path without creator explanation.

**Pivot signal:** Learners value guidance but find the decision layer distracting or artificial.

**Stop signal:** The concept requires repeated explanation, or preference is driven only by visual novelty.

### Experiment 4 — Facilitated no-code lesson

**Purpose:** Test the learning loop without building software.

**Proposed sample:** 12–20 qualified adults. A small formative round of 4–6 should precede the full planned round after authorization.

**Format:** A facilitator presents a fixed 10–15 minute shoulder lesson using reviewed static frames, scripted reveals, paper or slide-based selections, and standardized feedback. The learner, not the facilitator, makes the retrieval and decision choices.

**Required lesson components:**

1. Orientation anchors and anatomical position
2. One small set of structures and relationships
3. Guided spatial exploration
4. Unaided identification or relationship retrieval
5. One explanation or decision task
6. Explanatory visual feedback
7. A short immediate transfer task using a changed view or cue

**Controls:** Use one fixed moderator script, one reviewed answer key, identical timing rules, and a deviation log. The facilitator may clarify task mechanics but may not coach the answer.

**Evidence:** Baseline task, completion, errors, hints, immediate unaided retrieval, transfer performance, confusion, comfort, and voluntary request for another lesson.

**Proceed threshold:**

- At least 80% complete the lesson;
- Median unaided immediate performance improves meaningfully from the matched baseline tasks;
- At least 70% succeed on a changed-view or relationship transfer task; and
- At least 40% voluntarily request or choose another comparable session.

“Meaningfully” must be converted to a numeric rule before external use; it cannot be decided after seeing results.

**Pivot signal:** Completion and satisfaction are high but unaided retrieval or transfer remains weak.

**Stop signal:** The lesson depends on facilitator coaching, produces recurring misconceptions, or shows no credible improvement over baseline.

### Experiment 5 — Delayed retrieval

**Purpose:** Determine whether the experience supports memory after the immediate lesson.

**Timing:** 48–72 hours after Experiment 4, with no reminder content beyond neutral scheduling communication.

**Method:** A 5–10 minute assessment using pseudonymous participant codes. Reuse learning objectives, not identical surface questions. Include:

- Unaided structure or relationship retrieval
- A changed orientation or representation
- One explanation or decision-transfer item
- Confidence rating separated from correctness

**Primary outcomes:** Delayed unaided accuracy and transfer. Satisfaction and confidence are secondary.

**Proceed threshold:**

- At least 70% of completers retain the predefined minimum learning-objective set; and
- Group performance remains above the predefined matched baseline or comparison rule; and
- No critical misconception introduced by the lesson appears repeatedly.

The minimum set, scoring rubric, missing-data rule, and comparison rule require learning-reviewer approval before recruitment.

**Pivot signal:** Learners retain labels but cannot explain relationships or transfer to a changed view.

**Stop signal:** Delayed results collapse to baseline, or the lesson reinforces a medically important misconception.

## 5. Overall go, pivot, and stop framework

Thresholds in this document are proposed internal decision rules, not established industry benchmarks or proof of educational efficacy. They must be frozen before each experiment and reported with raw denominators, missing data, deviations, and negative findings.

### Go to a narrow technical proof only if

- The problem-interview threshold is met.
- Competitor review identifies a defensible, testable gap.
- The decision-feedback concept is understood without creator explanation.
- Immediate transfer and delayed retrieval meet predefined thresholds.
- No unresolved critical anatomy, consent, privacy, accessibility, legal, security, or asset-rights issue affects the proof.
- The product owner records a separate build authorization.

### Pivot before building if

- The audience is correct but the main problem is different.
- Guidance helps but the game/decision framing does not.
- The learning loop works only for a smaller objective or different region.
- Desktop works but the phone or semantic path does not.
- Learners value a study pack, conventional assessment, or instructor workflow more than the proposed proposition.

### Stop the current proposition if

- The problem is weak or infrequent.
- Incumbents already solve it adequately.
- Interest depends on visual novelty rather than study value.
- Delayed retrieval and transfer do not support the learning claim.
- Required anatomy, accessibility, privacy, licensing, or security controls are not practically attainable.

A “stop” decision ends or reframes this proposition; it does not erase the research record.

## 6. Human-review roles and approval evidence

One person may hold more than one role only when competence is documented and conflicts are managed. The author of a high-risk item should not be its sole approver. AI assistance cannot serve as accountable approval.

| Role | Minimum suitable qualifications | Independence and conflicts | Responsibilities | Required evidence | Timing and approval gate |
|---|---|---|---|---|---|
| **Anatomy/medical reviewer** | Advanced qualification in anatomy, medicine, physiotherapy, occupational therapy, biomedical science, or closely related field; demonstrated upper-limb anatomy expertise; current teaching, scholarship, or relevant practice experience | Must not be the sole author of the content reviewed; disclose employment, vendor, textbook, asset, and financial relationships | Approve terminology, relationships, laterality, movement, variants, clinical boundaries, answer keys, and structure-to-mesh mapping | Signed checklist linked to content/version IDs; source editions; issue log; approval date; correction decision | Before any anatomy stimulus is shown externally; again before model-dependent proof and public release |
| **Learning-science/assessment reviewer** | Relevant graduate-level training or substantial evidence-based experience in learning design, cognitive psychology, anatomy education, assessment, or health-professions education | Should be separate from the lesson author for outcome selection and scoring; disclose commercial or research incentives | Approve learning objectives, baseline equivalence, retrieval/transfer tasks, rubric, delay, missing-data rules, threshold freeze, and interpretation limits | Versioned design review; scoring rubric; threshold record; analysis plan; signed disposition of revisions | Before facilitated lesson recruitment; before analysis; before any learning-effectiveness claim |
| **Accessibility reviewer** | Demonstrated WCAG 2.2 AA auditing and manual assistive-technology testing; IAAP certification or equivalent experience is desirable; experience with accessible research participation | Should not be the only designer of the interface; disclose vendor relationships; include compensated disabled-user input only after authorization | Review participant materials, storyboard paths, semantic alternatives, keyboard/touch operation, reduced motion, contrast, text scaling, and accommodations | Accessibility checklist; manual audit; assistive-technology results; issue severity and remediation evidence | Before external concept testing; before prototype testing; release gate requires closure of critical barriers |
| **Legal/privacy reviewer** | Qualified counsel in the relevant jurisdiction for legal conclusions; privacy professional may support data mapping and notices | Independent professional judgment; disclose representation of vendors or institutions; no product owner self-approval | Determine controller/entity, jurisdiction, lawful basis, consent/notice, age posture, incentives, recordings, retention, rights requests, contracts, research/ethics questions, claims, naming, and IP boundaries | Written issue disposition or advice; approved notice/consent; data map; retention schedule; vendor/processor assessment where applicable | Before any recruitment/contact; before recording or vendor use; before public claims or release |
| **Security reviewer** | Demonstrated web/application security experience, including authentication, authorization, data protection, secure publishing, and OWASP ASVS-style verification | Must not be sole implementer of the controls being approved; disclose provider/vendor interests | Review data flow, storage, access, pseudonymization, recordings, privileged roles, incident handling, deletion, and technical test environment | Threat model; security requirements; test report; remediation evidence; residual-risk acceptance by owner | Before collecting participant data in a technical system; before accounts, publishing, or public release |
| **3D anatomical/model reviewer** | Medical illustrator, biomedical visualization specialist, medical 3D artist, or equivalent technical artist with anatomical-model QA experience; works jointly with the anatomy reviewer | Asset seller or creator cannot solely approve their own model; licensing approval remains separate | Review segmentation, scale, orientation, laterality, completeness, topology, intersections, selectable grouping, animation, visual clarity, and performance compromises | Structure inventory; mesh-mapping checklist; annotated captures; defect log; 100% MVP mapping result; versioned sign-off | Before any model is used as learning evidence; again after optimization/animation and before release |

### 6.1 Additional accountable roles

- **Product owner:** accepts scope, freezes thresholds, authorizes each external phase, decides go/pivot/stop, and accepts residual product risk. The product owner cannot override a missing specialist approval by preference alone.
- **Research moderator:** follows the approved script, avoids coaching, records deviations, protects voluntary participation, and stops a session when consent or safety is uncertain.
- **Data custodian:** controls the participant-code key, access, retention, deletion, and evidence of destruction. This role should be named before data collection.
- **3D/IP legal reviewer:** confirms model rights separately from anatomical suitability. A medically correct model may still be unusable legally.

### 6.2 Conflict-management rules

1. Every reviewer records relevant financial, employment, research, vendor, and authorship interests.
2. A person may advise on work they created but may not be its sole final approver when the risk is medical, legal/privacy, security, accessibility, or asset licensing.
3. Paid reviewers are not automatically disqualified; payment, scope, and independence must be documented.
4. Disagreements remain open in an issue log. The stricter safety or legal gate applies until resolved by an appropriately qualified reviewer.
5. Approval applies only to the exact version reviewed. Material content, stimulus, data-flow, mesh, or claims changes require re-review.
6. Reviewer silence is not approval.

## 7. Review and validation gates

| Gate | Required before it opens | Approver(s) | Evidence |
|---|---|---|---|
| **G0 — Internal planning ready** | Experiment plan, draft materials, proposed thresholds, data inventory, risk review | Product owner | Versioned planning package and open-decision list |
| **G1 — External contact authorized** | Named entity/controller; audience and jurisdictions; ethics/IRB determination; legal/privacy review; recruitment/consent approval; named data custodian | Product owner plus legal/privacy reviewer | Written authorization naming permitted activities, channels, dates, and limits |
| **G2 — Stimulus medically and educationally safe** | Anatomy and learning reviews; accessibility review; rights/provenance for every stimulus | Anatomy, learning, accessibility, and IP/legal reviewers | Version-linked sign-offs and resolved critical issues |
| **G3 — Recruitment may begin** | Final screener/invite; consent; scheduling and incentive process; moderator training; secure data location | Product owner and legal/privacy reviewer | Approved material set and moderator readiness record |
| **G4 — Session may run** | Current consent; eligibility; accommodations; approved script/stimulus; withdrawal route | Moderator | Session checklist and participant code |
| **G5 — Results may be interpreted** | Frozen analysis rule; deviations and missing data documented; reviewer checks | Learning reviewer and product owner | Analysis file, raw denominators, issue log, interpretation limits |
| **G6 — Claim or build recommendation** | Cross-risk review; no unresolved critical blockers; exact wording of recommendation | Product owner and all relevant specialist approvers | Decision record distinguishing evidence, inference, and unresolved risk |

Passing validation does not automatically authorize application construction.

## 8. Recruitment and consent materials to prepare

The following may be drafted internally but not distributed until G1 and G3 pass.

### 8.1 Recruitment package

1. **Neutral invitation:** purpose, general activity, duration, eligibility, voluntary nature, incentive if approved, contact route, and no promise that the product exists or works.
2. **Eligibility screener:** 18+ confirmation; current/recent program and upper-limb study; language; device/accessibility needs; conflict relationship with moderator. Avoid exact birth date, grades, diagnoses, and health history.
3. **Channel plan:** approved recruitment locations, posting owner, opening/closing dates, duplicate prevention, and removal process.
4. **Scheduling message:** minimum necessary contact details, time zone, cancellation path, accommodation confirmation, and deletion timing.
5. **Incentive statement:** amount, method, eligibility, payment timing, tax implications if relevant, and payment even when a participant withdraws after beginning unless counsel approves another fair rule.

### 8.2 Participant-information sheet

Plain-language sections should state:

- Who is responsible for the activity
- Why the activity is being conducted
- What the participant will do and how long it takes
- That the material is educational and not medical advice
- That no symptoms, diagnoses, patient information, or personal health stories are requested
- What data is collected, why, where, by whom, and for how long
- Whether audio, video, screen, or interaction recording occurs; recording choices must be explicit
- Foreseeable discomforts, including anatomy imagery, motion, fatigue, or feeling tested
- Expected benefits without promising personal learning improvement
- Voluntary participation, ability to skip questions, stop, withdraw, and request deletion within the approved limits
- Confidentiality limits and who can access identifiable data
- Incentive terms, complaints route, privacy contact, and ethics contact if applicable

### 8.3 Consent form

Consent must be affirmative, specific, understandable, and versioned. Separate choices should be used where appropriate for:

- Taking part
- Audio recording
- Video or screen recording
- Use of de-identified quotations
- Re-contact for a delayed retrieval task
- Re-contact for future unrelated studies

Participation must not depend on optional recording or future-contact consent unless a reviewer confirms that recording is essential and this is stated before recruitment.

### 8.4 Session materials

- Moderator script and anti-leading reminders
- Approved storyboard or lesson stimulus with version number
- Baseline, immediate, transfer, and delayed tasks
- Anatomy answer key and learning-scoring rubric
- Accessibility/accommodation checklist
- Deviation and adverse-event log
- Stop/escalation script if health information, distress, coercion, or a technical/privacy incident occurs
- Debrief explaining the concept status and avoiding unsupported claims
- Withdrawal and deletion-request instructions

### 8.5 Data-handling package

- Data inventory and flow diagram
- Participant-code convention and separate code-key location
- Access list and named data custodian
- Approved storage and transfer methods
- Retention and deletion schedule by data type
- Recording/transcription vendor review, if any
- Backup and deletion behavior
- Data-rights response procedure
- Incident-response and breach-escalation contacts
- Analysis template preserving raw denominators, missing data, negative results, and deviations

## 9. Session safety and research integrity

- Do not collect or discuss real symptoms, injuries, diagnoses, treatments, or patient cases. If volunteered, stop the topic, do not advise, and follow the approved redaction/escalation procedure.
- Do not describe participants as patients or the activity as clinical assessment.
- Do not tell learners that the experience is proven to improve retention or exam results.
- Do not use grades, instructors, or access to education to pressure participation.
- Do not hide the nonfunctional nature of a storyboard or facilitator-controlled lesson.
- Record facilitator interventions and protocol deviations.
- Preserve unfavorable findings and participant quotations in context.
- Report counts with denominators; do not generalize small formative samples to the market.
- Accessibility findings from disabled participants must be treated as design evidence, not as proof that all disabled users are represented.

## 10. Decisions required before any external validation

The product owner must resolve and record all applicable items below before G1:

1. **Entity and responsibility:** Who is the legal controller, sponsor, and contact?
2. **Jurisdiction:** Where will participants and the responsible entity be located?
3. **Ethics determination:** Is this internal product research, academic research, or intended for publication, and is institutional ethics/IRB review required?
4. **Exact experiment authorization:** Which experiment, sample size, dates, channels, and activities are permitted?
5. **Recruitment source:** How will adults be reached without coercion, unauthorized institutional data, or instructor grading influence?
6. **Eligibility:** Exact included programs, study recency, language, and exclusion rules.
7. **Incentive:** Whether one is offered, its fair amount and method, budget, and withdrawal treatment.
8. **Recording:** Whether notes, audio, video, screen, or interaction recording is necessary.
9. **Data fields and lawful basis:** Exact data inventory, purpose, legal basis, consent/notice design, and data-subject rights.
10. **Storage and retention:** Approved systems, access, geography, code-key separation, retention period, deletion, backup, and incident process.
11. **Vendors:** Whether scheduling, video, transcription, survey, storage, or incentive vendors are used and approved.
12. **Materials:** Final versioned recruitment, information, consent, stimulus, script, debrief, and deletion materials.
13. **Reviewers:** Named anatomy, learning, accessibility, legal/privacy, security, and 3D reviewers for the relevant gate.
14. **Accessibility:** Offered formats, accommodations, device support, and route for participants to request them.
15. **Learning rules:** Frozen objectives, scoring, thresholds, missing-data handling, delayed interval, and comparison rule.
16. **Safety escalation:** What happens if someone discloses health information, becomes distressed, withdraws, or reports a privacy/security incident?
17. **Claims and naming:** What temporary name and neutral wording may appear, and which claims are prohibited?
18. **External-contact authorization:** A written product-owner decision explicitly allowing the named activity. Preparation approval alone is insufficient.

## 11. Evidence package and reporting format

Each authorized experiment should produce one versioned package containing:

- Approved protocol and material versions
- Reviewer approvals and conflict disclosures
- Recruitment source and participant flow
- Eligibility counts and raw denominators
- Consent evidence and recording choices
- Pseudonymous notes or measures
- Deviations, withdrawals, missing data, and incidents
- Results against thresholds frozen in advance
- Disconfirming evidence and limitations
- Go, pivot, or stop recommendation
- Product-owner decision and next authorized action

Keep three labels explicit in every report:

- **Observed:** Directly supported by the collected evidence
- **Inferred:** A reasoned interpretation with stated uncertainty
- **Proposed:** A product choice requiring approval

## 12. Current status

- Plan prepared: **complete**
- Recruitment and consent materials: **specified, not drafted for distribution**
- Human reviewers: **roles defined, people not appointed**
- External contact: **not authorized**
- Recruitment: **not started**
- Participant data collection: **not started**
- Public validation or claims: **not started and not authorized**
- Application construction: **not started and remains on hold**

## 13. Internal source basis

This plan applies the accepted direction and risks documented in:

- `BODY_ATLAS_SOURCE_OF_TRUTH.md`
- `BODY_ATLAS_RESEARCH_SYNTHESIS.md`
- `BODY_ATLAS_RISK_REGISTER.md`
- `research/PRODUCT_MARKET_AND_LEGAL.md`

Those documents remain authoritative for product scope and research context. This plan does not replace qualified professional review.
