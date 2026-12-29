# Identification Practice — Learning Review

**Reviewed:** `technical-proof/src/main.ts`, `quiz-state.ts`, and `quiz-state.test.ts`  
**Date:** 2026-08-29  
**Scope:** Learning design review only; no application code changed

## Verdict

The loop is a good first technical proof of **immediate identification practice**, but it is not yet evidence of durable retrieval or mastery.

It already asks the learner to commit to a selection, supports both the 3D model and an accessible list, prevents duplicate scoring after a correct response, avoids timers and reward spectacle, and uses calm feedback. The next iteration should strengthen feedback and attempt data before adding more scoring or difficulty labels.

## What works now

- The prompt hides the target selection and requires an active response (`main.ts:307–317`).
- Responses can be made on the model or through keyboard-accessible list buttons (`main.ts:150`, `320–334`).
- Immediate `aria-live` feedback is available (`main.ts:152`, `242–255`).
- Incorrect responses remain retryable and use non-shaming wording.
- A correct answer locks the current item, preventing repeated credit (`main.ts:243`, `247`).
- The next target cannot be the immediately previous target when alternatives exist (`quiz-state.ts:3–8`).
- There is no timer, streak pressure, celebratory currency, or artificial reward loop.

## Priority improvements

### 1. Make feedback teach the decisive clue — highest priority

Current feedback says only “Correct” or identifies the wrong structure and asks the learner to retry (`main.ts:248–253`). That confirms identity but does not explain how to distinguish the target.

For each item, feedback should provide:

- The correct structure name and location
- One decisive spatial, functional, or relational clue
- A visual emphasis plus equivalent semantic text
- A brief contrast with the selected wrong structure when that contrast is medically reviewed
- A later varied retry, rather than only immediate trial-and-error

Do not invent misconception explanations from code or structure names. Feedback must come from reviewed content records.

### 2. Preserve first-attempt retrieval evidence

The current counter treats every click as another attempt and eventually awards one correct answer (`main.ts:238–255`). This makes repeated guessing look like success and loses the most useful signal: whether the learner retrieved the answer before feedback.

Record per target:

- First response and first-attempt correctness
- Number and identities of wrong selections
- Assistance or answer exposure
- View, side, representation, and item version
- Whether the result is eligible for learning evidence

An eventual correct response should complete the practice item, but it should not overwrite the first-attempt result or count as independent mastery evidence.

### 3. Replace the endless score with a bounded learning round

“Correct · attempts” is restrained, but it can still turn practice into score repair through repeated clicking (`main.ts:153`, `238–240`). The random loop has no defined endpoint.

Recommended learner-facing summary:

- “Round 2 of 6”
- First-attempt retrieval, shown neutrally
- Structures to revisit
- One short competence message such as “You distinguished 4 structures without hints”

Keep raw attempts for analysis, not as the primary reward. Do not add points, coins, leaderboards, punitive streaks, or accuracy animations.

### 4. Use a learning-aware scheduler instead of uniform random choice

The selector only excludes the current ID (`quiz-state.ts:3–8`). It can repeat recently seen structures, ignore errors, and provide no delayed or interleaved practice.

Future selection should consider:

- Objectives due for review
- First-attempt errors and low-confidence correct responses
- Deliberately reviewed confusable structures
- Prior exposure and recent repetition
- Side, view, and representation variation
- A bounded round blueprint

Free Explore history must not influence mastery.

### 5. Introduce difficulty through item metadata, not UI tricks

The current ID-equality evaluator (`quiz-state.ts:11–12`) is adequate for this proof but cannot support legitimate Easy, Intermediate, and Difficult levels.

Each future item needs an ID/version and metadata for objective, profile, structures, laterality, representation, view, cue/hint level, response format, reasoning steps, accepted answers, reviewed distractors, feedback, Practice/Exam eligibility, and accessibility alternative.

Difficulty should progress as follows:

- **Easy:** canonical view, major distinct structure, orientation cues, optional Practice hint
- **Intermediate:** reduced cues, unfamiliar view, similar reviewed alternatives, relationship question
- **Difficult:** novel representation, constructed/ordered response, multi-step relationship or case

Do not create difficulty through tiny targets, low contrast, forced speed, obscure terminology, or inaccessible navigation. Labels remain provisional until learner data confirm actual difficulty.

### 6. Separate Practice, progress, mastery, and future Exam Mode

This loop should remain Practice:

- Immediate explanatory feedback
- Optional hints recorded as assistance
- Similar later retry
- No claim of mastery from the session score

Mastery must remain objective-level, unaided, delayed, and demonstrated across representations. Future Exam Mode needs a separate blueprint and must withhold feedback until the end; it should not be a flag added to this same loop.

## Accessibility notes

The accessible list and live feedback are strong foundations. Before this becomes an assessment loop:

- Associate the prompt, response region, feedback, and progress semantically.
- Announce when a new item begins and when the Next button becomes available.
- Move focus intentionally without forcing a screen-reader user back to the canvas after list selection (`main.ts:329–334`).
- Ensure visual highlighting has an outline/text equivalent and is not color-only.
- Define whether list selection and 3D selection measure the same objective; if not, report them as different evidence.
- Keep accessibility accommodations separate from instructional hints so accommodations never reduce mastery eligibility.

## Motivation guidance

Motivation should come from visible improvement and understanding:

- Short, finishable rounds
- Clear reasons an answer is correct
- Choice to revisit weak structures
- Varied views that demonstrate growing spatial confidence
- Calm completion summaries

Avoid loss aversion, streak punishment, competitive ranking, loot systems, and inflated “mastered” labels.

## Minimum next acceptance criteria

Before adding difficulty levels, the practice loop should demonstrate that:

1. Every target is a versioned item mapped to an approved objective.
2. First-attempt evidence is preserved separately from eventual completion.
3. Correct and incorrect feedback include reviewed decisive clues in visual and semantic forms.
4. A round is finite, balanced, and ends with a learning-focused summary.
5. The scheduler prioritizes due/errors/confusables without immediate duplicate retry.
6. Assistance, accessibility accommodation, and answer exposure are distinct.
7. Tests cover restart, first error then correction, correct-answer lock, bounded rounds, target history, assistance, feedback linkage, and mastery ineligibility after exposure.
8. No session score is presented as mastery.

## Recommended sequence

1. Add versioned item/objective/attempt records.
2. Add reviewed clue-based feedback.
3. Create a six-item bounded round and learning summary.
4. Add error-aware and later spaced scheduling.
5. Add view/representation variants.
6. Only then pilot provisional difficulty labels and future Exam separation.

