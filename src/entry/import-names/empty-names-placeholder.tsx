import * as React from "react";
import { withTranslation, WithTranslation } from "react-i18next";

export function EmptyNamesPlaceholderImpl({ t }: WithTranslation) {
  return <div>{t("You have not played any game yet")}</div>;
}

export const EmptyNamesPlaceholder = withTranslation()(
  EmptyNamesPlaceholderImpl
);
