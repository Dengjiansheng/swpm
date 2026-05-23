import Table from "cli-table3";
import chalk from "chalk";
import { PackageInfo } from "../types";
import { t } from "../i18n";

export function renderPackageTable(packages: PackageInfo[], showAvailable: boolean = true): string {
  if (packages.length === 0) {
    return chalk.gray("  No matching packages found.");
  }

  const head = [chalk.bold("Name"), chalk.bold("ID"), chalk.bold("Version")];
  if (showAvailable) {
    head.push(chalk.bold("Available"));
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
