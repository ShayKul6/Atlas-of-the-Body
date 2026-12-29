# Atlas of the Body — First-Session Storyboard

**Status:** Approved no-code planning artifact  
**Scope:** First 5–10 minutes; responsive desktop and phone experience  
**Primary learner:** Adult first-year PT/OT/allied-health learner, with Foundation also suitable for a curious beginner  
**Reference journey:** Left shoulder; deltoid, abduction, and humerus  
**Build status:** No application construction is authorized by this document  
**Prepared:** 2026-08-29

## 1. Purpose

This storyboard defines the first useful learner experience before any interface or application is built. It tests whether a learner can:

1. Enter without an account.
2. choose comfortable and accessible settings.
3. understand that **Anatomy View** controls what is visible while **Learning Activity** controls what they are doing.
4. orient a whole-body model and inspect the left shoulder.
5. select, isolate, understand, and restore the deltoid in context.
6. retrieve one fact and make one spatial decision.
7. receive explanatory feedback and leave with a clear return path.

The experience should feel like a calm science exhibit, not a technical 3D editor. The 3D body is central, but the synchronized semantic anatomy navigator is a co-equal route through the same content and activities.

## 2. Fixed product rules

- The learner enters as a guest; sign-in is optional and never blocks the first session.
- The learner may switch between **Foundation** and **Student/MED** without changing available anatomy.
- **Anatomy View** and **Learning Activity** remain visibly independent and preserve each other's state.
- The MVP presentation is Holographic only.
- The first session uses the Guided Spatial Retrieval sequence: Orient → Guided Explore → Retrieve → Decide → Visual Feedback → Future Return.
- Free Explore does not count as mastery.
- No personal health information, diagnosis, treatment, or clinical decision support is requested or provided.
- The MVP requires an internet connection; offline study is not promised.
- Every pointer or touch action has a visible control and keyboard route.
- The learner can complete the critical journey through the semantic anatomy navigator without operating the 3D canvas.
- All medical copy, structure relationships, movement animation, and assessment answers remain provisional until qualified review.

## 3. Session map

| Time | State | Learner outcome |
|---|---|---|
| 0:00–0:30 | Welcome and guest entry | Begins immediately and discovers comfort controls |
| 0:30–1:00 | Explanation depth | Chooses Foundation or Student/MED and understands the difference |
| 1:00–1:30 | Loading and orientation state | Sees useful text while the model prepares |
| 1:30–2:15 | Whole-body orientation | Understands current View and Activity; turns or semantically browses the body |
| 2:15–3:15 | Select the deltoid | Selects the left deltoid and receives an explanation |
| 3:15–4:15 | Isolate and restore | Inspects the deltoid without losing shoulder context |
| 4:15–5:15 | Movement demonstration | Observes representative shoulder abduction with accessible controls |
| 5:15–6:15 | Retrieval question | Commits to an answer about the movement |
| 6:15–7:30 | Decision challenge | Finds the upper-arm bone related to the deltoid attachment |
| 7:30–8:15 | Feedback and progress | Understands the decisive anatomical relationship and sees honest progress |
| 8:15–9:00 | Exit or continue | Leaves safely, continues exploring, or optionally saves across devices |

The learner may skip guidance or exit at any time. Skipping changes instructional support, not anatomy access.

## 4. Persistent interface state

The following state remains visible or reachable throughout the anatomy experience:

- `ANATOMY VIEW · Musculoskeletal`
- `LEARNING ACTIVITY · First exploration` or `Free Explore`
- Current orientation: anterior/posterior/left/right and left/right body side
- Current selection and label
- Visibility summary: visible/faded/hidden, including hidden count
- Undo, Redo, Reset camera, Restore visibility
- Search and semantic anatomy navigator
- Explanation depth: Foundation or Student/MED
- Accessibility and comfort settings
- Session/progress state
- Exit or Skip guidance

### Desktop arrangement

