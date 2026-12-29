# Atlas of the Body — Product Source of Truth

**Status:** Local technical proof implemented; visual/device review incomplete; full MVP development not authorized  
**Working name:** Atlas of the Body (temporary; availability not yet checked)  
**Previous codename:** Body Atlas  
**Version:** 1.8  
**Last updated:** 2026-08-29  
**Product owner:** Shay Kulnevsky  

## How to use this document

This document is the authoritative description of Atlas of the Body. New ideas are proposals until they are added here as accepted decisions. When a decision changes, update this document and record the change in the decision log rather than maintaining contradictory plans elsewhere.

## 1. Product vision

Atlas of the Body is an interactive 3D anatomy learning application where beginners and students explore a layered human body, investigate individual structures, observe how systems work, and solve visual decision-based challenges.

It combines:

- The credibility and spatial clarity of an anatomical atlas
- The curiosity and immediate feedback of an interactive 3D experience
- The progression and motivation of a game
- The structure and review tools of an educational application

The central learning loop is:

> Explore → Select → Understand → Make a decision → See visual feedback → Remember

Atlas of the Body is an educational product, not a diagnostic tool or a substitute for professional medical advice.

## 2. Current product decisions

1. The temporary working name is **Atlas of the Body**; **Body Atlas** is the previous codename.
2. The first validation audience is adults aged 18+, initially first-year physiotherapy, occupational-therapy, and allied-health students. Broader beginner and medical-student audiences remain part of the long-term vision.
3. Knowledge is presented through two profiles: **Foundation** and **Student/MED**.
4. The 3D body is the central experience.
5. Anatomy views and learning modes are separate controls that can be combined.
6. Free Explore does not lock anatomical systems or physical layers behind progress.
7. Progress may unlock advanced lessons, cases, mastery challenges, rewards, and customization.
8. A future Exam Mode will support Easy, Intermediate, and Difficult levels.
9. The initial product should be web-first, responsive, and designed for mouse, keyboard, and touch from the beginning.
10. Native iPhone and Android distribution is a future goal.
11. The first MVP is a whole-body Foundation atlas: the current 16 major muscle groups and 17 major bone groups, Free Explore, concise structure learning content, visibility controls, and an identification challenge. Detailed regional anatomy follows after this broad orientation experience.
12. Medical accuracy, 3D licensing, privacy, security, accessibility, and phone performance are release requirements rather than optional polishing.
13. Codex is the only AI coding environment selected for the current planning phase.
14. This master task owns product decisions and synthesis; persistent specialist Codex tasks own bounded research workstreams.
15. No application construction, prototype, dependency installation, service configuration, or asset purchase begins until the product owner explicitly authorizes a build phase.
16. FIPAT Terminologia Anatomica, second edition, version 2.07 is the frozen terminology baseline; internal anatomical IDs remain independent of terminology, language, source, and 3D vendor.
17. The learning model is Guided Spatial Retrieval: Orient → Guided Explore → Retrieve → Explain or Decide → Visual Feedback → Spaced Return.
18. Free Explore never counts by itself as mastery; mastery requires unaided evidence across time and representation.
19. WCAG 2.2 AA, reduced motion, and a co-equal semantic anatomy navigator are accepted requirements.
20. Holographic is the sole MVP realism style.
21. Adult learner interviews and a no-code lesson test should precede application construction, subject to explicit authorization before external recruitment or contact.
22. An anatomy reviewer and accessibility/learning reviewer must be identified before relevant release gates.
23. 3D-license investigation may continue, but no download, purchase, license acceptance, or vendor contact is authorized yet.
24. A web-native PWA with WebGL2 is the accepted planning direction; the final stack remains unlocked until a technical proof is separately authorized and evaluated.
25. The product will not collect personal health input or provide diagnosis, treatment, or clinical decision support. Advertising, data brokerage, and invasive tracking are excluded.
26. The first experience will allow guest use without an account. The data model and backend boundaries must support optional accounts and multi-user scale later without forcing a redesign.
27. The anatomy model will support both left and right sides, with stable laterality-aware structure IDs and shared educational content where anatomy is equivalent.
28. Validation materials and reviewer plans may be prepared, but no participant, expert, institution, or vendor may be contacted without separate authorization.
29. The MVP will require an internet connection and will not guarantee offline study. Limited downloadable lessons or regions may be reconsidered after the MVP.
30. The next approved planning package includes the first-session storyboard, exact MVP anatomy inventory, sample content template, validation plan, and human-reviewer requirements. This approval does not authorize application construction or external contact.
31. The prepared pre-development package is accepted as the planning baseline.
32. Foundation is the default first-session profile; the initial language is English; the MVP excludes a guide character, sound, and clinical cases.
33. The product owner is the sole product authorizer for the current technical-proof stage. External learner validation is not a prerequisite for starting the proof, but evidence from learners and qualified human review remain future quality/release gates.
34. Only zero-cost external tools, libraries, assets, licences, services, and infrastructure may be used. No purchase, subscription, paid API, credit-card-required trial, or future charge may be accepted without a new explicit decision.
35. A narrow technical proof is authorized: test one shoulder region with real 3D geometry, rotation, selection, hiding/isolation, content linkage, touch/keyboard considerations, and representative phone performance. This does not authorize the complete MVP or public deployment.
36. BodyParts3D Release 4.0's 99%-reduced PART-OF package is accepted as proof-only input. The local five-structure proof and automated gates pass, but medical review, visual/accessibility/device testing, and resolution of conflicting current/legacy licence notices remain incomplete. It is not the selected release asset.
37. The product entry should use a refined, content-rich dark presentation inspired by Linear's clarity and restraint without copying it. The current main experience prioritizes a rotatable, pannable, zoomable whole-body orientation model; detailed structure selection is deferred to a later iteration.
38. The first interactive anatomy layer begins with 16 familiar muscle groups supported by the verified free source. Selecting a muscle must visibly emphasize it and show common name, anatomical name, region, and location. The body surface is neutralized to remove explicit genital presentation. Unsupported lats, rectus abdominis, and erector spinae remain declared gaps rather than fabricated structures.
39. The Bones explorer uses the same interaction model with 17 Foundation-level groups. Paired bones and dense groups such as ribs, vertebrae, carpals, and phalanges are grouped for initial orientation; individual-bone study remains a later content level.
40. Directly selecting anatomy on the 3D body must show immediate, nearby identification feedback. A compact, dismissible label appears beside the clicked structure, while the persistent information card retains fuller context.
41. The whole-body Foundation direction is authorized for active development. The first learning content includes role, movement context, and one memory cue; the first learning activity asks the learner to identify a named structure with immediate explanatory feedback.

