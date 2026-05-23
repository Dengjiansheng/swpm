import { checkbox, Separator } from "@inquirer/prompts";
import chalk from "chalk";
import { PackageInfo } from "../types";

export async function selectPackages(upgrades: PackageInfo[]): Promise<PackageInfo[]> {
  if (upgrades.length === 0) {
    console.log(chalk.green("🎉 所有软件已是最新版本！"));
    return [];
  }

  const choices = upgrades.map((pkg) => ({
    name: `${chalk.bold(pkg.name)}  ${chalk.gray(pkg.version)} → ${chalk.green(pkg.available || "?")}  [${chalk.cyan(pkg.id)}]`,
    value: pkg,
    checked: true,
  }));

  const selected = await checkbox({
    message: `发现 ${upgrades.length} 个可升级软件（空格切换，回车确认）`,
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
    console.log(chalk.gray("没有可导出的软件。"));
    return [];
  }

  const choices = packages.map((pkg) => {
    const isMs = pkg.id.startsWith("Microsoft.");
    const isVs = pkg.id.startsWith("Microsoft.VisualStudio") || pkg.id.startsWith("Microsoft.VisualStudioCode");
    // Default: non-Microsoft → checked; Microsoft but VS-related → checked; other Microsoft → unchecked
    const defaultChecked = !isMs || isVs;

    return {
      name: `${chalk.bold(pkg.name)}  ${chalk.gray("[" + pkg.id + "]")}`,
      value: pkg,
      checked: defaultChecked,
    };
  });

  const selected = await checkbox({
    message: `选择要导出的软件（空格切换，回车确认）`,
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