- Left panel: Anatomy View, visibility, and Learning Activity.
- Center: 3D body, orientation marker, camera controls, and instruction.
- Right panel: selected structure, explanation depth, structure actions, question, or feedback.
- Header: search, progress, settings, and optional sign-in.
- Footer/status region: Undo, Redo, hidden count, save state, and programmatic status messages.

### Phone arrangement

- Top row: compact combined status, such as `Musculoskeletal · First exploration`, plus menu/search/help.
- Center: dominant 3D body with orientation marker and visible camera controls.
- Bottom sheet: instruction, structure summary, actions, question, or feedback.
- Anatomy View and Learning Activity open as two separately labeled groups within the sheet/menu.
- Every sheet has explicit expand, collapse, and close controls and may not cover keyboard focus.
- Portrait and landscape are both supported; no orientation change is required.

## 5. Detailed storyboard

### Scene 1 — Welcome and guest entry

**Time:** 0:00–0:30  
**User intent:** Start learning without registration and determine whether the presentation will be comfortable.

**Screen/state**

- Product name and one-sentence promise: “Explore the human body in 3D, then test what you notice.”
- Primary action: **Start as guest**.
- Secondary action: **Accessibility and comfort**.
- Quiet tertiary link: **Sign in**.
- Short privacy statement: “Guest progress stays on this device unless you later choose an account.”
- No age, occupation, health, marketing, or notification request.

**Desktop**

- Centered welcome card with the three actions above.
- A static, non-rotating holographic body preview may appear only if it does not delay interaction.

**Phone**

- Single-column welcome screen; **Start as guest** remains visible without scrolling.
- No autoplaying preview or background motion.

**Learner action**

- Opens comfort settings or chooses **Start as guest**.

**System response**

- Creates a privacy-preserving guest session.
- If comfort settings open, offers Reduced motion, Larger text, High contrast, Sound off, and a plain-language description of Holographic presentation.
- Applies settings immediately and remembers them on the device.
- Continues without an account prompt.

**Accessibility equivalent**

- Logical heading and button order; focus begins on the page heading.
- All settings use named toggles with state text, not color alone.
- Operating-system reduced-motion preference is honored before animation is shown.

**Uncertainties**

- Final guest-progress retention period.
- Exact privacy copy and whether the static preview adds value.

**Failure points and recovery**

- Guest storage unavailable: continue with an in-memory session and explain that progress may be lost on exit.
- Network unavailable: show that the MVP requires a connection, retain comfort choices, and offer **Try again**.
- Settings panel traps focus: closing returns focus to **Accessibility and comfort**.

**Acceptance criteria**

- A first-time learner starts without creating an account.
- Comfort settings are reachable before motion or sound begins.
- No required control is below the first phone viewport at supported text size.
- No personal information is requested.

### Scene 2 — Choose explanation depth

**Time:** 0:30–1:00  
**User intent:** Choose how technical the explanations should be without losing content access.

**Screen/state**

- Two cards:
  - **Foundation:** clear language, essential terms, and short explanations.
  - **Student/MED:** formal terminology, relationships, innervation, blood supply, and introductory clinical context.
- Supporting copy: “You can switch at any time. This changes the explanation, not the anatomy available to you.”
- **Continue** activates after a choice; a reasonable default may be preselected only if clearly stated.

**Desktop**

- Equal-size cards with a persistent explanation of the selected profile.

**Phone**

- Vertically stacked cards; selecting a card does not move the page unexpectedly.

**Learner action**

- Selects Foundation or Student/MED and continues.

**System response**

- Saves the preference to the guest session.
- Announces the chosen depth.
- Begins loading the whole-body overview.

**Accessibility equivalent**

- Cards are a standard single-choice group with visible focus and selected state.
- Each choice has a concise description available before selection.

**Uncertainties**

- Whether Foundation or the last device choice should be the default.
- Exact amount of Student/MED content in the first selected-structure card.

**Failure points and recovery**

- Learner assumes Foundation is a restricted demo: supporting copy stays visible and the later profile control repeats the rule.
- Medical detail is unreviewed or unavailable: show approved Foundation content and state that deeper detail is unavailable; never expose placeholders as fact.

