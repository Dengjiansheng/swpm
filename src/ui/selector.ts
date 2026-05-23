import { checkbox, Separator } from "@inquirer/prompts";
import chalk from "chalk";
import { PackageInfo } from "../types";
import { t } from "../i18n";

const theme = {
  icon: {
    checked: chalk.green("✓"),
    unchecked: " ",
    cursor: chalk.cyan("❯"),
  },
};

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

  return checkbox({
    message: `${t("upgrade.select")}`,
    choices: [
      new Separator(chalk.gray("-".repeat(60))),
      ...choices,
      new Separator(chalk.gray("-".repeat(60))),
    ],
    pageSize: 15,
    theme,
  });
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

  return checkbox({
    message: t("export.select"),
    choices: [
      new Separator(chalk.gray("-".repeat(60))),
      ...choices,
      new Separator(chalk.gray("-".repeat(60))),
    ],
    pageSize: 15,
    theme,
  });
}

export async function selectUninstallPackages(packages: PackageInfo[]): Promise<PackageInfo[]> {
  if (packages.length === 0) {
    console.log(chalk.gray(t("uninstall.noPackages")));
    return [];
  }

  const choices = packages.map((pkg) => ({
    name: `${chalk.bold(pkg.name)}  ${chalk.gray("[" + pkg.id + "]")}`,
    value: pkg,
    checked: false,
  }));

  return checkbox({
    message: t("uninstall.select"),
    choices: [
      new Separator(chalk.gray("-".repeat(60))),
      ...choices,
      new Separator(chalk.gray("-".repeat(60))),
    ],
    pageSize: 15,
    theme,
  });
}
