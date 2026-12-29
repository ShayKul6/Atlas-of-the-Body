# Body Atlas — Medical and Anatomical Foundation Memo

**Status:** Research recommendation for master-task adoption  
**Research date:** 28 August 2026  
**Scope:** Whole-body overview and detailed shoulder-and-arm vertical slice  
**Boundary:** Educational anatomy only; not diagnosis, treatment, or patient-specific guidance

## Executive summary

Body Atlas should adopt the following foundation before development:

1. Use **FIPAT Terminologia Anatomica, second edition (TA2), version 2.07** as the frozen naming baseline. It is the latest terminology formally approved by the IFAA General Assembly. The newer **Terminologia Anatomica Humana (TAH)** remains provisional and should be monitored, but not silently substituted until formally approved and reviewed. Sources: [FIPAT/IFAA terminology status](https://ifaa.net/committees/anatomical-terminology-fipat/fipat-ifaa-terminologies/), [TA2 publication and licensing](https://libraries.dal.ca/Fipat/ta2.html), [provisional TAH status](https://ifaa.unifr.ch/Public/TNAEntryPage/prop/LogTNAPublic.html).
2. Keep the app’s internal structure IDs independent of FIPAT, textbooks, mesh vendors, and languages. Map each Body Atlas ID to a versioned TA2 identifier, preferred term, synonyms, regional classification, system memberships, relationships, laterality, sources, content versions, and mesh nodes.
3. Treat anatomy as an interconnected **region × system × entity-type graph**, not a single tree. “Musculoskeletal” can remain a learner-facing view, but the underlying record must distinguish skeletal, articular, muscular, fascial, neural, arterial, venous, and lymphatic structures.
4. Define the vertical slice as the **pectoral girdle, shoulder complex, axilla, arm, elbow, and proximal radioulnar joint**, with contextual portions of the neck, thorax, back, radius, and ulna where required to show origins, insertions, neurovascular continuity, or movement. Detailed forearm, wrist, and hand anatomy should remain outside the MVP unless the master task changes scope.
5. Model the shoulder as a coordinated complex. Arm elevation must not be shown as rotation of the humerus alone: sternoclavicular, acromioclavicular, scapulothoracic, and glenohumeral motions contribute. The familiar fixed 2:1 “scapulohumeral rhythm” is an instructional approximation, not a universal kinematic law; modern evidence finds substantial nonlinear and interindividual variability. Sources: [review of scapulohumeral rhythm](https://pmc.ncbi.nlm.nih.gov/articles/PMC4935167/), [systematic review and meta-regression](https://pmc.ncbi.nlm.nih.gov/articles/PMC12398250/).
6. Present one initial model as a **reference configuration**, never as “the normal body.” Store variants separately from pathology, teach early that variation is expected, and state the reference model’s age range, sex-related anatomy, laterality, pose, and representational limitations. Anatomy-education literature finds both widespread structural variation and demographic underrepresentation in traditional resources. Sources: [evidence-based anatomy](https://pmc.ncbi.nlm.nih.gov/articles/PMC4282349/), [variation-teaching review](https://pmc.ncbi.nlm.nih.gov/articles/PMC8117423/), [representation-gap study](https://pubmed.ncbi.nlm.nih.gov/38695348/).
7. Require claim-level provenance and two distinct checks before publication: **content-to-source verification** and **content-to-mesh/animation verification**. Every MVP structure and relationship requires named expert approval.
8. Keep clinical context short, generic, anatomy-centered, and fictional. Do not accept symptoms, estimate diagnoses, recommend treatment, or imply that the app can assess a real person. FDA examples explicitly distinguish general educational tools from software intended to diagnose or treat, but the final intended-purpose language still requires legal/regulatory review in each launch market. Sources: [FDA educational-software examples](https://www.fda.gov/medical-devices/device-software-functions-including-mobile-medical-applications/examples-software-functions-are-not-medical-devices), [FDA software policy](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/policy-device-software-functions-and-mobile-medical-applications).

## 1. Recommended medical-source policy

### 1.1 Source hierarchy

Use sources in this order:

| Tier | Purpose | Approved source classes |
|---|---|---|
| 1 | Official names and terminology status | FIPAT/IFAA TA2; TNA for specialist neuroanatomy where applicable |
| 2 | Canonical descriptive and regional anatomy | Current comprehensive references, led by *Gray’s Anatomy*, 43rd edition, and *Moore’s Clinically Oriented Anatomy*, 10th edition |
| 3 | Visual cross-checking | A current professionally edited atlas, such as *Netter Atlas of Human Anatomy*, 9th edition; donor, surgical, and radiologic images where rights permit |
| 4 | Curriculum scope | HAPS outcomes; Anatomical Society core syllabi; relevant official examination blueprints |
| 5 | Variants, disputed anatomy, and biomechanics | Systematic reviews, meta-analyses, high-quality primary studies, and a specialist variation reference |
| 6 | Beginner drafting and open verification | Institutionally produced open resources such as OpenStax; never the sole source for disputed or clinically consequential claims |
| 7 | Clinical/regulatory context | Government agencies, professional societies, clinical guidelines, and qualified clinician review |

Current reference editions verified for this memo are [*Gray’s Anatomy*, 43rd edition](https://shop.elsevier.com/books/grays-anatomy/standring/978-0-443-12478-5), [*Moore’s Clinically Oriented Anatomy*, 10th edition](https://shop.lww.com/Moore-s-Clinically-Oriented-Anatomy/p/9781975241629), [*Netter Atlas of Human Anatomy*, 9th edition](https://www.us.elsevierhealth.com/netter-atlas-of-human-anatomy), and [*Bergman’s Comprehensive Encyclopedia of Human Anatomic Variation*](https://onlinelibrary.wiley.com/doi/book/10.1002/9781118430309).

Wikipedia, unsourced websites, commercial study blogs, user submissions, and generative-AI output must not be authoritative sources. They may help discover terminology or candidate sources, but every resulting claim must be verified independently.

### 1.2 Terminology policy

#### Sourced facts

- FIPAT develops the international standard terminology for human anatomical sciences. TA2 was published in 2019 and approved by the IFAA General Assembly in 2020. [FIPAT](https://libraries.dal.ca/Fipat/ta2.html).
- TA2 distinguishes official Latin terms, English equivalents, synonyms, related terms, and unique identifiers. [TA2 user guide](https://fipat.library.dal.ca/wp-content/uploads/2021/08/FIPAT-TA2-Front-Matter.pdf).
- TA2 generally represents right-left pairs through a generic singular term. Sexually dimorphic or sex-specific entities receive explicit notation.
- TAH is under active development and was still awaiting final IFAA approval in the current official material reviewed. [TAH status](https://ifaa.unifr.ch/Public/TNAEntryPage/prop/LogTNAPublic.html).

#### Product recommendations

Each structure record should contain:

- A permanent Body Atlas ID.
- TA2 version and identifier.
- Official Latin term.
- Preferred UK and US English equivalents where they differ.
- Foundation display name.
- Student/MED preferred name.
- Accepted synonyms and abbreviations.
- Related or deprecated terms.
- Eponyms as search aliases only.
- Singular/plural forms.
- Pronunciation record with dialect.
- Laterality capability.
- Localization status and reviewer.
- Terminology-decision note where clinical usage differs from TA2.

Example:

- Student/MED preferred term: **glenohumeral joint**
- Foundation label: **shoulder joint**
- Latin: **articulatio glenohumeralis**
- Search aliases: shoulder joint and reviewed common alternatives
- Internal ID: independent of both TA2 and the mesh

Do not encode the current English label into an immutable ID.

### 1.3 Conflict rule

When sources disagree:

1. Preserve the disagreement in the content record.
2. Check the latest comprehensive reference.
3. Search peer-reviewed evidence focused on the disputed point.
4. Record population, specimen type, imaging method, pose, and definitions.
5. Ask the designated expert to approve one bounded formulation.
6. Use qualified language when no single formulation is defensible.
7. Never resolve a dispute by majority vote among secondary websites.

## 2. Curriculum foundation

### Foundation profile

The Foundation curriculum should be mapped principally to the [HAPS Anatomy & Physiology Learning Outcomes](https://www.hapsweb.org/wp-content/uploads/2024/09/AP-Learning-Outcomes-PDF.pdf) and the chapter-level objectives in [OpenStax Anatomy and Physiology 2e](https://openstax.org/details/books/anatomy-and-physiology-2e).

Minimum Foundation outcomes for the vertical slice:

- Use anatomical position, planes, directional terms, and laterality.
- Distinguish body region from organ system.
- Identify the pectoral girdle, arm, forearm, and major bones.
- Distinguish bone, joint, ligament, muscle, tendon, nerve, artery, and vein.
- Identify major shoulder and arm muscles.
- Explain that muscles pull across joints.
- Recognize major shoulder, elbow, and forearm movements.
- Trace a simplified motor-nerve and blood-supply path.
- Understand that one illustrated configuration does not represent every body.

### Student/MED profile

The primary curriculum anchor should be the [Anatomical Society core regional anatomy syllabus for undergraduate medicine](https://pmc.ncbi.nlm.nih.gov/articles/PMC4694160/). Its upper-limb outcomes explicitly require:

- Major bony landmarks.
- Joint movement and stability.
- Origins, courses, and distributions of major vessels and nerves.
- The brachial plexus.
- Axillary boundaries and contents.
- Pectoral-girdle movements.
- Glenohumeral stability and dislocation consequences.
- Elbow and radioulnar anatomy.
- Surface anatomy, dermatomes, compartments, and diagnostic imaging.

The syllabus was developed through a Delphi process with a 90% consensus threshold. [Delphi report](https://onlinelibrary.wiley.com/doi/full/10.1111/joa.12402).

The Student/MED layer should also remain broadly compatible with the official [USMLE Step 1 content outline](https://www.usmle.org/exam-resources/step-1-materials/step-1-content-outline-and-specifications), which integrates gross anatomy and embryology with musculoskeletal, nervous, and cardiovascular reasoning. The USMLE outline is an assessment blueprint, not a detailed curriculum, so it should not define the inventory by itself.

Relevant secondary audience checks include the Anatomical Society’s [undergraduate nursing syllabus](https://pmc.ncbi.nlm.nih.gov/articles/PMC5879977/) and the published [physiotherapy core-syllabus research](https://eprints.glos.ac.uk/10406/1/10406-Artz-%282021%29-A-core-anatomy-syllabus-for-undergraduate-physiotherapy-students.pdf).

## 3. System and region taxonomy

### Sourced foundation

The upper limb is regionally divided into the arm between shoulder and elbow, forearm between elbow and wrist, and hand distal to the wrist. [OpenStax upper-limb bones](https://openstax.org/books/anatomy-and-physiology-2e/pages/8-2-bones-of-the-upper-limb).

FIPAT organizes gross anatomy into skeletal, articular, muscular, visceral, cardiovascular, lymphatic, nervous, sensory, and integumentary groupings. [TA2 contents](https://libraries.dal.ca/Fipat/ta2.html).

### Product recommendation

Use four orthogonal classifications:

1. **Region**
   - Whole body
   - Head
   - Neck
   - Trunk: back, thorax, abdomen, pelvis/perineum
   - Upper limb: pectoral girdle, shoulder, axilla, arm, elbow, forearm, wrist, hand
   - Lower limb
2. **Anatomical system**
   - Skeletal
   - Articular
   - Muscular
   - Fascial/connective tissue
   - Nervous
   - Cardiovascular: arterial and venous
   - Lymphatic
   - Integumentary
   - Remaining organ systems used by the whole-body overview
3. **Entity type**
   - Region, compartment, space
   - Bone and bony landmark
   - Cartilage, labrum, disc
   - Joint and capsule
   - Ligament
   - Muscle
   - Tendon, aponeurosis, retinaculum, fascia
   - Nerve, plexus component, spinal segment
   - Artery and arterial branch
   - Vein and tributary
   - Lymph node/group or vessel
   - Bursa
   - Surface landmark
4. **Role/context**
   - Reference configuration or variant
   - Left, right, midline, paired, unpaired
   - Selectable, grouped, or context-only
   - Foundation or Student/MED visibility
   - Static or movement participant
   - Clinical-note eligibility

A structure may belong to multiple views and regions. For example, the axillary nerve is nervous-system anatomy, part of the upper-limb graph, within the axilla and shoulder region, related to the posterior cord, quadrangular space, deltoid, teres minor, and surgical neck of the humerus.

Minimum relationship types should include:

- `is_a`, `part_of`, `located_in`, `continuous_with`
- `articulates_with`
- `originates_from`, `inserts_on`, `attaches_to`
- `innervates`, `receives_fibers_from`
- `supplies`, `drains_to`, `tributary_of`
- `passes_through`, `passes_deep_to`, `passes_superficial_to`
- `anterior_to`, `posterior_to`, `medial_to`, `lateral_to`, `proximal_to`
- `stabilizes`, `moves`, `acts_at_joint`
- `forms_boundary_of`, `contained_in`
- `variant_of`, `commonly_confused_with`
- `represented_by_mesh`, `demonstrated_in_animation`

## 4. Shoulder-and-arm reference inventory

This is the proposed **content and asset acceptance inventory**, not final medical approval. TA2 provides the naming baseline; current comprehensive references and expert review must verify each record.

### 4.1 Proposed boundary

**Core selectable region:** pectoral girdle, shoulder complex, axilla, arm, elbow, and proximal radioulnar joint.

**Context-only anatomy where needed:** manubrium, upper ribs, relevant cervical and thoracic vertebrae, proximal radius and ulna, chest and back attachment regions, lower cervical spinal nerves, and proximal forearm muscles required to explain elbow or radioulnar movement.

### 4.2 Bones and essential landmarks

- Clavicle: body, sternal end, acromial end, conoid tubercle, trapezoid line, subclavian groove.
- Scapula: body, spine, acromion, coracoid process, glenoid cavity, supraglenoid and infraglenoid tubercles, suprascapular notch, borders, angles, subscapular fossa, supraspinous fossa, infraspinous fossa.
- Humerus: head, anatomical and surgical necks, greater and lesser tubercles, intertubercular sulcus, shaft, deltoid tuberosity, radial groove, supracondylar ridges, epicondyles, capitulum, trochlea, and radial, coronoid, and olecranon fossae.
- Proximal radius: head, neck, radial tuberosity.
- Proximal ulna: olecranon, coronoid process, trochlear notch, radial notch, ulnar tuberosity.
- Context anchors: manubrium and clavicular notch, first rib, selected thoracic/rib and vertebral attachment surfaces.

Sources: [OpenStax pectoral girdle](https://openstax.org/books/anatomy-and-physiology-2e/pages/8-1-the-pectoral-girdle) and [upper-limb bones](https://openstax.org/books/anatomy-and-physiology-2e/pages/8-2-bones-of-the-upper-limb).

### 4.3 Joints, cartilage, capsules, and bursae

- Sternoclavicular joint and articular disc.
- Acromioclavicular joint, including any modeled disc where present.
- Glenohumeral joint.
- Scapulothoracic articulation, clearly identified as a functional articulation rather than a true synovial joint.
- Humeroulnar, humeroradial, and proximal radioulnar articulations.
- Glenoid labrum.
- Articular cartilage on modeled joint surfaces.
- Joint capsules where educationally visible.
- Subacromial-subdeltoid bursa.
- Subscapular bursa/recess, subject to expert segmentation decision.

The glenohumeral joint has extensive mobility but relatively limited inherent osseous stability; the labrum, capsule, ligaments, rotator cuff, and other dynamic stabilizers contribute to stability. Sources: [OpenStax selected joints](https://openstax.org/books/anatomy-and-physiology-2e/pages/9-6-anatomy-of-selected-synovial-joints), [NCBI glenohumeral review](https://www.ncbi.nlm.nih.gov/books/NBK537018/).

### 4.4 Ligaments

- Anterior and posterior sternoclavicular ligaments.
- Interclavicular ligament.
- Costoclavicular ligament.
- Acromioclavicular ligament.
- Coracoclavicular ligament: conoid and trapezoid parts.
- Coracoacromial ligament.
- Coracohumeral ligament.
- Superior, middle, and inferior glenohumeral ligaments/complex.
- Transverse humeral ligament or biceps-pulley representation only after expert terminology and segmentation review.
- Ulnar collateral ligament complex of the elbow.
- Radial collateral and lateral ulnar collateral structures.
- Annular ligament of the radius.
- Quadrate ligament as optional Student/MED detail.

The coracoclavicular complex consists of conoid and trapezoid components. Sources: [AC-joint anatomy](https://www.ncbi.nlm.nih.gov/books/NBK499858/), [OpenStax joint review](https://openstax.org/books/anatomy-and-physiology-2e/pages/9-chapter-review).

### 4.5 Muscles

**Axioappendicular and scapular positioning**

- Trapezius.
- Latissimus dorsi.
- Levator scapulae.
- Rhomboid major and minor.
- Serratus anterior.
- Pectoralis major and minor.
- Subclavius.

**Scapulohumeral/intrinsic shoulder**

- Deltoid.
- Supraspinatus.
- Infraspinatus.
- Teres minor.
- Subscapularis.
- Teres major.

**Anterior arm**

- Biceps brachii, long and short heads.
- Brachialis.
- Coracobrachialis.

**Posterior arm**

- Triceps brachii, long, lateral, and medial heads.
- Anconeus.

**Context for elbow and rotation**

- Brachioradialis.
- Pronator teres.
- Supinator.
- Pronator quadratus only if full pronation is taught or animated.

The rotator cuff comprises supraspinatus, infraspinatus, teres minor, and subscapularis; together they provide dynamic glenohumeral stabilization. Sources: [NCBI glenohumeral anatomy](https://www.ncbi.nlm.nih.gov/books/NBK537018/), [OpenStax pectoral-girdle and upper-limb muscles](https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs).

### 4.6 Tendons and aponeuroses needing separate identity

- Four rotator-cuff tendons.
- Long-head biceps brachii tendon, including its course through the joint region and intertubercular sulcus.
- Short-head biceps/coracobrachialis proximal attachment region.
- Distal biceps tendon and bicipital aponeurosis.
- Pectoralis major tendon.
- Latissimus dorsi tendon.
- Teres major tendon.
- Deltoid insertional tendon/aponeurotic components if visible.
- Triceps tendon.
- Common flexor and extensor tendon origins as elbow context, if included.
- Tendon-to-muscle and tendon-to-bone interfaces.

### 4.7 Nerves

**Brachial plexus framework**

- Ventral rami conventionally contributing C5–T1.
- Superior, middle, and inferior trunks.
- Anterior and posterior divisions.
- Lateral, medial, and posterior cords.
- Supraclavicular and infraclavicular branches.

**Named branches needed in the slice**

- Dorsal scapular.
- Long thoracic.
- Suprascapular.
- Nerve to subclavius.
- Lateral and medial pectoral.
- Upper and lower subscapular.
- Thoracodorsal.
- Axillary.
- Musculocutaneous.
- Median.
- Ulnar.
- Radial.
- Medial cutaneous nerves of arm and forearm.
- Lateral cutaneous nerve of forearm.
- Relevant radial cutaneous branches in the arm.
- Intercostobrachial nerve as non-brachial-plexus sensory context.
- Spinal accessory nerve and cervical contributions to trapezius/levator-scapulae context.

The conventional plexus is organized as roots/rami, trunks, divisions, cords, and branches and travels with the axillary neurovascular bundle. [Brachial-plexus review](https://www.ncbi.nlm.nih.gov/books/NBK531473/).

### 4.8 Arteries

- Distal subclavian artery as continuity context.
- Axillary artery, its three parts, and:
  - Superior thoracic artery.
  - Thoracoacromial trunk and relevant branches.
  - Lateral thoracic artery.
  - Subscapular artery.
  - Circumflex scapular artery.
  - Thoracodorsal artery.
  - Anterior and posterior circumflex humeral arteries.
- Brachial artery.
- Deep artery of arm/profunda brachii.
- Superior and inferior ulnar collateral arteries.
- Radial and ulnar arteries at the cubital fossa.
- Relevant recurrent arteries if the elbow anastomosis is taught.
- Suprascapular and dorsal scapular arteries as contributors to scapular anastomoses.

The axillary artery continues as the brachial artery at the inferior border of teres major; the brachial artery gives off the profunda brachii and collateral branches before dividing into radial and ulnar arteries. Sources: [axillary artery](https://www.ncbi.nlm.nih.gov/books/NBK482174/), [brachial artery](https://www.ncbi.nlm.nih.gov/books/NBK537145/).

### 4.9 Veins

- Subclavian and axillary veins.
- Paired brachial veins/venae comitantes and major deep tributaries.
- Cephalic vein.
- Basilic vein.
- Median cubital vein.
- Median antebrachial vein as an explicitly variable structure.
- Major superficial/deep communications.
- Tributaries corresponding to major shoulder vessels where visually useful.

The upper limb has interconnected superficial and deep venous systems, with cephalic and basilic veins as principal superficial routes and deep veins generally accompanying arteries. Superficial patterns are notably variable. Sources: [upper-limb veins](https://www.ncbi.nlm.nih.gov/books/NBK546676/), [venous-drainage review](https://www.ncbi.nlm.nih.gov/books/NBK27370/).

### 4.10 Supporting structures that should not be omitted silently

- Axillary sheath.
- Clavipectoral, deltoid, pectoral, scapular, and brachial fascia.
- Medial and lateral intermuscular septa and arm compartments.
- Axilla and cubital fossa boundaries.
- Quadrangular space, triangular space, and triangular interval.
- Deltopectoral groove/triangle.
- Axillary lymph-node groups at least as context records.
- Upper-limb dermatomes and major cutaneous nerve territories for Student/MED content.

## 5. Relationships and movements the product must model

### Structural relationships

High-priority relationships include:

- Clavicle links the upper limb to the axial skeleton through the sternoclavicular joint.
- Scapula and clavicle move as part of the pectoral girdle.
- Humeral head articulates with the glenoid cavity.
- Rotator-cuff tendons blend with and reinforce the glenohumeral capsule.
- Long-head biceps tendon relates to the superior labrum and intertubercular sulcus.
- Axillary nerve and posterior circumflex humeral vessels relate closely to the surgical neck and quadrangular space.
- Radial nerve and profunda brachii travel in close relation to the posterior humerus/radial groove.
- Ulnar nerve passes posterior to the medial epicondyle.
- Median nerve changes relation to the brachial artery along the arm.
- Musculocutaneous nerve passes through coracobrachialis and continues as the lateral cutaneous nerve of the forearm.
- Brachial-plexus cords are named by their relationship to the axillary artery.
- Cephalic vein ascends in the deltopectoral groove.
- Basilic and brachial veins contribute to formation of the axillary vein.
- Arm fascia and intermuscular septa form anterior and posterior compartments.

### Movements

**Pectoral girdle/scapula**

- Elevation and depression.
- Protraction and retraction.
- Upward and downward rotation.
- Anterior/posterior tilt and internal/external rotation as Student/MED kinematic detail.

**Glenohumeral**

- Flexion and extension.
- Abduction and adduction.
- Medial/internal and lateral/external rotation.
- Horizontal abduction and adduction.
- Circumduction as a composite movement.

**Elbow and forearm**

- Flexion and extension.
- Pronation and supination.

### Muscle-action relationships

The graph must support multiple contributors rather than a single “muscle causes movement” answer:

- Scapular upward rotation: serratus anterior with upper and lower trapezius.
- Scapular retraction: middle trapezius and rhomboids.
- Glenohumeral abduction: supraspinatus and deltoid, with rotator-cuff stabilization and scapular motion.
- Adduction: pectoralis major, latissimus dorsi, and teres major, with other contributors depending on position.
- Lateral rotation: infraspinatus and teres minor, assisted by posterior deltoid.
- Medial rotation: subscapularis, pectoralis major, latissimus dorsi, teres major, and anterior deltoid.
- Elbow flexion: brachialis, biceps brachii, and brachioradialis with position-dependent contributions.
- Elbow extension: triceps brachii and anconeus.
- Supination: biceps brachii and supinator.
- Pronation: pronator teres and pronator quadratus.

**Product recommendation:** do not label a muscle as the universal “prime mover” without stating the movement, plane, joint position, loading condition, and evidence. Animation should be described as representative rather than an exact prediction of an individual’s motion.

## 6. Anatomical variation and representation policy

### Sourced facts

Anatomical variation includes differences in size, shape, presence, number, branching, and spatial arrangement. It is not synonymous with pathology. [Evidence-based anatomy](https://pmc.ncbi.nlm.nih.gov/articles/PMC4282349/).

Relevant upper-limb examples include:

- Prefixed or postfixed brachial plexus contributions.
- Communications between musculocutaneous and median nerves.
- Variable nerve origins or branching.
- High brachial-artery bifurcation and superficial arterial courses.
- Variable scapular and circumflex arterial origins.
- Variable cephalic, basilic, and median-cubital venous patterns.
- Accessory heads of biceps brachii.
- Variation in rotator-cuff insertions, labral configuration, acromial morphology, and os acromiale.
- Differences in bone proportions, muscle mass, tendon dimensions, and joint morphology associated with age, sex-related traits, body size, activity, and individual development.

Brachial-plexus variation is substantial, and published frequencies vary with definitions, populations, and methods. Sources: [brachial-plexus meta-analysis](https://www.sciencedirect.com/science/article/pii/S0940960221000777), [clinical variation review](https://pmc.ncbi.nlm.nih.gov/articles/PMC10001373/).

### Product recommendations

- Call the primary mesh the **reference configuration**, **common configuration**, or **configuration shown**—not “normal anatomy.”
- Store variants as structured records with source, prevalence range, population/method limitations, clinical relevance, and whether modeled.
- Distinguish expected human variation, developmental variant, congenital anomaly, acquired change, and disease or injury.
- Never infer ethnicity from a structural variant.
- Do not treat external appearance as a proxy for internal anatomy.
- Use bilateral anatomy but avoid assuming perfect mirror symmetry.
- Represent varied skin tones, ages, body sizes, and sex-related anatomy across the broader product roadmap without implying that superficial appearance predicts a specific internal configuration.
- Foundation content should establish the concept of variation.
- Student/MED content should show selected clinically relevant variants and the limitations of reported prevalence.
- The initial model’s provenance and limitations must be visible to learners.

## 7. Safe boundaries for clinical context

### Permitted

- Generic explanations of why a structure matters clinically.
- Fictional, non-personal cases.
- Common injury mechanisms used to teach anatomical relationships.
- Predicting the general functional consequence of a clearly stated hypothetical lesion.
- Identifying which nerve, vessel, muscle, or joint is involved in a supplied educational scenario.
- Explaining what a clinician might examine, without instructing users to self-diagnose.
- Standard emergency language directing a real user to appropriate professional care when necessary.

### Not permitted without a separately authorized, regulated scope

- Asking users to enter symptoms, images, measurements, or health history for interpretation.
- Diagnosing, screening, triaging, or estimating disease probability.
- Recommending treatment, medication, exercise rehabilitation, or return-to-activity decisions.
- Tailoring advice to an individual.
- Interpreting a real person’s imaging.
- Claiming prevention, detection, improved clinical outcomes, or professional equivalence without suitable evidence and review.
- Using a disclaimer to neutralize functionality that is actually diagnostic or therapeutic.

All cases should be marked “fictional educational scenario.” Clinical notes require clinician review in addition to anatomical review. Marketing claims must also be evidence-based and non-misleading. [FTC health-claims guidance](https://www.ftc.gov/business-guidance/resources/health-products-compliance-guidance).

## 8. Content review and versioning workflow

### Required workflow

1. **Source intake:** register source, edition/version, publication date, rights status, and scope.
2. **Claim drafting:** draft each discrete identity, relationship, function, movement, variant, and clinical claim with a pinpoint citation.
3. **Terminology review:** check TA2 term, identifier, synonyms, laterality, and any conflict with common clinical usage.
4. **Anatomy review:** a qualified anatomist reviews every anatomical claim and relationship.
5. **Clinical review:** a qualified clinician reviews all injury, examination, imaging, functional-deficit, or other clinical content.
6. **Educational review:** confirm Foundation and Student/MED explanations retain the same underlying meaning.
7. **Mesh and animation review:** compare each record with the 3D structure, attachment, path, laterality, relative position, visibility grouping, and movement.
8. **Approval:** a named reviewer signs an immutable version. Authors may not self-approve.
9. **Publication:** publish content, source version, mesh mapping, and animation versions as a tested release set.
10. **Monitoring and correction:** accept error reports, assess severity, correct, re-review, republish, and notify affected lessons/questions where necessary.
11. **Periodic revalidation:** event-triggered review for terminology updates, new source editions, disputed evidence, mesh replacement, or clinical-policy changes; scheduled review at least every two years for core anatomy and annually for clinical notes is a reasonable starting policy.

### Minimum audit fields

- Body Atlas ID and content version.
- TA2 identifier and pinned terminology version.
- Reference-model/variant status.
- Author and date.
- Claim-level citation with page, section, table, or figure.
- Reviewer name, credentials, scope, decision, and date.
- Review comments and resolution.
- Mesh node and asset version.
- Animation and pose version.
- Foundation and Student/MED text versions.
- Localization versions.
- Approval, publication, retirement, and supersession dates.
- Change reason and downstream lessons/questions affected.

### Change severity

- **Major:** identity, topology, attachment, innervation, blood supply, relationship, movement, variant classification, or clinical meaning changes. Full review and affected-content revalidation required.
- **Minor:** new sourced detail, synonym, learning explanation, or non-breaking relationship. Relevant expert review required.
- **Patch:** typographic or formatting correction with no meaning change. Logged editorial approval; medical review required if meaning could be altered.

Release should remain blocked unless 100% of MVP structures have approved medical records and verified mesh mappings.

## 9. Questions requiring qualified expert resolution

This is the complete set identified at this research stage.

### Scope and reference configuration

1. Does “shoulder and arm” formally include the elbow and proximal radioulnar joint?
2. How much neck, thorax, back, radius, ulna, and proximal forearm must be modeled to avoid truncated attachments and pathways?
3. What age range and skeletal maturity does the reference model represent?
4. What sex-related anatomy and external phenotype does it represent?
5. Is the geometry derived from one individual, an average, or an artist-constructed composite?
6. Will left and right sides be mirrored or independently validated?
7. Which structures are selectable, grouped, context-only, or omitted?

### Bones, joints, ligaments, and connective tissues

8. Which bony landmarks are essential at each knowledge profile?
9. Which sternoclavicular and acromioclavicular disc configuration is represented?
10. How should the scapulothoracic articulation be labeled and animated?
11. What capsule pose and thickness are medically defensible?
12. Should all glenohumeral-ligament components be separately segmented?
13. How should the inferior glenohumeral complex be represented across poses?
14. Is “transverse humeral ligament” retained as a selectable structure, represented as part of the biceps pulley, or treated only as a terminology note?
15. Which bursae and recesses are sufficiently stable and educationally relevant to model?
16. Which elbow collateral-ligament subdivisions are required?

### Muscles, tendons, and movement

17. What origin/insertion granularity is required for broad, blended, or aponeurotic attachments?
18. Which tendons must be independent meshes rather than parts of muscle structures?
19. How should rotator-cuff tendon interdigitation be represented?
20. What wording accurately describes the long-head biceps tendon’s relation to the capsule, synovium, and labrum?
21. Which muscle-action statements are acceptable without specifying joint position or load?
22. Which movements will be animated, in what planes and poses?
23. What kinematic model should replace a rigid 2:1 scapulohumeral ratio?
24. How should clavicular rotation and scapular tilt be handled?
25. Can pronation/supination be taught accurately without modeling the full radius, ulna, interosseous membrane, and distal radioulnar joint?
26. Should range-of-motion values appear at all, and if so, for what population and measurement method?

### Nerves and vessels

27. What brachial-plexus granularity is visually legible and educationally necessary?
28. Which root values should be presented as conventional versus variable?
29. Which communicating nerve branches merit modeled variants?
30. Which dermatomal map and cutaneous-territory convention should be adopted?
31. Which standard arterial branching pattern will the reference mesh show?
32. Which arterial variants are common or clinically important enough for variant records or meshes?
33. How should paired brachial veins and highly variable superficial venous patterns be represented?
34. Are scapular and elbow anastomoses in the core slice or advanced content?
35. Where should vessels and nerves be terminated at the slice boundary without suggesting false endpoints?

### Supporting anatomy and clinical content

36. Are fascia, compartments, axillary lymph nodes, and named spaces mandatory MVP content?
37. Which surface landmarks and imaging views are required for Student/MED alignment?
38. Which injuries or lesions are appropriate for the first guided lesson and decision case?
39. What degree of functional consequence may be stated for a hypothetical nerve lesion without oversimplifying variable innervation?
40. Which statements about shoulder dislocation, cuff injury, fractures, or vascular compromise need an orthopaedic, radiologic, neurologic, or rehabilitation specialist?
41. What real-world safety language should appear when users try to apply a case to themselves?

### Variation, representation, and governance

42. Which variants will be modeled, illustrated separately, or described only in text?
43. What prevalence evidence is sufficiently representative for display?
44. What terminology will distinguish common configuration, variant, anomaly, and pathology?
45. What representation roadmap is appropriate for age, body size, skin tone, disability, sex-related anatomy, and postoperative anatomy?
46. Which reviewer credentials qualify someone to approve regional anatomy, biomechanics, clinical notes, and imaging respectively?
47. Must medical and clinical reviewers be independent of the content author?
48. What review interval and correction-severity thresholds should be mandatory?
49. How will differences between TA2 and provisional/future TAH terminology be adjudicated?
50. Who has final medical authority when the anatomist, clinician, curriculum expert, and 3D artist disagree?

## 10. Recommended policy for master-task adoption

> Body Atlas shall use FIPAT Terminologia Anatomica, second edition, version 2.07 as its frozen terminology baseline until a later terminology is formally approved and deliberately migrated. Every anatomical entity shall have a stable Body Atlas ID independent of terminology editions, source publications, languages, and 3D assets. Anatomical claims, relationships, movements, variants, questions, clinical notes, meshes, and animations shall carry versioned source and review records. Current comprehensive anatomy references shall be used alongside TA2, with peer-reviewed evidence required for variants, disputed relationships, and biomechanics. No MVP medical content shall be published without named anatomical review, and no clinical content without additional qualified clinical review. The initial 3D body shall be described as a documented reference configuration rather than a universal or “normal” body. Clinical context shall remain generic, fictional, educational, and non-diagnostic. Any patient-specific assessment, diagnosis, triage, treatment, rehabilitation, or outcome claim requires separate product authorization and medical, legal, and regulatory review.

Adoption of this policy would directly address the planned controls for risks R01, R03, R08, and R17, but those risks remain open until reviewer appointments, approved records, mesh verification, and the correction workflow exist as evidence.
