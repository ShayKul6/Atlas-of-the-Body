import { describe, expect, it } from "vitest";
import {
  chooseNextQuizId,
  createPracticeQuizState,
  evaluateQuizAnswer,
  nextPracticeItem,
  PRACTICE_ROUND_SIZE,
  reducePracticeQuiz,
  restartPracticeQuiz,
  selectPracticeAnswer,
  submitPracticeAnswer,
  type PracticeQuizState,
} from "./quiz-state";

const TARGET_IDS = ["scapula", "humerus", "clavicle", "deltoid", "trapezius", "radius", "ulna"];

function answerCurrentCorrectly(state: PracticeQuizState): PracticeQuizState {
  const targetId = state.items[state.currentIndex]?.targetId;
  if (!targetId) throw new Error("Practice item is missing");
  return submitPracticeAnswer(selectPracticeAnswer(state, targetId));
}

describe("legacy quiz compatibility", () => {
  it("chooses a different target when alternatives exist", () => {
    expect(chooseNextQuizId(["a", "b", "c"], "a", 0)).toBe("b");
  });

  it("returns null when there are no structures", () => {
    expect(chooseNextQuizId([], null, 0.5)).toBeNull();
  });

  it("evaluates correct and incorrect selections", () => {
    expect(evaluateQuizAnswer("pelvis", "pelvis")).toBe("correct");
    expect(evaluateQuizAnswer("pelvis", "femur")).toBe("incorrect");
  });
});

