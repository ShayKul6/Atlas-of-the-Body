import { describe, expect, it } from "vitest";
import { parseFoundationContent } from "./content-validation";

const valid = {
  reviewStatus: "DRAFT",
  sources: [{ title: "Source", url: "https://example.test/source" }],
  structures: { pelvis: { function: "Supports the trunk.", movement: "Moves during walking.", fact: "A bony ring." } },
};

describe("Foundation content validation", () => {
  it("accepts complete content", () => {
    expect(parseFoundationContent(valid, ["pelvis"]).structures.pelvis?.fact).toBe("A bony ring.");
  });

  it("fails when a required structure is missing", () => {
    expect(() => parseFoundationContent(valid, ["pelvis", "femur"])).toThrow(/Missing: femur/);
  });

  it("fails when content has an orphaned structure", () => {
    expect(() => parseFoundationContent(valid, [])).toThrow(/orphaned: pelvis/);
  });

  it("allows records for another anatomy route while still enforcing required coverage", () => {
    expect(parseFoundationContent(valid, [], true).structures.pelvis).toBeDefined();
    expect(() => parseFoundationContent(valid, ["femur"], true)).toThrow(/Missing: femur/);
  });

  it("fails when a learning field is empty", () => {
    const invalid = { ...valid, structures: { pelvis: { ...valid.structures.pelvis, function: "" } } };
    expect(() => parseFoundationContent(invalid, ["pelvis"])).toThrow(/pelvis.function/);
  });
});