**Acceptance criteria**

- At least 80% of formative-test learners can explain that depth changes content, not anatomy access.
- Switching depth later preserves camera, visibility, activity, and selection.

### Scene 3 — Useful loading state

**Time:** 1:00–1:30, or until ready  
**User intent:** Understand what is happening and begin learning rather than stare at an unexplained loader.

**Screen/state**

- Status:
  - `Interface ready`
  - `Preparing whole-body anatomy`
  - `Shoulder detail will load when needed`
- Actions: **Read the introduction** and **Use text anatomy navigator**.
- Show determinate progress only when technically accurate.

**Desktop**

- Canvas area contains the loading state; navigation and introduction remain usable around it.

**Phone**

- Loading message occupies the future canvas region; the introduction opens in the bottom sheet or full-screen text view.

**Learner action**

- Waits, reads, or opens the anatomy navigator.

**System response**

- Loads interface first, low-detail whole body second, detailed shoulder package on demand.
- Announces when the model becomes interactive without stealing focus.

**Accessibility equivalent**

- Text introduction and semantic anatomy navigator are available immediately.
- Status is announced once at meaningful milestones, not on every progress change.

**Uncertainties**

- Final loading thresholds depend on real licensed assets and minimum-device testing.

**Failure points and recovery**

- Slow load: retain useful text and offer retry after a defined timeout.
- Graphics initialization fails: offer semantic navigator, illustrated view if later approved, lesson text, and **Try 3D again**.
- Detailed shoulder load fails: keep whole-body overview active and continue through the semantic route.

**Acceptance criteria**

- The interface never shows a frozen or blank hologram without explanation.
- Educational text remains available if 3D fails.
- Loading completion does not unexpectedly move keyboard focus.

### Scene 4 — Whole-body orientation and control distinction

**Time:** 1:30–2:15  
**User intent:** Understand where they are, how to turn the body, and the difference between anatomy and activity controls.

**Screen/state**

- Whole body in standard anterior anatomical position.
- Left/right and orientation marker remain visible.
- `ANATOMY VIEW · Musculoskeletal` with Bones, Joints, Muscles, and Tendons visible/faded states.
- `LEARNING ACTIVITY · First exploration` with supporting copy: “View changes what you see. Activity changes what you do.”
- Prompt: “Turn the body slightly, then select the highlighted left shoulder.”
- Controls: Rotate left/right/up/down, Zoom −/+, Standard view, Reset camera, and **Skip guidance**.

**Desktop**

- Pointer drag may rotate; explicit buttons and keyboard route are adjacent or in a discoverable camera toolbar.

**Phone**

- One-finger drag may rotate; visible rotate buttons and Standard view remain available.
- The bottom sheet shows the prompt without covering the shoulder.

**Learner action**

- Turns the body with pointer/touch, visible controls, keyboard, or selects **Left shoulder** in the anatomy navigator.

**System response**

- Updates orientation smoothly while preserving the orientation marker.
- Completes the guidance step after a meaningful turn or semantic shoulder selection.
- Does not mistake browser/page scrolling for a canvas gesture.

**Accessibility equivalent**

- **Skip to anatomy navigator** appears before the canvas.
- Canvas navigation mode is entered deliberately; arrows rotate, Shift+arrows pan, +/− zoom, and Home restores the standard view.
- Screen-reader summary: “Anterior whole-body view. Musculoskeletal anatomy visible. No structure selected.”

**Uncertainties**

- Exact amount of highlighting needed to guide without giving away later retrieval.
- Whether the first orientation action should require rotation or merely make it optional.

**Failure points and recovery**

- Learner loses orientation: Standard view and Reset camera are persistent.
- Learner confuses View and Activity: the two controls retain separate labels, descriptions, and spacing.
- Gesture conflicts with page/browser navigation: canvas gestures are bounded, while visible controls remain available.

**Acceptance criteria**

- At least 90% of formative-test learners distinguish current View from current Activity.
- All required camera changes work without dragging or multipoint gestures.
- The learner can always return to the standard anterior view in one action.

