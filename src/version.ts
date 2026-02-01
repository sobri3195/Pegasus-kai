import { createRequire } from "node:module";

declare const __PEGASUS_KAI_VERSION__: string | undefined;
declare const __Pegasus-kai_VERSION__: string | undefined;

function readVersionFromPackageJson(): string | null {
  try {
    const require = createRequire(import.meta.url);
    const pkg = require("../package.json") as { version?: string };
    return pkg.version ?? null;
  } catch {
    return null;
  }
}

// Single source of truth for the current version.
// - Embedded/bundled builds: injected define or env var.
// - Dev/npm builds: package.json.
export const VERSION =
  (typeof __PEGASUS_KAI_VERSION__ === "string" && __PEGASUS_KAI_VERSION__) ||
  (typeof __Pegasus-kai_VERSION__ === "string" && __Pegasus-kai_VERSION__) ||
  process.env.PEGASUS_KAI_BUNDLED_VERSION ||
  process.env.Pegasus-kai_BUNDLED_VERSION ||
  readVersionFromPackageJson() ||
  "0.0.0";
