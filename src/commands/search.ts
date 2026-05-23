import chalk from "chalk";
import { search as searchWinget } from "../winget/client";
import { renderPackageTable } from "../ui/table";
import { spinner } from "../ui/spinner";

export async function searchCommand(query: string): Promise<void> {
  spinner.start(`正在搜索 "${query}"...`);
  try {
    const results = searchWinget(query);
    spinner.stop();
    console.log(chalk.bold(`\n🔍 搜索结果: "${query}"（共 ${results.length} 个）\n`));
    console.log(renderPackageTable(results));
    console.log("");
  } catch (err: any) {
    spinner.stop();
    console.error(chalk.red(`✗ 搜索失败: ${err.message}`));
    process.exit(1);
  }
}
