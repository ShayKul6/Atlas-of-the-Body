import { describe, expect, it } from "vitest";
import { VisibilityState } from "./visibility-state";

const IDS = ["scapula", "clavicle", "humerus"] as const;

describe("VisibilityState", () => {
  it("hides and resets a structure", () => {
    const state = new VisibilityState(IDS);
    state.hide("scapula");
    expect(state.isVisible("scapula")).toBe(false);
    expect(state.isVisible("clavicle")).toBe(true);
    state.reset();
    expect(state.isVisible("scapula")).toBe(true);
  });

  it("restores the pre-isolation visibility set", () => {
    const state = new VisibilityState(IDS);
    state.hide("clavicle");
    state.isolate("humerus");
    expect(state.isVisible("humerus")).toBe(true);
    expect(state.isVisible("scapula")).toBe(false);
    state.restore();
    expect(state.isVisible("scapula")).toBe(true);
    expect(state.isVisible("clavicle")).toBe(false);
  });

  it("rejects an unknown ID", () => {
    const state = new VisibilityState(IDS);
    expect(() => state.hide("unknown")).toThrow("Unknown Atlas proof ID");
  });
});

