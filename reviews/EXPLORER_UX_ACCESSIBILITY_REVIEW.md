# Muscles and Bones Explorer — UX & Accessibility Review

**Date:** 2026-08-29  
**Scope:** Rendered Muscles/Bones explorer, nearby selection popup, persistent information card, visibility/isolation, quiz, desktop/phone layouts, keyboard access, and WCAG 2.2 risks  
**Constraint:** Review only; no application code changed

## Verdict

The proof is visually calm, coherent, and usable on desktop for basic exploration. The title-only selection popup is the correct content direction because the persistent information card already owns explanation. The accessible structure list, explicit camera buttons, visible focus ring, reduced-motion CSS, and text-based quiz feedback are strong foundations.

It is not yet ready for mobile or accessibility validation. The phone layout places the 3D viewer after the headline, information card, quiz, and scrollable structure list; selection from the list forcibly moves focus to the canvas; the popup has invalid/fragile focus semantics; mobile error text is hidden; and the quiz submits immediately without a Check answer step or explanatory feedback.

## Highest-priority issues

### P1 — The phone layout demotes the central 3D experience

At 390×844, the rendered page was about 1,709 px tall. The viewer began near y=939 and the canvas near y=1,013, so no 3D anatomy appeared in the initial viewport. This follows the single-column source order: `.atlas-copy` precedes `.viewer-card` (`main.ts:129–186`; `styles.css:202–228`).

Consequences:

- “3D explorer” opens as a long text/list page.
- Direct selection requires substantial scrolling.
- After canvas selection, the persistent information card is far above the model.
- The title-only popup becomes the only nearby feedback, but it contains no explanation.
- The page and the 240 px inner structure list create nested vertical scrolling.

**Required direction:** On phone, place a compact viewer immediately after the system/View controls. Put structure details, quiz, and navigator in explicit bottom sheets or tabs that preserve the model. Keep selected identity visible in a collapsed sheet and expand for the persistent information card. Remove the large marketing headline from the active explorer layout.

### P1 — List selection causes disruptive focus movement

Every structure-list activation calls `canvas.focus({ preventScroll: true })` (`main.ts:329–334`). Rendered testing confirmed that focus moves from the chosen structure button to the canvas on both desktop and phone.

This breaks continued list navigation, separates a screen-reader user from the updated information/quiz feedback, and can leave the visible focus indicator largely outside the phone viewport. It is especially damaging in the quiz: after a correct answer, focus remains on the canvas while **Next** appears earlier in the page.

**Required direction:** Keep focus on the activating list button by default. Update selection and announce a concise status. Move focus only in response to an explicit action such as **Open in 3D** or **Enter canvas controls**. When a quiz answer reveals **Next**, announce availability and provide a predictable route without reversing through the page.

### P1 — Phone failures can become invisible

Model/fetch/context-loss errors are written into `.viewer-status` (`main.ts:229–233`, `337–354`; `body-viewer.ts:279–282`), but that region is `display: none` below 640 px (`styles.css:227`). A load failure also hides the loading card, potentially leaving a blank viewer with no visible explanation. A `display:none` live region is not a dependable announcement route.

**Required direction:** Never hide user-facing status/error content on phones. Present a persistent, high-contrast error panel with Retry plus a semantic structure/content route. Loading, ready, and error announcements should use one deliberate live region.

### P1 — The quiz interaction conflicts with the accepted learning UX

Any model/list selection is evaluated immediately (`main.ts:242–255`, `258–288`); there is no explicit **Check answer**. Feedback is limited to “Correct” or “Not quite — that is … Try again,” and the activity remains visually labeled `Free explore · Foundation`. There is no hint, show-and-explain path, end state, bounded round, or separate Activity indicator.

This encourages trial-and-error, conflates Free Explore with Practice, and fails to teach the decisive clue. It also makes accidental selection a scored attempt.