## 3. Audience and knowledge profiles

### 3.1 Primary audiences

- Curious beginners who want to understand the human body
- Biology and anatomy students
- Beginning medical and nursing students
- Beginning physiotherapy, fitness, and health-science students

Trying to give every audience the same depth would make the experience either overwhelming or academically shallow. Atlas of the Body therefore changes the depth of explanation without creating separate applications.

### 3.2 Foundation profile

Foundation is intended for beginners and curious learners. A selected structure may show:

- Everyday and anatomical name
- Pronunciation
- Location
- Primary function in plain language
- Simple movement or process animation
- One memorable fact or analogy
- One short identification or understanding question

Technical vocabulary is introduced progressively and explained in context.

### 3.3 Student/MED profile

Student/MED is intended for formal anatomy learners. The same structure may additionally show:

- Origin and insertion, where applicable
- Actions
- Innervation
- Blood supply
- Anatomical relationships
- Relevant terminology and synonyms
- Introductory clinical relevance
- Commonly confused structures
- More detailed questions and cases

### 3.4 Profile principles

- Users can change profile at any time.
- Foundation is not a restricted demo; it is a deliberately different depth.
- Both profiles use the same anatomical structure and 3D mesh.
- Content is stored as one trusted structure record with multiple levels of explanation.
- Foundation mastery can carry forward when a learner moves to Student/MED, while the additional Student/MED objectives remain available.

## 4. Main experience

The primary screen contains:

- A large interactive 3D human body
- Anatomy-view and visibility controls
- A learning-activity selector
- Search and navigation
- A contextual information panel for the selected structure
- Progress and lesson status when relevant

The learner can:

- Rotate, pan, and zoom with a mouse or touch gestures
- Navigate with keyboard controls
- Select a structure
- Isolate a selected structure
- Hide, fade, or make surrounding structures transparent
- Reveal physical layers progressively
- Search for a structure by name or synonym
- Reset to standard anatomical views
- Change pose or play selected movement animations
- Bookmark a structure for later review

When a structure is selected, it should glow or become visually emphasized while nearby anatomy remains visible in a faded or transparent state. Spatial context should be preserved whenever possible.

## 5. Visual direction

The visual experience should feel scientific, fascinating, and welcoming rather than gruesome.

### 5.1 Holographic direction

- Dark blue or deep-space background
- Softly glowing, partially translucent body
- Consistent colors for anatomy systems
- Smooth layer transitions
- Light pulses for processes such as circulation or nerve signaling
- Warm, restrained sound effects for discovery and feedback
- Gentle animations instead of medical-drama effects

### 5.2 Future visual settings

- **Holographic:** approachable, colorful, and playful
- **Anatomical:** more realistic textures and presentation for formal study

### 5.3 Accessibility requirements

- Color must never be the only way to distinguish systems or states.
- Keyboard, mouse, touch, and stylus interaction should be considered.
- A reduced-motion option is required.
- Text contrast and size must remain readable on supported devices.
- Selected structures must also be identifiable through labels, outlines, or patterns.
- Important learning content must remain available as accessible text outside the 3D canvas.

## 6. Anatomy views, visibility controls, and learning modes

Body Atlas separates **what the learner is viewing** from **what the learner is doing**.

### 6.1 Anatomy view: what is visible

Planned anatomy views include:

- Musculoskeletal
- Skeletal
- Circulatory
- Nervous
- Respiratory
- Digestive
- Endocrine
- Lymphatic/immune
- Urinary
- Reproductive
- Integumentary

