import { describe, test, expect } from "vitest";

// The pure logic from syncCommand: compute missing packages
function findMissing(wanted: string[], installed: string[]): string[] {
  const installedSet = new Set(installed);
  return wanted.filter((id) => !installedSet.has(id));
}

describe("sync missing packages", () => {
  test("returns empty when all installed", () => {
    const missing = findMissing(
      ["7zip.7zip", "Ditto.Ditto"],
      ["7zip.7zip", "Ditto.Ditto", "Google.Chrome"],
    );
    expect(missing).toHaveLength(0);
  });

  test("finds single missing package", () => {
    const missing = findMissing(
      ["7zip.7zip", "Ditto.Ditto"],
      ["7zip.7zip"],
    );
    expect(missing).toEqual(["Ditto.Ditto"]);
  });

  test("finds all missing when none installed", () => {
    const missing = findMissing(
      ["7zip.7zip", "Ditto.Ditto"],
      [],
    );
    expect(missing).toEqual(["7zip.7zip", "Ditto.Ditto"]);
  });

  test("returns empty for empty wanted list", () => {
    const missing = findMissing([], ["7zip.7zip"]);
    expect(missing).toHaveLength(0);
  });

  test("handles duplicate wanted entries", () => {
    const missing = findMissing(
      ["7zip.7zip", "7zip.7zip", "Ditto.Ditto"],
      ["7zip.7zip"],
    );
    expect(missing).toEqual(["Ditto.Ditto"]);
  });
});
