# Body Atlas — Operational Risk Register

**Status:** Active planning register  
**Version:** 0.1  
**Last updated:** 2026-08-28  
**Rule:** No risk is considered solved merely because a mitigation is planned. It is controlled only when the listed evidence and gate are satisfied.

## Priority scale

- **Critical:** Can invalidate the product, block release, or cause serious harm.
- **High:** Can cause major rework, loss of trust, security/privacy problems, or business failure.
- **Medium:** Manageable, but expensive or disruptive if ignored.

## R01 — Medical accuracy and educational liability

**Priority:** Critical  
**Owner:** Anatomy expert/reviewer; Product owner  
**Support task:** Medical & Anatomy Research

**Solution strategy**

1. Adopt an approved hierarchy of authoritative anatomy sources and terminology.
2. Give every structure, relationship, animation, question, and clinical note a source record.
3. Require separate draft, expert-review, approved, published, and retired states.
4. Record author, reviewer, review date, source edition, and change history.
5. Make corrections traceable and capable of being republished quickly.
6. Keep clinical examples educational and clearly separate from diagnosis or treatment advice.

**Immediate action:** Produce the medical source policy, terminology policy, shoulder/arm content inventory, and reviewer checklist.  
**Release gate:** No medical content is public without named expert approval and passing structure-to-mesh verification.  
**Evidence:** Approved content records, reviewer sign-off, audit trail, and correction procedure.

## R02 — 3D model licensing and intellectual-property rights

**Priority:** Critical  
**Owner:** Product owner; Legal reviewer  
**Support task:** 3D Assets & Licensing

**Solution strategy**

1. Create a rights checklist covering commercial use, modification, segmentation, animation, derivatives, web delivery, mobile distribution, offline caching, screenshots, marketing, and sublicensing to hosting vendors.
2. Request or inspect the complete license before technical commitment.
3. Store invoices, contracts, license versions, source URLs, and correspondence.
4. Reject assets with unclear ownership or restrictions incompatible with the roadmap.
5. Track every texture, sound, illustration, icon, mnemonic, and reference—not only the body model.

**Immediate action:** Build a candidate and license comparison matrix without purchasing anything.  
**Release gate:** Written rights review confirms every distributed asset is permitted on every released platform.  
**Evidence:** Asset register and signed/accepted license records reviewed by an appropriate professional.

## R03 — 3D anatomical structure quality and mapping

**Priority:** Critical  
**Owner:** Medical 3D artist; Anatomy reviewer  
**Support tasks:** Medical & Anatomy Research; 3D Assets & Licensing

**Solution strategy**

1. Define a stable Body Atlas structure ID system independent of filenames and vendors.
2. Require each selectable structure to be separately addressable or deliberately grouped.
3. Maintain a mapping table between medical content, stable IDs, mesh nodes, labels, animations, and questions.
4. Test naming, laterality, orientation, completeness, intersections, and topology.
5. Validate one region completely before preparing the entire body.

**Immediate action:** Define the shoulder/arm inventory and asset acceptance checklist.  
**Release gate:** 100% of MVP structures map correctly and pass medical and interaction QA.  
**Evidence:** Signed mapping checklist, automated ID validation, and expert visual review.

## R04 — Phone performance, memory, and download size

**Priority:** Critical  
**Owner:** 3D engineer; Technical artist  
**Support tasks:** 3D Assets & Licensing; Architecture, Data & Security

**Solution strategy**

1. Define measurable budgets for initial load, region download, memory, frame rate, texture size, and interaction latency.
2. Load anatomy by region and system instead of delivering the complete body at maximum detail.
3. Use levels of detail, geometry/texture compression, caching, instancing where appropriate, and progressive loading.
4. Maintain representative low-, mid-, and high-tier device test sets.
5. Provide loading progress and graceful fallback when a device cannot render the preferred quality.

**Immediate action:** Research realistic budgets and choose the representative device matrix.  
**Release gate:** The MVP meets agreed budgets on the minimum supported phone and on typical network conditions.  
**Evidence:** Repeatable performance report captured from real devices.

## R05 — Scope explosion

**Priority:** Critical  
**Owner:** Product owner  
**Support task:** Master & Product

