# Medical Review — Whole-Body Foundation Content

**Reviewed file:** `technical-proof/public/data/foundation-content.json`

**Review date:** 2026-08-29

**Records reviewed:** 33 total — 16 muscle groups and 17 bone groups

**Reviewer:** Codex medical-content audit; not a qualified human anatomy sign-off

**Decision:** **HOLD FOR QUALIFIED HUMAN ANATOMY REVIEW**

## Executive finding

The draft is generally clear, welcoming, and free of diagnostic or treatment advice. Most statements are directionally accurate for adult beginners. It is not publication-ready:

- **6 records require substantive revision** before human approval.
- **15 records need smaller wording or scope clarifications.**
- **12 records are acceptable as beginner drafts**, still subject to human anatomy and mesh-mapping approval.
- **All 33 records require qualified human anatomy review.** The JSON has a global warning but no claim-level citations, reviewer identity, review date, terminology decision, or content-to-mesh verification.

The grouped assets are the main medical risk: one sentence can incorrectly imply that every member of a muscle group performs the same action.

### Status legend

- **R — Revise:** misleading or materially incomplete as written; do not approve unchanged.
- **C — Clarify:** broadly accurate but should be made more precise or beginner-friendly.
- **A — Acceptable draft:** no material error found; human approval is still required.
- **Human review:** every row below is **required**.

## Highest-priority corrections

