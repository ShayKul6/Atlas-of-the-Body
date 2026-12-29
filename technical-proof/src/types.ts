export type ReviewStatus = "TECHNICAL PROOF — NOT MEDICALLY APPROVED";

export interface StructureRecord {
  atlasId: string;
  displayName: string;
  region: string;
  structureType: "bone" | "muscle";
  placeholderDescription: string;
  source: {
    dataset: string;
    fmaId: string;
    representationId: string;
    elementFiles: string[];
    license: string;
  };
  reviewStatus: ReviewStatus;
}

export interface AssetManifest {
  assetRevision: string;
  file: string;
  byteSize: number;
  sha256: string;
  attribution: string;
  knownLimitations: string[];
  structures: Array<{
    atlasId: string;
    nodeName: string;
    vertexCount: number;
    triangleCount: number;
  }>;
}

export interface ViewerMetrics {
  loadMilliseconds: number;
  drawCalls: number;
  triangles: number;
  framesPerSecond: number;
}

export interface BodyManifest {
  file: string;
  sourceFile: string;
  displayName: string;
  byteSize: number;
  vertexCount: number;
  triangleCount: number;
  boundsMeters: { min: number[]; max: number[] };
  attribution: string;
  notice: string;
}

export interface MuscleRecord {
  atlasId: string;
  nodeName: string;
  commonName: string;
  anatomicalName: string;
  region: "Upper body" | "Core / torso" | "Lower body";
  location: string;
  conceptIds: string[];
  sourceFiles: string[];
  vertexCount: number;
  triangleCount: number;
}

export interface MuscleManifest {
  file: string;
  byteSize: number;
  groups: MuscleRecord[];
  attribution: string;
  knownGaps: string[];
}

export interface BoneRecord {
  atlasId: string;
  nodeName: string;
  commonName: string;
  anatomicalName: string;
  region: "Head and trunk" | "Upper limbs" | "Lower limbs";
  location: string;
  conceptIds: string[];
  sourceFiles: string[];
  vertexCount: number;
  triangleCount: number;
}

export interface BoneManifest {
  file: string;
  byteSize: number;
  groups: BoneRecord[];
  attribution: string;
  knownGaps: string[];
}

export interface FoundationContentRecord {
  function: string;
  movement: string;
  fact: string;
}

export interface FoundationContentManifest {
  reviewStatus: string;
  sources: Array<{ title: string; url: string }>;
  structures: Record<string, FoundationContentRecord>;
}