Within a view, users receive more precise visibility controls. For example, Musculoskeletal may contain:

- Bones
- Joints
- Ligaments
- Superficial muscles
- Deep muscles
- Tendons

### 6.2 Learning mode: what the learner is doing

Planned learning modes include:

- Free Explore
- Guided Lesson
- Identification Challenge
- Decision-Based Case
- Review
- Future Exam Mode

### 6.3 Example combinations

| Anatomy selection | Learning selection | Result |
|---|---|---|
| Musculoskeletal | Free Explore | Freely inspect muscles, bones, and connective structures |
| Musculoskeletal | Guided Lesson | Follow a lesson about a region or movement |
| Musculoskeletal | Challenge | Find or identify requested structures |
| Circulatory | Free Explore | Inspect vessels and the heart |
| Circulatory | Decision-Based Case | Trace a circulation-related problem |
| Nervous | Exam Mode | Complete a scored nervous-system assessment |

### 6.4 Interface concept

The desktop interface may display:

- **VIEW: Musculoskeletal**
- **ACTIVITY: Free Explore**
- Visibility controls below them for individual tissues or structures

On phones, the same controls can open from a compact bottom sheet or side panel so the 3D body remains the focus.

## 7. Clarification: three meanings of “layer”

### 7.1 Anatomical layer

A physical or spatial layer, such as skin, superficial muscle, deep muscle, bone, or internal organs. These are generally freely accessible in Free Explore.

### 7.2 Knowledge level

The explanation depth selected by the learner: Foundation or Student/MED. This changes the content, not access to the 3D body.

### 7.3 Learning progression

The learner’s progress through introduction, identification, relationships, function, application, and mastery. This is where unlocking can be useful.

### 7.4 Unlocking policy

Body Atlas should not permanently lock anatomical layers in Free Explore. A learner who wants to inspect a deep structure should be allowed to do so.

Progress may unlock:

- Advanced guided lessons
- Complex decision-based cases
- Mastery challenges
- Special animations
- Achievements and customization
- Higher assessment levels

A guided lesson may temporarily reveal anatomy in a planned sequence. This is a teaching sequence, not a permanent access restriction.

## 8. Selected-structure content

When a learner selects a structure, its information panel may include:

1. **Identity:** common name, anatomical name, pronunciation, and optional Latin terminology
2. **Location:** region, system, surrounding structures, and spatial relationships
3. **Function:** plain-language explanation followed by optional technical detail
4. **Relationships:** connected bones, muscles, organs, nerves, and vessels
5. **Movement or process:** an animation demonstrating its role
6. **Clinical connection:** one short beginner-appropriate example, clearly educational rather than diagnostic
7. **Memory support:** mnemonic, analogy, and commonly confused structures
8. **Quick challenge:** one immediate retrieval or reasoning question
9. **Sources and review:** references, reviewer, review status, and last-review date

## 9. Decision-based learning

Decisions should exercise anatomical reasoning rather than merely grant permission to see content.

A typical case may ask a learner to decide:

1. Which anatomy view is relevant
2. Which body region to inspect
3. Which layers or neighboring systems to reveal
4. Which structures to examine
5. Which anatomical explanation best fits the presented situation

Example mission types:

- Select all structures involved in a movement
- Trace the route taken by a red blood cell
- Build the sequence of a breathing cycle
- Predict the result if a structure is impaired
- Identify a structure using only relational clues
- Reconstruct a joint from its components
- Follow a nerve, vessel, or functional pathway
- Compare two commonly confused structures

Incorrect decisions should receive explanatory visual feedback rather than only a red “wrong” message.

## 10. Progression and motivation

The application should not become a points factory. The most valuable reward is better understanding and greater confidence.

Possible progression features include:

- A personal Body Atlas showing regions and systems studied
- Mastery indicators for defined learning objectives
- Animated knowledge cards
- Personalized review challenges
- Study streaks, used carefully and without punishment
- Achievements for meaningful learning milestones
- Cosmetic hologram themes
- Larger medical-mystery chapters

Any guide character should be optional so serious students can use a cleaner study interface.

## 11. Future Exam Mode

Exam Mode is not required for the first MVP but must be supported by the question-data design.

Every question should store metadata such as:

- Anatomy system and region
- Structures involved
- Knowledge profile
- Learning objective
- Question type
- Difficulty
- Correct answer
- Explanation
- Source and reviewer
- Review date and status

### 11.1 Easy

- Visible labels or hints
- Major structures
- Clearly different answer options
- Immediate feedback
- No timer by default

### 11.2 Intermediate

- Fewer hints
- Similar structures as distractors
- Relationship and function questions
- Optional timer
- Feedback after each section

### 11.3 Difficult

- Few or no labels
- Direct 3D identification or free response
- Multi-step relationships
- Applied anatomical cases
- Mixed systems
- Optional full-exam timer
- Results and explanations at the end

Difficulty should represent deeper reasoning, not obscure trivia.

The future product may contain:

- **Practice:** feedback and explanations during the activity
- **Exam:** assistance withheld until the final results

## 12. Content architecture