### Scene 5 — Select and understand the left deltoid

**Time:** 2:15–3:15  
**User intent:** Identify one structure and connect its name, location, and basic function to the body.

**Screen/state**

- Prompt: “Select the muscle covering the outside of the left shoulder.”
- Selecting the left deltoid applies an outline, restrained glow, non-color pattern, and persistent label.
- Nearby anatomy remains visible but quieter.
- Structure card:
  - Deltoid
  - Left shoulder · Muscle
  - Pronunciation
  - Location and primary function
  - Explanation-depth control
  - Actions: Focus, Fade others, Isolate, Move, Bookmark
- Foundation copy remains brief and plain-language.
- Student/MED adds approved formal detail without changing the model state.

**Desktop**

- Structure details open in the right panel without resizing the canvas so severely that orientation is lost.

**Phone**

- A collapsed bottom sheet shows identity and actions; expansion reveals full text.
- The sheet never obscures the selected label or focused control.

**Learner action**

- Selects the deltoid through the 3D body, label, search, or anatomy navigator.

**System response**

- Synchronizes selection across canvas, navigator, label, and structure card.
- If selection is ambiguous, asks “What did you mean?” and lists Deltoid, Acromion, and other genuinely selectable structures.
- Announces “Left deltoid selected.”

**Accessibility equivalent**

- Browse `Left shoulder → Muscles → Deltoid`, or search by approved name/synonym and choose **Reveal and select**.
- Full structure record is accessible text outside the canvas.

**Uncertainties**

- Final reviewed copy, pronunciation, synonyms, and which Student/MED fields are present.
- Exact 3D disambiguation candidates depend on the approved mesh inventory.

**Failure points and recovery**

- Thin/overlapping selection: semantic list and disambiguation prevent repeated precision tapping.
- Wrong side selected: feedback names laterality and offers the left deltoid without penalty.
- Label contrast fails over the model: use a controlled backing surface and high-contrast setting.

**Acceptance criteria**

- At least 85% select the left deltoid without moderator help using any supported route.
- Selection is communicated by text, outline/pattern, and programmatic state—not color alone.
- Canvas and navigator never disagree about the current structure.

### Scene 6 — Isolate and restore context

**Time:** 3:15–4:15  
**User intent:** Inspect the deltoid clearly and return to its anatomical relationships without losing work.

**Screen/state**

- Prompt: “Isolate the deltoid, then return it to the shoulder.”
- On isolation, show `ISOLATED · Left deltoid`, orientation marker, structure identity, and dominant **Return to shoulder context** action.
- Isolation is a temporary state, not a permanent series of hidden structures.

**Desktop**

- Isolation banner appears above the canvas; return action remains near the structure actions.

**Phone**

- Compact banner and return action remain visible above the bottom sheet.

**Learner action**

- Activates **Isolate**, turns/focuses if desired, then activates **Return to shoulder context** or Escape.

**System response**

- Snapshots camera, visibility, labels, selection, View, and Activity before isolation.
- Uses a calm transition; reduced-motion mode uses a brief crossfade or immediate state change.
- Restores the exact snapshot on exit and retains Undo.

**Accessibility equivalent**

- The same Isolate and Return actions are available in the selected-structure toolbar.
- Status announces isolation start and completion once.
- Escape exits the temporary mode without resetting unrelated state.

**Uncertainties**

- Whether neighboring-structure additions are introduced in the first session or deferred.

**Failure points and recovery**

- Learner feels lost in empty space: identity and orientation marker never disappear.
- Restore snapshot fails: offer **Return to standard shoulder view** and retain the prior state for recovery logging.
- Learner uses Reset to escape: Return is more prominent and Reset remains scoped.

**Acceptance criteria**

- At least 85% isolate and restore without moderator help.
- Return restores camera and visibility exactly in the storyboard prototype.
- No learner must use global Reset to leave isolation.

### Scene 7 — Observe representative movement

**Time:** 4:15–5:15  
**User intent:** See how the deltoid participates in shoulder abduction while preserving relevant context.

