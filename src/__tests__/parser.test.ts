import { describe, test, expect } from "vitest";
import { parseList, parseSearch, parseUpgrade } from "../winget/parser";
import {
  LIST_OUTPUT,
  SEARCH_SINGLE_OUTPUT,
  SEARCH_MULTI_OUTPUT,
  UPGRADE_OUTPUT,
  LIST_TRUNCATED_OUTPUT,
  UNKNOWN_HEADER_OUTPUT,
  NO_ID_OUTPUT,
  NO_ID_WITH_AVAILABLE_OUTPUT,
  NO_ID_SINGLE_VER_WITH_AVAIL_OUTPUT,
  EN_LIST_OUTPUT,
  EN_SEARCH_OUTPUT,
} from "./fixtures";

describe("parseList", () => {
  test("parses basic package entries", () => {
    const result = parseList(LIST_OUTPUT);
    expect(result.length).toBeGreaterThanOrEqual(3);

    const nvm = result.find((p) => p.id === "CoreyButler.NVMforWindows");
    expect(nvm).toBeDefined();
    expect(nvm!.name).toBe("NVM for Windows 1.1.11");
    expect(nvm!.version).toBe("1.1.11");
    expect(nvm!.available).toBe("1.2.2");
    expect(nvm!.source).toBe("winget");
  });

  test("parses package without available update", () => {
    const result = parseList(LIST_OUTPUT);
    const z7 = result.find((p) => p.id === "7zip.7zip");
    expect(z7).toBeDefined();
    expect(z7!.version).toBe("26.01");
    expect(z7!.available).toBeUndefined();
  });

  test("parses package with update available", () => {
    const result = parseList(LIST_OUTPUT);
    const apple = result.find((p) => p.id === "Apple.AppleMobileDeviceSupport");
    expect(apple).toBeDefined();
    expect(apple!.version).toBe("14.5.0.7");
    expect(apple!.available).toBe("19.4.0.10");
  });

  test("parses ARP entries (backslash ID)", () => {
    const result = parseList(LIST_OUTPUT);
    const arp = result.find((p) => p.id && p.id.includes("ARP"));
    expect(arp).toBeDefined();
    expect(arp!.name).toBe("紫鸟");
    expect(arp!.version).toBe("6.25.23-latest.9");
  });

  test("handles Ditto (version shown in version column, no available)", () => {
    const result = parseList(LIST_OUTPUT);
    const ditto = result.find((p) => p.id === "Ditto.Ditto");
    expect(ditto).toBeDefined();
    expect(ditto!.version).toBe("3.25.113.0");
  });
});

describe("parseSearch", () => {
  test("parses single result search (4 columns, no match)", () => {
    const result = parseSearch(SEARCH_SINGLE_OUTPUT);
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("微信开发者工具");
    expect(result[0].id).toBe("Tencent.WeixinDevTools");
    expect(result[0].version).toBe("2.01.2510290");
    expect(result[0].source).toBe("winget");
  });

  test("parses multi-result search (5 columns, with match)", () => {
    const result = parseSearch(SEARCH_MULTI_OUTPUT);
    expect(result).toHaveLength(3);

    const vscode = result.find((p) => p.id === "Microsoft.VisualStudioCode");
    expect(vscode).toBeDefined();
    expect(vscode!.name).toBe("Microsoft Visual Studio Code");
    expect(vscode!.version).toBe("1.121.0");

    const theia = result.find((p) => p.id === "EclipseFoundation.TheiaBlueprint");
    expect(theia).toBeDefined();
    expect(theia!.name).toBe("TheiaBlueprint");
    expect(theia!.version).toBe("1.44.0");
  });

  test("parses Codium (version+match only 1 space apart)", () => {
    const result = parseSearch(SEARCH_MULTI_OUTPUT);
    const codium = result.find((p) => p.id === "Alex313031.Codium");
    expect(codium).toBeDefined();
    expect(codium!.version).toBe("1.93.1.24277");
  });
});

describe("parseUpgrade", () => {
  test("parses upgrade entries with version and available", () => {
    const result = parseUpgrade(UPGRADE_OUTPUT);
    expect(result.length).toBeGreaterThanOrEqual(3);

    const nvm = result.find((p) => p.id === "CoreyButler.NVMforWindows");
    expect(nvm).toBeDefined();
    expect(nvm!.version).toBe("1.1.11");
    expect(nvm!.available).toBe("1.2.2");

    const ghub = result.find((p) => p.id === "Logitech.GHUB");
    expect(ghub).toBeDefined();
    expect(ghub!.version).toBe("2026.2.861817");
    expect(ghub!.available).toBe("2026.3.880543");
  });
});

describe("truncated IDs", () => {
  test("parses truncated IDs (ending with …)", () => {
    const result = parseList(LIST_TRUNCATED_OUTPUT);
    expect(result).toHaveLength(1);
    // The parser preserves the truncated ID as-is; resolution happens in client.ts
    expect(result[0].id).toContain("…");
    expect(result[0].name).toContain("…");
  });
});

describe("edge cases", () => {
  test("returns empty for unrecognized header (detectLang returns null)", () => {
    const result = parseList(UNKNOWN_HEADER_OUTPUT);
    expect(result).toHaveLength(0);
  });

  test("returns empty for data line with no valid ID token", () => {
    // "SomeApp 1.2.3 winget" — no dotted or backslash token, no ID found
    const result = parseSearch(NO_ID_OUTPUT);
    // Data line has no identifiable ID → all parse strategies fail → filtered out
    expect(result).toHaveLength(0);
  });

  test("no-ID line with two version tokens triggers hasAvailable fallback", () => {
    // "SomeApp 1.0.0 2.0.0 winget" — two version tokens, no ID → line 295-304
    const result = parseList(NO_ID_WITH_AVAILABLE_OUTPUT);
    // No valid ID found → entry filtered out
    expect(result).toHaveLength(0);
  });

  test("no-ID single version with available column triggers line 300-302", () => {
    // "SomeApp foo 1.0.0 winget" — one version, hasAvailable, no ID
    const result = parseList(NO_ID_SINGLE_VER_WITH_AVAIL_OUTPUT);
    // No valid ID found → entry filtered out
    expect(result).toHaveLength(0);
  });

  test("parses English locale list output", () => {
    const result = parseList(EN_LIST_OUTPUT);
    expect(result).toHaveLength(2);

    const z7 = result.find((p) => p.id === "7zip.7zip");
    expect(z7).toBeDefined();
    expect(z7!.version).toBe("26.01");
  });

  test("parses English locale search with match column", () => {
    const result = parseSearch(EN_SEARCH_OUTPUT);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("Microsoft.VisualStudioCode");
    expect(result[0].version).toBe("1.121.0");
  });
});