**Required direction:** Separate selection from submission; add **Check answer**. Show `LEARNING ACTIVITY · Identification Practice`, preserve the attempted selection, add reviewed clue-based feedback, and use Try again → Hint → Show and explain. Make a short bounded round and keep first-attempt evidence distinct from eventual correction. These learning issues align with the dedicated identification-practice review.

## Popup and persistent information card

### What works

- A title-only popup is appropriately concise and avoids duplicating the full information card (`main.ts:170–174`, `293–304`).
- The persistent card provides common/anatomical name, location, role, movement, and memory support (`main.ts:136–146`, `277–287`).
- Closing the popup does not clear the selection or persistent information.
- The popup is clamped within the canvas and can switch sides near an edge.

### P2 — Popup semantics and close behavior are fragile

- The popup uses `role="status"` while containing a focusable close button (`main.ts:170–174`). A status region should not be used as an interactive container.
- The close target is 26×26 px (`styles.css:190`): above WCAG 2.2 AA's 24 px minimum, but well below the project's preferred 44–48 px phone target.
- Escape did not close the popup when focus was on its close button.
- Clicking Close hid the focused control and left focus on `<body>`, losing the user's position.
- Popup, persistent card, and viewer status are all polite live regions, creating likely duplicate selection announcements (`main.ts:136,170,175`).
- The popup is positioned at the click coordinate rather than maintained against the selected 3D structure; it should not remain pointing at stale space after camera/model movement.

**Recommended behavior:** Keep the title-only callout. Treat it as non-interactive presentational feedback when possible, hide it on camera movement, Escape, or deselection, and let the persistent card own actions. If a close control remains, use a neutral group rather than `role=status`, make the target at least 44×44 px on touch layouts, support Escape, and restore focus to the canvas/trigger after closing. Use one concise live announcement such as “Deltoids selected.”

### P2 — Group titles hide laterality and granularity

Selections such as **Deltoids**, **Collarbones**, and **Upper arm bones** highlight bilateral/composite display groups. A popup anchored over one shoulder can therefore imply a left/right structure while the title and persistent card identify a pair/group. This is acceptable only as an explicitly labeled Foundation proof; it is unsafe for laterality-aware progress or questions.

**Required direction:** Distinguish display-group identity from laterality-aware anatomical structure identity. State “Both deltoids” when both are selected, or allow explicit Left/Right selection before using the result in learning evidence.

## Visibility and isolation

### What works

- Outline, Muscles/Bones, and Isolate use native buttons with programmatic `aria-pressed` state (`main.ts:164`, `366–376`).
- Isolate remains unavailable until a structure is selected.
- Selected anatomy has strong visual emphasis while surrounding anatomy dims.

### P2 — Isolation has no explicit context or restoration contract

The active viewer stores only an `isolateSelected` boolean and directly hides other nodes (`body-viewer.ts:151–174`). There is no snapshot of camera/visibility, no `ISOLATED · structure` banner, no **Return to context**, no Undo/Redo, and no status announcement. Outline/anatomy visibility can change while isolated and is not restored as a saved context.

The control name **Outline** is also misleading: it toggles the translucent body surface, not merely an outline. Binary pressed buttons do not represent the accepted Visible/Faded/Hidden model or expose a hidden count.

**Required direction:** Implement isolation as a temporary state with snapshot/restore and a dominant **Return to context** action. Rename Outline to **Body surface** or equivalent. Add named Visible/Faded/Hidden states, Undo/Redo, hidden count, and scoped Reset before treating these controls as final UX.

## Desktop and phone layout

### Desktop

At 1440×900, the two-column layout was coherent: approximately 390 px for the learning/navigator column and 907×780 px for the viewer. There was no horizontal overflow. The persistent card remained visible beside the model, which makes the title-only popup effective.

Remaining concerns:

- Total document height was about 1,019 px, so the explorer still required page scrolling at a common laptop height.
- The structure list has its own scrollbar, creating nested scrolling even on desktop.
- Long/localized content will further compress the list and push proof/status material below the fold.

