// Grano customization: bundling installs packages by name, so it needs the version that the lockfile pins.

import { readFileSync } from "fs";

interface PackageLock {
  packages?: Record<string, { version?: string }>;
}

/**
 * Returns the version of a top-level dependency in an npm package-lock.json (lockfileVersion 2 or 3).
 * @param lockFilePath The path to the package-lock.json.
 * @param packageName The dependency name, for example "sharp".
 * @returns The exact version that the lockfile pins.
 */
export function getLockedVersion(lockFilePath: string, packageName: string): string {
  const lock = JSON.parse(readFileSync(lockFilePath, "utf-8")) as PackageLock;
  const version = lock.packages?.[`node_modules/${packageName}`]?.version;
  if (!version) {
    console.error("Package is missing from the lockfile", { lockFilePath, packageName });
    throw new Error("Package is missing from the lockfile");
  }
  return version;
}
