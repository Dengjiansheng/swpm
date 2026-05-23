import chalk from "chalk";
import { install as installWinget } from "../winget/client";

export async function installCommand(id: string): Promise<void> {
  console.log(chalk.cyan(`安装 ${id}...\n`));
  try {
    await installWinget(id);
    console.log(chalk.green(`\n✓ ${id} 安装完成\n`));
  } catch (err: any) {
    console.error(chalk.red(`\n✗ 安装失败: ${err.message}`));
    process.exit(1);
  }
}