### Phone

At 390×844 and 320×800 there was no horizontal overflow, which is positive. However:

- Viewer ordering is the primary blocker described above.
- The canvas is fixed at 570 px high, creating a long viewer after an already long information column.
- Top system tabs were about 29 px high; visibility controls were 28 px high; camera controls were 34 px; the popup close was 26 px. Most are below the project's 44–48 px touch target.
- The information card is not a bottom sheet and cannot stay paired with canvas selection.
- The viewer status is removed on phone.

## Keyboard and WCAG risks

### P2 — Selected navigation/view states are visual only

Muscles/Bones links and Front/Side/Back buttons receive only an `is-active` class (`main.ts:125,133–135,392–397`). They do not expose `aria-current`, `aria-pressed`, or selected-tab semantics. Screen-reader users cannot determine the active system or view reliably.

**Required direction:** Use `aria-current="page"` for the current route/system and a properly labeled pressed-button or tab pattern for the view preset.

### P2 — Text size and contrast need a full audit

Many essential labels are approximately 8–11 px (`styles.css:121–152,170–200`). Representative palette calculations against the intended dark surfaces produced approximately:

- secondary list text: 3.12:1;
- viewer status: 3.40:1;
- axis labels: 2.58:1;
- proof/footer text: 2.41:1;
- quiz helper: 3.17:1;
- quiz score: 2.84:1.

These are below WCAG's 4.5:1 requirement for ordinary text. The inactive view color was about 4.44:1, also marginal. Very small text further harms readability even where contrast technically passes.

**Required direction:** Establish minimum text tokens, raise secondary text contrast, and manually verify every state—including disabled/selected/focus and translucent/gradient backgrounds—under normal and high-contrast/forced-color conditions.

### P2 — Landmarks are invalidly nested

`index.html` makes `#app` a `<main>` and rendered routes add another `<main>` inside it (`index.html:12`; `main.ts:129`). The accessibility tree exposed nested main landmarks.

**Required direction:** Make the application mount a neutral `<div>` and retain one route-level `<main>`.

### P3 — Keyboard guidance is incomplete

The canvas supports arrows, +/−, R, and Escape (`main.ts:399–410`), but the accessible label mentions only drag/scroll/adjacent controls (`main.ts:166`). There is no keyboard-help disclosure, deliberate canvas-navigation mode, Home-to-standard-view behavior, or selection route inside the canvas. The structure list provides selection parity, but the forced focus change undermines it.

**Required direction:** Keep canvas keyboard controls optional, document them visibly, and make the list/search route fully independent. Do not use global single-key shortcuts; allow shortcuts to be disabled if expanded.

## Recommended fix order

1. Reorder the phone experience around the viewer with structure/quiz/navigator sheets.
2. Remove forced canvas focus after list selection and repair quiz focus flow.
3. Keep mobile error/status content visible and consolidate live announcements.
4. Add explicit Check answer and reviewed explanatory feedback; show Activity separately from View.
5. Repair popup semantics, target size, Escape, focus return, and stale anchoring.
6. Implement snapshot-based isolation and explicit restoration.
7. Expose selected system/view state programmatically and fix nested landmarks.
8. Raise type sizes, contrast, and touch targets; complete manual WCAG/assistive-technology testing.
9. Split paired/composite display groups from laterality-aware structure IDs before progress or assessment uses them.

## Verification performed

- Rendered Muscles and Bones routes in the local browser.
- Tested desktop at 1440×900.
- Tested phone layouts at 390×844 and 320×800.
- Selected structures through the semantic list and directly on the model.
- Opened and closed the nearby popup; tested Escape and resulting focus.
- Exercised Outline, Muscles/Bones, and Isolate controls.
- Ran a quiz through incorrect and correct selections.
- Inspected DOM/accessibility state, focus target, selected-state attributes, element bounds, responsive order, and representative contrast values.
- No application code was edited.