**Solution strategy**

1. Freeze the MVP as the whole-body overview plus a detailed shoulder-and-arm vertical slice.
2. Maintain explicit included, excluded, and later lists.
3. Require each new request to replace something, extend time/budget, or wait.
4. Use milestone exit criteria rather than percentage-complete estimates.
5. Do not prepare the full-body content/model pipeline until the vertical slice is validated.

**Immediate action:** Convert the MVP into a signed feature-and-content checklist.  
**Release gate:** No implementation milestone begins with unresolved scope ownership.  
**Evidence:** Versioned scope, decision log, and accepted change records.

## R06 — Content-production bottleneck

**Priority:** High  
**Owner:** Content lead; Anatomy reviewer  
**Support tasks:** Medical & Anatomy Research; Learning Science & Assessment

**Solution strategy**

1. Define reusable templates for structures, lessons, questions, cases, and sources.
2. Separate drafting, medical review, educational review, and publishing.
3. Provide non-technical authoring and preview tools before content volume grows.
4. Measure hours and review cycles per approved structure and lesson.
5. Build a content calendar based on demonstrated throughput, not optimism.

**Immediate action:** Produce and review 10–20 representative content records.  
**Release gate:** The team demonstrates a sustainable content pipeline for the complete MVP.  
**Evidence:** Throughput report, rejected/revised samples, and approved templates.

## R07 — Weak learning effectiveness

**Priority:** High  
**Owner:** Learning designer; Product owner  
**Support task:** Learning Science & Assessment

**Solution strategy**

1. Give every lesson and question an explicit learning objective.
2. Combine guided spatial exploration with retrieval, explanation, comparison, and application.
3. Use spaced and mixed review rather than only immediate repetition.
4. Define mastery from multiple attempts across time, not one score.
5. Measure delayed retention and transfer in the pilot.

**Immediate action:** Define the learning model, question taxonomy, mastery rules, and pilot measures.  
**Release gate:** Pilot learners demonstrate acceptable usability and measurable learning improvement.  
**Evidence:** Pre/post/delayed measures, task completion, qualitative observations, and revision log.

## R08 — Anatomical variation and representation

**Priority:** High  
**Owner:** Anatomy reviewer; Product owner; UX lead  
**Support tasks:** Medical & Anatomy Research; UX, Visual & Accessibility

**Solution strategy**

1. State clearly what reference body the first model represents.
2. Avoid language implying that one configuration is universal.
3. Store common variants as structured content even if they are not initially modeled.
4. Create a phased representation plan covering laterality, sex-related anatomy, age, body types, and common variants.
5. Review imagery and language for dignity, inclusion, and educational necessity.

**Immediate action:** Create the representation policy and variant roadmap.  
**Release gate:** The app accurately describes its reference model and does not make misleading universality claims.  
**Evidence:** Approved policy, content review, and user testing across representative learners.

## R09 — Visual discomfort and sensitivity

**Priority:** Medium/High  
**Owner:** UX lead; Product owner  
**Support task:** UX, Visual & Accessibility

**Solution strategy**

1. Make holographic presentation the approachable default.
2. Offer adjustable realism and avoid surprising graphic transitions.
3. Provide appropriate content notices for sensitive material.
4. Test both beginner comfort and student demand for anatomical realism.

**Immediate action:** Define realism levels and safe transition rules.  
**Release gate:** Usability testing shows no recurring avoidable distress or confusion.  
**Evidence:** Test observations, settings specification, and reviewed visual guidelines.

## R10 — Accessibility failure

**Priority:** High  
**Owner:** UX/accessibility lead; Engineering lead  
**Support task:** UX, Visual & Accessibility

**Solution strategy**

1. Design keyboard and touch flows alongside mouse flows.
2. Expose all essential 3D information in semantic text and controls.
3. Add visible focus, scalable text, strong contrast, non-color cues, reduced motion, and captions/transcripts.
4. Provide alternative structure navigation through search, region trees, and lists.
5. Test with assistive technology and learners with disabilities.

**Immediate action:** Adopt accessibility requirements and prototype acceptance criteria.  
**Release gate:** Critical learner journeys pass the chosen accessibility standard and manual assistive-technology testing.  
**Evidence:** Automated results, manual report, issue remediation, and participant feedback.

