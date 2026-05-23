#!/usr/bin/env node

import { Command } from "commander";
import chalk from "chalk";
import { listCommand } from "./commands/list";
import { searchCommand } from "./commands/search";
import { installCommand } from "./commands/install";
import { uninstallCommand } from "./commands/uninstall";
import { upgradeCommand } from "./commands/upgrade";
import { exportCommand } from "./commands/export";
import { syncCommand } from "./commands/sync";

const program = new Command();

program
  .name("swpm")
  .description("基于 winget 的 Windows 软件包管理器")
  .version("1.0.0");

program
  .command("list")
  .alias("ls")
  .description("列出已安装的软件")
  .action(() => listCommand());

program
  .command("search <keyword>")
  .alias("find")
  .description("搜索软件包")
  .action((keyword: string) => searchCommand(keyword));

program
  .command("install <id>")
  .alias("i")
  .description("安装软件（使用软件 ID）")
  .action((id: string) => installCommand(id));

program
  .command("uninstall <id>")
  .alias("rm")
  .description("卸载软件（使用软件 ID）")
  .action((id: string) => uninstallCommand(id));

program
  .command("upgrade [id]")
  .alias("up")
  .description("升级软件。无参数时进入交互模式，可勾选要升级的软件")
  .option("-a, --all", "升级所有可升级的软件")
  .action((id: string | undefined, options: { all?: boolean }) =>
    upgradeCommand(id, options.all ?? false)
  );

program
  .command("export [path]")
  .description("导出已安装的 winget 软件列表为 YAML 文件（默认 ./swpm-packages.yaml）")
  .action((path: string | undefined) => exportCommand(path));

program
  .command("sync <path>")
  .description("根据 YAML 配置文件同步软件（安装缺失的包）")
  .action((path: string) => syncCommand(path));

program.addHelpText(
  "after",
  `
${chalk.gray("示例:")}
  ${chalk.cyan("swpm list")}                      列出已安装软件
  ${chalk.cyan("swpm search vscode")}             搜索软件
  ${chalk.cyan("swpm install Microsoft.VisualStudioCode")}  安装软件
  ${chalk.cyan("swpm uninstall Microsoft.VisualStudioCode")} 卸载软件
  ${chalk.cyan("swpm upgrade")}                   交互式选择升级
  ${chalk.cyan("swpm upgrade --all")}             一键升级全部
  ${chalk.cyan("swpm upgrade 7zip.7zip")}         升级指定软件
  ${chalk.cyan("swpm export")}                   导出已安装软件列表
  ${chalk.cyan("swpm export ./my-packages.yaml")} 导出到指定路径
  ${chalk.cyan("swpm sync ./my-packages.yaml")}   同步安装缺失的软件

${chalk.gray("提示: winget 功能异常时，可在 PowerShell 中运行以下命令修复：")}
  ${chalk.yellow("Get-AppxPackage -AllUsers *DesktopAppInstaller* | Reset-AppxPackage")}
`
);

program.parse();