Content should be organized as a connected anatomical graph rather than isolated encyclopedia articles.

Example:

> Shoulder region → humerus → shoulder joint → deltoid → movement → related nerves and vessels

Each structure needs a stable internal ID connected to:

- Its selectable 3D mesh
- Names and synonyms
- System and region
- Parent, child, neighboring, and related structures
- Foundation content
- Student/MED content
- Animations
- Questions and lessons
- Sources, authors, reviewers, and versions

This structure enables queries such as:

- What is near this?
- What moves this bone?
- Which nerve controls this muscle?
- Show everything involved in this movement.
- Compare these two structures.

## 13. Recommended MVP

### 13.1 Scope

The first complete learning experience should contain:

- Whole-body Foundation overview
- Sixteen major muscle groups and seventeen major bone groups
- Muscle and skeletal views with outline and isolation controls
- Foundation identity, location, role, movement context, and memory support
- Free Explore
- Identification challenges
- Guest use without an account
- Responsive desktop, tablet, and phone interface

Detailed regional anatomy, Student/MED depth, guided lessons, accounts, and saved progress follow after the whole-body Foundation experience is validated.

### 13.2 Deliberately excluded from the first MVP

- Every system in full detail
- Detailed regional anatomy and Student/MED content
- Accounts, synchronization, and saved progress
- Guided lessons and clinical decision cases
- Native app-store releases
- Full Exam Mode
- Multiplayer or social community
- Augmented reality and virtual reality
- Large achievement or customization systems
- Institutional administration and classroom management

## 14. Technical building blocks in plain language

### 14.1 Frontend

Everything the learner sees and touches: the 3D body, controls, lessons, questions, information cards, profile, and progress.

### 14.2 3D engine

Displays and controls the body: loading models, rotating, zooming, selecting structures, applying holographic materials, controlling visibility, and playing animations.

### 14.3 Backend

The private service behind the application. It authenticates users, loads content, saves progress, calculates results, and enforces permissions.

### 14.4 Database

Organized records for users, anatomical structures, lessons, questions, attempts, progress, mastery, sources, and reviews.

### 14.5 Asset storage and delivery

Stores large 3D models, textures, animations, illustrations, and audio. A content-delivery network can reduce loading time by serving assets efficiently.

### 14.6 API

The controlled messenger between the visible application and the backend. The frontend should not receive unrestricted database access.

### 14.7 Authentication

Creates and verifies user identity, sign-in, account recovery, and sessions. A trusted managed authentication provider should be used rather than inventing a password system.

### 14.8 Content-management system

An authorized administration area where non-programmers can draft, review, approve, and publish anatomy content, lessons, cases, and questions. Educational content should not be hardcoded into the application.

### 14.9 Hosting, monitoring, and backups

Hosting runs Body Atlas online. Monitoring identifies failures and performance problems. Backups protect user and content data and must be tested through actual restoration exercises.

## 15. User accounts, data, and permissions

At launch, a learner can begin as a guest without creating an account. A privacy-preserving guest ID can hold progress on that device. The architecture must keep identity separate from learning records so a guest can later attach progress to an optional account and use it across devices without rebuilding the data model.

Atlas of the Body may save:

- Selected knowledge profile
- Completed lessons
- Structures explored
- Challenge and exam results
- Mastery by system, region, and learning objective
- Bookmarks
- Interface and accessibility preferences
- Optional study streak

Initial roles:

- **Learner:** accesses content and personal progress
- **Content editor:** drafts learning content
- **Medical reviewer:** approves anatomical content
- **Administrator:** manages publishing, roles, and system settings

Permissions must be enforced by the backend, not only by hiding buttons in the interface.

Atlas of the Body will minimize personal information and will not collect personal health information.

## 16. Security, privacy, and reliability

Required controls include:

- Encrypted network connections
- Trusted authentication
- Multi-factor authentication for privileged accounts
- Server-enforced roles and permissions
- Separation of each learner’s private progress
- Protection against automated abuse
- Secure content publishing and file uploads
- Logs for important administrative actions
- Regular, tested backups
- Security and dependency updates
- Account deletion and data export
- Clear privacy and consent choices
- Minimal personal-data collection
- Security testing before a large public launch

