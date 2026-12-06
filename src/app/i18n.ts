import I18next from "i18next";
import Cache from "i18next-localstorage-cache";
import LngDetector from "i18next-browser-languagedetector";
import XHR from "i18next-xhr-backend";
import { languages } from "./languages";

// TSLint 5 mistakes import.meta for an import declaration.
// tslint:disable-next-line:whitespace
const localeLoaders = import.meta.glob("./locals/*.js");

function loadLocales(url: string, _options: any, callback: any) {
  const loadLocale = localeLoaders[`./locals/${url}.js`];
  if (!loadLocale) {
    callback(null, { status: "404" });
    return;
  }

  loadLocale()
    .then((local) => {
      callback(local.default, { status: "200" });
    })
    .catch(() => {
      callback(null, { status: "404" });
    });
}

export const i18n = I18next.use(XHR)
  .use(Cache)
  .use(LngDetector)
  .init({
    backend: {
      ajax: loadLocales,
      loadPath: "{{lng}}",
      parse: (data: any) => data,
    },
    cache: {
      enabled: process.env.NODE_ENV === "production",
    },
    debug: process.env.NODE_ENV === "development",
    defaultNS: "default",
    fallbackLng: "en",
    keySeparator: false,
    lowerCaseLng: true,
    ns: "default",
    nsSeparator: false,
    whitelist: languages,
  });