## R11 — Privacy, minors, and excessive analytics

**Priority:** High  
**Owner:** Product owner; Privacy/legal reviewer  
**Support task:** Product, Market & Legal

**Solution strategy**

1. Decide the launch audience and minimum age before public registration.
2. Collect only data required for the learning experience.
3. Avoid personal health information and unnecessary precise identifiers.
4. Define consent, retention, export, correction, and deletion policies.
5. Separate essential operational data from optional product analytics.
6. Obtain jurisdiction-specific review for the actual launch markets.

**Immediate action:** Create a data inventory and age/audience decision memo.  
**Release gate:** Privacy notice, consent flows, data rights, retention, and vendor agreements are approved.  
**Evidence:** Data map, legal review, deletion/export test, and analytics configuration review.

## R12 — Account, publishing, and administrator security

**Priority:** High  
**Owner:** Engineering/security lead  
**Support task:** Architecture, Data & Security

**Solution strategy**

1. Use managed authentication and secure session handling.
2. Enforce least-privilege roles on the server.
3. Require multi-factor authentication for editors, reviewers, and administrators.
4. Separate draft, approval, and publish permissions.
5. Log privileged activity and sensitive content changes.
6. Apply rate limits, secure upload validation, secret management, dependency scanning, and incident-response procedures.
7. Use OWASP ASVS-derived verification requirements.

**Immediate action:** Produce the role model, threat model, and security-verification checklist.  
**Release gate:** Independent security review has no unresolved critical/high findings, and restore/incident procedures are tested.  
**Evidence:** Threat model, test report, audit logs, and remediation records.

## R13 — Offline and multi-device synchronization conflicts

**Priority:** Medium  
**Owner:** Architecture lead  
**Support task:** Architecture, Data & Security

**Solution strategy**

1. Make the server the canonical progress record while maintaining a local operation queue.
2. Give attempts and progress updates stable unique IDs so retries do not duplicate data.
3. Define conflict rules per data type: progress, bookmarks, preferences, drafts, and exam attempts.
4. Display offline and synchronization status.
5. Test interrupted uploads, clock differences, reinstallations, and simultaneous devices.

**Immediate action:** Write the sync-state model before offline features are designed.  
**Release gate:** Conflict and recovery test suites pass on multiple devices.  
**Evidence:** Sync specification and automated/manual recovery results.

## R14 — Cost growth and scalability

**Priority:** High  
**Owner:** Product owner; Architecture lead  
**Support task:** Architecture, Data & Security

**Solution strategy**

1. Model cost per registered user, active learner, study hour, and region download.
2. Track storage, bandwidth/CDN, database, authentication, monitoring, email, and support costs separately.
3. Use efficient caching and region-based assets without weakening content updates or privacy.
4. Set budget alerts and service quotas.
5. Load-test realistic learner behavior before a large launch.

**Immediate action:** Create low/base/high usage scenarios and cost-measurement requirements.  
**Release gate:** The business model supports the tested cost per active learner with acceptable margin or funding.  
**Evidence:** Cost dashboard, load-test report, and approved scaling thresholds.

## R15 — Vendor lock-in and poor maintainability

**Priority:** Medium/High  
**Owner:** Architecture lead; Product owner  
**Support task:** Architecture, Data & Security

**Solution strategy**

1. Use portable formats such as glTF/GLB and documented structured data.
2. Keep content, users, progress, and assets exportable.
3. Document architecture decisions, naming, deployment, and recovery.
4. Require automated tests and human-readable code review.
5. Avoid unnecessary provider-specific features until their benefit is demonstrated.

**Immediate action:** Identify which components must be portable and define export formats.  
**Release gate:** A competent new developer can set up, understand, test, and restore the project from documentation.  
**Evidence:** Onboarding test, exports, repository documentation, and recovery rehearsal.

## R16 — Product name and broader intellectual property

**Priority:** High  
**Owner:** Product owner; Trademark/IP counsel  
**Support task:** Product, Market & Legal

**Solution strategy**

