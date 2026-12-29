# Body Atlas — Learning Science & Assessment Research Memo

**For:** Master & Product  
**Date:** 28 August 2026  
**Status:** Research recommendation

## Executive recommendation

Body Atlas should use a **Guided Spatial Retrieval** model:

> Orient → Explore with guidance → Retrieve → Explain or compare → Apply a decision → Receive visual feedback → Revisit after a delay

This extends the current product loop without replacing Free Explore. Free Explore should support curiosity and orientation, but viewing or manipulating anatomy should not itself count as learning or mastery.

The strongest design implications are:

1. Use 3D where spatial relationships matter, not as a universal replacement for text, diagrams, or sectional images.
2. Guide novices with short objectives, standard views, signaling, staged reveals, worked examples, and orientation anchors.
3. Make retrieval—not repeated viewing—the engine of progress.
4. Space retrieval across sessions and interleave deliberately chosen confusable structures.
5. Move learners from worked examples to partially completed decisions and then independent cases.
6. Define mastery per learning objective from unaided performance across time and representations.
7. Keep Practice and Exam Mode psychometrically distinct.
8. Treat accessibility, cognitive load, and lower spatial ability as learning-design requirements, not interface cleanup.

## 1. Evidence synthesis

### 1.1 Interactive 3D anatomy: useful but not sufficient

