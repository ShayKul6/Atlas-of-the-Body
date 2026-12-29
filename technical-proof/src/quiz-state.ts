export type QuizResult = "correct" | "incorrect";

export const PRACTICE_ROUND_SIZE = 6 as const;

export type PracticeQuizStatus = "in_progress" | "item_complete" | "round_complete";

export interface PracticeSubmission {
  attemptNumber: number;
  selectedId: string;
  result: QuizResult;
}

export interface PracticeQuizItemState {
  targetId: string;
  selectedId: string | null;
  submissions: PracticeSubmission[];
  firstAttemptCorrect: boolean | null;
  answeredCorrectly: boolean;
  locked: boolean;
}

export interface PracticeQuizSummary {
  totalItems: number;
  completedItems: number;
  remainingItems: number;
  firstAttemptCorrectCount: number;
  correctedAfterMistakeCount: number;
  totalSubmissions: number;
  structureIdsToReview: string[];
  message: string;
}

export interface PracticeQuizState {
  version: 1;
  roundSize: typeof PRACTICE_ROUND_SIZE;
  status: PracticeQuizStatus;
  currentIndex: number;
  items: PracticeQuizItemState[];
  summary: PracticeQuizSummary;
}

export type PracticeQuizAction =
  | { type: "select"; selectedId: string }
  | { type: "submit" }
  | { type: "next" }
  | { type: "restart" };

/**
 * Compatibility helper used by the current proof UI. New Practice state
 * transitions below do not call Math.random and remain deterministic.
 */
export function chooseNextQuizId(ids: string[], currentId: string | null, randomValue = Math.random()): string | null {
  if (!ids.length) return null;
  const candidates = ids.filter((id) => id !== currentId);
  const pool = candidates.length ? candidates : ids;
  const index = Math.min(Math.floor(randomValue * pool.length), pool.length - 1);
  return pool[index] ?? null;
}

/** Compatibility helper used by main.ts and the serializable Practice model. */
export function evaluateQuizAnswer(targetId: string, selectedId: string): QuizResult {
  return targetId === selectedId ? "correct" : "incorrect";
}

/**
 * Creates one bounded Practice round from the first six unique non-empty IDs.
 * Scheduling and randomization belong outside this pure state model.
 */
export function createPracticeQuizState(targetIds: string[]): PracticeQuizState {
  const uniqueTargetIds = [...new Set(targetIds.filter((id) => id.length > 0))];
  if (uniqueTargetIds.length < PRACTICE_ROUND_SIZE) {
    throw new RangeError(`Practice requires at least ${PRACTICE_ROUND_SIZE} unique target IDs.`);
  }

  const items: PracticeQuizItemState[] = uniqueTargetIds.slice(0, PRACTICE_ROUND_SIZE).map((targetId) => ({
    targetId,
    selectedId: null,
    submissions: [],
    firstAttemptCorrect: null,
    answeredCorrectly: false,
    locked: false,
  }));

  return withSummary({
    version: 1,
    roundSize: PRACTICE_ROUND_SIZE,
    status: "in_progress",
    currentIndex: 0,
    items,
    summary: emptySummary(),
  });
}

/** Selects a candidate without evaluating or recording an attempt. */
export function selectPracticeAnswer(state: PracticeQuizState, selectedId: string): PracticeQuizState {
  const currentItem = state.items[state.currentIndex];
  if (!currentItem || currentItem.locked || state.status === "round_complete" || !selectedId) return state;

  return withSummary({
    ...state,
    items: replaceItem(state.items, state.currentIndex, { ...currentItem, selectedId }),
  });
}