1. Treat Body Atlas as temporary until formal clearance.
2. Conduct preliminary marketplace, domain, app-store, and trademark-database searches.
3. Obtain professional clearance in intended markets before major brand spending.
4. Track provenance and rights for brand assets, audio, illustrations, questions, and mnemonics.

**Immediate action:** Complete a preliminary collision report without filing or registration.  
**Release gate:** The final name and brand receive appropriate legal clearance.  
**Evidence:** Search report, counsel advice, and IP asset register.

## R17 — Localization and anatomical terminology errors

**Priority:** Medium  
**Owner:** Content lead; Localization specialist; Anatomy reviewer  
**Support task:** Medical & Anatomy Research

**Solution strategy**

1. Keep all text outside application code and connect it through stable IDs.
2. Distinguish preferred terms, official terms, synonyms, abbreviations, and search aliases.
3. Design layouts for longer text and right-to-left languages from the beginning.
4. Require specialist translation and medical review rather than unreviewed machine translation.

**Immediate action:** Define the terminology and localization data model, while keeping MVP language scope limited.  
**Release gate:** Every released language passes linguistic, medical, layout, search, and accessibility review.  
**Evidence:** Translation memory/glossary, reviewed strings, and device screenshots.

## R18 — App-store and platform-policy problems

**Priority:** Medium  
**Owner:** Mobile lead; Product owner; Legal/privacy reviewer  
**Support tasks:** Architecture, Data & Security; Product, Market & Legal

**Solution strategy**

1. Keep app-store distribution as a separate release project.
2. Revalidate current privacy, account deletion, payment, content, SDK, and review requirements immediately before native work.
3. Test the actual app package, not only the mobile browser experience.
4. Maintain a release checklist for both Apple and Google ecosystems.

**Immediate action:** Document decision criteria for when native packaging becomes worthwhile.  
**Release gate:** Store-specific compliance and device QA are complete before submission.  
**Evidence:** Current checklists, disclosures, test results, and submission records.

## R19 — Unsafe community or user-generated content

**Priority:** Future high risk  
**Owner:** Product owner; Trust/safety owner  
**Support task:** Product, Market & Legal

**Solution strategy**

1. Exclude public comments, messaging, and shared notes from the MVP.
2. Before introducing them, define reporting, moderation, blocking, appeals, copyright handling, retention, and minor-safety rules.
3. Staff the moderation workload before release rather than after abuse occurs.

**Immediate action:** Keep social features explicitly out of scope.  
**Release gate:** No social feature launches without an approved safety design and operating capacity.  
**Evidence:** Safety assessment, moderation procedures, staffing plan, and abuse tests.

## R20 — Business-model and customer mismatch

**Priority:** High  
**Owner:** Product owner  
**Support task:** Product, Market & Legal

**Solution strategy**

1. Choose a narrow first learner and buying hypothesis.
2. Interview and observe prospective learners before implementation commitment.
3. Test the problem, learning value, willingness to return, and willingness to pay separately.
4. Keep school administration, classroom reporting, and procurement requirements out of the individual MVP unless evidence changes the beachhead customer.
5. Compare individual subscription, one-time purchase, freemium, and institutional paths using realistic content and support costs.

**Immediate action:** Produce the target-persona and validation-experiment plan.  
**Release gate:** The MVP has a defined target customer, problem evidence, success metrics, and a plausible sustainability path.  
**Evidence:** Interview notes, prototype observations, experiment results, and written business-model decision.

## Cross-risk operating cadence

1. Review this register at every major product decision.
2. Update status, evidence links, owner, and next action.
3. Escalate any risk whose release gate lacks an accountable owner.
4. Do not downgrade risk based only on confidence; require evidence.
5. Add newly discovered risks rather than forcing them into an unrelated category.

## Initial ownership map

| Risk IDs | Primary persistent task |
|---|---|
| R01, R03, R08, R17 | Medical & Anatomy Research |
| R06, R07 | Learning Science & Assessment |
| R02, R03, R04 | 3D Assets & Licensing |
| R08, R09, R10 | UX, Visual & Accessibility |
| R04, R12, R13, R14, R15, R18 | Architecture, Data & Security |
| R11, R16, R18, R19, R20 | Product, Market & Legal |
| R05 and final decisions | Master & Product |
