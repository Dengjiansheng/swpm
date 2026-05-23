import chalk from "chalk";
import { search as searchWinget } from "../winget/client";
import { renderPackageTable } from "../ui/table";
import { spinner } from "../ui/spinner";
import { t } from "../i18n";

export async function searchCommand(query: string): Promise<void> {
  spinner.start(t("search.searching", query));
  try {
    const results = searchWinget(query);
    spinner.stop();
    console.log(chalk.bold(`\n${t("search.results", query, results.length)}\n`));
    console.log(renderPackageTable(results));
    console.log("");
  } catch (err: any) {
    spinner.stop();
    console.error(chalk.red(`✗ ${t("search.fail")}: ${err.message}`));
    process.exit(1);
  }
}
