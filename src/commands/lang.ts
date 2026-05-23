import { select, Separator } from "@inquirer/prompts";
import chalk from "chalk";
import { readConfig, writeConfig } from "../config";
import { setLang, getLang, getSupportedLangs, t, LangInfo } from "../i18n";

export async function initLang(isFirstRun: boolean): Promise<void> {
  // Check environment variable
  const envLang = process.env.SWPM_LANG;
  if (envLang) {
    setLang(envLang);
    return;
  }

  // Check saved config
  const config = readConfig();
  if (config.lang) {
    setLang(config.lang);
    return;
  }

  // First run: prompt user
  if (isFirstRun) {
    await promptFirstRun();
  }
}

async function promptFirstRun(): Promise<void> {
  const langs = getSupportedLangs();
  const choices = langs.map((lang: LangInfo) => ({
    name: `${lang.nativeName} (${lang.name})`,
    value: lang.code,
  }));

  const selected = await select({
    message: `${t("lang.firstRun")}`,
    choices: [
      new Separator(" "),
      ...choices,
      new Separator(" "),
    ],
    theme: {
      icon: {
        cursor: chalk.cyan("❯"),
      },
    },
  });

  setLang(selected);
  writeConfig({ lang: selected });
  console.log(chalk.green(`\n✓ ${t("lang.switched", getLang(), getLang())}\n`));
}

export async function langCommand(): Promise<void> {
  const current = getLang();
  const langs = getSupportedLangs();

  const choices = langs.map((lang: LangInfo) => {
    const marker = lang.code === current ? ` ${chalk.gray("(current)")}` : "";
    return {
      name: `${lang.nativeName} (${lang.name})${marker}`,
      value: lang.code,
    };
  });

  const selected = await select({
    message: t("lang.prompt"),
    choices: [
      new Separator(" "),
      ...choices,
      new Separator(" "),
    ],
    theme: {
      icon: {
        cursor: chalk.cyan("❯"),
      },
    },
  });

  if (selected !== current) {
    setLang(selected);
    writeConfig({ lang: selected });
    const info = langs.find((l) => l.code === selected)!;
    console.log(chalk.green(`\n✓ ${t("lang.switched", info.nativeName, info.name)}\n`));
  }
}
