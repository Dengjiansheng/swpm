import chalk from "chalk";
import { uninstall as uninstallWinget } from "../winget/client";

export async function uninstallCommand(id: string): Promise<void> {
  console.log(chalk.cyan(`卸载 ${id}...\n`));
  try {
    await uninstallWinget(id);
    console.log(chalk.green(`\n✓ ${id} 卸载完成\n`));
  } catch (err: any) {
    console.error(chalk.red(`\n✗ 卸载失败: ${err.message}`));
    process.exit(1);
  }
}
