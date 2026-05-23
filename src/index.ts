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
import { langCommand, initLang } from "./commands/lang";
import { t } from "./i18n";

async function main(): Promise<void> {
  const isHelp = process.argv.slice(2).length === 0;
  await initLang(isHelp);

  const program = new Command();

  program
    .name("swpm")
    .description("A winget-based Windows software package manager")
    .version("1.0.0");

  program
    .command("list")
    .alias("ls")
    .description(t("list.description"))
    .action(() => listCommand());

  program
    .command("search <keyword>")
    .alias("find")
    .description(t("search.description"))
    .action((keyword: string) => searchCommand(keyword));

  program
    .command("install <id>")
    .alias("i")
    .description(t("install.description"))
    .action((id: string) => installCommand(id));

  program
    .command("uninstall [id]")
    .alias("rm")
    .description(t("uninstall.description"))
    .action((id: string | undefined) => uninstallCommand(id));

  program
    .command("upgrade [id]")
    .alias("up")
    .description(t("upgrade.description"))
    .option("-a, --all", t("upgrade.all"))
    .action((id: string | undefined, options: { all?: boolean }) =>
      upgradeCommand(id, options.all ?? false)
    );

  program
    .command("export [path]")
    .description(t("export.description"))
    .action((path: string | undefined) => exportCommand(path));

  program
    .command("sync <path>")
    .description(t("sync.description"))
    .action((path: string) => syncCommand(path));

  program
    .command("lang")
    .description(t("lang.description"))
    .action(() => langCommand());

  if (isHelp) {
    program.addHelpText(
      "after",
      `
${chalk.gray(t("examples"))}:
  ${chalk.cyan("swpm list")}                      ${t("examples.list")}
  ${chalk.cyan("swpm search vscode")}             ${t("examples.search")}
  ${chalk.cyan("swpm install Microsoft.VisualStudioCode")}  ${t("examples.install")}
  ${chalk.cyan("swpm uninstall Microsoft.VisualStudioCode")} ${t("examples.uninstall")}
  ${chalk.cyan("swpm upgrade")}                   ${t("examples.upgrade")}
  ${chalk.cyan("swpm upgrade --all")}             ${t("examples.upgradeAll")}
  ${chalk.cyan("swpm upgrade 7zip.7zip")}         ${t("examples.upgradeOne")}
  ${chalk.cyan("swpm export")}                   ${t("examples.export")}
  ${chalk.cyan("swpm export ./my-packages.yaml")} ${t("examples.exportPath")}
  ${chalk.cyan("swpm sync ./my-packages.yaml")}   ${t("examples.sync")}
  ${chalk.cyan("swpm lang")}                     ${t("examples.lang")}

${chalk.gray(t("winget.tip"))}:
  ${chalk.yellow("Get-AppxPackage -AllUsers *DesktopAppInstaller* | Reset-AppxPackage")}
`
    );
  }

  program.parse();
}

main();
