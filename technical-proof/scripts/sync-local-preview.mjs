import { cp, mkdir, rm } from "node:fs/promises";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const source = resolve("dist");
const destination = join(homedir(), "Library", "Application Support", "Atlas of the Body", "preview", "dist");

await mkdir(destination, { recursive: true });
await rm(destination, { recursive: true, force: true });
await cp(source, destination, { recursive: true });

console.log(`Published local preview to ${destination}`);