Development and procurement should use a recognized verification framework such as the [OWASP Application Security Verification Standard](https://owasp.org/www-project-application-security-verification-standard/).

If Body Atlas is marketed to children, schools, or multiple countries, age-consent and privacy requirements need jurisdiction-specific legal review.

## 17. Web and mobile strategy

### 17.1 Stage 1: Responsive web application

The first version runs in a browser on computers, tablets, and phones. Mouse, keyboard, touch, multiple screen sizes, and phone-performance constraints are considered from the beginning.

### 17.2 Stage 2: Installable web application

Body Atlas may become a Progressive Web App so it can behave more like an installed application and support selected offline content. Large 3D files mean offline support should initially download chosen regions or lessons rather than the entire body. See the [MDN Progressive Web Apps guide](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps).

### 17.3 Stage 3: iPhone and Android applications

If the web experience performs well on phones, a native container such as [Capacitor](https://capacitorjs.com/docs) may provide a practical path to app-store distribution while preserving much of the web codebase.

This path must be validated with the real anatomical assets. Advanced augmented reality, virtual reality, or demanding native graphics may justify a separate native or Unity-based approach later.

## 18. High-level build roadmap

### Step 1: Confirm product definition

Document the promise, primary learner, profiles, supported devices, learning principles, visual direction, business assumptions, and what version one explicitly excludes.

**Completion evidence:** The product team can describe Body Atlas consistently.

### Step 2: Define the first learner journey

Storyboard the first five to ten minutes on desktop and phone: onboarding, profile selection, navigation, selection, isolation, animation, question, decision challenge, and saved progress.

**Completion evidence:** A complete first-session storyboard requiring no programming.

### Step 3: Freeze the MVP boundary

Approve the included and excluded lists in Section 13. Establish a change process for new requests.

**Completion evidence:** A written and accepted MVP scope.

### Step 4: Define the content framework

Create templates and sample records for anatomical structures, lessons, questions, cases, sources, reviews, and versions.

**Completion evidence:** Ten to twenty sample structure records approved for clarity and medical accuracy.

### Step 5: Secure the 3D model strategy

Evaluate licensing, medical accuracy, individual mesh separation, naming, commercial and mobile rights, modification rights, phone performance, and animation suitability.

**Completion evidence:** One legally usable, technically tested body region with documented rights.

### Step 6: Design the interaction prototype

Prototype the main 3D screen, anatomy view, activity selector, visibility controls, structure card, knowledge profile, lesson, challenge feedback, and phone layout.

**Completion evidence:** Target users can navigate the prototype without creator explanation.

### Step 7: Build a technical 3D proof of concept

Test loading, selection, hiding, fading, labels, content linkage, touch interaction, visual quality, and performance on representative devices.

**Completion evidence:** One region operates acceptably on desktop, tablet, Android, and iPhone hardware.

### Step 8: Define the full technical foundation

Specify frontend, 3D engine, backend, database, accounts, asset delivery, content-management workflow, hosting, monitoring, analytics, backups, security, and mobile strategy.

**Completion evidence:** A written architecture reviewed by technical, security, and product owners.

### Step 9: Produce the design system

Define colors, holographic treatments, typography, cards, controls, states, icons, desktop/mobile layouts, keyboard and touch behavior, reduced motion, and accessibility rules.

**Completion evidence:** A reusable design library.

### Step 10: Build the MVP

Implement the 3D viewer, selection, structure cards, view controls, knowledge profiles, lesson engine, challenge engine, accounts, progress saving, content administration, responsive interface, monitoring, backups, and security controls.

**Completion evidence:** The complete shoulder-and-arm learner journey works end to end.

### Step 11: Validate quality

Perform medical, model-mapping, functional, browser, device, performance, accessibility, security, content, synchronization, and backup-restoration testing.

**Completion evidence:** A release checklist with no unresolved critical issues.

### Step 12: Run a limited learner pilot

Observe navigation, comprehension, memory, confusion, enjoyment, content depth, device performance, and voluntary return behavior.

**Completion evidence:** A prioritized revision list based on evidence.

### Step 13: Release and expand deliberately

Add regions and systems one at a time, expand lessons and questions, introduce Practice and Exam Modes, improve personalization, and prepare app-store distribution.

**Completion evidence:** Each expansion follows the same modeling, content, review, and testing process.

## 19. Team roles and accountability

One person may cover multiple roles during an early prototype, but the responsibilities remain distinct:

- **Product owner:** vision, audience, priorities, scope, and acceptance
- **Learning designer:** objectives, lesson sequence, retrieval, feedback, and assessments
- **Anatomy expert/reviewer:** medical accuracy and terminology
- **UX/UI designer:** interaction, information hierarchy, accessibility, and phone layouts
- **3D/technical artist:** models, segmentation, materials, optimization, and animations
- **Frontend/3D engineer:** visible application and 3D interaction
- **Backend engineer:** accounts, content, progress, APIs, and infrastructure
- **QA/accessibility specialist:** functional, device, usability, and accessibility verification
- **Security/privacy reviewer:** threat modeling, verification, data handling, and launch review

AI coding agents may assist many roles, but they do not replace accountable medical, legal, security, privacy, or release owners.

## 20. Major future risks and preventive decisions

The detailed owners, immediate actions, controls, release gates, and required evidence for these risks are maintained in `BODY_ATLAS_RISK_REGISTER.md`. The source-of-truth summarizes product policy; the operational register tracks whether a risk is actually controlled.

### 20.1 Medical accuracy and educational liability — critical

**Risk:** Incorrect mapping, terminology, animation, or explanation damages trust and may miseducate learners.

**Prevention:** Named sources, medical review workflow, version history, visible corrections, content-review dates, and separation between education and diagnosis.

### 20.2 3D model rights — critical

**Risk:** A model may look suitable but prohibit commercial use, modification, mobile distribution, or individual-mesh reuse.

**Prevention:** Written license review before model-dependent development; preserve license evidence and source files.

### 20.3 3D structure quality and mapping — critical

**Risk:** Models may contain inaccurate anatomy, merged structures, inconsistent names, or meshes that cannot be selected reliably.

**Prevention:** Test one region end to end before licensing or preparing the complete body; establish stable IDs and mapping QA.

### 20.4 Phone performance and download size — critical

**Risk:** Desktop-quality models may load slowly, exhaust memory, overheat phones, or respond poorly to touch.

**Prevention:** Define performance budgets, use region-based loading and levels of detail, compress assets, and test average devices early.

### 20.5 Scope explosion — critical

**Risk:** Every body system, learning mode, animation, and audience becomes “necessary” before the first useful release.

**Prevention:** Freeze the vertical-slice MVP; require explicit tradeoffs when adding scope.

### 20.6 Content-production bottleneck — high

**Risk:** Programming advances faster than reviewed anatomy content, leaving a technically impressive but educationally empty product.

**Prevention:** Measure content throughput early; create templates, review roles, authoring tools, and a content calendar.

### 20.7 Learning effectiveness — high

**Risk:** Users enjoy rotating the body but do not retain or apply knowledge.

**Prevention:** Define learning objectives, retrieval practice, spaced review, meaningful feedback, and delayed learner testing.

### 20.8 Anatomical variation and representation — high

**Risk:** One idealized body can imply that anatomy never varies or exclude important body types and sex-related anatomy.

**Prevention:** Be transparent about the reference model; create a staged plan for variation, sex-specific structures, age, and common anatomical variants. Do not imply that one model represents every person.

### 20.9 Visual comfort and sensitivity — medium/high

**Risk:** Some learners may find realistic anatomy distressing, while others need realism for study.

**Prevention:** Holographic and anatomical presentation choices, content warnings where appropriate, and adjustable realism.

### 20.10 Accessibility — high

**Risk:** A canvas-heavy 3D interface becomes inaccessible to keyboard, screen-reader, low-vision, color-blind, or motion-sensitive learners.

**Prevention:** Accessible text alternatives, non-color cues, keyboard workflows, reduced motion, scalable UI, and specialist testing from the prototype stage.

### 20.11 Privacy, minors, and user analytics — high

**Risk:** Collecting age, school, behavior, or detailed learning data creates legal and trust obligations.

**Prevention:** Data minimization, age-market decision before launch, consent design, retention rules, deletion/export, and legal review where needed.

### 20.12 Account and administrator security — high

**Risk:** Attackers access learner records or publish incorrect medical content.

**Prevention:** Managed authentication, MFA for privileged roles, server-enforced authorization, audit logs, secure publishing workflow, backups, and independent review.

### 20.13 Offline synchronization — medium

**Risk:** A learner studies on multiple devices or offline and later receives duplicated, lost, or conflicting progress.

**Prevention:** Define the source of truth, synchronization rules, timestamps, idempotent updates, and visible sync status before offline mode is released.

### 20.14 Cost growth — high

**Risk:** 3D bandwidth, storage, authentication, analytics, database usage, and app-store operations become expensive as users grow.

**Prevention:** Track cost per active learner, set asset-delivery budgets, cache safely, and test realistic load before public launch.

### 20.15 Vendor lock-in and maintainability — medium/high

**Risk:** The application depends on one proprietary service or AI-generated code that future developers cannot understand.

**Prevention:** Portable 3D formats, documented data exports, standard technologies, automated tests, architecture records, code review, and a recoverable backup of content and assets.

### 20.16 Name and intellectual property — high

**Risk:** “Body Atlas,” branding, illustrations, sounds, mnemonics, or source material may conflict with existing rights.

**Prevention:** Trademark/name search before branding investment; record provenance and licenses for every asset and source.

### 20.17 Localization and terminology — medium

**Risk:** Translation breaks anatomical terminology, search synonyms, layouts, or content relationships.

**Prevention:** Separate text from code, use stable structure IDs, support terminology variants, and require specialist translation review.

### 20.18 App-store and platform policies — medium

**Risk:** Native releases introduce review, privacy disclosure, payment, update, and technical requirements.

**Prevention:** Treat app-store distribution as its own release project; validate current policies before implementation.

### 20.19 Community and social features — future high risk

**Risk:** Comments, messaging, shared notes, or user-created content create moderation, abuse, copyright, and privacy responsibilities.

**Prevention:** Do not add social features without a moderation and safety plan.

### 20.20 Business model conflict — high

**Risk:** The product architecture and content plan are built before deciding whether the customer is an individual, school, university, or institution.

**Prevention:** Validate willingness to use and pay during the pilot; keep institutional administration outside the MVP until the target customer is clearer.

## 21. AI-assisted development policy

AI coding agents may be used for:

- Product and technical documentation
- Prototypes and interface implementation
- 3D viewer integration
- Backend and database implementation
- Automated tests and test fixtures
- Performance investigation
- Accessibility checks
- Security-oriented code review
- Build and deployment automation
- Issue decomposition and progress tracking

AI output must be reviewed proportionally to risk. The following require accountable human approval:

- Medical facts and anatomical mappings
- 3D model and content licensing
- Privacy and legal decisions
- Security architecture and launch verification
- Financial commitments and vendor contracts
- Production release approval

Use one primary development environment and repository to maintain consistency. Other coding models or environments may be used for independent review, alternative prototypes, or difficult isolated problems, but should not make conflicting changes without version control and review.

### 21.1 Current AI decision

Codex is the sole selected AI environment for the current planning and research phase. This may be reconsidered only through an explicit product-owner decision recorded in the decision log.

### 21.2 Persistent task structure

- **Master & Product:** source-of-truth, priorities, task assignment, synthesis, and final decisions
- **Medical & Anatomy Research:** authoritative medical sources, taxonomy, anatomical inventory, variation, and review policy
- **Learning Science & Assessment:** learning model, profiles, questions, mastery, pilot, and Exam Mode
- **3D Assets & Licensing:** asset candidates, rights, production pipeline, model QA, and performance requirements
- **UX, Visual & Accessibility:** learner journey, interactions, phone layouts, visual comfort, and accessibility
- **Architecture, Data & Security:** technical options, data, accounts, progress, privacy engineering, security, reliability, and scaling
- **Product, Market & Legal:** customer, competition, validation, name/IP, privacy/legal questions, and business model

The specialist tasks are persistent user-visible Codex tasks, not temporary sub-agents. They provide research and recommendations. The master task resolves conflicts and records accepted decisions here.

### 21.3 Research library

The first pre-build research pass is complete and stored in the `research/` folder. `BODY_ATLAS_RESEARCH_SYNTHESIS.md` is the master index and synthesis. Research recommendations do not become accepted product decisions until the product owner explicitly approves them and this source-of-truth is updated.

## 22. Open decisions

These questions remain intentionally unresolved:

1. Exact Foundation and Student/MED learning objectives
2. Which source curricula and terminology standards guide the content
3. Which detailed body region and structures should follow the initial 33 Foundation groups
4. 3D model source and license
5. Holographic realism level
6. Whether an optional guide character exists
7. Initial business model and target customer
8. Supported languages at launch
9. Minimum supported devices and performance budgets
10. Exact mastery and spaced-review model
11. Whether clinical cases appear in Foundation, Student/MED, or both
12. Native-app timing and criteria
13. Final product name and brand identity

## 23. Reference links

- [Three.js WebGL documentation](https://threejs.org/docs/pages/WebGL.html)
- [Khronos glTF specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
- [MDN Progressive Web Apps](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [Capacitor documentation](https://capacitorjs.com/docs)
- [OWASP Application Security Verification Standard](https://owasp.org/www-project-application-security-verification-standard/)

## 24. Decision log

### 2026-08-28 — Initial definition

- Adopted Body Atlas as a temporary working name.
- Adopted Foundation and Student/MED knowledge profiles.
- Separated anatomy views from learning modes.
- Chose open anatomical exploration rather than progression-locked anatomy.
- Added future Exam Mode with Easy, Intermediate, and Difficult levels.
- Chose web-first, touch-ready planning with future iPhone and Android support.
- Recommended whole-body overview plus detailed shoulder-and-arm MVP.
- Added future-risk register and AI-assisted development boundaries.

### 2026-08-28 — Research workspace and build hold

- Selected Codex as the only AI environment for the current phase.
- Designated this task as Body Atlas — Master & Product.
- Created six persistent specialist research tasks.
- Created an operational risk register with owners, immediate actions, evidence, and release gates.
- Confirmed that research and planning are authorized, while application construction remains explicitly on hold.

### 2026-08-29 — Foundation research completed

- Completed six initial research workstreams: medical/anatomy, learning science, 3D assets/licensing, UX/accessibility, architecture/security, and product/market/legal.
- Saved the full cited memos in `research/` and added `BODY_ATLAS_RESEARCH_SYNTHESIS.md`.
- Identified proposed decisions for product-owner review without silently adopting them.
- Confirmed that no app code, prototype, service configuration, asset purchase, license acceptance, external contact, or public validation has begun.

### 2026-08-29 — Product-owner green flags

- Changed the temporary working name from Body Atlas to Atlas of the Body.
- Confirmed an 18+ first validation audience focused on early PT/OT/allied-health learners.
- Fixed the MVP anatomy boundary through the elbow and proximal radioulnar joint, excluding detailed wrist and hand.
- Adopted FIPAT TA2 v2.07 and independent internal structure IDs.
- Adopted Guided Spatial Retrieval and evidence-based mastery.
- Adopted WCAG 2.2 AA, semantic navigation, reduced motion, and Holographic-only MVP presentation.
- Approved planning for no-code validation and future expert review, without authorizing external contact yet.
- Approved continued license research without downloads, purchases, acceptance, or vendor contact.
- Accepted the web/PWA and WebGL2 planning direction without authorizing implementation.

### 2026-08-29 — Safety, access, laterality, and validation

- Excluded personal health input, diagnosis, treatment, clinical decision support, advertising, data brokerage, and invasive tracking.
- Approved guest-first access with account-ready, multi-user architecture for later growth.
- Chose no guaranteed offline support for the MVP; limited offline content remains a future option.
- Approved bilateral anatomy with stable left/right IDs.
- Approved preparation of validation materials and reviewer plans, while keeping all external contact unauthorized.
- Shortened persistent task titles by removing the product-name prefix.

### 2026-08-29 — Next planning package

- Approved preparation of the first-session storyboard, exact MVP anatomy inventory, sample content template, validation plan, and human-reviewer requirements.
- Kept application construction and external contact on hold.
- Added `PRE_DEVELOPMENT_PLANNING_PLAYBOOK.md` as a reusable foundation-planning method for future applications and games.

### 2026-08-29 — Pre-development package prepared

- Prepared the first-session storyboard, proposed exact MVP anatomy inventory, content model and samples, and validation/human-review plan in `planning/`.
- Added `planning/README.md` as the package index and readiness-gate summary.
- Marked the package as awaiting product-owner review; human review, external validation, 3D asset acceptance, technical proof, and application development remain unauthorized or incomplete.

### 2026-08-29 — Technical proof authorized

- Accepted the prepared planning package as the baseline.
- Chose Foundation as the default profile and English as the initial language.
- Excluded guide character, sound, and clinical cases from the MVP.
- Confirmed the product owner as the sole product authorizer for the technical-proof stage; external evidence and expert review remain future quality/release gates rather than product authorization.
- Required every external tool, library, asset, licence, and service to be free of charge, with no paid trials or purchase commitments.
- Authorized a narrow 3D technical proof, but not full MVP development or public deployment.

### 2026-08-29 — Local technical proof implemented

- Acquired and verified the official zero-cost BodyParts3D proof source and recorded immutable checksums and provenance.
- Built a local five-structure shoulder proof with stable Atlas IDs, 3D interaction, semantic navigation, responsive controls, and no backend or external runtime service.
- Passed GLB validation, unit tests, type checking, production build, size budgets, dependency audit, and open-source licence scan.
- Recorded the result as partial because browser visual inspection, accessibility checks, representative phone performance, human anatomy review, SBOM generation, and public-distribution licence resolution remain incomplete.
- Kept full MVP development and public deployment unauthorized.

### 2026-08-29 — Entry and whole-body viewer direction

- Replaced the sparse proof interface with a dedicated product-introduction page and separate 3D explorer.
- Added an original decorative anatomy hero visual and a validated 203,382-triangle whole-body surface model from the existing approved proof source.
- Prioritized rotation, vertical orbit, panning, zoom, reset, and front/side/back presets; structure selection remains deferred.

### 2026-08-29 — Neutral body and major-muscle selection

- Neutralized the proof body's anterior pelvic surface for a non-explicit learning presentation.
- Acquired and verified the richer official zero-cost BodyParts3D IS-A package after the smaller package proved insufficient.
- Added 16 selectable muscle groups with direct 3D picking, list selection, emphasis, and side-panel naming.
- Recorded lats, rectus abdominis, and erector spinae as current source gaps.

### 2026-08-29 — Major-bone explorer

- Added a Bones page beside the Muscles page using the same rotation, zoom, direct selection, list selection, emphasis, and information-panel concept.
- Grouped the skeleton into 17 familiar Foundation-level bone groups and retained the neutral body surface as spatial context.
- Built and validated the bone asset entirely from the already verified zero-cost BodyParts3D source.

### 2026-08-29 — In-context selection feedback

- Added a compact name label beside a structure selected directly on the 3D model.
- Kept the detailed information card and anatomy list as persistent secondary references.
- Added a close control to the nearby label and removed redundant introductory and interaction-help blocks from both explorer sidebars.

### 2026-08-29 — Whole-body Foundation phase authorized

- Replaced the earlier detailed shoulder-and-arm MVP direction with a broad whole-body Foundation atlas followed by deeper regional study.
- Authorized concise learning content, body/anatomy visibility controls, isolation, and the first structure-identification challenge.
- Kept the content medically unapproved until qualified human review and kept accounts, synchronization, and public deployment outside this phase.

### 2026-08-29 — Foundation specialist review completed

- Completed delegated medical, learning-science, UX/accessibility, and architecture reviews in `reviews/`.
- Recorded the combined priorities in `reviews/FOUNDATION_REVIEW_SYNTHESIS.md`.
- Kept the current build classified as a local prototype; P1 content, phone UX/accessibility, learning-loop, state-model, identity, validation, and performance findings must be corrected before broader expansion.

### 2026-08-29 — First corrective pass completed

- Corrected the six substantive anatomy-content findings and added visible coverage and reference-configuration disclosures; all content remains pending qualified human review.
- Replaced immediate quiz scoring with explicit answer submission, preserved first-attempt history, reviewed-content clues, and bounded six-item rounds.
- Integrated a pure, serializable, tested whole-body viewer-state model and clarified camera reset versus anatomical context restoration.
- Fixed the nested main landmark, forced list-to-canvas focus movement, active-state semantics, mobile viewer order, mobile error visibility, touch targets, and essential small-text contrast/size.
- Added runtime Foundation-content validation and expanded automated coverage to 33 passing tests.
