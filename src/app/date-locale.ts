import { enUS, zhCN, zhTW, type Locale } from "date-fns/locale";
import { i18n } from "./i18n";

function resolveLocale(language: string | undefined): Locale {
  const lng = (language ?? "").toLowerCase();

  if (
    lng === "zh-tw" ||
    lng === "zh-hant" ||
    lng.startsWith("zh-tw") ||
    lng.startsWith("zh-hant")
  ) {
    return zhTW;
  }
  if (lng === "zh" || lng.startsWith("zh")) {
    return zhCN;
  }
  return enUS;
}

/**
 * date-fns locale matching the currently displayed i18next language, so
 * dates and durations render in the language the user sees.
 */
export function getDateLocale(): Locale {
  return resolveLocale(i18n.languages[0]);
}
