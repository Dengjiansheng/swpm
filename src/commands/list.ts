import chalk from "chalk";
import { listInstalled } from "../winget/client";
import { renderPackageTable } from "../ui/table";
import { spinner } from "../ui/spinner";

export async function listCommand(): Promise<void> {
  spinner.start("正在获取已安装软件列表...");
  try {
    const packages = listInstalled();
    spinner.stop();
    console.log(chalk.bold(`\n📦 已安装软件（共 ${packages.length} 个）\n`));
    console.log(renderPackageTable(packages, false));
    console.log("");
  } catch (err: any) {
    spinner.stop();
    console.error(chalk.red(`✗ 获取列表失败: ${err.message}`));
    process.exit(1);
  }
}
