import chalk from "chalk";
import { listInstalled } from "../winget/client";
import { renderPackageTable } from "../ui/table";
import { spinner } from "../ui/spinner";
import { t } from "../i18n";

export async function listCommand(): Promise<void> {
  spinner.start(t("list.getting"));
  try {
    const packages = listInstalled();
    spinner.stop();
    console.log(chalk.bold(`\n📦 ${packages.length} packages\n`));
    console.log(renderPackageTable(packages, false));
    console.log("");
  } catch (err: any) {
    spinner.stop();
    console.error(chalk.red(`✗ ${t("list.fail")}: ${err.message}`));
    process.exit(1);
  }
}