/** Submits the current selection and records immutable first-attempt history. */
export function submitPracticeAnswer(state: PracticeQuizState): PracticeQuizState {
  const currentItem = state.items[state.currentIndex];
  if (!currentItem || currentItem.locked || state.status === "round_complete" || !currentItem.selectedId) return state;

  const result = evaluateQuizAnswer(currentItem.targetId, currentItem.selectedId);
  const isCorrect = result === "correct";
  const submission: PracticeSubmission = {
    attemptNumber: currentItem.submissions.length + 1,
    selectedId: currentItem.selectedId,
    result,
  };
  const nextItem: PracticeQuizItemState = {
    ...currentItem,
    selectedId: isCorrect ? currentItem.selectedId : null,
    submissions: [...currentItem.submissions, submission],
    firstAttemptCorrect: currentItem.firstAttemptCorrect ?? isCorrect,
    answeredCorrectly: isCorrect,
    locked: isCorrect,
  };

  return withSummary({
    ...state,
    status: isCorrect ? "item_complete" : "in_progress",
    items: replaceItem(state.items, state.currentIndex, nextItem),
  });
}

/** Advances only after a correct answer; advancing after item six completes the round. */
export function nextPracticeItem(state: PracticeQuizState): PracticeQuizState {
  const currentItem = state.items[state.currentIndex];
  if (!currentItem?.locked || state.status === "round_complete") return state;

  const isLastItem = state.currentIndex === state.items.length - 1;
  return withSummary({
    ...state,
    status: isLastItem ? "round_complete" : "in_progress",
    currentIndex: isLastItem ? state.currentIndex : state.currentIndex + 1,
  });
}

/** Restarts the same six targets with no retained attempts or answer exposure. */
export function restartPracticeQuiz(state: PracticeQuizState): PracticeQuizState {
  return createPracticeQuizState(state.items.map((item) => item.targetId));
}

/** Serializable action reducer for UI adapters. */
export function reducePracticeQuiz(state: PracticeQuizState, action: PracticeQuizAction): PracticeQuizState {
  if (action.type === "select") return selectPracticeAnswer(state, action.selectedId);
  if (action.type === "submit") return submitPracticeAnswer(state);
  if (action.type === "next") return nextPracticeItem(state);
  return restartPracticeQuiz(state);
}

export function getPracticeSummary(state: PracticeQuizState): PracticeQuizSummary {
  const completedItems = state.items.filter((item) => item.locked).length;
  const firstAttemptCorrectCount = state.items.filter((item) => item.firstAttemptCorrect === true).length;
  const correctedAfterMistakeCount = state.items.filter(
    (item) => item.firstAttemptCorrect === false && item.answeredCorrectly,
  ).length;
  const structureIdsToReview = state.items
    .filter((item) => item.firstAttemptCorrect === false)
    .map((item) => item.targetId);
  const totalSubmissions = state.items.reduce((total, item) => total + item.submissions.length, 0);
  const remainingItems = state.items.length - completedItems;

  let message = `${completedItems} of ${state.items.length} structures complete.`;
  if (state.status === "round_complete") {
    if (structureIdsToReview.length === 0) {
      message = "Round complete. Every structure was identified on the first try.";
    } else if (structureIdsToReview.length === 1) {
      message = "Round complete. One structure is ready for another look.";
    } else {
      message = `Round complete. ${structureIdsToReview.length} structures are ready for another look.`;
    }
  }

  return {
    totalItems: state.items.length,
    completedItems,
    remainingItems,
    firstAttemptCorrectCount,
    correctedAfterMistakeCount,
    totalSubmissions,
    structureIdsToReview,
    message,
  };
}

function withSummary(state: PracticeQuizState): PracticeQuizState {
  return { ...state, summary: getPracticeSummary(state) };
}

function replaceItem(
  items: PracticeQuizItemState[],
  index: number,
  replacement: PracticeQuizItemState,
): PracticeQuizItemState[] {
  return items.map((item, itemIndex) => itemIndex === index ? replacement : item);
}

function emptySummary(): PracticeQuizSummary {
  return {
    totalItems: 0,
    completedItems: 0,
    remainingItems: 0,
    firstAttemptCorrectCount: 0,
    correctedAfterMistakeCount: 0,
    totalSubmissions: 0,
    structureIdsToReview: [],
    message: "",
  };
}
