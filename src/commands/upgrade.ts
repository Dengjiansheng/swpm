import chalk from "chalk";
import { getUpgrades, upgradePackage, upgradeAll } from "../winget/client";
import { spinner } from "../ui/spinner";
import { selectPackages } from "../ui/selector";
import { UpgradeResult } from "../types";
import { t } from "../i18n";

export async function upgradeCommand(
  target: string | undefined,
  all: boolean
): Promise<void> {
  if (target) {
    console.log(chalk.cyan(`${t("upgrade.upgrading")} ${target}...\n`));
    try {
      const resolvedId = await upgradePackage({ id: target, name: "", version: "" });
      console.log(chalk.green(`\n✓ ${resolvedId} ${t("upgrade.success")}\n`));
    } catch (err: any) {
      console.error(chalk.red(`\n✗ ${t("upgrade.fail")}: ${err.message}`));
      process.exit(1);
    }
    return;
  }

  if (all) {
    console.log(chalk.cyan(`${t("upgrade.all")}...\n`));
    try {
      await upgradeAll();
      console.log(chalk.green(`\n✓ ${t("upgrade.success")}\n`));
    } catch (err: any) {
      console.error(chalk.red(`\n✗ ${t("upgrade.fail")}: ${err.message}`));
      process.exit(1);
    }
    return;
  }

  // interactive mode
  spinner.start(t("upgrade.checking"));
  let upgrades;
  try {
    upgrades = getUpgrades();
  } catch (err: any) {
    spinner.stop();
    console.error(chalk.red(`✗ ${t("upgrade.fail")}: ${err.message}`));
    process.exit(1);
  }
  spinner.stop();

  if (upgrades.length === 0) {
    console.log(chalk.green(t("upgrade.allUpToDate")) + "\n");
    return;
  }

  let selected;
  try {
    selected = await selectPackages(upgrades);
  } catch {
    console.log(chalk.gray(`\n${t("upgrade.cancelled")}\n`));
    return;
  }

  if (selected.length === 0) {
    console.log(chalk.gray(`${t("upgrade.noSelection")}\n`));
    return;
  }

  console.log(chalk.bold(`\n${t("upgrade.starting", selected.length)}\n`));

  const results: UpgradeResult[] = [];
  for (let i = 0; i < selected.length; i++) {
    const pkg = selected[i];
    console.log(chalk.cyan(`[${i + 1}/${selected.length}] ${pkg.name} (${pkg.id})`));
    try {
      const resolvedId = await upgradePackage(pkg);
      console.log(chalk.green(`  ✓ ${t("upgrade.success")}\n`));
      results.push({
        id: resolvedId,
        name: pkg.name,
        oldVersion: pkg.version,
        newVersion: pkg.available || "?",
        success: true,
      });
    } catch (err: any) {
      console.error(chalk.red(`  ✗ ${err.message}\n`));
      results.push({
        id: pkg.id,
        name: pkg.name,
        oldVersion: pkg.version,
        newVersion: pkg.available || "?",
        success: false,
        error: err.message,
      });
    }
  }

  const successCount = results.filter((r) => r.success).length;
  const failCount = results.filter((r) => !r.success).length;

  console.log(chalk.bold(`── ${t("upgrade.summary")} ──`));
  console.log(chalk.green(`  ✓ ${t("upgrade.successCount")}: ${successCount}`));
  if (failCount > 0) {
    console.log(chalk.red(`  ✗ ${t("upgrade.failCount")}: ${failCount}`));
    for (const r of results) {
      if (!r.success) {
        console.log(chalk.red(`    - ${r.name}: ${r.error}`));
      }
    }
  }
  console.log("");
}