**Screen/state**

- Prompt: “See how the arm moves away from the body.”
- Controls: Play/Pause, Restart, Step backward, Step forward, and Read movement description.
- The deltoid is emphasized; the humerus and required shoulder context remain visible.
- Copy states that the animation is representative and that shoulder movement involves coordinated structures, not the deltoid acting alone.

**Desktop**

- Movement controls remain in the structure panel and near the canvas status.

**Phone**

- Controls appear in the bottom sheet with at least 44×44 CSS-pixel targets, preferably 48×48.

**Learner action**

- Activates **Move**, pauses or steps through, or opens the text sequence.

**System response**

- Animation starts only after activation.
- Uses consistent camera framing and orientation.
- At completion, retains the end pose until the learner replays or resets.

**Accessibility equivalent**

- Reduced-motion mode presents discrete start/mid/end poses or a text sequence rather than continuous camera/body movement.
- Text describes what moves, in which direction, and which structures are shown.
- No essential information is communicated by animation or sound alone.

**Uncertainties**

- Final movement range, speed, contributors shown, and wording require anatomy review.
- Whether sound adds learning value; default experience must work fully without it.

**Failure points and recovery**

- Motion discomfort: honor system/in-product reduced-motion before animation begins and expose Pause.
- Animation asset fails: keep static poses and text explanation available.
- Learner infers one-muscle causation: feedback explicitly names coordinated shoulder motion and other contributors at the chosen depth.

**Acceptance criteria**

- No movement autoplays.
- Pause, step, restart, and text alternatives are available.
- Reduced-motion mode contains no non-essential camera movement.
- Medical reviewers approve the modeled relationship before learner testing treats it as factual content.

### Scene 8 — Retrieval question

**Time:** 5:15–6:15  
**User intent:** Retrieve the movement just observed rather than merely rewatch it.

**Screen/state**

- Movement pauses at a neutral or carefully chosen pose.
- Question: “Which movement is the deltoid helping produce here?”
- Candidate answers may include Abduction, Adduction, Flexion, and Extension, subject to learning and medical review.
- Actions: **Check answer**, **Replay/step through**, and **I need a hint**.
- Selection alone does not submit.

**Desktop**

- Question and answer controls appear in the right panel while the relevant anatomy remains visible.

**Phone**

- Question occupies the lower sheet; the model remains visible above it.

**Learner action**

- Chooses an answer and explicitly checks it.

**System response**

- Records the attempt, hint use, and selected depth without claiming mastery.
- Correct response: confirms abduction and points out the arm moving away from the body.
- Incorrect response: keeps the choice visible, rejects the mistaken relationship without shame, demonstrates the decisive direction, and allows Try again.

**Accessibility equivalent**

- Standard labeled choice group and Check answer button.
- The movement is also described in text, so the question does not depend on seeing animation.
- Feedback heading, icon, wording, and outline convey state without red/green dependence.

**Uncertainties**

- Final distractors and hint wording require learning-design and anatomy review.
- Whether confidence is requested in the first session; omit unless it has a clear validation purpose.

**Failure points and recovery**

- Accidental answer submission: explicit Check answer prevents it.
- Network/save failure: retain the attempt in the current guest session and show a persistent recovery message; never require repetition solely because saving failed.
- Feedback obscures anatomy: keep the structure and movement cue visible.

**Acceptance criteria**

- Every learner commits before feedback.
- Feedback names the correct movement and decisive anatomical cue.
- Hint-assisted success is not counted as independent mastery evidence.
- A wrong answer never removes progress or produces startling effects.

### Scene 9 — Spatial decision challenge

**Time:** 6:15–7:30  
**User intent:** Apply the new structure knowledge to choose related anatomy, not merely recognize a text answer.

**Screen/state**

- Prompt: “Find the upper-arm bone where the deltoid attaches. Reveal or fade anatomy as needed.”
- View remains Musculoskeletal; Activity changes to `Decision challenge` without silently changing the anatomy state.
- Labels are Selected only; a Hint can reveal the relevant region without naming the answer.
- Actions: Fade muscles, Browse structures, Check answer, Hint, and Restore lesson view.

