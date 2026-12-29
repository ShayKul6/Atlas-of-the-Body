import { describe, expect, it } from "vitest";
import {
  canIsolateSelection,
  createBodyViewerState,
  isAnatomyStructureVisible,
  parseBodyViewerState,
  reduceBodyViewerState,
  type BodyViewerState,
  type BodyViewerStateEvent,
  type BodyViewerStateTransition,
} from "./body-viewer-state";

function apply(state: BodyViewerState, event: BodyViewerStateEvent): BodyViewerStateTransition {
  return reduceBodyViewerState(state, event);
}

describe("body viewer state", () => {
  it("starts with both layers visible and no selection or isolation", () => {
    expect(createBodyViewerState()).toEqual({
      schemaVersion: 1,
      bodyVisible: true,
      anatomyVisible: true,
      selectedId: null,
      isolatedId: null,
    });
  });

  it("changes body and anatomy visibility independently", () => {
    const initial = createBodyViewerState();
    const bodyHidden = apply(initial, { type: "SET_BODY_VISIBLE", visible: false }).state;
    const bothHidden = apply(bodyHidden, { type: "SET_ANATOMY_VISIBLE", visible: false }).state;

    expect(bodyHidden).toMatchObject({ bodyVisible: false, anatomyVisible: true });
    expect(bothHidden).toMatchObject({ bodyVisible: false, anatomyVisible: false });
    expect(initial).toEqual(createBodyViewerState());
  });

  it("selects and isolates a visible anatomy structure", () => {
    const selected = apply(createBodyViewerState(), {
      type: "SELECT_STRUCTURE",
      atlasId: "aot-muscle-deltoids",
    }).state;
    const isolated = apply(selected, { type: "ISOLATE_SELECTION" }).state;

    expect(canIsolateSelection(selected)).toBe(true);
    expect(isolated.isolatedId).toBe("aot-muscle-deltoids");
    expect(isAnatomyStructureVisible(isolated, "aot-muscle-deltoids")).toBe(true);
    expect(isAnatomyStructureVisible(isolated, "aot-muscle-biceps")).toBe(false);
  });

  it("moves active isolation when another structure is selected", () => {
    let state = apply(createBodyViewerState(), { type: "SELECT_STRUCTURE", atlasId: "a" }).state;
    state = apply(state, { type: "ISOLATE_SELECTION" }).state;
    state = apply(state, { type: "SELECT_STRUCTURE", atlasId: "b" }).state;

    expect(state).toMatchObject({ selectedId: "b", isolatedId: "b" });
  });

  it("clears isolation whenever selection is cleared", () => {
    let state = apply(createBodyViewerState(), { type: "SELECT_STRUCTURE", atlasId: "a" }).state;
    state = apply(state, { type: "ISOLATE_SELECTION" }).state;
    state = apply(state, { type: "CLEAR_SELECTION" }).state;

    expect(state).toMatchObject({ selectedId: null, isolatedId: null });
  });

  it("resolves hidden-anatomy contradictions without discarding selection", () => {
    let state = apply(createBodyViewerState(), { type: "SELECT_STRUCTURE", atlasId: "a" }).state;
    state = apply(state, { type: "ISOLATE_SELECTION" }).state;
    state = apply(state, { type: "SET_ANATOMY_VISIBLE", visible: false }).state;

    expect(state).toMatchObject({ anatomyVisible: false, selectedId: "a", isolatedId: null });
    expect(canIsolateSelection(state)).toBe(false);
    expect(isAnatomyStructureVisible(state, "a")).toBe(false);

    const ignoredIsolation = apply(state, { type: "ISOLATE_SELECTION" }).state;
    expect(ignoredIsolation).toEqual(state);

    const shownAgain = apply(state, { type: "SET_ANATOMY_VISIBLE", visible: true }).state;
    expect(shownAgain).toMatchObject({ anatomyVisible: true, selectedId: "a", isolatedId: null });
  });

  it("returns to anatomical context while preserving the current selection", () => {
    let state = apply(createBodyViewerState(), { type: "SELECT_STRUCTURE", atlasId: "a" }).state;
    state = apply(state, { type: "ISOLATE_SELECTION" }).state;
    state = apply(state, { type: "RETURN_TO_CONTEXT" }).state;

    expect(state).toMatchObject({ selectedId: "a", isolatedId: null });
    expect(isAnatomyStructureVisible(state, "a")).toBe(true);
    expect(isAnatomyStructureVisible(state, "b")).toBe(true);
  });

  it("treats camera reset as an effect without changing view state", () => {
    let state = apply(createBodyViewerState(), { type: "SET_BODY_VISIBLE", visible: false }).state;
    state = apply(state, { type: "SELECT_STRUCTURE", atlasId: "a" }).state;
    state = apply(state, { type: "ISOLATE_SELECTION" }).state;

    const transition = apply(state, { type: "RESET_CAMERA" });

    expect(transition.state).toBe(state);
    expect(transition.effects).toEqual([{ type: "RESET_CAMERA" }]);
  });

  it("fully resets layers, selection, isolation, and camera", () => {
    let state = apply(createBodyViewerState(), { type: "SET_BODY_VISIBLE", visible: false }).state;
    state = apply(state, { type: "SELECT_STRUCTURE", atlasId: "a" }).state;
    state = apply(state, { type: "ISOLATE_SELECTION" }).state;

    const transition = apply(state, { type: "RESET_FULL_VIEW" });

    expect(transition.state).toEqual(createBodyViewerState());
    expect(transition.effects).toEqual([{ type: "RESET_CAMERA" }]);
  });

  it("round-trips valid state through JSON and rejects contradictory restored state", () => {
    let state = apply(createBodyViewerState(), { type: "SELECT_STRUCTURE", atlasId: "a" }).state;
    state = apply(state, { type: "ISOLATE_SELECTION" }).state;

    expect(parseBodyViewerState(JSON.parse(JSON.stringify(state)))).toEqual(state);
    expect(parseBodyViewerState({ ...state, anatomyVisible: false })).toBeNull();
    expect(parseBodyViewerState({ ...state, schemaVersion: 2 })).toBeNull();
  });

  it("rejects empty structure IDs", () => {
    expect(() => apply(createBodyViewerState(), { type: "SELECT_STRUCTURE", atlasId: " " })).toThrow(
      "Atlas structure ID must not be empty",
    );
  });
});
