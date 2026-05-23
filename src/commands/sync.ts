import fs from "fs";
import path from "path";
import chalk from "chalk";
import yaml from "js-yaml";
import { listInstalled, install } from "../winget/client";
import { spinner } from "../ui/spinner";

interface SyncConfig {
  packages: string[];
}

export async function syncCommand(configPath: string): Promise<void> {
  const filePath = path.resolve(configPath);

  if (!fs.existsSync(filePath)) {
    console.error(chalk.red(`✗ 配置文件不存在: ${filePath}`));
    process.exit(1);
  }

  let config: SyncConfig;
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    config = yaml.load(raw) as SyncConfig;
  } catch (err: any) {
    console.error(chalk.red(`✗ 读取配置文件失败: ${err.message}`));
    process.exit(1);
  }

  if (!config.packages || !Array.isArray(config.packages) || config.packages.length === 0) {
    console.error(chalk.red("✗ 配置文件中没有 packages 列表"));
    process.exit(1);
  }

  const wanted = new Set(config.packages.map((s: string) => s.trim()));

  spinner.start("正在获取已安装的软件...");
  let installed: Set<string>;
  try {
    installed = new Set(listInstalled().map((p) => p.id).filter(Boolean));
  } catch (err: any) {
    spinner.stop();
    console.error(chalk.red(`✗ 获取软件列表失败: ${err.message}`));
    process.exit(1);
  }
  spinner.stop();

  const missing = [...wanted].filter((id) => !installed.has(id));

  if (missing.length === 0) {
    console.log(chalk.green("\n✓ 所有软件已安装\n"));
    return;
  }

  console.log(chalk.cyan(`\n共 ${wanted.size} 个目标，缺失 ${missing.length} 个，开始安装...\n`));

  let ok = 0;
  for (let i = 0; i < missing.length; i++) {
    const id = missing[i];
    console.log(chalk.cyan(`[${i + 1}/${missing.length}] ${id}`));
    try {
      await install(id);
      console.log(chalk.green("  ✓ 完成\n"));
      ok++;
    } catch (err: any) {
      console.error(chalk.red(`  ✗ ${err.message}\n`));
    }
  }

  console.log(chalk.bold("── 同步汇总 ──"));
  console.log(chalk.green(`  ✓ 成功: ${ok}`));
  if (ok < missing.length) {
    console.log(chalk.red(`  ✗ 失败: ${missing.length - ok}`));
  }
  console.log("");
}
