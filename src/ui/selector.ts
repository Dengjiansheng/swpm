import { checkbox, Separator } from "@inquirer/prompts";
import chalk from "chalk";
import { PackageInfo } from "../types";
import { t } from "../i18n";

export async function selectPackages(upgrades: PackageInfo[]): Promise<PackageInfo[]> {
  if (upgrades.length === 0) {
    console.log(chalk.green(t("upgrade.allUpToDate")));
    return [];
  }

  const choices = upgrades.map((pkg) => ({
    name: `${chalk.bold(pkg.name)}  ${chalk.gray(pkg.version)} → ${chalk.green(pkg.available || "?")}  [${chalk.cyan(pkg.id)}]`,
    value: pkg,
    checked: true,
  }));

  const selected = await checkbox({
    message: `${t("upgrade.select")}`,
    choices: [
      new Separator(chalk.gray("-".repeat(60))),
      ...choices,
      new Separator(chalk.gray("-".repeat(60))),
    ],
    pageSize: 15,
    theme: {
      icon: {
        checked: chalk.green("✓"),
        unchecked: " ",
        cursor: chalk.cyan("❯"),
      },
    },
  });

  return selected;
}

export async function selectExportPackages(packages: PackageInfo[]): Promise<PackageInfo[]> {
  if (packages.length === 0) {
    console.log(chalk.gray(t("export.noPackages")));
    return [];
  }

  const choices = packages.map((pkg) => {
    const isMs = pkg.id.startsWith("Microsoft.");
    const isVs = pkg.id.startsWith("Microsoft.VisualStudio") || pkg.id.startsWith("Microsoft.VisualStudioCode");
    const defaultChecked = !isMs || isVs;

    return {
      name: `${chalk.bold(pkg.name)}  ${chalk.gray("[" + pkg.id + "]")}`,
      value: pkg,
      checked: defaultChecked,
    };
  });

  const selected = await checkbox({
    message: t("export.select"),
    choices: [
      new Separator(chalk.gray("-".repeat(60))),
      ...choices,
      new Separator(chalk.gray("-".repeat(60))),
    ],
    pageSize: 15,
    theme: {
      icon: {
        checked: chalk.green("✓"),
        unchecked: " ",
        cursor: chalk.cyan("❯"),
      },
    },
  });

  return selected;
}
