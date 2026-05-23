import fs from "fs";
import path from "path";
import chalk from "chalk";
import yaml from "js-yaml";
import { listInstalled, install } from "../winget/client";
import { spinner } from "../ui/spinner";
import { t } from "../i18n";

interface SyncConfig {
  packages: string[];
}

export async function syncCommand(configPath: string): Promise<void> {
  const filePath = path.resolve(configPath);

  if (!fs.existsSync(filePath)) {
    console.error(chalk.red(`✗ ${t("sync.configNotFound", filePath)}`));
    process.exit(1);
  }

  let config: SyncConfig;
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    config = yaml.load(raw) as SyncConfig;
  } catch (err: any) {
    console.error(chalk.red(`✗ ${t("sync.configParseFail", err.message)}`));
    process.exit(1);
  }

  if (!config.packages || !Array.isArray(config.packages) || config.packages.length === 0) {
    console.error(chalk.red(`✗ ${t("sync.noPackages")}`));
    process.exit(1);
  }

  const wanted = new Set(config.packages.map((s: string) => s.trim()));

  spinner.start(t("sync.getting"));
  let installed: Set<string>;
  try {
    installed = new Set(listInstalled().map((p) => p.id).filter(Boolean));
  } catch (err: any) {
    spinner.stop();
    console.error(chalk.red(`✗ ${t("sync.fail")}: ${err.message}`));
    process.exit(1);
  }
  spinner.stop();

  const missing = [...wanted].filter((id) => !installed.has(id));

  if (missing.length === 0) {
    console.log(chalk.green(`\n✓ ${t("sync.allInstalled")}\n`));
    return;
  }

  console.log(chalk.cyan(`\n${t("sync.starting", wanted.size, missing.length)}\n`));

  let ok = 0;
  for (let i = 0; i < missing.length; i++) {
    const id = missing[i];
    console.log(chalk.cyan(`[${i + 1}/${missing.length}] ${id}`));
    try {
      await install(id);
      console.log(chalk.green(`  ✓ ${t("install.success")}\n`));
      ok++;
    } catch (err: any) {
      console.error(chalk.red(`  ✗ ${err.message}\n`));
    }
  }

  console.log(chalk.bold(`── ${t("sync.summary")} ──`));
  console.log(chalk.green(`  ✓ ${t("sync.successCount")}: ${ok}`));
  if (ok < missing.length) {
    console.log(chalk.red(`  ✗ ${t("sync.failCount")}: ${missing.length - ok}`));
  }
  console.log("");
}
