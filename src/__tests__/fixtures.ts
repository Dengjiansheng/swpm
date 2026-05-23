// Real winget output samples captured from winget 1.28 (Chinese locale)
// These are exact byte-for-byte outputs including spinner artifacts (\r)

// Winget list output — 5 columns: 名称, ID, 版本, 可用, 源
export const LIST_OUTPUT = [
  "\r   -                                                                                                                            -    \\                                                                                                                         名称                           ID                              版本                     可用                     源",
  "-----------------------------------------------------------------------------------------------------------------------",
  "NVM for Windows 1.1.11         CoreyButler.NVMforWindows       1.1.11                   1.2.2                    winget",
  "7-Zip 26.01 (x64)              7zip.7zip                       26.01                                             winget",
  "Ditto                          Ditto.Ditto                     3.25.113.0                                        winget",
  "Apple Mobile Device Support    Apple.AppleMobileDeviceSupport   14.5.0.7                  19.4.0.10               winget",
  "紫鸟                           ARP\\Machine\\X64\\8c327052-d9e8-… 6.25.23-latest.9",
].join("\r\n");

// Winget search output (single result, direct ID match) — 4 columns: 名称, ID, 版本, 源
export const SEARCH_SINGLE_OUTPUT = [
  "\r   -                                                                                                                         名称           ID                     版本         源",
  "----------------------------------------------------------",
  "微信开发者工具 Tencent.WeixinDevTools 2.01.2510290 winget",
].join("\r\n");

// Winget search output (multiple results) — 5 columns: 名称, ID, 版本, 匹配, 源
export const SEARCH_MULTI_OUTPUT = [
  "\r   -                                                                                                                         名称                             ID                               版本         匹配                              源",
  "-----------------------------------------------------------------------------------------------------------------------",
  "Microsoft Visual Studio Code     Microsoft.VisualStudioCode       1.121.0      Moniker: vscode                   winget",
  "Codium                           Alex313031.Codium                1.93.1.24277 Tag: vscode                       winget",
  "TheiaBlueprint                   EclipseFoundation.TheiaBlueprint 1.44.0       Tag: vscode                       winget",
].join("\r\n");

// Winget upgrade output — 5 columns: 名称, ID, 版本, 可用, 源
export const UPGRADE_OUTPUT = [
  "\r   -                                                                                                                            -    \\                                                                                                                         名称                           ID                              版本                     可用                     源",
  "-----------------------------------------------------------------------------------------------------------------------",
  "NVM for Windows 1.1.11         CoreyButler.NVMforWindows       1.1.11                   1.2.2                    winget",
  "Logitech G HUB                 Logitech.GHUB                   2026.2.861817            2026.3.880543            winget",
  "Apple Mobile Device Support    Apple.AppleMobileDeviceSupport   14.5.0.7                  19.4.0.10               winget",
  "Oracle VM VirtualBox 7.0.12    Oracle.VirtualBox               7.0.12                   7.2.8                    winget",
].join("\r\n");

// Winget list output with long name causing ellipsis truncation
export const LIST_TRUNCATED_OUTPUT = [
  "\r   -                                                                                                                            -    \\                                                                                                                         名称                           ID                              版本                     可用                     源",
  "-----------------------------------------------------------------------------------------------------------------------",
  "Microsoft Windows Desktop Run… Microsoft.DotNet.DesktopRuntim… 8.0.1                    8.0.27                   winget",
].join("\r\n");

// Unrecognized header (no Chinese or English keywords matched)
export const UNKNOWN_HEADER_OUTPUT = "Some random text\r\nthat is not a winget header\r\nno packages here";

// Data line with no dotted/slash ID — triggers no-ID fallback path
export const NO_ID_OUTPUT = [
  "\r   -                                                                                                                         名称           ID                     版本         源",
  "----------------------------------------------------------",
  "SomeApp 1.2.3 winget",
].join("\r\n");

// Two version tokens present, but no ID — tests hasAvailable+two-version fallback
export const NO_ID_WITH_AVAILABLE_OUTPUT = [
  "\r   -                                                                                                                            -    \\                                                                                                                         名称                           ID                              版本                     可用                     源",
  "-----------------------------------------------------------------------------------------------------------------------",
  "SomeApp 1.0.0 2.0.0 winget",
].join("\r\n");

// English locale output (list)
export const EN_LIST_OUTPUT = [
  "\r   -                                                                                                                            -    \\                                                                                                                         Name                           Id                              Version                  Available               Source",
  "-----------------------------------------------------------------------------------------------------------------------",
  "NVM for Windows 1.1.11         CoreyButler.NVMforWindows       1.1.11                   1.2.2                    winget",
  "7-Zip 26.01 (x64)              7zip.7zip                       26.01                                             winget",
].join("\r\n");

// hasAvailable + single version, no ID → lines 300-302
export const NO_ID_SINGLE_VER_WITH_AVAIL_OUTPUT = [
  "\r   -                                                                                                                            -    \\                                                                                                                         名称                           ID                              版本                     可用                     源",
  "-----------------------------------------------------------------------------------------------------------------------",
  "SomeApp foo 1.0.0 winget",
].join("\r\n");

// English locale output (search with match column)
export const EN_SEARCH_OUTPUT = [
  "\r   -                                                                                                                         Name                           Id                              Version     Match                    Source",
  "-----------------------------------------------------------------------------------------------------------------------",
  "Microsoft Visual Studio Code   Microsoft.VisualStudioCode       1.121.0     Moniker: vscode         winget",
].join("\r\n");
