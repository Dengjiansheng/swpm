import chalk from "chalk";
import { install as installWinget } from "../winget/client";
import { t } from "../i18n";

export async function installCommand(id: string): Promise<void> {
  console.log(chalk.cyan(`${t("install.installing")} ${id}...\n`));
  try {
    await installWinget(id);
    console.log(chalk.green(`\n✓ ${id} ${t("install.success")}\n`));
  } catch (err: any) {
    console.error(chalk.red(`\n✗ ${t("install.fail")}: ${err.message}`));
    process.exit(1);
  }
}
