import chalk from "chalk";
import { uninstall as uninstallWinget } from "../winget/client";
import { t } from "../i18n";

export async function uninstallCommand(id: string): Promise<void> {
  console.log(chalk.cyan(`${t("uninstall.uninstalling")} ${id}...\n`));
  try {
    await uninstallWinget(id);
    console.log(chalk.green(`\n✓ ${id} ${t("uninstall.success")}\n`));
  } catch (err: any) {
    console.error(chalk.red(`\n✗ ${t("uninstall.fail")}: ${err.message}`));
    process.exit(1);
  }
}
