import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import validator from "gltf-validator";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const proofRoot = path.resolve(currentDirectory, "..");
const requestedAsset = process.argv[2] ?? "public/assets/shoulder-proof.glb";
const assetPath = path.resolve(proofRoot, requestedAsset);
const data = await fs.readFile(assetPath);

const report = await validator.validateBytes(new Uint8Array(data), {
  uri: path.basename(assetPath),
  maxIssues: 100,
  externalResourceFunction: async (uri) => {
    throw new Error(`External resource is forbidden in the local proof: ${uri}`);
  },
});

const summary = {
  uri: report.uri,
  validatorVersion: report.validatorVersion,
  errors: report.issues.numErrors,
  warnings: report.issues.numWarnings,
  infos: report.issues.numInfos,
  hints: report.issues.numHints,
  messages: report.issues.messages,
};

console.log(JSON.stringify(summary, null, 2));
if (report.issues.numErrors > 0) process.exitCode = 1;
