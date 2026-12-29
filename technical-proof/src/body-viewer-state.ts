export const BODY_VIEWER_STATE_SCHEMA_VERSION = 1 as const;

export interface BodyViewerState {
  schemaVersion: typeof BODY_VIEWER_STATE_SCHEMA_VERSION;
  bodyVisible: boolean;
  anatomyVisible: boolean;
  selectedId: string | null;
  isolatedId: string | null;
}

export type BodyViewerStateEvent =
  | { type: "SET_BODY_VISIBLE"; visible: boolean }
  | { type: "SET_ANATOMY_VISIBLE"; visible: boolean }
  | { type: "SELECT_STRUCTURE"; atlasId: string }
  | { type: "CLEAR_SELECTION" }
  | { type: "ISOLATE_SELECTION" }
  | { type: "RETURN_TO_CONTEXT" }
  | { type: "RESET_CAMERA" }
  | { type: "RESET_FULL_VIEW" };

export type BodyViewerStateEffect = { type: "RESET_CAMERA" };

export interface BodyViewerStateTransition {
  state: BodyViewerState;
  effects: readonly BodyViewerStateEffect[];
}

const NO_EFFECTS: readonly BodyViewerStateEffect[] = [];
const RESET_CAMERA_EFFECT: readonly BodyViewerStateEffect[] = [{ type: "RESET_CAMERA" }];

export function createBodyViewerState(): BodyViewerState {
  return {
    schemaVersion: BODY_VIEWER_STATE_SCHEMA_VERSION,
    bodyVisible: true,
    anatomyVisible: true,
    selectedId: null,
    isolatedId: null,
  };
}

export function reduceBodyViewerState(
  state: BodyViewerState,
  event: BodyViewerStateEvent,
): BodyViewerStateTransition {
  switch (event.type) {
    case "SET_BODY_VISIBLE":
      return unchangedEffects({ ...state, bodyVisible: event.visible });

    case "SET_ANATOMY_VISIBLE":
      return unchangedEffects({
        ...state,
        anatomyVisible: event.visible,
        // A hidden anatomy layer cannot truthfully remain isolated. Keep the
        // selection so its information card can remain useful.
        isolatedId: event.visible ? state.isolatedId : null,
      });

    case "SELECT_STRUCTURE": {
      assertAtlasId(event.atlasId);
      const isolationFollowsSelection = state.anatomyVisible && state.isolatedId !== null;
      return unchangedEffects({
        ...state,
        selectedId: event.atlasId,
        isolatedId: isolationFollowsSelection ? event.atlasId : null,
      });
    }

    case "CLEAR_SELECTION":
      return unchangedEffects({ ...state, selectedId: null, isolatedId: null });

    case "ISOLATE_SELECTION":
      if (!state.anatomyVisible || state.selectedId === null) return unchangedEffects(state);
      return unchangedEffects({ ...state, isolatedId: state.selectedId });

    case "RETURN_TO_CONTEXT":
      return unchangedEffects({ ...state, isolatedId: null });

    case "RESET_CAMERA":
      return { state, effects: RESET_CAMERA_EFFECT };

    case "RESET_FULL_VIEW":
      return { state: createBodyViewerState(), effects: RESET_CAMERA_EFFECT };
  }
}

export function isAnatomyStructureVisible(state: BodyViewerState, atlasId: string): boolean {
  assertAtlasId(atlasId);
  if (!state.anatomyVisible) return false;
  return state.isolatedId === null || state.isolatedId === atlasId;
}

export function canIsolateSelection(state: BodyViewerState): boolean {
  return state.anatomyVisible && state.selectedId !== null;
}

export function parseBodyViewerState(value: unknown): BodyViewerState | null {
  if (!isRecord(value)) return null;
  if (value.schemaVersion !== BODY_VIEWER_STATE_SCHEMA_VERSION) return null;
  if (typeof value.bodyVisible !== "boolean" || typeof value.anatomyVisible !== "boolean") return null;
  if (!isNullableAtlasId(value.selectedId) || !isNullableAtlasId(value.isolatedId)) return null;
  if (value.isolatedId !== null && (value.selectedId !== value.isolatedId || !value.anatomyVisible)) return null;

  return {
    schemaVersion: BODY_VIEWER_STATE_SCHEMA_VERSION,
    bodyVisible: value.bodyVisible,
    anatomyVisible: value.anatomyVisible,
    selectedId: value.selectedId,
    isolatedId: value.isolatedId,
  };
}

function unchangedEffects(state: BodyViewerState): BodyViewerStateTransition {
  return { state, effects: NO_EFFECTS };
}

function assertAtlasId(atlasId: string): void {
  if (!atlasId.trim()) throw new Error("Atlas structure ID must not be empty.");
}

function isNullableAtlasId(value: unknown): value is string | null {
  return value === null || (typeof value === "string" && value.trim().length > 0);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
