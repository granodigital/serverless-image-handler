import { mkdtempSync, writeFileSync } from "fs";
import { tmpdir } from "os";
import * as path from "path";

import { getLockedVersion } from "../utils/locked-version";

describe("getLockedVersion", () => {
  function writeLock(lock: object): string {
    const lockFilePath = path.join(mkdtempSync(path.join(tmpdir(), "locked-version-")), "package-lock.json");
    writeFileSync(lockFilePath, JSON.stringify(lock));
    return lockFilePath;
  }

  it("should return the version of a top-level dependency when the lockfile pins it", () => {
    const lockFilePath = writeLock({
      packages: {
        "": { dependencies: { sharp: "^0.35.5" } },
        "node_modules/sharp": { version: "0.35.5" },
        "node_modules/other/node_modules/sharp": { version: "0.33.0" },
      },
    });

    expect(getLockedVersion(lockFilePath, "sharp")).toBe("0.35.5");
  });

  it("should throw when the lockfile does not have the dependency", () => {
    const lockFilePath = writeLock({ packages: { "node_modules/other/node_modules/sharp": { version: "0.33.0" } } });
    jest.spyOn(console, "error").mockImplementation(() => undefined);

    expect(() => getLockedVersion(lockFilePath, "sharp")).toThrow("Package is missing from the lockfile");
  });

  it("should throw when the lockfile has no packages", () => {
    const lockFilePath = writeLock({ lockfileVersion: 1 });
    jest.spyOn(console, "error").mockImplementation(() => undefined);

    expect(() => getLockedVersion(lockFilePath, "sharp")).toThrow("Package is missing from the lockfile");
  });
});
