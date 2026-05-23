import Table from "cli-table3";
import chalk from "chalk";
import { PackageInfo } from "../types";

export function renderPackageTable(packages: PackageInfo[], showAvailable: boolean = true): string {
  if (packages.length === 0) {
    return chalk.gray("  没有找到匹配的软件包。");
  }

  const head = [chalk.bold("名称"), chalk.bold("ID"), chalk.bold("当前版本")];
  if (showAvailable) {
    head.push(chalk.bold("可用版本"));
  }

  const table = new Table({
    head,
    colWidths: showAvailable ? [25, 40, 18, 18] : [30, 45, 20],
    wordWrap: true,
    style: { head: [], border: [] },
  });

  for (const pkg of packages) {
    const row = [pkg.name, chalk.cyan(pkg.id), pkg.version || "-"];
    if (showAvailable) {
      row.push(pkg.available ? chalk.green(pkg.available) : "-");
    }
    table.push(row);
  }

  return table.toString();
}
