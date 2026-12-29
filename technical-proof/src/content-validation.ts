import type { FoundationContentManifest, FoundationContentRecord } from "./types";

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requireText(value: unknown, field: string): string {
  if (typeof value !== "string" || !value.trim()) throw new Error(`Foundation content is missing ${field}.`);
  return value;
}

export function parseFoundationContent(value: unknown, requiredIds: string[], allowAdditionalRecords = false): FoundationContentManifest {
  if (!isObject(value) || !isObject(value.structures) || !Array.isArray(value.sources)) {
    throw new Error("Foundation content has an invalid schema.");
  }

  const structures: Record<string, FoundationContentRecord> = {};
  for (const [atlasId, rawRecord] of Object.entries(value.structures)) {
    if (!isObject(rawRecord)) throw new Error(`Foundation content for ${atlasId} is invalid.`);
    structures[atlasId] = {
      function: requireText(rawRecord.function, `${atlasId}.function`),
      movement: requireText(rawRecord.movement, `${atlasId}.movement`),
      fact: requireText(rawRecord.fact, `${atlasId}.fact`),
    };
  }

  const expected = new Set(requiredIds);
  const actual = new Set(Object.keys(structures));
  const missing = [...expected].filter((id) => !actual.has(id));
  const orphaned = [...actual].filter((id) => !expected.has(id));
  if (missing.length || (!allowAdditionalRecords && orphaned.length)) {
    throw new Error(`Foundation content coverage mismatch. Missing: ${missing.join(", ") || "none"}; orphaned: ${orphaned.join(", ") || "none"}.`);
  }

  const sources = value.sources.map((rawSource, index) => {
    if (!isObject(rawSource)) throw new Error(`Foundation source ${index + 1} is invalid.`);
    return {
      title: requireText(rawSource.title, `sources[${index}].title`),
      url: requireText(rawSource.url, `sources[${index}].url`),
    };
  });

  return {
    reviewStatus: requireText(value.reviewStatus, "reviewStatus"),
    sources,
    structures,
  };
}
