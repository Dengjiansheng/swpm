import { spawnSync, spawn } from "child_process";
import { PackageInfo } from "../types";
import { parseList, parseSearch, parseUpgrade } from "./parser";

const WINGET = "winget.exe";

function ensureWinget(): void {
  const r = spawnSync(WINGET, ["--version"], { stdio: "pipe" });
  if (r.status !== 0) {
    throw new Error(
      "winget 未找到。请确保已安装 App Installer（Windows 10 1809+ 或 Windows 11）。"
    );
  }
}

function execRead(args: string[]): string {
  ensureWinget();
  const r = spawnSync(WINGET, args, {
    encoding: "utf-8",
    stdio: ["pipe", "pipe", "pipe"],
    timeout: 120_000,
  });
  return (r.stdout || "").toString();
}

function execWrite(args: string[]): Promise<void> {
  ensureWinget();
  const cmd = `${WINGET} ${args.join(" ")}`;
  console.log(`[swpm] 执行: ${cmd}`);
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, [], {
      stdio: "inherit",
      shell: "cmd.exe",
      windowsHide: false,
    });
    child.on("close", (code, signal) => {
      if (code === 0) resolve();
      else reject(new Error(`winget 退出码: ${code}${signal ? ` (信号: ${signal})` : ""}`));
    });
    child.on("error", (err) => reject(new Error(`无法启动 winget: ${err.message}`)));
  });
}

export function listInstalled(): PackageInfo[] {
  return parseList(execRead(["list"]));
}

export function search(query: string): PackageInfo[] {
  return parseSearch(execRead(["search", query]));
}

export function getUpgrades(): PackageInfo[] {
  return parseUpgrade(execRead(["upgrade"]));
}

// If the ID ends with … (truncated by winget's text output), search for the full ID.
// Uses name/version for disambiguation when multiple packages share the truncated prefix.
export function resolveTruncatedId(pkg: { id: string; name: string; version: string }): string {
  const id = pkg.id;
  if (!id.endsWith("…")) return id;
  const partial = id.slice(0, -1);
  const results = parseSearch(execRead(["search", partial]));

  // Best: ID starts with partial AND major.minor version matches
  const verPrefix = pkg.version ? pkg.version.split(".").slice(0, 2).join(".") : "";
  const best = results.find((r) => {
    if (!r.id || !r.id.startsWith(partial)) return false;
    if (verPrefix && r.version && r.version.startsWith(verPrefix)) return true;
    return false;
  });
  if (best) return best.id;

  // Fallback: any ID starting with the partial
  const exact = results.find((r) => r.id && r.id.startsWith(partial));
  if (exact) return exact.id;

  return partial;
}

export async function install(id: string): Promise<void> {
  const resolvedId = resolveTruncatedId({ id, name: "", version: "" });
  await execWrite(["install", "--id", resolvedId]);
}

export async function uninstall(id: string): Promise<void> {
  const resolvedId = resolveTruncatedId({ id, name: "", version: "" });
  await execWrite(["uninstall", "--id", resolvedId]);
}

export async function upgradePackage(pkg: Pick<PackageInfo, "id" | "name" | "version">): Promise<string> {
  const resolvedId = resolveTruncatedId(pkg);
  await execWrite(["upgrade", "--id", resolvedId]);
  return resolvedId;
}

export async function upgradeAll(): Promise<void> {
  await execWrite(["upgrade", "--all"]);
}