**Desktop**

- View and visibility stay on the left, 3D decision area in the center, and challenge controls/feedback on the right.

**Phone**

- The prompt and Check answer remain in the bottom sheet; visibility actions open from the separately labeled Anatomy View group.

**Learner action**

- Fades or hides muscles if helpful, selects the left humerus through canvas/search/navigator, and checks the answer.

**System response**

- Preserves the learner's attempted selection during feedback.
- Correct response: identifies the humerus and, at the appropriate profile depth, the deltoid tuberosity as the attachment area.
- Incorrect response: names the selected and expected structures, shows their spatial relationship, and offers Try again → Hint → Show and explain.
- Activity completion restores or offers to restore the earlier lesson view.

**Accessibility equivalent**

- The learner may use `Left upper limb → Bones → Humerus` in the semantic anatomy navigator and submit the same structure ID.
- A relationship-based text form may ask which upper-arm bone contains the relevant attachment area; its equivalence requires learning-designer approval before it can support the same mastery claim.
- Visibility changes have named Visible/Faded/Hidden states and Undo.

**Uncertainties**

- Whether the first Foundation challenge names “attachment” or uses simpler wording first.
- Whether the deltoid tuberosity is displayed in Foundation feedback or only Student/MED.
- The exact accessibility-equivalent construct and mastery interpretation require specialist review.

**Failure points and recovery**

- Learner selects scapula/acromion because the deltoid also has proximal attachments: feedback must clarify that the prompt asks for the upper-arm bone, not imply the other relationship is meaningless.
- Learner hides required anatomy: Hidden count, Undo, and Restore lesson view remain visible.
- Tiny target or occlusion makes direct selection unfair: search/navigator and disambiguation are equally valid response routes.

**Acceptance criteria**

- The challenge requires an anatomical action and explicit answer check.
- The learner can complete it without precision pointing.
- Feedback explains the relationship, not only “correct” or “wrong.”
- At least 90% can recover from accidental hiding using Undo, hidden count, or Restore.

### Scene 10 — Feedback and honest progress

**Time:** 7:30–8:15  
**User intent:** Understand what was learned, what remains provisional, and what to do next.

**Screen/state**

- Summary: “You explored the left deltoid, observed shoulder abduction, and identified the humerus.”
- Evidence states:
  - Deltoid introduced
  - Movement question attempted
  - Relationship challenge attempted
- Avoid “Mastered,” points, streak pressure, or exaggerated celebration.
- Actions: **Review feedback**, **Continue exploring**, **Try the shoulder lesson**, and **Finish for now**.

**Desktop**

- Summary appears in the structure/activity panel while the restored shoulder view remains present.

**Phone**

- Summary sheet can expand to a full-screen text review; closing it returns to the restored model.

**Learner action**

- Reviews, continues, starts a future lesson route, or finishes.

**System response**

- Saves guest progress on the device when storage is available.
- Does not convert exploration or one immediate correct response into mastery.
- Suggests a future spaced return without claiming a fixed scientifically optimal schedule.

**Accessibility equivalent**

- Summary is structured text with status words and no chart-only information.
- Focus moves to the summary heading only when the learner completes the challenge, not during background saving.

**Uncertainties**

- Final progress vocabulary and the timing of the first review reminder.
- Whether the shoulder lesson exists at the no-code validation stage or is represented as a concept card.

**Failure points and recovery**

- Progress save fails: preserve the current-session record, show persistent status and Retry, and do not erase completion.
- Learner interprets “introduced” as mastery: include concise explanation that mastery requires successful future retrieval.

**Acceptance criteria**

- Progress language accurately distinguishes exposure, attempt, and mastery.
- Save state is visible and programmatically announced without a transient-toast-only warning.
- The learner can explain at least one anatomical relationship after feedback in formative testing.

### Scene 11 — Exit, return, or optional account

**Time:** 8:15–9:00  
**User intent:** Leave safely or preserve progress beyond the current device without being coerced.