describe("six-item Practice quiz state", () => {
  it("creates exactly six unique items as serializable plain data", () => {
    const state = createPracticeQuizState([...TARGET_IDS, "scapula"]);

    expect(state.roundSize).toBe(PRACTICE_ROUND_SIZE);
    expect(state.items.map((item) => item.targetId)).toEqual(TARGET_IDS.slice(0, 6));
    expect(state.status).toBe("in_progress");
    expect(JSON.parse(JSON.stringify(state))).toEqual(state);
  });

  it("requires six unique non-empty targets", () => {
    expect(() => createPracticeQuizState(["a", "b", "c", "d", "e", "a", ""])).toThrow(RangeError);
  });

  it("separates selection from submission without mutating prior state", () => {
    const initial = createPracticeQuizState(TARGET_IDS);
    const selected = selectPracticeAnswer(initial, "humerus");

    expect(initial.items[0]?.selectedId).toBeNull();
    expect(initial.items[0]?.submissions).toEqual([]);
    expect(selected.items[0]?.selectedId).toBe("humerus");
    expect(selected.items[0]?.submissions).toEqual([]);
    expect(selected.summary.totalSubmissions).toBe(0);
  });

  it("does not submit until a selection exists", () => {
    const state = createPracticeQuizState(TARGET_IDS);
    expect(submitPracticeAnswer(state)).toBe(state);
  });

  it("records a correct first attempt and locks the item", () => {
    const completed = answerCurrentCorrectly(createPracticeQuizState(TARGET_IDS));

    expect(completed.items[0]).toMatchObject({
      firstAttemptCorrect: true,
      answeredCorrectly: true,
      locked: true,
    });
    expect(completed.items[0]?.submissions).toEqual([
      { attemptNumber: 1, selectedId: "scapula", result: "correct" },
    ]);
    expect(completed.status).toBe("item_complete");
    expect(completed.summary.firstAttemptCorrectCount).toBe(1);
  });

  it("preserves wrong-then-correct history and first-attempt correctness", () => {
    let state = createPracticeQuizState(TARGET_IDS);
    state = submitPracticeAnswer(selectPracticeAnswer(state, "humerus"));

    expect(state.items[0]).toMatchObject({
      selectedId: null,
      firstAttemptCorrect: false,
      answeredCorrectly: false,
      locked: false,
    });
    expect(state.status).toBe("in_progress");

    state = submitPracticeAnswer(selectPracticeAnswer(state, "scapula"));

    expect(state.items[0]?.submissions).toEqual([
      { attemptNumber: 1, selectedId: "humerus", result: "incorrect" },
      { attemptNumber: 2, selectedId: "scapula", result: "correct" },
    ]);
    expect(state.items[0]).toMatchObject({
      firstAttemptCorrect: false,
      answeredCorrectly: true,
      locked: true,
    });
    expect(state.summary.correctedAfterMistakeCount).toBe(1);
    expect(state.summary.structureIdsToReview).toEqual(["scapula"]);
  });

  it("locks selection and submission after the correct answer", () => {
    const locked = answerCurrentCorrectly(createPracticeQuizState(TARGET_IDS));

    expect(selectPracticeAnswer(locked, "humerus")).toBe(locked);
    expect(submitPracticeAnswer(locked)).toBe(locked);
    expect(locked.items[0]?.submissions).toHaveLength(1);
  });

  it("advances only after the current item is correct", () => {
    const initial = createPracticeQuizState(TARGET_IDS);
    expect(nextPracticeItem(initial)).toBe(initial);

    const completed = answerCurrentCorrectly(initial);
    const advanced = nextPracticeItem(completed);

    expect(advanced.currentIndex).toBe(1);
    expect(advanced.status).toBe("in_progress");
    expect(advanced.items[1]?.selectedId).toBeNull();
  });

  it("completes one bounded six-item round with calm summary data", () => {
    let state = createPracticeQuizState(TARGET_IDS);
    for (let index = 0; index < PRACTICE_ROUND_SIZE; index += 1) {
      state = answerCurrentCorrectly(state);
      state = nextPracticeItem(state);
    }

    expect(state.status).toBe("round_complete");
    expect(state.currentIndex).toBe(5);
    expect(state.summary).toEqual({
      totalItems: 6,
      completedItems: 6,
      remainingItems: 0,
      firstAttemptCorrectCount: 6,
      correctedAfterMistakeCount: 0,
      totalSubmissions: 6,
      structureIdsToReview: [],
      message: "Round complete. Every structure was identified on the first try.",
    });
  });

  it("summarizes structures for another look without points or penalties", () => {
    let state = createPracticeQuizState(TARGET_IDS);
    state = submitPracticeAnswer(selectPracticeAnswer(state, "humerus"));
    state = answerCurrentCorrectly(state);
    state = nextPracticeItem(state);

    while (state.status !== "round_complete") {
      state = answerCurrentCorrectly(state);
      state = nextPracticeItem(state);
    }

    expect(state.summary.correctedAfterMistakeCount).toBe(1);
    expect(state.summary.structureIdsToReview).toEqual(["scapula"]);
    expect(state.summary.message).toBe("Round complete. One structure is ready for another look.");
    expect(state.summary).not.toHaveProperty("points");
    expect(state.summary).not.toHaveProperty("percentage");
  });

  it("restarts the same round with all evidence cleared", () => {
    let state = createPracticeQuizState(TARGET_IDS);
    state = submitPracticeAnswer(selectPracticeAnswer(state, "humerus"));
    state = answerCurrentCorrectly(state);

    const restarted = restartPracticeQuiz(state);

    expect(restarted.items.map((item) => item.targetId)).toEqual(state.items.map((item) => item.targetId));
    expect(restarted.currentIndex).toBe(0);
    expect(restarted.status).toBe("in_progress");
    expect(restarted.items.every((item) => item.submissions.length === 0 && !item.locked)).toBe(true);
    expect(restarted.summary.totalSubmissions).toBe(0);
  });

  it("supports a serializable action reducer", () => {
    let state = createPracticeQuizState(TARGET_IDS);
    state = reducePracticeQuiz(state, { type: "select", selectedId: "scapula" });
    state = reducePracticeQuiz(state, { type: "submit" });
    state = reducePracticeQuiz(state, { type: "next" });

    expect(state.currentIndex).toBe(1);
    expect(state.items[0]?.locked).toBe(true);

    state = reducePracticeQuiz(state, { type: "restart" });
    expect(state.currentIndex).toBe(0);
    expect(JSON.parse(JSON.stringify(state))).toEqual(state);
  });
});
