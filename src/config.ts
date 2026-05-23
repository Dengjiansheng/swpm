import fs from "fs";
import path from "path";
import os from "os";

const configDir = path.join(os.homedir(), ".swpm");
const configFile = path.join(configDir, "config.json");

export interface SwpmConfig {
  lang?: string;
}

function ensureConfigDir(): void {
  if (!fs.existsSync(configDir)) {
    fs.mkdirSync(configDir, { recursive: true });
  }
}

export function readConfig(): SwpmConfig {
  try {
    ensureConfigDir();
    if (fs.existsSync(configFile)) {
      return JSON.parse(fs.readFileSync(configFile, "utf-8"));
    }
  } catch {
    // ignore
  }
  return {};
}

export function writeConfig(config: SwpmConfig): void {
  ensureConfigDir();
  fs.writeFileSync(configFile, JSON.stringify(config, null, 2), "utf-8");
}

export function getConfigDir(): string {
  return configDir;
}
