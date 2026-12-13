import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const cmsDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const standaloneDir = path.join(cmsDir, ".next", "standalone");
const standaloneAppDir = path.join(standaloneDir, "apps", "cms");
const serverPath = path.join(standaloneAppDir, "server.js");

if (!existsSync(serverPath)) {
  throw new Error(`Next.js standalone server was not found at ${serverPath}`);
}

const staticSource = path.join(cmsDir, ".next", "static");
const staticDestination = path.join(standaloneAppDir, ".next", "static");
if (existsSync(staticSource)) {
  mkdirSync(path.dirname(staticDestination), { recursive: true });
  cpSync(staticSource, staticDestination, { recursive: true, force: true });
}

const publicSource = path.join(cmsDir, "public");
const publicDestination = path.join(standaloneAppDir, "public");
if (existsSync(publicSource)) {
  cpSync(publicSource, publicDestination, { recursive: true, force: true });
}

// Next's file tracing can copy local environment files into standalone output.
for (const envFile of [".env", ".env.local"]) {
  for (const baseDir of [standaloneAppDir, standaloneDir]) {
    const copiedEnvFile = path.join(baseDir, envFile);
    if (existsSync(copiedEnvFile)) rmSync(copiedEnvFile, { force: true });
  }
}

console.info(
  "Prepared Next.js standalone output with static assets and without local env files.",
);
