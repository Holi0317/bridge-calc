import * as React from "react";
import { useTranslation } from "react-i18next";
import { useAppSelector } from "../hooks";
import { gameTitleSelector } from "./selectors/game-title";

export function CurrentGameTitle() {
  const { t } = useTranslation();
  const title = useAppSelector((state) => gameTitleSelector(state, t));

  return <span>{title}</span>;
}