A meta-analysis of 36 anatomy studies involving 2,226 participants found modest advantages for 3D visualization in factual knowledge and a larger advantage in spatial knowledge. The reported effects were approximately **d = 0.30 for factual knowledge** and **d = 0.50 for spatial knowledge**. [Yammine & Violato, 2015](https://pubmed.ncbi.nlm.nih.gov/25557582/)

A newer meta-analysis of 24 randomized trials found a moderate knowledge advantage for virtual reality, but substantial heterogeneity; augmented reality did not show a significant pooled knowledge advantage. This cautions against treating immersion or novelty as the active educational ingredient. [VR/AR anatomy meta-analysis](https://pubmed.ncbi.nlm.nih.gov/39300601/)

**Evidence conclusion:** 3D is most defensible for shape, depth, orientation, adjacency, layered relationships, and transformations between views. It does not automatically produce retention, conceptual understanding, or transfer.

### 1.2 Spatial ability creates an equity and design issue

A meta-analysis of 15 anatomy studies found a small but reliable relationship between mental-rotation ability and anatomy performance, with a pooled correlation of **r = 0.24**. The association was stronger for spatial or practical assessments than for non-spatial multiple-choice questions. [Spatial ability and anatomy assessment meta-analysis](https://pubmed.ncbi.nlm.nih.gov/33124194/)

A randomized study found that an artistic, color-coded 3D liver model produced better performance than a photorealistic model. Lower spatial ability was also associated with poorer spatial anatomy performance. [Koh, Tan & Mogali, 2023](https://pubmed.ncbi.nlm.nih.gov/37188811/)

Stereoscopic depth by itself is not a guaranteed solution: one randomized study found no learning or cognitive-load advantage for stereoscopic over monoscopic 3D, while spatial ability remained associated with assessment performance. [Binocular disparity trial](https://pubmed.ncbi.nlm.nih.gov/34894205/)

**Evidence conclusion:** Body Atlas should teach spatial reasoning rather than merely demand it. Photorealism and immersion must not be mistaken for instructional quality.

### 1.3 Cognitive load and multimedia design

When related words and visuals are separated in space or time, learners must mentally integrate them. A meta-analysis of 50 studies found meaningful learning benefits from spatial and temporal contiguity, particularly for complex material. [Ginns, 2006](https://www.sciencedirect.com/science/article/pii/S0959475206000806)

Signaling—visually emphasizing relevant relationships—has small-to-moderate benefits, especially for learners with low prior knowledge. [Signaling meta-analysis](https://www.sciencedirect.com/science/article/pii/S1747938X15000664)

Interesting but instructionally irrelevant details can impair retention and transfer. [Seductive-details meta-analysis](https://eric.ed.gov/?id=EJ1263249)

**Evidence conclusion:** Glows, animation, sound, realism, clinical facts, and rewards should earn their place by supporting a stated objective. Labels and explanations should appear next to the relevant anatomy, not require constant attention switching to a distant panel.

### 1.4 Guided exploration outperforms unassisted discovery for novices

A meta-analysis covering 164 studies found that explicit instruction generally outperformed unassisted discovery, while enhanced discovery with feedback, scaffolding, worked examples, or elicited explanations outperformed comparison instruction. [Alfieri et al., 2011](https://openresearch.surrey.ac.uk/esploro/outputs/journalArticle/Does-Discovery-Based-Instruction-Enhance-Learning/99515521902346)

Learner control within educational technology has intuitive appeal, but its effects are inconsistent and generally not powerful. [Learner-control meta-analysis](https://journals.sagepub.com/doi/10.3102/0034654314526064)

**Evidence conclusion:** Preserve Free Explore for agency, but use Guided Lessons for reliable instruction. Beginners should not be expected to discover the correct organizing principles of complex anatomy unaided.

### 1.5 Retrieval and spacing support durable learning

Repeated retrieval produces better delayed retention than repeated study, even when repeated study gives learners greater immediate confidence. [Roediger & Karpicke, 2006](https://www.psychologicalscience.org/journals/psychological-science/j.1467-9280.2006.01693.x/)

A meta-analysis confirmed a robust advantage of testing over restudy, with larger benefits from effortful recall than simple recognition. [Rowland, 2014](https://pubmed.ncbi.nlm.nih.gov/25150680/)

Retrieval can also improve transfer to new inference questions, not only memory for the exact item practiced. [Butler, 2010](https://pubmed.ncbi.nlm.nih.gov/20804289/)

A systematic review of distributed and retrieval practice in health-professions education included 63 experiments; 43 showed significant benefits. Anatomy and anatomy/physiology were among the represented subjects. [Trumble et al., 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11078833/)

Spacing effects depend on the intended retention interval: there is no single universally optimal schedule. Longer retention goals generally require wider spacing. [Cepeda et al., 2006](https://pubmed.ncbi.nlm.nih.gov/16719566/)

**Evidence conclusion:** Questions immediately after viewing are useful, but durable mastery requires successful retrieval again after time has passed.

### 1.6 Interleaving is selective, not universal

A meta-analysis of 59 studies found a moderate overall interleaving effect, strongest for visual materials and when learners needed to distinguish similar categories. Effects were not uniformly positive across all material types. [Brunmair & Richter, 2019](https://pubmed.ncbi.nlm.nih.gov/31556629/)

An anatomy study interleaving whole and sectional neuroanatomy reduced learning errors without harming delayed retention or generalization to new biomedical images. [Whole/sectional neuroanatomy study](https://pmc.ncbi.nlm.nih.gov/articles/PMC4399858/)

**Evidence conclusion:** Interleave structures learners genuinely confuse—such as neighboring muscles, similarly named landmarks, or related nerves—not unrelated systems merely to create variety.

### 1.7 Explanation, cases, and transfer

Prompts that make learners explain causal or relational connections have a moderate positive effect across instructional settings, although prompt quality and learner burden matter. [Self-explanation meta-analysis](https://eric.ed.gov/?id=EJ1186664)

Case-based learning can improve medical-student performance and case-analysis ability, but reviews also identify uneven study quality and limited evidence for long-term outcomes. [2021 meta-analysis](https://pubmed.ncbi.nlm.nih.gov/33928603/); [BEME systematic review](https://doi.org/10.3109/0142159X.2012.680939)

Cognitive-load research supports worked examples for novices and fading assistance as expertise develops. [Cognitive architecture and instructional design review](https://doi.org/10.1007/s10648-019-09465-5)

**Evidence conclusion:** Cases should ask learners to use anatomy to make a meaningful decision. Beginners should first see modeled reasoning, then complete part of it, and only later solve a full case independently.

### 1.8 Feedback and misconceptions

Feedback after retrieval corrects errors and can improve retention of correct but low-confidence answers. [Butler, Karpicke & Roediger, 2008](https://pubmed.ncbi.nlm.nih.gov/18605878/)

Feedback reduces the risk that learners retain attractive incorrect multiple-choice alternatives. [Multiple-choice feedback study](https://pubmed.ncbi.nlm.nih.gov/18491500/)

A medical-education meta-analysis found better performance with feedback than without it, although effects were heterogeneous and delayed outcomes were studied less often. [Feedback meta-analysis](https://pmc.ncbi.nlm.nih.gov/articles/PMC8651958/)

Refutation text—which explicitly identifies a misconception, rejects it, and supplies the correct explanation—has a moderate positive effect across fields. Anatomy-specific misconception research remains limited. [Refutation-text meta-analysis](https://eric.ed.gov/?id=EJ1334754)

**Evidence conclusion:** “Wrong” is inadequate feedback. Body Atlas should identify the incorrect relationship implied by the answer and visually demonstrate the correct relationship.

### 1.9 Mastery and assessment quality

Mastery learning requires a defined proficiency standard, corrective practice, and variable learning time before advancement. Technology-enhanced simulation mastery learning has shown advantages over non-mastery instruction, but that literature does not establish one universal percentage threshold for Body Atlas. [Cook et al., 2013](https://pubmed.ncbi.nlm.nih.gov/23807104/)

Assessment interpretations require evidence for validity, reliability, and fairness. [AERA/APA/NCME Testing Standards](https://www.apa.org/science/programs/testing/standards) The [NBME Item-Writing Guide](https://www.nbme.org/institutions/nbme-item-writing-guide/) is an appropriate recognized source for future health-science item construction.

**Evidence conclusion:** “Mastered” cannot mean watched a lesson, selected a structure once, or earned a high score on several near-identical immediate questions.

## 2. Recommended Body Atlas learning model

### The Guided Spatial Retrieval cycle

1. **Orient**
   - State one to three observable objectives.
   - Establish body side, region, system, pose, and anatomical axes.
   - Show the target first in a stable canonical view.

2. **Build a spatial model**
   - Reveal only the structures necessary for the objective.
   - Signal the target and preserve enough surroundings for context.
   - Place labels and short explanations beside the structure.
   - Demonstrate rotation or layer changes continuously so the learner can track what moved.

3. **Guided exploration**
   - Ask the learner to rotate, isolate, compare, or reveal a specified relationship.
   - Use prompts such as “Find what lies immediately posterior to…” rather than undirected manipulation.
   - Provide reset-to-view and orientation cues at all times.

4. **Retrieval**
   - Hide the answer.
   - Ask the learner to identify, locate, order, label, or recall before further explanation.
   - Prefer direct selection or constructed responses when practical; use recognition as an easier stage.

5. **Explain and discriminate**
   - Ask “How do you know?”, “What is nearby?”, or “Why is this not the other structure?”
   - Contrast commonly confused structures side by side or sequentially.

6. **Apply a meaningful decision**
   - Use a movement, route, relationship, or impairment scenario.
   - Require the learner to select relevant anatomy and predict an anatomical consequence.
   - Keep Foundation cases educational and non-diagnostic.

7. **Feedback and correction**
   - Confirm correctness.
   - Show the correct structure in situ.
   - Explain the decisive clue.
   - Address the misconception represented by the chosen distractor.
   - Schedule a later retry instead of allowing immediate repetition to create false mastery.

8. **Spaced mixed return**
   - Revisit the objective using a different angle, representation, neighboring structure, or case.
   - A provisional schedule for testing is later in the same session, 1–2 days, about 1 week, and 3–4 weeks. This is a product hypothesis to calibrate, not a universal evidence-derived schedule.

Free Explore remains available at every stage, but exploration activity should produce “explored” history rather than mastery credit.

## 3. Measurable learning outcomes

The exact structure inventory requires medical-expert ownership. These outcomes describe the required performance.

### Foundation profile

After a shoulder-and-arm learning sequence, a learner should be able to:

1. Orient the shoulder and arm using left/right, anterior/posterior, superficial/deep, and proximal/distal.
2. Identify selected major bones, joints, muscles, tendons, nerves, and vessels in context from both canonical and unfamiliar views.
3. Describe each selected structure’s primary location and function in plain language.
4. Select the principal structures contributing to a demonstrated movement.
5. Reconstruct or order a simple structural or functional relationship.
6. Distinguish a defined set of commonly confused structures using at least one spatial or functional clue.
7. Predict one direct anatomical consequence when a structure’s function is reduced.
8. Transfer selected knowledge from the 3D model to a labeled or unlabeled diagram.

### Student/MED profile

In addition to the Foundation outcomes, the learner should be able to:

1. Identify a broader set of structures in situ, isolated, from unfamiliar angles, and in relevant sectional representations.
2. State medically reviewed origins, insertions, actions, innervation, and blood supply where applicable.
3. Describe important superior/inferior, anterior/posterior, medial/lateral, superficial/deep, and passage relationships.
4. Trace a relevant nerve, vessel, or movement pathway through multiple structures.
5. Infer the expected movement or sensory consequence of impairment to a specified structure.
6. Compare clinically or anatomically confusable structures and justify the distinction.
7. Solve a short applied anatomy case by selecting the relevant region, layers, structures, and explanatory relationship.
8. Translate between 3D anatomy, conventional diagrams, and introductory sectional or imaging views where included in the approved curriculum.

### Depth rule

Foundation and Student/MED should share a core spatial model, but not merely differ in word count:

- **Foundation:** identity, orientation, primary relationship, primary function, simple comparison, and one-step application.
- **Student/MED:** greater structure coverage, formal terminology, multi-relationship knowledge, pathways, origin/insertion/action, innervation, blood supply, cross-representation transfer, and multi-step application.

A Foundation learner moving to Student/MED may retain demonstrated core mastery, while all added Student/MED objectives remain unmastered.

## 4. Recommended question taxonomy

Each item should be tagged on several independent dimensions rather than only “question type” and “difficulty.”

| Learning demand | Example task | Strong response formats |
|---|---|---|
| Identity and terminology | “Select the scapula” or supply its name | Direct 3D selection, label, short answer |
| Orientation and localization | “Which structure is proximal/anterior?” | Selection, hotspot, ordered pair |
| Spatial relationship | “What lies deep to this muscle?” | Selection, short answer, relationship map |
| Composition and connection | Reconstruct a joint or attach muscle to bone | Drag/connect, multi-select |
| Function and movement | Select structures producing abduction | Multi-select, prediction |
| Pathway and sequence | Trace a nerve or vessel | Ordered selection, route tracing |
| Comparison/discrimination | Distinguish two similar structures | Contrastive MCQ, paired selection, explanation |
| Transformation | Recognize a structure after rotation or layer change | Novel-view identification |
| Cross-representation transfer | Match 3D anatomy to diagram or section | Matching, direct selection |
| Consequence prediction | Predict an effect of impaired anatomy | MCQ plus justification, short answer |
| Case decision | Choose view, region, layer, structures, and explanation | Multi-stage case |
| Explanation and confidence | Explain the decisive clue and rate confidence | Short explanation, confidence scale |

Additional metadata should include:

- Learning objective and prerequisite objectives
- Profile
- Structure IDs, region, system, and laterality
- Representation and camera/view conditions
- Whether the structure is isolated or in situ
- Response format
- Number of reasoning steps
- Cue and hint level
- Distractor similarity and misconception represented
- Feedback type
- Practice or Exam eligibility
- Source, reviewer, approval state, and review date
- Empirical difficulty, discrimination, response time, and subgroup performance
- Accessibility alternative and whether it measures the same construct

## 5. Easy, Intermediate, and Difficult levels

Difficulty should be produced by legitimate cognitive demand and confirmed using learner data.

### Easy

- Major, visually distinct structures
- Canonical orientation
- Visible orientation axes and optional labels
- Direct identity, location, or one-step function
- Clearly different distractors
- Hints available in Practice
- Immediate explanatory feedback
- No timer by default

### Intermediate

- Reduced cues
- Unfamiliar but reasonable view
- Target shown in anatomical context
- Similar neighboring structures as distractors
- Relationship, comparison, pathway, or two-step function questions
- Limited hints in Practice
- Feedback after each item or short set

### Difficult

- Minimal nonessential cues
- Novel view, layered context, or cross-representation transfer
- Several plausible structures
- Multi-step relationships, mixed systems, or applied anatomy
- Direct selection, ordering, or constructed response
- Cases requiring an explanation, not trivia
- Feedback after completion in Exam Mode

Difficulty must not be created through tiny targets, poor contrast, confusing controls, gratuitous terminology, excessive reading, time pressure, or inaccessible interaction.

All labels are provisional until empirical item difficulty and discrimination data exist.

## 6. Practice versus Exam Mode

### Practice

Practice should optimize learning:

- Hints and orientation resets are allowed and recorded.
- Learners commit to an answer before feedback.
- Feedback shows the answer, location, decisive clue, and misconception correction.
- Confidence may be captured before feedback.
- Similar—but not identical—items return after a delay.
- Wrong and low-confidence correct answers receive priority.
- Hint-assisted answers do not count as independent mastery evidence.
- Learners can inspect sources and explanations.

### Exam

Exam should optimize score interpretation:

- Use a predefined content and objective blueprint.
- Withhold hints, correctness, and explanations until the end.
- Keep item order and exposure rules controlled.
- Use enough items and formats to sample the intended domain.
- Separate scored items from experimental items in reports.
- Do not permit immediate retries within an attempt.
- Report objective-level strengths and gaps only when enough evidence exists.
- Use empirical item analysis before assigning Easy, Intermediate, or Difficult.
- Provide accessibility accommodations without labeling them as assistance.
- Do not claim licensure, certification, or clinical competence from an anatomy app exam.

Timers should remain optional unless speed is explicitly part of the defined construct. Basic anatomy knowledge and spatial reasoning usually do not require speed as a mastery criterion.

## 7. Provisional mastery definition

Mastery should be calculated per objective, not per lesson, structure page, region visited, or total points.

Recommended states:

1. **Not introduced**
2. **Introduced** — content encountered
3. **Practicing** — at least one scorable attempt
4. **Secure now** — recent unaided performance meets the provisional criterion
5. **Mastered** — performance is successful across time and representation
6. **Review due** — mastery evidence has aged or later performance has declined

A provisional “Mastered” rule for pilot testing is:

- At least four scorable opportunities across at least two sessions
- At least three successful unaided responses
- One successful retrieval at least seven days after initial learning
- One successful transfer item using a novel view, representation, relationship, or case
- No unresolved repeated misconception on the objective
- No mastery credit from answer exposure, hint-assisted completion, or immediate identical retries

These numbers are a product starting hypothesis. They must be calibrated against item difficulty, objective importance, expert judgment, and pilot data. High-consequence objectives may require a higher standard.

## 8. Misconception strategy

Create a reviewed misconception record linked to objectives and distractors:

- Misconception statement
- Structures and relationships involved
- Evidence source or observed learner pattern
- Diagnostic question
- Correct explanation
- Visual demonstration
- Approved refutation wording
- Follow-up transfer question
- Frequency and persistence data

Recommended correction pattern:

1. Elicit or diagnose the misconception.
2. State that the relationship is incorrect without shaming the learner.
3. Show the conflicting spatial or functional evidence.
4. Present the correct model.
5. Ask the learner to explain the distinction.
6. Reassess later using a different representation.

Do not populate an anatomy misconception bank from intuition alone. Initial candidates should come from anatomy educators, learner interviews, wrong-answer patterns, and reviewed literature.

## 9. Decision-based cases

A meaningful Body Atlas case should contain:

- A single approved anatomical learning objective
- A short, relevant situation
- A real decision about region, view, layer, structure, relationship, movement, or pathway
- Plausible alternatives tied to known misconceptions
- A visible consequence of the decision
- A required anatomical justification
- Corrective feedback
- A later transfer variant

Recommended progression:

1. **Worked case:** Body Atlas demonstrates the reasoning.
2. **Completion case:** the learner fills one missing decision.
3. **Scaffolded case:** the learner chooses from relevant options with feedback.
4. **Independent case:** the learner selects anatomy and explains the conclusion.
5. **Transfer case:** the surface story or representation changes while the objective remains the same.

Foundation cases should use everyday movement and direct consequences. Student/MED cases may add medically reviewed introductory clinical relevance, but should still assess anatomy rather than unsupported diagnosis or treatment.

## 10. Accessibility in learning

Use [WCAG 2.2](https://www.w3.org/TR/wcag/) as the technical baseline and [CAST UDL Guidelines 3.0](https://udlguidelines.cast.org/) as a learning-design framework.

Learning-specific requirements should include:

- Searchable text/list/tree navigation as an alternative to canvas-only discovery
- Keyboard and switch-accessible structure selection
- Persistent orientation descriptions
- Labels, outlines, patterns, and text in addition to color
- Pause, replay, frame-step, and reduced-motion controls
- Captions and transcripts for narration or sound
- Adjustable text size and reading complexity
- Plain-language Foundation explanations without removing anatomical terms
- Multiple response methods where they preserve the objective
- No mastery penalty for using accessibility settings or approved accommodations
- Accessible feedback and progress reports
- Usability testing with disabled learners, not only automated conformance checks

An unresolved validity issue remains: some objectives measure explicitly visual-spatial identification, while others measure anatomical knowledge that can be demonstrated through text or structured relationships. The team must define these constructs separately so an accommodation does not accidentally change what a score means.

## 11. Pilot evaluation plan

### Phase A — Content and assessment validation

Before learner testing:

- Approve the shoulder-and-arm objective blueprint.
- Map every lesson, question, and case to an objective.
- Obtain independent anatomy review and learning-design review.
- Review distractors for accuracy and misconception relevance.
- Conduct cognitive interviews on item interpretation.
- Create parallel pretest, immediate, and delayed forms.
- Include both 3D and non-3D transfer items to avoid favoring the intervention’s presentation format.

### Phase B — Formative usability and accessibility

Suggested sample:

- 8–12 Foundation learners
- 8–12 beginning medical or health-science learners
- Additional targeted sessions with assistive-technology users and people reporting low confidence with spatial interfaces

Observe:

- First-time orientation and control discovery
- Ability to recover after becoming spatially lost
- Interpretation of labels, layers, transparency, and movement
- Whether prompts direct attention correctly
- Time to complete core tasks
- Misclicks and unintended selections
- Cognitive overload and visual discomfort
- Keyboard, screen-reader, zoom, reduced-motion, and touch journeys
- Understanding of feedback and progress states

Provisional usability gate:

- At least 90% complete core learning tasks without facilitator rescue
- No unresolved critical accessibility blocker
- No recurring orientation failure
- No medical-content ambiguity that changes an answer
- Learners can explain the difference between “explored,” “practiced,” and “mastered”

### Phase C — Learning-effectiveness pilot

Recommended estimation pilot:

- **120–160 learners total**
- Approximately 60–80 Foundation beginners and 60–80 beginning medical/health-science learners
- Randomize within profile to:
  - Body Atlas Guided Spatial Retrieval experience
  - Active control with the same approved content and study time in a conventional 2D/text learning format

This sample is suitable for estimating feasibility and plausible effect sizes, not proving small effects. A later confirmatory trial should be powered from pilot variance and the agreed minimum educationally important difference.

Sequence:

1. Prior-knowledge assessment
2. Brief mental-rotation or spatial-ability measure
3. Randomized learning session
4. Immediate parallel post-test
5. Delayed test after approximately 14 days
6. Optional second delayed test after 4–6 weeks
7. Short interview or survey on strategy, confidence, and accessibility

### Primary outcome

Adjusted difference between groups on a **delayed spatial-relational anatomy score** that samples:

- Identification in context
- Novel-angle recognition
- Relationships
- Movement/function
- Cross-representation transfer

### Secondary outcomes

- Delayed factual knowledge
- Case/application performance
- Misconception prevalence and correction
- Immediate learning gain
- Retention from immediate to delayed test
- Transfer to diagrams or sectional representations
- Calibration between confidence and correctness
- Completion time and interaction errors
- Hint dependence
- Validated cognitive-load ratings, such as the differentiated instrument developed by [Klepsch, Schmitz & Seufert](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2017.01997/full)
- Usability and visual comfort
- Return and spaced-review completion
- Differential outcomes by prior knowledge, spatial ability, profile, device, and accessibility needs

### Analysis safeguards

- Pre-register the primary outcome and analysis.
- Use parallel rather than repeated identical test items.
- Blind scorers for constructed responses where practical.
- Report effect sizes and confidence intervals, not only statistical significance.
- Analyze randomized learners by assigned group.
- Report attrition and technical failures.
- Examine item difficulty, discrimination, distractor functioning, and subgroup fairness.
- Treat engagement and satisfaction as secondary; they cannot compensate for absent learning.

### Provisional pilot success signal

Proceed to refinement or a confirmatory trial if:

- The adjusted delayed-learning advantage is at least approximately **0.30 standard deviations**, or another pre-agreed educationally meaningful difference.
- Transfer performance is not worse than the active control.
- The benefit is not confined only to learners with high spatial ability.
- There is no material accessibility or visual-comfort harm.
- At least 80% of scheduled delayed assessments are completed.
- Core usability and content-validity gates pass.

These are recommended product decision thresholds, not established universal standards.

## 12. Unresolved decisions for the master task

1. Which group is the first validation audience: curious beginners, general anatomy students, or beginning medical/health-profession students?
2. Which shoulder-and-arm objectives are essential for both profiles?
3. Which outcomes are inherently visual-spatial, and which must support equivalent nonvisual demonstration?
4. Should Student/MED include sectional or introductory imaging transfer in the MVP?
5. What reviewed misconceptions should seed the initial bank?
6. What exact delayed interval defines mastery for the initial product promise?
7. Will mastery decay automatically with time, or only after failed retrieval?
8. Does profile switching preserve only shared-objective mastery or also prior attempt history?
9. Will difficult practice include constructed response, and how will it be scored reliably?
10. Will any Exam Mode be timed, and what construct would timing measure?
11. How large must the item bank be before Exam Mode scores are shown as reliable?
12. What accessibility accommodations preserve each assessed construct?
13. How much clinical context is educationally useful without turning anatomy cases into diagnostic questions?
14. Who approves learning objectives, cut scores, distractors, and mastery rules?
15. Will spaced review rely on optional notifications, in-app scheduling, or both?
16. Is Body Atlas evaluating the complete learning package or trying to isolate the independent effect of 3D? Those require different study designs.

## 13. Proposed source-of-truth decisions

For master-task consideration only:

1. Extend the central loop to: **Orient → Guided Explore → Retrieve → Explain/Decide → Visual Feedback → Spaced Return**.
2. State that Free Explore activity never counts by itself as mastery.
3. Define mastery per learning objective using unaided evidence across time and at least one transfer representation.
4. Separate Practice and Exam Mode by feedback, hints, item blueprint, and score interpretation.
5. Define Easy/Intermediate/Difficult through cue level, representational complexity, similarity, and reasoning steps, then calibrate empirically.
6. Require every case to contain an anatomical decision and justification.
7. Require a misconception field and accessibility field in question metadata.
8. Make delayed retention and transfer—not satisfaction—the primary educational pilot outcomes.

## 14. Risks affected

- **R06 — Content-production bottleneck:** the objective and question templates increase initial authoring work but make review and reuse measurable.
- **R07 — Weak learning effectiveness:** directly addressed through guided learning, retrieval, spacing, mastery, and delayed evaluation.
- **R10 — Accessibility failure:** learning constructs and accommodations must be designed together.
- **R01 — Medical accuracy:** distractors, feedback, cases, and misconception corrections require the same approval rigor as explanatory content.
- **R05 — Scope explosion:** the first pilot should remain limited to the approved shoulder-and-arm objectives and one complete learning cycle.

## Bottom line

Body Atlas should not be evaluated on whether learners enjoy rotating a beautiful model or can answer a labeled question immediately afterward. Its educational promise is supported only if learners can later retrieve anatomy unaided, distinguish similar structures, preserve orientation from new views, explain relationships, and apply those relationships in a new decision.
