import * as React from "react";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import { Dropdown, IDropdownSource } from "../material/dropdown";
import { showToastAction } from "../toast-singleton/actions/show-toast";
import { languages } from "../app/languages";
import { useAppDispatch } from "../hooks";

function transformLanguageArray(t: TFunction): IDropdownSource<string>[] {
  return languages
    .filter((lang) => lang !== "cimode") // Filter away 'cimode' pseudo language created by i18next
    .map((lang) => ({
      value: lang,
      label: t(lang),
    }));
}

export function LanguageSelector() {
  const dispatch = useAppDispatch();
  const { i18n, t } = useTranslation();

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang, (err) => {
      const message = err
        ? t("Error when changing language. Error: {{err}}", {
            err: err.message,
          })
        : t("Changed language successfully");
      dispatch(showToastAction(message));
    });
  };

  return (
    <div>
      <Dropdown
        label={t("Change language")}
        value={i18n.language}
        source={transformLanguageArray(t)}
        onChange={changeLanguage}
      />
    </div>
  );
}