**Screen/state**

- Primary options: **Continue exploring** and **Finish for now**.
- Optional action: **Save across devices**.
- Copy: “Your guest progress remains on this device. Create an account only if you want it on other devices.”
- No countdown, loss threat, or dark pattern.

**Desktop and phone**

- Exit confirmation appears only if current work is not safely retained.
- Browser Back is handled without trapping the learner; it should not silently destroy the session.

**Learner action**

- Continues, finishes, closes the page, or chooses cross-device saving.

**System response**

- Continue returns to Free Explore with the learner's restored shoulder state.
- Finish returns to a calm completion screen with **Return to the shoulder**.
- Save across devices explains the account benefit before opening authentication.
- On next guest return, offers **Continue where you left off** and **Start fresh**.

**Accessibility equivalent**

- Dialogs use correct name, description, initial focus, Escape behavior, and focus return.
- Session state and save result are exposed as text.

**Uncertainties**

- Guest retention duration, account-provider UX, and whether guest-to-account merge is part of the first MVP release.
- Exact return point after a content correction or new release.

**Failure points and recovery**

- Authentication is canceled: return to the completion screen with guest progress intact.
- Session expires: preserve current model and local state; request sign-in only for private/cross-device content.
- Guest data was cleared by browser/device: state this honestly and allow Start fresh without blame.

**Acceptance criteria**

- Account creation is never required to complete the first session.
- Canceling sign-in does not lose guest work.
- Return restores the last safe state or clearly explains why it cannot.
- No exit route uses pressure, punitive streak loss, or misleading permanence claims.

## 6. Cross-cutting error and interruption states

| Condition | Required response | Must not happen |
|---|---|---|
| No network at entry | State that an internet connection is required; retain comfort settings; Retry | Promise unavailable offline study or show a blank model |
| Slow overview load | Keep introduction and semantic navigator available; show meaningful milestones | Indeterminate spinner with no explanation |
| 3D/graphics failure | Offer semantic navigator, text lesson, retry, and any approved illustrated route | Make anatomy content unavailable |
| Shoulder-detail failure | Keep whole body active; explain; use semantic structure list; retry | Crash or erase current state |
| Ambiguous/tiny selection | Show named disambiguation choices and list/search route | Require repeated precision tapping |
| Lost orientation | Standard view, orientation marker, Reset camera | Force full scene reset |
| Accidental hide | Undo, Hidden count, Restore visibility | Permanently lose the lesson target |
| Isolation restore failure | Return to standard shoulder view and preserve recovery state | Strand learner in isolation |
| Movement failure | Static poses and text description | Block retrieval and decision tasks |
| Progress/save failure | Retain current attempt, persistent status, Retry | Ask learner to repeat completed work |
| Session expiry | Preserve local/current state; sign in only for private saving | Blank the model or discard answers |
| User exits mid-step | Save safe checkpoint where possible; offer Resume or Start fresh | Trap the learner or use a loss threat |

## 7. Accessibility acceptance matrix

| Need | Required first-session behavior |
|---|---|
| Keyboard only | Every action works through standard controls; explicit canvas mode is optional |
| Screen reader | Current View, Activity, orientation, selection, question, feedback, and save state are meaningful text |
| Cannot use 3D canvas | Semantic navigator provides selection, visibility, structure content, and activity responses using the same structure IDs |
| Reduced motion | No idle rotation, fly-through, pulsing, parallax, or animated sheet travel; movement has discrete/text alternatives |
| Low vision/magnification | Text scales to 200%; surrounding UI reflows at 320 CSS pixels; focused controls are never covered |
| Color-vision difference/forced colors | Selection, visibility, and correctness use words, icons, outlines/patterns, and sufficient contrast |
| Limited precision/mobility | No required drag, pinch, path gesture, double-tap, or long-press; targets are at least 44×44 CSS pixels where practical |
| Sound off/hearing difference | No essential information through sound; narration has text/captions if later added |
| Cognitive load/novice learner | One primary instruction per step, stable orientation, reversible actions, no timer, no points pressure |