1. **Pelvis mapping is incomplete/mislabeled.** The manifest maps “Pelvis” to the hip bones and sacrum, but a bony pelvis also includes the coccyx. Either add the coccyx or label the rendered group precisely and disclose the omission. [OpenStax: pelvic girdle and pelvis](https://openstax.org/books/anatomy-and-physiology-2e/pages/8-3-the-pelvic-girdle-and-pelvis)
2. **Grouped muscle actions are overgeneralized.** The triceps shoulder action belongs to the long head; rotator-cuff members have different actions; gluteal actions differ among maximus, medius, and minimus; and “Obliques” maps only to external abdominal oblique geometry.
3. **Hand bones are credited with touch.** Bones provide the framework for grip and manipulation; touch sensation depends primarily on skin receptors and nerves.
4. **“Whole-body” muscle coverage needs a visible limitation statement.** The muscle manifest itself identifies latissimus dorsi, rectus abdominis, and erector spinae as insufficiently mapped. Do not present the 16 groups as a complete whole-body muscle atlas.
5. **Governance metadata is missing.** Broad chapter links are not claim-level provenance. Each claim needs a pinpoint source, version, named reviewer, decision/date, and verified mapping to the geometry before release.

## Record-by-record findings

### Muscles — 16 records

| ID | Status | Finding and required action |
|---|---|---|
| `aot-muscle-pecs` | C | Manifest maps this to **pectoralis major**, so the actions are broadly correct. Use “Pectoralis major” as the primary display term, retain “pecs” as an alias, and replace “upper arm bone” with “humerus” after introducing the term. |
| `aot-muscle-biceps` | C | Elbow flexion and forearm supination are accurate. Replace the awkward “turning a key palm-up” example with “turning the palm upward,” and clarify that the two heads attach proximally to the scapula near the shoulder. |
| `aot-muscle-triceps` | **R** | Elbow extension is correct, but only the **long head** crosses the shoulder and assists extension/adduction of the arm. Rewrite so the whole triceps group is not assigned a shoulder action. |
| `aot-muscle-deltoids` | C | Abduction is correct, but forward, backward, and rotational actions depend on anterior, middle, and posterior fiber regions. Replace the vague “assists ... rotational movement” with a short fiber-specific qualification. |
| `aot-muscle-traps` | C | Scapular stabilization, elevation/retraction, and upward rotation are appropriate. Replace “proud posture” with neutral wording such as “drawing the shoulder blades toward the spine.” |
| `aot-muscle-obliques` | **R** | The manifest maps only **external abdominal oblique**, while the common name and pronouns imply both internal and external obliques. Rename the record or map both layers; then state side-specific rotation only after reviewer approval. |
| `aot-muscle-serratus` | A | Protraction, holding the scapula against the thoracic wall, and contribution to overhead elevation are appropriate. Human reviewer should confirm wording that makes upward rotation a coordinated action with trapezius rather than a solo action. |
| `aot-muscle-rhomboids` | C | Retraction and stabilization are accurate. Neutralize the posture example; optional Foundation detail may mention downward rotation without implying that posture has one ideal form. |
| `aot-muscle-rotator-cuff` | **R** | Stabilization is accurate, but “the start of arm elevation” can imply that all four muscles initiate elevation. State that the group stabilizes; supraspinatus assists initiation of abduction, while infraspinatus, teres minor, and subscapularis have different rotational roles. [OpenStax: pectoral-girdle and upper-limb muscles](https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs) |
| `aot-muscle-forearms` | C | The broad description is acceptable for a grouped asset. Explicitly say “many forearm muscles” so learners do not infer that every member acts on wrist, digits, thumb, and rotation. |
| `aot-muscle-glutes` | **R** | The group’s actions are distributed: maximus mainly extends the hip, while medius/minimus are major abductors and pelvic stabilizers. Replace “three layers” with “three main muscles” and avoid assigning all actions to each member. |
| `aot-muscle-quadriceps` | A | Knee extension and rectus femoris hip flexion are accurately distinguished. Human reviewer should confirm the shared quadriceps-tendon wording against the displayed geometry. |
| `aot-muscle-hamstrings` | C | Knee flexion and hip extension are suitable group-level concepts, but the short head of biceps femoris does not cross the hip. Use “most hamstring components also help extend the hip.” |
| `aot-muscle-calves` | C | Plantarflexion and propulsion are appropriate. Consider noting that gastrocnemius also crosses the knee and that soleus has an important postural role; do not imply identical actions. |
| `aot-muscle-hip-flexors` | C | The manifest represents **iliopsoas**, not every hip flexor. Rename the primary display term to “Iliopsoas” with “major hip flexor” as beginner text; qualify trunk flexion as occurring when the femur is fixed. |
| `aot-muscle-adductors` | C | Adduction and pelvic stabilization are suitable. State that this grouped mesh represents adductor longus, brevis, and magnus rather than the entire functional adductor set. |

### Bones — 17 records

| ID | Status | Finding and required action |
|---|---|---|
| `aot-bone-skull` | C | Broadly accurate. “The mandible is the only freely movable skull bone” is clearer than “major movable exception”; ensure the separate mandible mesh is not double-counted visually. |
| `aot-bone-mandible` | A | Support of lower teeth, chewing-muscle attachment, temporomandibular movement, and size/strength statement are suitable for Foundation. |
| `aot-bone-spine` | C | Support, protection, load transfer, and segmental movement are appropriate. Clarify that the adult column includes separate cervical/thoracic/lumbar vertebrae plus fused sacrum and coccyx. [OpenStax: vertebral column](https://openstax.org/books/anatomy-and-physiology-2e/pages/7-3-the-vertebral-column) |
| `aot-bone-ribs` | A | Protection, respiratory movement, and direct/indirect costal-cartilage connection are suitable. Minor grammar: paired ribs “form,” not “forms,” if the subject is plural. |
| `aot-bone-sternum` | A | Function, respiratory movement, and three-part description are suitable. |
| `aot-bone-pelvis` | **R** | The label “Pelvis” is broader than the mapped hip bones and sacrum; the coccyx is missing. Correct the mesh group or label it “hip bones and sacrum shown.” The statement about ilium/ischium/pubis describes each hip bone, not the entire pelvis. |
| `aot-bone-clavicles` | A | Bracing, force transfer, overhead movement, and the sternoclavicular connection to the axial skeleton are appropriate. |
| `aot-bone-scapulae` | C | Socket/attachment and mobility concepts are appropriate. Prefer “glides over the rib cage as part of the shoulder complex” and explain that this is a functional articulation, not a true synovial joint. |
| `aot-bone-humeri` | A | Lever, shoulder/elbow participation, and proximal/distal articulations are appropriate for Foundation. |
| `aot-bone-radii` | C | Location and load transfer are appropriate. “Moves around and across the ulna during pronation and supination” is more accurate than a simple rotation-around statement. [OpenStax: upper-limb bones](https://openstax.org/books/anatomy-and-physiology-2e/pages/8-2-bones-of-the-upper-limb) |
| `aot-bone-ulnae` | A | Elbow hinge contribution, forearm stability, and olecranon statement are appropriate; define “olecranon” in plain language when first used. |
| `aot-bone-hands` | **R** | Remove “touch” as a function of bones. Use: “Forms a mobile framework for grip and precise manipulation.” Sensory touch belongs to skin receptors and nerves. |
| `aot-bone-femora` | A | Weight transfer, lever function, hip/knee participation, and longest-bone statement are suitable. |
| `aot-bone-patellae` | A | Protection and improved quadriceps leverage are appropriate. Define “sesamoid” in plain language, for example “a bone that develops within a tendon.” |
| `aot-bone-tibiae` | A | Weight bearing and knee/ankle participation are appropriate. Define “medial” as “toward the body’s midline.” |
| `aot-bone-fibulae` | A | Muscle attachment, lateral-ankle stability, limited weight bearing, and small relative motion are suitable. |
| `aot-bone-feet` | C | Bones contribute to support, arches, balance, and propulsion, but do not act alone. Use “forms the framework” and acknowledge that joints, ligaments, fascia, and muscles also maintain the arches and control push-off. |

## Important omissions and presentation safeguards

1. **Coverage disclosure:** show “selected major structures for orientation; not a complete anatomy set.” This is required because the manifests group many structures and explicitly list unmapped muscle gaps.
2. **Named muscle gaps:** latissimus dorsi, rectus abdominis, and erector spinae are recorded as insufficiently mapped. Do not claim complete trunk or whole-body muscle coverage until resolved.
3. **Reference configuration:** add a visible statement that the model is one reference configuration, not universal or “normal” anatomy; state known omissions and whether left/right geometry is independently validated.
4. **Beginner glossary:** define or pair plain-language equivalents with `anatomical position`, `glenoid cavity`, `olecranon`, `sesamoid`, `medial`, `iliopsoas`, `plantarflexion`, `pronation`, and `supination` wherever they appear in the interface.
5. **Group/member distinction:** grouped assets must name included members and distinguish which member performs which action when actions differ.
6. **Per-record provenance:** add source version and pinpoint section, author, reviewer credentials, decision/date, content version, and mesh-map version. Three broad source links at file level are insufficient for release.

## Human anatomy review requirements

**All 33 records require qualified human review before learner exposure.** In addition:

- The **six R records** must be rewritten before sign-off.
- A qualified anatomist must verify every statement against the exact grouped geometry and included members.
- The pelvis and all grouped muscle records require explicit content-to-mesh review.
- Any movement animation requires a separate anatomy/biomechanics review; approval of this text does not approve animation.
- Review must be recorded per content version, not only through the global `reviewStatus` string.

## Established review sources

- [OpenStax: muscles of the pectoral girdle and upper limbs](https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs)
- [OpenStax: appendicular muscles of the pelvic girdle and lower limbs](https://openstax.org/books/anatomy-and-physiology-2e/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs)
- [OpenStax: vertebral column](https://openstax.org/books/anatomy-and-physiology-2e/pages/7-3-the-vertebral-column)
- [OpenStax: upper-limb bones](https://openstax.org/books/anatomy-and-physiology-2e/pages/8-2-bones-of-the-upper-limb)
- [OpenStax: pelvic girdle and pelvis](https://openstax.org/books/anatomy-and-physiology-2e/pages/8-3-the-pelvic-girdle-and-pelvis)
- Project medical-source policy: `research/MEDICAL_AND_ANATOMY_FOUNDATION.md`

## Final disposition

**Not approved for publication.** Revise the six R records, add the coverage/reference-model disclosures, attach per-record provenance, then obtain qualified human anatomy and content-to-mesh approval for all 33 records.
