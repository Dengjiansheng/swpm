import { describe, test, expect } from "vitest";

// The pure logic from resolveTruncatedId, extracted for testing
// (the real function calls winget search, which requires winget)

function stripEllipsis(id: string): string {
  return id.endsWith("…") ? id.slice(0, -1) : id;
}

function findBestMatch(
  partial: string,
  candidates: { id: string; version: string }[],
  version: string,
): string | undefined {
  const verPrefix = version ? version.split(".").slice(0, 2).join(".") : "";

  // Best: ID starts with partial AND major.minor version matches
  const best = candidates.find((r) => {
    if (!r.id || !r.id.startsWith(partial)) return false;
    if (verPrefix && r.version && r.version.startsWith(verPrefix)) return true;
    return false;
  });
  if (best) return best.id;

  // Fallback: any ID starting with the partial
  const exact = candidates.find((r) => r.id && r.id.startsWith(partial));
  return exact?.id;
}

describe("stripEllipsis", () => {
  test("strips trailing ellipsis", () => {
    expect(stripEllipsis("Microsoft.DotNet.DesktopRuntim…")).toBe(
      "Microsoft.DotNet.DesktopRuntim",
    );
  });

  test("returns unchanged for normal ID", () => {
    expect(stripEllipsis("7zip.7zip")).toBe("7zip.7zip");
  });

  test("does not strip mid-string ellipsis", () => {
    expect(stripEllipsis("Some…Thing")).toBe("Some…Thing");
  });
});

describe("findBestMatch", () => {
  const candidates = [
    { id: "Microsoft.DotNet.DesktopRuntime.6", version: "6.0.36" },
    { id: "Microsoft.DotNet.DesktopRuntime.6.x86", version: "6.0.36" },
    { id: "Microsoft.DotNet.DesktopRuntime.7", version: "7.0.20" },
    { id: "Microsoft.DotNet.DesktopRuntime.8", version: "8.0.27" },
    { id: "Microsoft.DotNet.DesktopRuntime.9", version: "9.0.16" },
  ];

  test("matches by version prefix", () => {
    const result = findBestMatch(
      "Microsoft.DotNet.DesktopRuntim",
      candidates,
      "8.0.1",
    );
    expect(result).toBe("Microsoft.DotNet.DesktopRuntime.8");
  });

  test("matches 6.x version", () => {
    const result = findBestMatch(
      "Microsoft.DotNet.DesktopRuntim",
      candidates,
      "6.0.26",
    );
    expect(result).toBe("Microsoft.DotNet.DesktopRuntime.6");
  });

  test("falls back to first ID match when version has no match", () => {
    const result = findBestMatch(
      "Microsoft.DotNet.DesktopRuntim",
      candidates,
      "99.0.0",
    );
    expect(result).toBe("Microsoft.DotNet.DesktopRuntime.6");
  });

  test("returns undefined when no ID matches", () => {
    const result = findBestMatch(
      "NonExistent.Package",
      candidates,
      "1.0.0",
    );
    expect(result).toBeUndefined();
  });
});
