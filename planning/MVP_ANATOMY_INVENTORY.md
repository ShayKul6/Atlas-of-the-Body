# Atlas of the Body — Exact MVP Anatomy Inventory

**Status:** Approved planning baseline; application construction remains on hold  
**Scope owner:** Medical & Anatomy Research  
**Date:** 2026-08-29  
**Terminology baseline:** FIPAT *Terminologia Anatomica*, second edition, version 2.07 (TA2 v2.07)  
**Product boundary:** Educational anatomy only; no diagnosis, treatment, patient-specific interpretation, or clinical decision support

## 1. Purpose and authority

This document freezes the anatomical content boundary for the MVP authorized in `BODY_ATLAS_SOURCE_OF_TRUTH.md`:

- A whole-body visual overview organized by region and system.
- Detailed bilateral anatomy of the pectoral girdle, shoulder complex, axilla, arm, elbow, and proximal radioulnar joint.
- Contextual anatomy outside that boundary only where it is necessary to avoid false attachment points, interrupted neurovascular pathways, or misleading movement explanations.
- No detailed distal forearm, distal radioulnar joint, wrist, or hand anatomy.

Every named item in the detailed inventory is a required content record. A required record does not automatically require its own mesh: the representation status below controls whether it must be independently selectable, grouped/contextual geometry, or a content-only relationship.

This is a planning and acceptance inventory, not medical publication approval. All records, meshes, and animations remain blocked by the human-review gates in Section 13.

## 2. Inventory legend and profile rules

### Representation status

- **3D-S — Selectable:** must have a stable laterality-aware ID and independently selectable 3D representation or, for an articulation, a medically reviewed interactive selection zone. It must support highlight, label, isolate where appropriate, and linkage to content.
- **3D-G — Grouped/context:** must be visually represented where needed, but does not require an independent selectable mesh in the MVP.
- **C — Content-only:** required as a graph relationship, hotspot, label, attachment, boundary, pathway, or explanation; no separate mesh is required.
- **Excluded:** not part of the MVP and must not be implied by truncated geometry or copy.

### Knowledge profiles

Foundation and Student/MED use the same anatomy and do not lock structures from one another.

- **Foundation core:** everyday plus anatomical name, pronunciation, location, structure type, essential function, one simple spatial or movement relationship, variation reminder, and a short retrieval question.
- **Foundation identify:** name, type, location, and parent/group relationship; advanced detail is omitted.
- **Student/MED full:** TA2 term and synonyms, attachments, actions, innervation, blood supply, drainage, spatial relationships, variants, commonly confused structures, and reviewed introductory clinical relevance where applicable.

The profile column describes explanation depth, not mesh access.

## 3. Frozen whole-body overview

The whole-body overview is orientation, not whole-body detailed instruction. Outside the detailed shoulder/arm slice, the MVP may select a region or system overview group but must not promise structure-by-structure completeness, mastery, or clinical detail.

### 3.1 Region categories

| Region category | Required overview subdivisions | MVP representation |
|---|---|---|
| Whole body | Anterior, posterior, left, right, superior, inferior orientation | 3D-G with orientation controls |
| Head | Head | Overview group only |
| Neck | Neck | Overview group only; lower cervical context may connect to the detailed slice |
| Trunk | Back, thorax, abdomen, pelvis/perineum | Overview groups only |
| Upper limb | Pectoral girdle, shoulder, axilla, arm, elbow, forearm, wrist, hand | Detailed only through elbow/proximal radioulnar joint; remaining subdivisions are overview groups |
| Lower limb | Gluteal region, thigh, knee, leg, ankle, foot | Overview groups only |

### 3.2 Anatomy-view categories

| Learner-facing view | Required overview content | Detail in MVP |
|---|---|---|
| Musculoskeletal | Composite bones, joints, ligaments, muscles, and tendons | Structure-level only in the detailed slice |
| Skeletal | Whole skeleton and major body regions | Structure-level only in the detailed slice |
| Circulatory | Heart plus major arterial and venous pathways as overview geometry | Structure-level only in the detailed slice |
| Nervous | Brain, spinal cord, and major peripheral pathways as overview geometry | Structure-level only in the detailed slice |
| Respiratory | Major respiratory organs as an overview group | No structure-level curriculum |
| Digestive | Major digestive organs as an overview group | No structure-level curriculum |
| Endocrine | Major endocrine organs as an overview group | No structure-level curriculum |
| Lymphatic/immune | Major lymphatic organs and pathways as an overview group | Axillary lymph nodes are contextual records only |
| Urinary | Major urinary organs as an overview group | No structure-level curriculum |
| Reproductive | Major reproductive anatomy as an overview group appropriate to the chosen reference model | No structure-level curriculum; representation remains a review question |
| Integumentary | External body/skin envelope | Context and orientation only |

