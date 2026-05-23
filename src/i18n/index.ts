import en from "./en.json";
import zhCN from "./zh-CN.json";
import zhTW from "./zh-TW.json";
import ja from "./ja.json";
import ko from "./ko.json";

export interface Translations {
  [key: string]: string;
}

export interface LangInfo {
  code: string;
  name: string;
  nativeName: string;
}

export const LANGS: Record<string, LangInfo> = {
  en: { code: "en", name: "English", nativeName: "English" },
  "zh-CN": { code: "zh-CN", name: "简体中文", nativeName: "简体中文" },
  "zh-TW": { code: "zh-TW", name: "繁體中文", nativeName: "繁體中文" },
  ja: { code: "ja", name: "日本語", nativeName: "日本語" },
  ko: { code: "ko", name: "한국어", nativeName: "한국어" },
};

const TRANSLATIONS: Record<string, Translations> = {
  en,
  "zh-CN": zhCN,
  "zh-TW": zhTW,
  ja,
  ko,
};

let currentLang = "en";

export function setLang(code: string): void {
  if (TRANSLATIONS[code]) {
    currentLang = code;
  }
}

export function getLang(): string {
  return currentLang;
}

export function getLangInfo(code: string): LangInfo | undefined {
  return LANGS[code];
}

export function getSupportedLangs(): LangInfo[] {
  return Object.values(LANGS);
}

// Format a translation key with positional arguments {0}, {1}, etc.
export function t(key: string, ...args: (string | number)[]): string {
  const translations = TRANSLATIONS[currentLang];
  let template: string;
  if (translations && translations[key]) {
    template = translations[key];
  } else {
    template = TRANSLATIONS["en"]?.[key] || key;
  }
  return template.replace(/\{(\d+)\}/g, (_, i) => String(args[parseInt(i, 10)] ?? ""));
}
