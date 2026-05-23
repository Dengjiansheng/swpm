import { describe, test, expect } from "vitest";

// The pure logic that determines default checked state in selectExportPackages
function isDefaultChecked(id: string): boolean {
  const isMs = id.startsWith("Microsoft.");
  const isVs =
    id.startsWith("Microsoft.VisualStudio") ||
    id.startsWith("Microsoft.VisualStudioCode");
  return !isMs || isVs;
}

// The filter logic used in export: exclude ARP and MSIX entries
function isWingetPackage(id: string): boolean {
  return !id.includes("\\") && !id.startsWith("MSIX\\");
}

describe("export default selection", () => {
  test("non-Microsoft packages are checked by default", () => {
    expect(isDefaultChecked("7zip.7zip")).toBe(true);
    expect(isDefaultChecked("Ditto.Ditto")).toBe(true);
    expect(isDefaultChecked("Google.Chrome")).toBe(true);
    expect(isDefaultChecked("Tencent.WeixinDevTools")).toBe(true);
  });

  test("Visual Studio packages are checked by default", () => {
    expect(isDefaultChecked("Microsoft.VisualStudioCode")).toBe(true);
    expect(isDefaultChecked("Microsoft.VisualStudio.2022.Community")).toBe(true);
    expect(isDefaultChecked("Microsoft.VisualStudio.2022.Professional")).toBe(true);
  });

  test("Visual Studio Code insiders/CLI are checked by default", () => {
    expect(isDefaultChecked("Microsoft.VisualStudioCode.Insiders")).toBe(true);
    expect(isDefaultChecked("Microsoft.VisualStudioCode.CLI")).toBe(true);
  });

  test("other Microsoft packages are NOT checked by default", () => {
    expect(isDefaultChecked("Microsoft.OneDrive")).toBe(false);
    expect(isDefaultChecked("Microsoft.Edge")).toBe(false);
    expect(isDefaultChecked("Microsoft.Teams")).toBe(false);
    expect(isDefaultChecked("Microsoft.DotNet.DesktopRuntime.8")).toBe(false);
    expect(isDefaultChecked("Microsoft.VCRedist.2015+.x64")).toBe(false);
    expect(isDefaultChecked("Microsoft.WindowsTerminal")).toBe(false);
    expect(isDefaultChecked("Microsoft.GameInput")).toBe(false);
    expect(isDefaultChecked("Microsoft.PowerToys")).toBe(false);
  });

  test("Microsoft.VisualStudio prefix without Code suffix is checked", () => {
    // Regression: "Microsoft.VisualStudio" should match, not just "Microsoft.VisualStudioCode"
    expect(isDefaultChecked("Microsoft.VisualStudio.2022.Community")).toBe(true);
  });
});

describe("export filtering", () => {
  test("winget packages are included", () => {
    expect(isWingetPackage("7zip.7zip")).toBe(true);
    expect(isWingetPackage("Microsoft.VisualStudioCode")).toBe(true);
  });

  test("ARP entries are excluded", () => {
    expect(isWingetPackage("ARP\\Machine\\X64\\8c327052-d9e8")).toBe(false);
  });

  test("MSIX entries are excluded", () => {
    expect(isWingetPackage("MSIX\\Microsoft.Paint_11.2603.251.0")).toBe(false);
  });
});