Every overview group still requires a medically accurate label, source, reference-model statement, and visual review. It does not require the full detailed record used for the shoulder/arm slice.

## 4. Frozen detailed boundary

### Included core regions

- Pectoral girdle.
- Sternoclavicular and acromioclavicular connections.
- Shoulder complex and scapulothoracic functional articulation.
- Axilla.
- Arm.
- Elbow.
- Proximal radioulnar joint.

### Permitted context outside the boundary

- Manubrium, clavicular notch, first rib, and selected thoracic, rib, vertebral, chest, and back attachment surfaces.
- Lower cervical spinal nerve origins needed to show the conventional C5–T1 brachial plexus.
- Proximal radius, proximal ulna, and proximal portions of brachioradialis, pronator teres, and supinator needed for elbow or proximal radioulnar relationships.
- Distal continuations of major nerves and vessels may be shown as clearly marked continuation stubs, never as false endpoints.

Context geometry does not expand the taught region.

## 5. Bones and landmarks

| Required record(s) | Representation | Foundation | Student/MED |
|---|---|---|---|
| Clavicle; scapula; humerus; radius; ulna | 3D-S, bilateral | Core for clavicle, scapula, humerus; identify radius/ulna | Full regional relationships and attachments; detailed content on radius/ulna stops proximally |
| Clavicle: body, sternal end, acromial end | C hotspots | Core | Full |
| Clavicle: conoid tubercle, trapezoid line, subclavian groove | C hotspots | Identify | Full |
| Scapula: body, spine, acromion, coracoid process, glenoid cavity | C hotspots | Core | Full |
| Scapula: supraglenoid and infraglenoid tubercles, suprascapular notch, superior/medial/lateral borders, superior/inferior/lateral angles, subscapular/supraspinous/infraspinous fossae | C hotspots | Identify | Full |
| Humerus: head, anatomical neck, surgical neck, greater tubercle, lesser tubercle, intertubercular sulcus, shaft | C hotspots | Core for head, necks, tubercles, shaft | Full |
| Humerus: deltoid tuberosity, radial groove, medial/lateral supracondylar ridges, medial/lateral epicondyles, capitulum, trochlea, radial/coronoid/olecranon fossae | C hotspots | Core for epicondyles, capitulum, trochlea | Full |
| Proximal radius: head, neck, radial tuberosity | C hotspots | Core for head | Full |
| Proximal ulna: olecranon, coronoid process, trochlear notch, radial notch, ulnar tuberosity | C hotspots | Core for olecranon and trochlear notch | Full |
| Manubrium, clavicular notch, first rib, and selected vertebral/rib/chest/back attachment surfaces | 3D-G/C context | Identify only | Attachment and continuity context |

Landmarks are not separate meshes unless a later asset-quality review proves that separate geometry is necessary. They must remain searchable and focusable through labels/hotspots.

