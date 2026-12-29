# Body Atlas — UX, Visual Experience & Accessibility Interaction Specification

**Status:** Research recommendation for master review  
**Date:** 2026-08-28  
**Scope:** Responsive web MVP; whole-body overview plus detailed shoulder and arm

## 1. Core recommendation

Body Atlas should feel like a calm, responsive science exhibit rather than a technical 3D editor.

The defining interaction model is:

> Choose what to see → explore it spatially → select something → understand it → act on a question → receive explanatory feedback → return safely to context.

Five principles should govern every device:

1. **Anatomy View and Learning Activity remain visibly independent.**
2. **Every 3D action is reversible and available through an explicit control.**
3. **Spatial context is preserved unless the learner intentionally isolates anatomy.**
4. **The semantic anatomy navigator is a first-class experience, not a fallback afterthought.**
5. **Holographic comfort, accessibility and phone usability are release requirements.**

Adopt **WCAG 2.2 Level AA** for the complete learner journey, with the AAA reduced-animation criterion as an additional product requirement. W3C recommends WCAG 2.2 as the current target and emphasizes that conformance still requires human evaluation and testing with disabled users. [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [W3C guidance on involving users](https://www.w3.org/WAI/test-evaluate/involving-users/)

## 2. Current-product pattern review

Current anatomy products validate the underlying feature set:

| Observed pattern | Evidence | Body Atlas implication |
|---|---|---|
| Rotate, pan, zoom; select anatomy; hide, fade and isolate | [Complete Anatomy quick start](https://3d4medical.com/es/support/complete-anatomy/get-started-ca) | Expected baseline, not differentiation |
| Search by structure, synonym or cluster and focus the model | [Complete Anatomy updates](https://3d4medical.com/updates), [Complete Anatomy search](https://3d4medical.com/support/complete-heart/search-3) | Search must understand synonyms, laterality, region and system |
| System/layer visibility with a way to restore hidden anatomy | [Complete Anatomy layers and systems](https://3d4medical.com/support/complete-heart/layers-and-systems) | Mixed visibility and reset state must remain visible |
| Direct 3D identification questions that may require rotating or hiding anatomy | [BioDigital 3D quiz guidance](https://support.biodigital.com/hc/en-us/articles/1500010289681-Create-a-Select-Anatomy-in-3D-quiz-question) | Challenges should assess spatial decisions, not only recall |
| Questions chosen from explicit learning objectives | [BioDigital question-type guidance](https://support.biodigital.com/hc/en-us/articles/1500010883741-How-do-I-choose-the-right-question-type-for-my-quiz) | Every activity requires an objective and explanatory feedback |
| Step-by-step modules with models, animation and short quizzes | [Visible Body courses](https://www.visiblebody.com/teaching-anatomy/courses) | Guided lessons should be short, interruptible sequences |
| Keyboard navigation, screen-reader-readable UI, contrast improvements and undo/redo | [BioDigital accessibility update](https://support.biodigital.com/hc/en-us/articles/360047165713-April-2020-Accessibility-global-undo-and-redo-and-new-2D-publishing-options) | Accessibility must cover model-changing actions, not only surrounding menus |

The product opportunity is therefore not a proprietary gesture. It is a clearer mental model, calmer visual language, stronger feedback and a complete non-canvas path through the same anatomy.

## 3. First 5–10 minute learner journey

Recommended first session: approximately eight minutes, with every instructional step skippable.

### 0:00–0:30 — Welcome and comfort

Show:

- One sentence: “Explore the human body in 3D, then test what you notice.”
- Primary action: **Start exploring**
- Secondary action: **Accessibility and comfort**
- Optional sign-in, never blocking the first exploration

Accessibility and comfort offers:

- Reduced motion
- Larger interface text
- High contrast
- Sound off
- Holographic presentation description

**Recommendation requiring master approval:** allow a guest first session and ask for an account only when saving progress across devices.

### 0:30–1:00 — Choose explanation depth

Two cards:

- **Foundation:** clear language, essential terms and short explanations
- **Student/MED:** formal terminology, relationships, innervation, blood supply and introductory clinical context

Supporting copy:

> You can switch at any time. This changes explanation depth, not which anatomy you may explore.

Do not ask the learner to choose age, occupation or medical experience during onboarding.

### 1:00–2:00 — Whole-body orientation

Open the holographic whole body in anterior view with:

- `VIEW · Musculoskeletal`
- `ACTIVITY · Free Explore`
- A concise prompt: “Drag the body to turn it. Select the highlighted shoulder when ready.”
- Visible alternatives: rotate left/right, zoom in/out and standard-view menu
- A **Skip guidance** action

The prompt completes when the learner performs the action. Avoid a carousel explaining controls before the learner sees the model.

### 2:00–3:15 — Select and understand

The learner selects the deltoid.

Result:

- Deltoid receives a bright outline, subtle patterned highlight and label.
- Nearby anatomy remains visible but visually quieter.
- The structure card opens with name, pronunciation, location and primary function.
- Selection actions appear: **Focus**, **Fade others**, **Isolate**, **Move**, **Bookmark**.
- A status message confirms the selection for assistive technology.

Foundation gets a brief plain-language explanation. Student/MED gets the same identity plus formal detail.

### 3:15–4:15 — Isolate without losing context

Prompt:

> Isolate the deltoid, then return it to the shoulder.

When isolation begins:

- Save the previous camera and visibility state.
- Show a persistent banner: `ISOLATED · Deltoid`.
- Provide one dominant action: **Return to shoulder context**.
- Never require Reset to leave isolation.

Returning restores the exact earlier state.

### 4:15–5:15 — Observe movement

The learner activates **Move**.

- Animation starts only after activation.
- Controls include play/pause, restart, step backward/forward and text description.
- Agonist anatomy is emphasized; supporting anatomy remains visible.
- Reduced-motion mode uses discrete poses or a short crossfade.
- The explanation says what moved and why.

### 5:15–6:15 — Quick retrieval

Ask one short question:

> Which movement is the deltoid helping produce here?

Feedback includes:

- Correct answer or correction
- A named anatomical cue
- A replay/step-through option
- No celebratory motion that obscures anatomy
- No red/green-only signal

### 6:15–7:30 — Decision challenge

Example:

> Find the bone where the deltoid attaches on the upper arm. Reveal or fade anatomy as needed.

The learner must choose an anatomical action, not merely pick from text answers. An incorrect answer should remain selected briefly while feedback explains the relevant relationship.

### 7:30–8:00 — Completion and agency

Show:

- “You explored the deltoid, observed abduction and identified the humerus.”
- **Continue exploring**
- **Try the shoulder lesson**
- **Save this progress**

Avoid points, streak pressure or account interruption before this moment.

## 4. Main interaction model

### 4.1 Anatomy View versus Learning Activity

These controls must never look like one mutually exclusive tab set.

**Anatomy View answers:** “What anatomy is displayed?”  
**Learning Activity answers:** “What am I doing with it?”

Recommended persistent presentation:

```text
ANATOMY VIEW
Musculoskeletal ▼
Bones · Joints · Muscles · Tendons

LEARNING ACTIVITY
Free Explore ▼
No active lesson
```

Rules:

- Changing **View** may update systems and visibility.
- Changing **Activity** does not silently change the view.
- A guided lesson may request a prepared anatomy state, but must first save the learner’s state and disclose: “This lesson will arrange the shoulder for Step 1.”
- Exiting a lesson offers **Return to my previous view**.
- Starting a challenge preserves view and camera unless the challenge explicitly defines a starting position.
- The combined state remains visible: `Musculoskeletal · Guided Lesson`.

### 4.2 Visibility and physical layers

Use three explicit states:

- **Visible**
- **Faded**
- **Hidden**

Avoid a continuous opacity slider as the primary mechanism. Sliders can be difficult with touch assistive technologies and add unnecessary precision demands. [WAI-ARIA slider guidance](https://www.w3.org/WAI/ARIA/apg/patterns/slider/)

Each system, tissue or structure row shows:

- Text name
- State word
- State icon
- Non-color indicator
- Action menu
- Mixed-state marker when children differ

Persistent recovery controls:

- Undo
- Redo
- `Hidden: 4`
- Show all
- Reset view

Reset should be scoped:

- **Reset camera**
- **Restore visibility**
- **Reset entire scene**

This prevents a learner from destroying useful work when they only meant to recenter the model.

### 4.3 Selection and disambiguation

Selection must work through both canvas and anatomy navigator.

A selected structure receives:

- Strong outline
- Restrained glow
- Optional hatch or edge pattern
- Persistent label
- Text confirmation in the information panel
- Selected state in the anatomy navigator

If one pointer location could mean several structures, show a disambiguation list such as:

```text
What did you mean?
• Deltoid
• Acromion
• Subacromial bursa
```

Do not make the user repeatedly tap thin or overlapping anatomy.

Single selection is the default. Multi-select is an explicit mode used only when a lesson or challenge requires it.

### 4.4 Isolation

Isolation is a temporary context with its own state, not another permanent visibility mutation.

Required behavior:

- Snapshot camera, visibility, labels and selection.
- Isolate one structure or a deliberate group.
- Keep orientation marker and structure identity visible.
- Allow adding neighboring structures.
- Exit with one action and restore the snapshot.
- Support Undo after exit.

### 4.5 Search and anatomy navigator

Search is an editable combobox following the WAI-ARIA pattern, including keyboard-operable suggestions. [WAI-ARIA combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/)

Search should match:

- Common and anatomical names
- Latin or approved terminology where available
- Synonyms and historic/eponymous terms where policy permits
- Abbreviations
- Region
- System
- Laterality
- Common misspellings

Example result:

```text
Deltoid
Muscle · Left shoulder
Also: musculus deltoideus
[Reveal and select]
```

The anatomy navigator offers:

- Browse by region
- Browse by system
- Search
- Recently selected
- Bookmarks

Use standard disclosure lists or a correctly implemented accessible tree. A tree is appropriate only if keyboard focus and selection remain distinct. [WAI-ARIA tree pattern](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/)

Every currently selectable mesh must have a synchronized semantic structure entry. Do not place thousands of meshes directly in the page’s global Tab order.

### 4.6 Labels

Provide label modes:

- Off
- Selected only
- Important structures
- All visible structures

Default to **Selected only** during free exploration.

Rules:

- Labels use opaque or strongly blurred backing; text must not sit directly on moving anatomy.
- Leader lines remain traceable.
- Labels avoid overlapping the selected structure.
- Collided labels group into a count that can be expanded.
- Selecting a label selects the structure.
- Rotating the body may temporarily simplify non-selected labels, but the selected label remains.
- Challenges state clearly whether labels are available, hidden or offered as a hint.
- Every label exists as actual accessible text outside the canvas.

### 4.7 Foundation and Student/MED switching

The profile switch belongs in the structure/content panel and global preferences, not among anatomy layers.

Switching profile:

- Keeps camera, view, visibility, activity and selected structure unchanged.
- Replaces or expands content in place.
- Announces the new depth.
- Preserves Foundation mastery.
- Never implies that Foundation is childish or incomplete.

Recommended wording:

```text
EXPLANATION DEPTH
Foundation ▼

Switching depth changes the explanation,
not the anatomy available to you.
```

If Student/MED detail is unavailable, say so explicitly and retain approved Foundation content. Never show unreviewed placeholder medical detail.

## 5. Guided lessons, challenges and feedback

### Guided lesson shell

Every step contains:

- Objective
- `Step 2 of 6`
- One primary instruction
- Expected interaction
- Hint
- Back
- Next or Check answer
- Exit lesson
- Return to lesson view

Learners may explore away from the prepared camera without losing the step. Show **Return to lesson view** instead of forcibly snapping them back.

### Challenge behavior

- Do not start timers by default.
- Do not submit on first selection; use an explicit **Check answer** action.
- Show multi-answer progress without revealing remaining answers.
- Preserve the learner’s attempted selection during feedback.
- Offer **Try again**, then **Hint**, then **Show and explain**.
- Feedback names both the chosen and correct structures.
- Correctness uses icon, heading, wording and outline—not color alone.
- A wrong answer does not remove progress, punish a streak or produce a startling sound.

For visual-spatial identification assessments, WCAG permits a sensory-test exception to full text equivalence, but the test’s purpose still needs a text description. Such tasks should not become the only route to required course progress. Provide a parallel relationship/function question for learners unable to perform visual identification. [WCAG non-text content guidance](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)

## 6. Responsive layouts and phone interaction

### Desktop

```text
┌──────────────────────────────────────────────────────────────────────┐
│ Body Atlas     Search anatomy…          Profile · Progress · Settings│
├────────────────┬───────────────────────────────┬─────────────────────┤
│ ANATOMY VIEW   │ Musculoskeletal · Free Explore│ DELTOID             │
│ Musculoskeletal│                               │ Left shoulder       │
│                │          3D BODY              │ pronunciation       │
│ VISIBILITY     │                               │                     │
│ Bones   Visible│                               │ Primary function…   │
│ Joints  Visible│                               │                     │
│ Muscle  Visible│  [front] [left] [right]       │ Foundation ▼        │
│ Tendons Faded  │  [−] [+] [reset camera]       │                     │
│                │                               │ Focus Fade Isolate  │
│ ACTIVITY       │                               │ Move Bookmark       │
│ Free Explore   │                               │                     │
├────────────────┴───────────────────────────────┴─────────────────────┤
│ Undo · Redo · Hidden: 0 · Restore visibility                        │
└──────────────────────────────────────────────────────────────────────┘
```

### Tablet

Use a dominant canvas with:

- Compact top row for View and Activity
- Collapsible anatomy/visibility panel on one side
- Structure details as a side sheet in landscape
- Structure details as a bottom sheet in portrait
- Same explicit camera controls as desktop
- No hover-dependent functionality

### Phone portrait

```text
┌────────────────────────────┐
│ ☰  Musculoskeletal · Explore│
│ Search                 Help │
├────────────────────────────┤
│                            │
│          3D BODY           │
│                            │
│       Deltoid label        │
│                            │
│ [−] [+] [Front] [Reset]    │
├────────────────────────────┤
│ DELTOID              ⌃     │
│ Left shoulder · Muscle     │
│ Focus  Fade  Isolate  Move │
└────────────────────────────┘
```

Swiping the structure summary upward expands details. The expanded sheet must not obscure the currently keyboard-focused control and must have explicit close/collapse buttons.

### Phone lesson

```text
┌────────────────────────────┐
│ Step 2 of 6      Exit lesson│
├────────────────────────────┤
│                            │
│          3D BODY           │
│                            │
├────────────────────────────┤
│ Find the deltoid.          │
│ Hint: It covers the outer… │
│                            │
│ [Hint]       [Check answer]│
└────────────────────────────┘
```

### Phone gestures

- One-finger drag on the canvas: rotate
- Pinch: zoom
- Two-finger drag: pan
- Tap: select
- Double tap: optional focus shortcut
- Sheet swipe: expand/collapse

Every gesture has a visible alternative:

- Zoom −/+
- Rotate left/right/up/down
- Standard view menu
- Focus selection
- Expand/collapse button
- Close button

Do not require long-press, double-tap, pinch or two-finger movement. WCAG requires simple pointer alternatives for multipoint/path gestures and alternatives to dragging. [Pointer gestures](https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html), [Dragging movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)

Support portrait and landscape without asking the learner to rotate the device. [WCAG orientation guidance](https://www.w3.org/WAI/WCAG22/Understanding/orientation.html)

Use at least 44×44 CSS-pixel hit areas for ordinary controls and preferably 48×48 on phones. This exceeds WCAG’s 24×24 CSS-pixel AA minimum and aligns with mobile-platform accessibility guidance. [WCAG target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), [Apple accessibility guidance](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Android accessibility guidance](https://developer.android.com/guide/topics/ui/accessibility/views/apps-views)

## 7. Accessibility specification

### Keyboard

All functionality must have a keyboard route. W3C explicitly requires comparable keyboard operation, including alternatives for pointer-only actions. [WCAG keyboard guidance](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)

Recommended keyboard model:

- `Tab` moves among page regions and control groups.
- Arrow keys move within toolbars, lists and menus.
- `Enter` or `Space` activates.
- `Escape` closes sheets/dialogs or exits temporary isolate mode.
- `Ctrl/Cmd + K` focuses anatomy search.
- Canvas navigation mode is entered explicitly.
- In canvas navigation mode:
  - Arrows rotate
  - `Shift` + arrows pan
  - `+` / `−` zoom
  - `Home` returns to standard view

Do not activate single-character shortcuts globally because they can conflict with assistive technology or speech input. Provide a discoverable shortcuts dialog and allow shortcuts to be disabled.

Toolbar groups should use the WAI-ARIA toolbar keyboard model. [Toolbar pattern](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/)

### Screen readers

Recommended reading order:

1. Header and search
2. Current View and Activity
3. 3D view summary
4. Anatomy navigator
5. Selected-structure details
6. Lesson or challenge controls
7. Status and save state

Provide skip links:

- Skip to anatomy navigator
- Skip to selected structure
- Skip to lesson
- Skip past 3D view

The canvas summary might read:

> 3D anatomy view. Anterior whole-body view. Musculoskeletal system visible. Left shoulder centered. Deltoid selected.

Do not announce every frame during rotation. Announce meaningful settled changes such as:

- Structure selected
- View changed
- Anatomy hidden or restored
- Isolation started or ended
- Loading complete
- Answer recorded
- Progress saved or queued offline

Status messages must be exposed programmatically without unexpectedly moving focus. Avoid excessively chatty live regions. [WCAG status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)

The HTML standard recommends mapping interactive canvas regions to focusable semantic equivalents. Body Atlas should accomplish this through the synchronized anatomy navigator, filtered search and selected-structure controls. [HTML canvas accessibility requirements](https://html.spec.whatwg.org/multipage/canvas.html)

### Color and contrast

Required:

- Normal text: at least 4.5:1
- Large text: at least 3:1
- Controls, boundaries, focus and selected-state graphics: at least 3:1
- Text labels over 3D content use a controlled background
- System color is supplemented by name, icon and texture/pattern
- Correct/incorrect uses wording, icon and geometry
- Selected, focused and hovered states remain distinguishable

[WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html), [use of color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)

### Low vision and magnification

- Text scales to 200% without loss of content or controls.
- Surrounding UI reflows at a 320 CSS-pixel viewport.
- The 3D canvas may remain a two-dimensional visual region, but controls and content panels must reflow.
- No fixed bottom sheet may cover keyboard focus.
- Labels, leader lines and selection outlines scale independently.
- Offer high-contrast and larger-label settings.
- The selected structure remains locatable after zoom.
- The entire structure record is available in a full-screen text view.

[WCAG resize text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html), [reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html), [focus not obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)

### Reduced motion and media

Honor both operating-system preference and an in-product setting.

Reduced-motion mode:

- No idle body rotation
- No pulsing background
- No parallax
- No animated sheet travel
- No camera fly-through
- Isolation uses a brief crossfade
- Movement demonstrations use discrete frames when possible
- Essential process animation includes pause, restart, step and text sequence

Any automatically moving content lasting more than five seconds requires pause/stop/hide. Body Atlas should also meet the AAA requirement to disable non-essential interaction-triggered animation. [Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html), [Animation from interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions)

Sound:

- No essential information through sound alone
- Global mute
- Captions/transcripts for narration
- Visual equivalent for audio cues
- No startling error sounds
- Remember the learner’s preference

## 8. Visual realism and emotional comfort

### Holographic default

- Deep blue background without visually noisy stars or particles
- Soft materials and controlled translucency
- Anatomical color families that remain understandable in monochrome
- No wet, bloody or surgical textures
- No sudden exposure of deep anatomy
- No tearing/peeling metaphor
- Layer transitions use dissolve, fade or calm separation
- Neutral, dignified pose and camera framing

### Realism policy recommendation

For the MVP, ship one polished **Holographic** presentation plus comfort settings. Treat **Anatomical** realism as a later tested mode.

Before entering a higher-realism mode:

- Show a concise content notice
- Preview the change
- Require an intentional confirmation
- Remember the preference
- Provide a persistent route back to Holographic
- Never change realism automatically during a case or lesson

The reference model must be described accurately without implying that it represents all bodies. Variation, laterality, sex-related anatomy and body diversity need a reviewed representation statement.

## 9. Empty, loading, error and offline states

### Initial loading

Show useful content before the highest-detail model is ready:

```text
Opening the whole-body overview…
✓ Interface ready
• Preparing anatomy
• Loading shoulder detail

[Read lesson introduction] [Use text anatomy navigator]
```

Rules:

- Use determinate progress only when accurate.
- Do not show a frozen hologram with no explanation.
- Load the low-detail overview before detailed regional anatomy.
- Keep text lesson content available.
- Announce completion programmatically.

### Empty search

```text
No structure matched “deltoid nerv”.

Try:
• Deltoid
• Axillary nerve

Or browse Shoulder → Muscles
```

Preserve the entered query and offer synonyms rather than merely saying “No results.”

### Model or graphics failure

```text
The interactive model could not open on this device.

You can still browse the shoulder using:
[Anatomy navigator] [Illustrated view] [Lesson text]

[Try the 3D model again]
```

A 3D failure must not make educational content unavailable.

### Region-detail failure

Keep the whole-body model active and explain that detailed shoulder anatomy failed. Offer retry and the semantic structure list.

### Save failure

- Retain the attempt locally.
- Show `Saved on this device · Not yet synced`.
- Provide retry.
- Do not use a transient toast as the only warning.
- Never ask the learner to repeat a completed question because syncing failed.

### Offline

Until the architecture task defines synchronization, promise only conservative behavior:

- Clearly show offline status.
- Open already cached/downloaded content where possible.
- Mark unavailable regions before the learner enters them.
- Queue bookmarks and ordinary practice progress locally.
- Show unsynced item count.
- Do not support high-stakes exam submission offline by default.
- Reconcile without duplicate attempts.

### Session expiry

Preserve the current model and unsaved local state. Ask the learner to sign in again only when saving or accessing private content.

## 10. Usability-test plan and provisional gates

W3C recommends combining standards evaluation with disabled-user testing throughout development; automated tools alone cannot establish accessibility. [W3C evaluation overview](https://www.w3.org/WAI/test-evaluate/)

### Representative tasks

1. Start in Foundation without moderator instruction.
2. Explain the difference between View and Activity.
3. Rotate and select the left deltoid.
4. Isolate it and restore shoulder context.
5. Search for the humerus using a synonym or partial term.
6. Change a tissue from visible to faded, then undo.
7. Switch to Student/MED and explain what changed.
8. Complete the movement question and decision challenge.
9. Recover from an intentionally hidden structure.
10. Continue after simulated loading, offline and save errors.

### Provisional product gates

- At least 90% identify current View and Activity correctly.
- At least 85% select, isolate and restore the deltoid without moderator assistance.
- At least 90% recover from an accidental hide using Undo, hidden count or restore.
- At least 80% accurately explain that profile switching changes depth, not anatomy access.
- At least 85% complete the phone journey without invoking browser navigation or losing the model.
- No participant encounters a required hidden gesture.
- No recurring unexpected graphic reveal or avoidable distress.
- Challenge participants can explain why an incorrect choice was incorrect.
- Critical flows contain no known WCAG 2.2 A/AA failure.
- Critical flows are fully operable keyboard-only.
- Critical flows pass manual testing with representative screen reader and browser combinations.
- Text remains usable at 200% and the surrounding interface reflows at 320 CSS pixels.
- Reduced-motion mode contains no non-essential camera or interface animation.

Percentages are recommended acceptance thresholds, not research findings.

### Accessibility participant matrix

Include people who use:

- Keyboard only
- VoiceOver on iOS/macOS
- NVDA or JAWS on Windows
- TalkBack on Android
- Screen magnification
- High contrast or forced colors
- Switch, voice or alternative pointing input
- Reduced motion

Also include Foundation beginners, beginning medical/anatomy students and phone-first learners. Run small formative rounds throughout design, then a larger validation round; do not generalize from one disabled participant.

## 11. Risk list

| Risk | Related register | Required mitigation/evidence |
|---|---|---|
| Canvas becomes the only meaningful interface | R10 | Equivalent synchronized anatomy navigator; keyboard and screen-reader task completion |
| View, visibility and Activity become conflated | R07, R10 | Independent labels and change rules; first-session comprehension test |
| Tiny/overlapping anatomy makes touch selection unreliable | R03, R04, R10 | Disambiguation list, search/list selection, phone error-rate testing |
| Isolation or hiding destroys orientation | R07, R10 | Snapshot/restore isolation, hidden count, undo and scoped reset |
| Label density obscures anatomy | R09, R10 | Selected-only default, collision handling, scalable labels |
| Holographic glow produces poor contrast | R09, R10 | Opaque label surfaces, tested palette, non-color cues and high-contrast mode |
| Realism causes distress or avoidance | R09 | Holographic MVP, notices, intentional opt-in and comfort testing |
| Motion produces nausea or distraction | R09, R10 | Reduced-motion parity, no autoplay, pause/step/text alternatives |
| Phone controls compete with browser/system gestures | R04, R10 | Canvas-bounded gestures, visible alternatives, portrait/landscape testing |
| Foundation feels inferior or Student/MED overwhelms | R07 | Neutral explanation-depth language; in-place switching tests |
| Visual identification blocks blind learners’ progress | R07, R10 | Parallel objective-aligned nonvisual challenges; learning-designer review |
| Offline state duplicates or loses progress | R13 | Visible queue and sync policy; architecture-owned recovery testing |
| Synonyms/localization break search or layout | R17 | Stable terminology IDs, reviewed aliases, long-text and RTL tests |
| Reference body implies universality | R08 | Reviewed reference-model statement and representation roadmap |

## 12. Recommendations to the master task

### Accept now

1. Adopt WCAG 2.2 AA for complete critical journeys, plus reduced interaction animation as a product requirement.
2. Make the semantic anatomy navigator a co-equal route to selection, visibility, content and activities.
3. Adopt independent Anatomy View and Learning Activity controls with preserved state.
4. Use visible/faded/hidden states, snapshot-based isolation, global Undo/Redo and scoped Reset.
5. Use simple phone gestures only when visible alternatives exist.
6. Make Holographic the sole MVP realism style until comfort testing supports expansion.
7. Use the eight-minute first-session journey as the prototype storyboard.
8. Test with disabled learners from the first interactive prototype, not only before release.

### Open decisions

- Whether guest exploration is allowed before account creation
- Whether the MVP includes any downloadable/offline lesson
- Exact minimum device and browser matrix
- Which nonvisual challenges are considered equivalent for mastery
- Approved reference-model and representation language
- Whether Anatomical realism is MVP, post-MVP or future-only
- Whether an optional guide character adds enough value to justify visual and cognitive load

### Human/specialist review required

- Accessibility specialist: conformance plan and assistive-technology matrix
- Learning designer: alternate assessment equivalence and feedback rules
- Anatomy reviewer: reference-model, terminology and relationship labels
- Architecture lead: cached content, progress queue and sync recovery
- Medical/visual reviewers: realism boundaries and sensitive-content notices

The interaction direction is ready for a storyboard and low-fidelity usability prototype once the master task authorizes that phase.
