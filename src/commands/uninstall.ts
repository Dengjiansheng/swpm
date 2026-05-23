import chalk from "chalk";
import { uninstall as uninstallWinget, listInstalled } from "../winget/client";
import { spinner } from "../ui/spinner";
import { selectUninstallPackages } from "../ui/selector";
import { t } from "../i18n";

export async function uninstallCommand(id: string | undefined): Promise<void> {
  // Single package mode
  if (id) {
    console.log(chalk.cyan(`${t("uninstall.uninstalling")} ${id}...\n`));
    try {
      await uninstallWinget(id);
      console.log(chalk.green(`\n✓ ${id} ${t("uninstall.success")}\n`));
    } catch (err: any) {
      console.error(chalk.red(`\n✗ ${t("uninstall.fail")}: ${err.message}`));
      process.exit(1);
    }
    return;
  }

  // Interactive mode
  spinner.start(t("uninstall.getting"));
  let packages;
  try {
    packages = listInstalled();
  } catch (err: any) {
    spinner.stop();
    console.error(chalk.red(`✗ ${t("uninstall.fail")}: ${err.message}`));
    process.exit(1);
  }
  spinner.stop();

  let selected;
  try {
    selected = await selectUninstallPackages(packages);
  } catch {
    console.log(chalk.gray(`\n${t("upgrade.cancelled")}\n`));
    return;
  }

  if (selected.length === 0) {
    console.log(chalk.gray(`${t("upgrade.noSelection")}\n`));
    return;
  }

  console.log(chalk.bold(`\n${t("uninstall.starting", selected.length)}\n`));

  let ok = 0;
  for (let i = 0; i < selected.length; i++) {
    const pkg = selected[i];
    console.log(chalk.cyan(`[${i + 1}/${selected.length}] ${pkg.name} (${pkg.id})`));
    try {
      await uninstallWinget(pkg.id);
      console.log(chalk.green(`  ✓ ${t("uninstall.success")}\n`));
      ok++;
    } catch (err: any) {
      console.error(chalk.red(`  ✗ ${err.message}\n`));
    }
  }

  console.log(chalk.bold(`── ${t("uninstall.summary")} ──`));
  console.log(chalk.green(`  ✓ ${t("upgrade.successCount")}: ${ok}`));
  if (ok < selected.length) {
    console.log(chalk.red(`  ✗ ${t("upgrade.failCount")}: ${selected.length - ok}`));
  }
  console.log("");
}