Sources: [OpenStax pectoral girdle](https://openstax.org/books/anatomy-and-physiology-2e/pages/8-1-the-pectoral-girdle), [OpenStax upper-limb bones](https://openstax.org/books/anatomy-and-physiology-2e/pages/8-2-bones-of-the-upper-limb).

## 6. Joints, cartilage, capsules, labrum, and bursae

| Required record(s) | Representation | Foundation | Student/MED |
|---|---|---|---|
| Sternoclavicular joint | 3D-S | Core | Full |
| Acromioclavicular joint | 3D-S | Core | Full |
| Glenohumeral joint | 3D-S | Core as “shoulder joint” | Full; preferred term “glenohumeral joint” |
| Scapulothoracic articulation | 3D-S selection zone; explicitly not a true synovial joint | Core movement concept | Full functional-articulation detail |
| Humeroulnar joint | 3D-S | Core within elbow | Full |
| Humeroradial joint | 3D-S | Core within elbow | Full |
| Proximal radioulnar joint | 3D-S | Core movement concept | Full within the proximal boundary |
| Sternoclavicular articular disc | 3D-S | Identify | Full |
| Glenoid labrum | 3D-S | Core stability concept | Full |
| Acromioclavicular disc, where present | C; reference-configuration note | Variation reminder | Full only after expert confirmation of represented configuration |
| Articular cartilage on included joint surfaces | 3D-G | Core joint concept | Full relationships |
| Glenohumeral capsule | 3D-S | Identify | Full; pose/thickness requires expert approval |
| Sternoclavicular, acromioclavicular, and elbow capsules | 3D-G/C | Identify | Attachment and stability relationships |
| Subacromial-subdeltoid bursa | 3D-S | Core | Full |
| Subscapular bursa/recess | C pending expert segmentation decision | Identify only | Full only if approved |

Sources: [OpenStax selected synovial joints](https://openstax.org/books/anatomy-and-physiology-2e/pages/9-6-anatomy-of-selected-synovial-joints), [NCBI glenohumeral anatomy](https://www.ncbi.nlm.nih.gov/books/NBK537018/).

## 7. Ligaments

| Required record(s) | Representation | Foundation | Student/MED |
|---|---|---|---|
| Anterior sternoclavicular; posterior sternoclavicular; interclavicular; costoclavicular ligaments | 3D-S individually | Identify as SC stabilizers | Full |
| Acromioclavicular ligament | 3D-S | Core | Full |
| Coracoclavicular ligament: conoid and trapezoid parts | 3D-S individually; grouped Foundation label allowed | Core as coracoclavicular ligament | Full components |
| Coracoacromial ligament | 3D-S | Core | Full |
| Coracohumeral ligament | 3D-S | Identify | Full |
| Superior, middle, and inferior glenohumeral ligaments/complex | 3D-S individually subject to pose review | Identify as capsular stabilizers | Full |
| Transverse humeral ligament/biceps-pulley concept | C only pending terminology and segmentation ruling | Identify relationship | Full terminology note after review |
| Ulnar collateral ligament complex | 3D-S; component granularity pending expert review | Core elbow stabilizer | Full approved components |
| Radial collateral ligament | 3D-S | Core elbow stabilizer | Full |
| Lateral ulnar collateral ligament | 3D-S | Identify | Full |
| Annular ligament of radius | 3D-S | Core | Full |
| Quadrate ligament | C; not required as a selectable MVP structure | Identify only | Optional advanced record after approval |

Sources: [NCBI acromioclavicular-joint anatomy](https://www.ncbi.nlm.nih.gov/books/NBK499858/), [OpenStax joint review](https://openstax.org/books/anatomy-and-physiology-2e/pages/9-chapter-review).

## 8. Muscles and tendons

### 8.1 Muscles

Every muscle and separately named head below is a required bilateral 3D-S record. Foundation may use grouped explanations, but each structure remains selectable.

| Group | Required 3D-S structures | Foundation | Student/MED |
|---|---|---|---|
| Axioappendicular/scapular positioning | Trapezius; latissimus dorsi; levator scapulae; rhomboid major; rhomboid minor; serratus anterior; pectoralis major; pectoralis minor; subclavius | Core: trapezius, serratus anterior, pectoralis major; identify remaining structures | Full attachments, actions, innervation, and relationships |
| Intrinsic shoulder/scapulohumeral | Deltoid; supraspinatus; infraspinatus; teres minor; subscapularis; teres major | Core for all; rotator-cuff group explicitly includes the four cuff muscles and excludes teres major | Full |
| Anterior arm | Biceps brachii long head; biceps brachii short head; brachialis; coracobrachialis | Core: biceps brachii and brachialis; identify heads/coracobrachialis | Full |
| Posterior arm | Triceps brachii long head; triceps brachii lateral head; triceps brachii medial head; anconeus | Core: triceps brachii; identify heads/anconeus | Full |
| Proximal context for elbow/proximal radioulnar joint | Brachioradialis; pronator teres; supinator | Core movement contributors | Full within included boundary |

Pronator quadratus is excluded because it lies outside the detailed boundary and accurate full pronation/supination teaching requires anatomy beyond the proximal radioulnar joint.

### 8.2 Separately identified tendons and aponeuroses

| Required record(s) | Representation | Foundation | Student/MED |
|---|---|---|---|
| Supraspinatus, infraspinatus, teres minor, and subscapularis tendons | 3D-S individually | Core as rotator-cuff tendons | Full attachment/interdigitation detail after review |
| Long-head biceps brachii tendon | 3D-S | Core course concept | Full reviewed relation to labrum, capsule, synovium, and intertubercular sulcus |
| Distal biceps tendon | 3D-S | Core | Full |
| Bicipital aponeurosis | 3D-S | Identify | Full |
| Pectoralis major tendon; latissimus dorsi tendon; teres major tendon; triceps tendon | 3D-S individually | Identify | Full |
| Short-head biceps/coracobrachialis proximal attachment region | C | Identify | Full attachment relationship |
| Deltoid insertional/aponeurotic components | C unless asset review requires separation | Identify | Full attachment relationship |
| Common flexor and common extensor origins | 3D-G/C elbow context | Identify | Grouped origin relationship only |
| Tendon-to-muscle and tendon-to-bone interfaces | C relationships | Core concept | Full |

Source: [OpenStax muscles of the pectoral girdle and upper limb](https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs), [NCBI glenohumeral anatomy](https://www.ncbi.nlm.nih.gov/books/NBK537018/).

## 9. Nerves

Every 3D-S nerve must have a medically reviewed course and a visible continuation rule at the slice boundary.

| Required record(s) | Representation | Foundation | Student/MED |
|---|---|---|---|
| Ventral rami C5, C6, C7, C8, T1 | 3D-S from contextual origins | Group as brachial-plexus roots | Full; conventional values clearly marked as variable |
| Superior, middle, and inferior trunks | 3D-S | Group as brachial plexus | Full |
| Anterior and posterior divisions of each trunk | 3D-S | Identify as divisions | Full |
| Lateral, medial, and posterior cords | 3D-S | Identify as cords | Full relationship to axillary artery |
| Dorsal scapular; long thoracic; suprascapular; nerve to subclavius | 3D-S | Identify parent and destination | Full |
| Lateral pectoral; medial pectoral; upper subscapular; lower subscapular; thoracodorsal nerves | 3D-S | Identify parent and destination | Full |
| Axillary; musculocutaneous; median; ulnar; radial nerves | 3D-S | Core major nerves | Full |
| Medial cutaneous nerve of arm; medial cutaneous nerve of forearm; lateral cutaneous nerve of forearm; relevant radial cutaneous branches in the arm | 3D-S | Identify sensory role | Full |
| Intercostobrachial nerve | 3D-S context; explicitly not a brachial-plexus branch | Identify sensory context | Full |
| Spinal accessory nerve and reviewed cervical contributions to trapezius/levator scapulae | 3D-G/C context | Identify | Full relationship notes |
| Supraclavicular/infraclavicular branch groupings | C taxonomy | Identify | Full classification |
| Dermatomes and major cutaneous territories | C overlays; not anatomical meshes | Concept only | Full after convention is selected and reviewed |

Source: [NCBI brachial-plexus review](https://www.ncbi.nlm.nih.gov/books/NBK531473/).

## 10. Arteries

| Required record(s) | Representation | Foundation | Student/MED |
|---|---|---|---|
| Distal subclavian artery | 3D-S context | Identify continuity | Full |
| Axillary artery, with first, second, and third parts represented as one continuous vessel with three content segments | 3D-S | Core | Full parts and relationships |
| Superior thoracic artery | 3D-S | Identify as branch | Full |
| Thoracoacromial trunk and clavicular, acromial, deltoid, and pectoral branches where the reference model supports them | 3D-S trunk; branches 3D-S after expert/asset verification | Identify trunk | Full |
| Lateral thoracic artery | 3D-S | Identify as branch | Full |
| Subscapular artery; circumflex scapular artery; thoracodorsal artery | 3D-S individually | Identify | Full |
| Anterior and posterior circumflex humeral arteries | 3D-S individually | Identify shoulder supply | Full |
| Brachial artery | 3D-S | Core | Full |
| Deep artery of arm/profunda brachii | 3D-S | Identify | Full |
| Superior and inferior ulnar collateral arteries | 3D-S | Identify | Full |
| Radial and ulnar arteries at and immediately distal to the cubital fossa | 3D-S with continuation stubs | Core bifurcation concept | Full within boundary |
| Suprascapular and dorsal scapular arteries | 3D-S context | Identify | Full |
| Recurrent arteries and complete scapular/elbow anastomoses | C only; not required 3D-S in MVP | Concept only | Relationship records if used in content |

The reference configuration must not imply that the selected branching pattern is universal.

Sources: [NCBI axillary artery](https://www.ncbi.nlm.nih.gov/books/NBK482174/), [NCBI brachial artery](https://www.ncbi.nlm.nih.gov/books/NBK537145/).

## 11. Veins

| Required record(s) | Representation | Foundation | Student/MED |
|---|---|---|---|
| Subclavian vein; axillary vein | 3D-S | Core drainage route | Full |
| Paired brachial veins/venae comitantes | 3D-S as paired vessels | Identify deep route | Full |
| Cephalic vein; basilic vein | 3D-S | Core superficial routes | Full |
| Median cubital vein | 3D-S only if present in the approved reference configuration | Core; explicitly variable | Full |
| Median antebrachial vein | C/optional contextual geometry; explicitly variable | Variation reminder | Full variant record if represented |
| Major superficial/deep communications | C relationships | Concept only | Full |
| Deep tributaries and tributaries corresponding to major shoulder arteries | 3D-G/C unless individually approved | Identify | Full drainage relationships |

Sources: [NCBI upper-limb veins](https://www.ncbi.nlm.nih.gov/books/NBK546676/), [NCBI venous drainage review](https://www.ncbi.nlm.nih.gov/books/NBK27370/).

## 12. Required content-only relationships and supporting context

The following are required graph records even when they are not separate selectable structures:

### Spatial and pathway relationships

- Clavicle connects the upper limb to the axial skeleton through the sternoclavicular joint.
- Scapula and clavicle move as a coordinated pectoral-girdle system.
- Humeral head articulates with the glenoid cavity.
- Rotator-cuff tendons blend with and reinforce the glenohumeral capsule.
- Long-head biceps tendon relates to the superior labrum and courses through the joint region and intertubercular sulcus; exact wording requires expert approval.
- Axillary nerve and posterior circumflex humeral vessels relate to the surgical neck and quadrangular space.
- Radial nerve and profunda brachii relate to the posterior humerus/radial groove.
- Ulnar nerve passes posterior to the medial epicondyle.
- Median nerve changes its relation to the brachial artery along the arm.
- Musculocutaneous nerve passes through coracobrachialis and continues as the lateral cutaneous nerve of the forearm.
- Brachial-plexus cords are named by their relation to the axillary artery.
- Cephalic vein ascends through the deltopectoral groove.
- Basilic and brachial veins contribute to the axillary vein.
- Arm fascia and intermuscular septa define anterior and posterior compartments.

### Supporting context records

- Axilla and cubital fossa boundaries.
- Quadrangular space, triangular space, and triangular interval.
- Deltopectoral groove/triangle.
- Axillary sheath.
- Clavipectoral, deltoid, pectoral, scapular, and brachial fascia.
- Medial and lateral intermuscular septa and arm compartments.
- Axillary lymph-node groups.
- Major cutaneous nerve territories and dermatomes after a convention is approved.

These are C or 3D-G in the MVP unless a later medical-and-asset review explicitly promotes one to 3D-S without adding a new taught region.

### Required movement relationships

- Scapular elevation/depression, protraction/retraction, and upward/downward rotation.
- Student/MED records for scapular tilt and internal/external rotation.
- Glenohumeral flexion/extension, abduction/adduction, medial/lateral rotation, horizontal abduction/adduction, and circumduction as a composite.
- Elbow flexion/extension.
- Proximal radioulnar participation in pronation/supination, with an explicit note that full forearm motion also requires excluded distal anatomy.
- Multi-muscle contributor records for every movement; no universal “prime mover” claim without position, loading, and evidence context.

This inventory requires the relationships, not a specific animation set. Every animation proposed later requires separate kinematic and medical approval and must not use a rigid universal 2:1 scapulohumeral ratio. Sources: [scapulohumeral-rhythm review](https://pmc.ncbi.nlm.nih.gov/articles/PMC4935167/), [systematic review/meta-regression](https://pmc.ncbi.nlm.nih.gov/articles/PMC12398250/).

## 13. Laterality and reference-body assumptions

### Frozen rules

- Both left and right sides are required.
- Every paired anatomical entity has one concept-level record and two laterality-specific records or instances linked by stable internal IDs.
- Internal IDs remain independent of English/Latin labels, TA2 editions, filenames, mesh-node names, and vendors.
- Shared educational prose may be reused where medically equivalent, but laterality-specific geometry, relationships, labels, questions, and errors remain distinguishable.
- One side may not be assumed medically correct merely because it is a mirrored copy. Both sides require structure-by-structure visual and relationship validation.
- The reference model is described as a **reference configuration**, never “normal anatomy.”
- Variants are separate structured records and are not synonymous with pathology.
- The initial pose is standard anatomical position unless a reviewed lesson or animation declares another pose.
- Geometry may be artist-constructed or derived from source data only if its provenance and license are documented; the inventory does not approve a vendor or asset.

### Assumptions requiring human resolution before asset acceptance

- Reference age range and skeletal maturity.
- Sex-related internal anatomy and external phenotype represented by the whole-body overview.
- Whether geometry represents one individual, an average, or a composite.
- Which structures differ between sides and whether either side was mirrored during production.
- Which common variants are visible in the selected reference configuration.
- Reference posture details, joint angles, scapular resting position, and soft-tissue deformation.

Sources: [evidence-based anatomy](https://pmc.ncbi.nlm.nih.gov/articles/PMC4282349/), [anatomical-variation teaching review](https://pmc.ncbi.nlm.nih.gov/articles/PMC8117423/), [representation-gap study](https://pubmed.ncbi.nlm.nih.gov/38695348/).

## 14. Explicit exclusions

- Detailed forearm compartments, muscles, tendons, nerves, and vessels beyond the proximal context explicitly listed above.
- Pronator quadratus.
- Interosseous membrane as a detailed/selectable structure.
- Distal radioulnar joint.
- Wrist, carpal bones, carpal joints, retinacula, and carpal tunnel.
- Hand bones, joints, muscles, tendons, nerves, vessels, fascia, and spaces.
- Complete scapular and elbow anastomosis meshes.
- Separately selectable recurrent arteries unless a future approved scope change adds them.
- Detailed lymphatic pathways; axillary lymph nodes remain context records.
- Detailed skin, surface anatomy, imaging, variants, pathology, injury, or postoperative anatomy as independent 3D asset sets.
- Full-body structure-level curriculum outside the detailed slice.
- Range-of-motion reference values until population, pose, and measurement method are approved.
- A complete pronation/supination animation that could imply the excluded distal anatomy is unnecessary.
- Any patient-specific, diagnostic, treatment, rehabilitation, or clinical-decision function.

Adding an excluded item requires an explicit scope decision, a cost/performance tradeoff, source and review ownership, and source-of-truth update.

## 15. Unresolved expert questions

These questions do not reopen the region boundary; they determine accurate representation within it.

1. What age range, skeletal maturity, sex-related anatomy, external phenotype, and provenance define the reference model?
2. Are both sides independently modeled and validated, or is any geometry mirrored?
3. Exactly how much neck, thorax, back, radius, ulna, and proximal forearm geometry is necessary to prevent false attachments and endpoints?
4. Which sternoclavicular and acromioclavicular disc configuration does the reference model show?
5. What capsule pose and thickness are defensible, and how should the inferior glenohumeral complex change with pose?
6. Should elbow collateral complexes or any glenohumeral structures be subdivided beyond the records frozen here?
7. Should the transverse humeral ligament remain terminology-only or be represented as part of a reviewed biceps-pulley model?
8. Is the subscapular bursa/recess sufficiently stable and useful to model?
9. What origin/insertion granularity and tendon interdigitation are medically defensible in the chosen mesh?
10. What exact wording describes the long-head biceps tendon relative to capsule, synovium, labrum, and sulcus?
11. Which movements will eventually be animated, and what reviewed kinematic model will govern scapular/clavicular contributions?
12. What brachial-plexus granularity remains legible on phone-sized displays, and which root/branch variations need variant records?
13. Which arterial branching and superficial venous configuration will serve as the reference, and how will visible variation be disclosed?
14. Where will nerves and vessels terminate or continue at the slice boundary without suggesting false endpoints?
15. Which dermatome and cutaneous-territory convention will be used?
16. Which supporting fascia, compartments, named spaces, lymph nodes, and surface/imaging landmarks must be promoted from content-only to selectable after asset review?
17. Which reviewer credentials qualify approval for regional anatomy, biomechanics, clinical notes, imaging, and mesh/animation correspondence?
18. Who has final medical authority when anatomist, clinician, curriculum expert, and 3D artist disagree?

## 16. Medical review and release gates

| Gate | Required evidence | Pass condition |
|---|---|---|
| A. Terminology and identity | Stable internal ID, TA2 v2.07 identifier/term where applicable, synonyms, type, region, system, laterality, and profile labels | 100% of required records complete; terminology reviewer approves conflicts |
| B. Claim provenance | Claim-level citations to approved source classes with edition/version and pinpoint location | Every identity, attachment, relationship, action, innervation, supply, drainage, variation, and clinical statement traceable |
| C. Anatomical content review | Named qualified anatomist decision and resolved comments | Every MVP record and content-only relationship approved; author cannot self-approve |
| D. Mesh mapping | Record-to-mesh/selection-zone mapping, side, pose, attachment, course, visibility group, asset version, and visual comparison | 100% mapping completeness; no swapped laterality, merged required structures, false attachments, or false pathway endpoints |
| E. Animation/pose review | Kinematic rationale, joint contributions, movement participants, range assumptions, pose/animation version, and expert decision | Every released animation approved; representative limitations disclosed; no rigid universal scapulohumeral ratio |
| F. Profile equivalence | Foundation and Student/MED text mapped to the same underlying approved facts | Educational reviewer and anatomist confirm simplification has not changed meaning |
| G. Reference configuration and variation | Provenance statement, age/sex-related/posture assumptions, bilateral-production method, visible variants, and limitations | Named expert approves learner-facing statement; model is never called universal or normal |
| H. Clinical boundary | Separate clinician review for every fictional lesion, injury, imaging, examination, or functional-deficit note | Clinical content remains generic, fictional, educational, and non-diagnostic |
| I. Release-set integrity | Approved content version, mesh version, animation version, questions/lessons, and downstream dependency list | Tested versions are locked together; no orphaned or superseded mapping |
| J. Correction readiness | Severity rules, error-report route, reviewer ownership, correction log, and affected-content traceability | Major errors can block/withdraw content and trigger full re-review |

Release remains blocked unless 100% of this inventory has approved medical records and every 3D-S item has a verified bilateral mesh or approved selection-zone mapping.

## 17. Established authoritative sources

- [FIPAT/IFAA terminology status](https://ifaa.net/committees/anatomical-terminology-fipat/fipat-ifaa-terminologies/)
- [TA2 publication, guide, and version](https://libraries.dal.ca/Fipat/ta2.html)
- [HAPS Anatomy & Physiology Learning Outcomes](https://www.hapsweb.org/wp-content/uploads/2024/09/AP-Learning-Outcomes-PDF.pdf)
- [Anatomical Society core regional anatomy syllabus](https://pmc.ncbi.nlm.nih.gov/articles/PMC4694160/)
- [OpenStax Anatomy and Physiology 2e](https://openstax.org/details/books/anatomy-and-physiology-2e)
- [NCBI glenohumeral anatomy](https://www.ncbi.nlm.nih.gov/books/NBK537018/)
- [NCBI brachial-plexus anatomy](https://www.ncbi.nlm.nih.gov/books/NBK531473/)
- [NCBI axillary artery anatomy](https://www.ncbi.nlm.nih.gov/books/NBK482174/)
- [NCBI brachial artery anatomy](https://www.ncbi.nlm.nih.gov/books/NBK537145/)
- [NCBI upper-limb venous anatomy](https://www.ncbi.nlm.nih.gov/books/NBK546676/)
- [Evidence-based anatomy and variation](https://pmc.ncbi.nlm.nih.gov/articles/PMC4282349/)
- [Anatomical-variation teaching review](https://pmc.ncbi.nlm.nih.gov/articles/PMC8117423/)

## 18. Change control

This inventory is frozen for MVP planning. A requested addition must identify:

1. Which existing MVP item will be removed, delayed, or made less detailed.
2. The learner objective it uniquely serves.
3. Required 3D, content, performance, licensing, and review work.
4. A named medical reviewer and authoritative source path.
5. An explicit product-owner decision recorded in the source of truth.

Editorial clarification, corrected terminology, or a stricter exclusion may be made through the documented content-review workflow. Any new taught region, selectable structure, or clinical function is a scope change.
