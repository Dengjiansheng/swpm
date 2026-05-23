import fs from "fs";
import path from "path";
import chalk from "chalk";
import yaml from "js-yaml";
import { listInstalled, resolveTruncatedId } from "../winget/client";
import { spinner } from "../ui/spinner";
import { selectExportPackages } from "../ui/selector";
import { t } from "../i18n";

export async function exportCommand(output: string | undefined): Promise<void> {
  const filePath = path.resolve(output || "swpm-packages.yaml");

  spinner.start(t("export.getting"));
  let packages;
  try {
    packages = listInstalled();
  } catch (err: any) {
    spinner.stop();
    console.error(chalk.red(`✗ ${t("export.fail")}: ${err.message}`));
    process.exit(1);
  }
  spinner.stop();

  // Only include winget-managed packages (exclude ARP with \\, MSIX prefix, etc.)
  const wingetPkgs = packages.filter(
    (p) => p.id && !p.id.includes("\\") && !p.id.startsWith("MSIX\\")
  );

  let selected;
  try {
    selected = await selectExportPackages(wingetPkgs);
  } catch {
    console.log(chalk.gray(`\n${t("export.cancelled")}\n`));
    return;
  }

  if (selected.length === 0) {
    console.log(chalk.gray(`${t("export.noSelection")}\n`));
    return;
  }

  const truncated = selected.filter((p) => p.id.endsWith("…"));
  if (truncated.length > 0) {
    console.log(chalk.gray(t("export.resolving", truncated.length)));
  }
  const resolved: string[] = [];
  for (const pkg of selected) {
    if (pkg.id.endsWith("…")) {
      resolved.push(resolveTruncatedId(pkg));
    } else {
      resolved.push(pkg.id);
    }
  }

  const ids = [...new Set(resolved)].sort();
  const data = { packages: ids };
  fs.writeFileSync(filePath, yaml.dump(data, { lineWidth: -1 }), "utf-8");

  console.log(chalk.green(`\n✓ ${t("export.exported", ids.length, filePath)}\n`));
}
