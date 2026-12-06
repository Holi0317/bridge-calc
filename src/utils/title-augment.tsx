import * as React from "react";
import { withTranslation, WithTranslation } from "react-i18next";

export function titleAugment(title: string) {
  const comp = ({ t }: WithTranslation) => <span>{t(title)}</span>;
  return withTranslation()(comp);
}
