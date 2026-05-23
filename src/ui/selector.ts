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