Critical flows must have no known WCAG 2.2 A/AA failure and must be manually tested with representative assistive technologies and disabled learners before release. Automated checks alone are insufficient.

## 8. No-code validation script

The artifact may be tested later only after external validation is separately authorized.

The facilitator should present equivalent static screens or paper/digital storyboard frames and ask the learner to think aloud while completing these tasks:

1. Begin without an account and set Reduced motion.
2. Choose an explanation depth and explain what the choice changes.
3. Explain the difference between Anatomy View and Learning Activity.
4. turn the model or use the semantic navigator to reach the left shoulder.
5. select the left deltoid.
6. isolate it and restore shoulder context.
7. use or describe the movement controls.
8. answer the movement retrieval question.
9. find the humerus using any valid route and explain the relationship.
10. finish without creating an account, then describe how they would return.
11. recover from one simulated loading, selection, visibility, save, or graphics error.

Collect only task outcome, assistance needed, explanation accuracy, major confusion, comfort response, and coarse timing. Do not use full session replay, keystroke capture, personal health questions, or unnecessary identity data.

## 9. Storyboard-level acceptance criteria

The storyboard is ready for low-fidelity frame design when all of the following are true:

- Every required scene has a desktop and phone presentation.
- Every required 3D or gesture action has a visible control, keyboard route, and semantic route where the learning construct permits.
- View, visibility, explanation depth, and Activity are never represented as one control.
- Guest entry and completion do not require an account.
- The learner can exit isolation, recover orientation, undo hiding, and return after interruption.
- Loading and 3D failures preserve meaningful educational access.
- Retrieval requires a committed answer before feedback.
- The decision challenge requires anatomical reasoning and provides explanatory feedback.
- One immediate correct response is never labeled mastery.
- Error, feedback, selection, and progress states never depend on color or transient messages alone.
- Reduced-motion behavior is specified for every animated state.
- Phone sheets do not obscure the current target or keyboard focus.
- No offline functionality is promised.
- No personal health input or medical advice appears.
- All medical wording, animation, structure mapping, and correct-answer logic are clearly marked for expert review.

## 10. Unresolved decisions and required owners

| Uncertainty | Decision owner/reviewer | Needed before |
|---|---|---|
| Final deltoid, abduction, humerus, and attachment wording | Qualified anatomy reviewer | Learner-facing validation frames |
| Whether the first journey defaults to Foundation | Product owner + learning designer | Low-fidelity usability test |
| Exact Student/MED fields in the first structure card | Medical/anatomy + learning design | Content prototype |
| Equivalent nonvisual challenge and mastery interpretation | Accessibility specialist + learning designer | Scored pilot |
| Reference-body and variation statement | Anatomy reviewer + product/legal | Learner pilot |
| Minimum phone/browser/network matrix and load budgets | Architecture + UX | Technical proof authorization |
| Guest retention, guest-to-account merge, and save copy | Architecture + privacy/product | MVP implementation |
| Whether sound is included | Product + accessibility/learning | Design system |
| Exact progress vocabulary and spaced-return timing | Learning designer | Progress prototype |
| Holographic contrast, patterns, and comfort boundaries | Visual design + accessibility + medical review | Interactive prototype |

## 11. Source alignment

This storyboard applies the accepted decisions and recommendations in:

- `BODY_ATLAS_SOURCE_OF_TRUTH.md`
- `BODY_ATLAS_RESEARCH_SYNTHESIS.md`
- `research/UX_VISUAL_AND_ACCESSIBILITY.md`
- `research/LEARNING_SCIENCE_AND_ASSESSMENT.md`
- `research/ARCHITECTURE_DATA_AND_SECURITY.md`
- `research/MEDICAL_AND_ANATOMY_FOUNDATION.md`
- `research/PRODUCT_MARKET_AND_LEGAL.md`

Where an older research memo conflicts with the current source of truth, the source of truth governs. In particular, guest-first access, Holographic-only MVP presentation, bilateral anatomy, and no guaranteed offline MVP support are now accepted decisions.
