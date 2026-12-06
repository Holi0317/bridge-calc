import { createInstance } from "i18next";
import LngDetector from "i18next-browser-languagedetector";
import { languages } from "./languages";
import en from "./locals/en";
import zh from "./locals/zh";
import zhTw from "./locals/zh-tw";

/**
 * Locales are tiny (~7KB each) and ship with the bundle, so they are loaded
 * statically instead of through a backend plugin. Language choice persistence
 * is handled by the language detector (localStorage).
 */
export const i18n = createInstance();

i18n.use(LngDetector).init({
  resources: {
    en: { default: en },
    zh: { default: zh },
    "zh-tw": { default: zhTw },
  },
  debug: import.meta.env.MODE === "development",
  defaultNS: "default",
  fallbackLng: "en",
  keySeparator: false,
  lowerCaseLng: true,
  ns: "default",
  nsSeparator: false,
  supportedLngs: languages,
});
