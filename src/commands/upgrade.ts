import chalk from "chalk";
import { getUpgrades, upgradePackage, upgradeAll } from "../winget/client";
import { spinner } from "../ui/spinner";
import { selectPackages } from "../ui/selector";
import { UpgradeResult } from "../types";

export async function upgradeCommand(
  target: string | undefined,
  all: boolean
): Promise<void> {
  if (target) {
    console.log(chalk.cyan(`升级 ${target}...\n`));
    try {
      const resolvedId = await upgradePackage({ id: target, name: "", version: "" });
      console.log(chalk.green(`\n✓ ${resolvedId} 升级完成\n`));
    } catch (err: any) {
      console.error(chalk.red(`\n✗ 升级失败: ${err.message}`));
      process.exit(1);
    }
    return;
  }

  if (all) {
    console.log(chalk.cyan("升级所有软件...\n"));
    try {
      await upgradeAll();
      console.log(chalk.green("\n✓ 全部升级完成\n"));
    } catch (err: any) {
      console.error(chalk.red(`\n✗ 升级失败: ${err.message}`));
      process.exit(1);
    }
    return;
  }

  // interactive mode
  spinner.start("正在检查可用更新...");
  let upgrades;
  try {
    upgrades = getUpgrades();
  } catch (err: any) {
    spinner.stop();
    console.error(chalk.red(`✗ 检查更新失败: ${err.message}`));
    process.exit(1);
  }
  spinner.stop();

  if (upgrades.length === 0) {
    console.log(chalk.green("所有软件已是最新版本！\n"));
    return;
  }

  let selected;
  try {
    selected = await selectPackages(upgrades);
  } catch {
    console.log(chalk.gray("\n已取消。\n"));
    return;
  }

  if (selected.length === 0) {
    console.log(chalk.gray("未选择任何软件，已取消。\n"));
    return;
  }

  console.log(chalk.bold(`\n开始升级 ${selected.length} 个软件...\n`));

  const results: UpgradeResult[] = [];
  for (let i = 0; i < selected.length; i++) {
    const pkg = selected[i];
    console.log(chalk.cyan(`[${i + 1}/${selected.length}] ${pkg.name} (${pkg.id})`));
    try {
      const resolvedId = await upgradePackage(pkg);
      console.log(chalk.green(`  ✓ 完成\n`));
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

  console.log(chalk.bold("── 升级汇总 ──"));
  console.log(chalk.green(`  ✓ 成功: ${successCount}`));
  if (failCount > 0) {
    console.log(chalk.red(`  ✗ 失败: ${failCount}`));
    for (const r of results) {
      if (!r.success) {
        console.log(chalk.red(`    - ${r.name}: ${r.error}`));
      }
    }
  }
  console.log("");
}
