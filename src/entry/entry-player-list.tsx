import * as React from "react";
import { useTranslation } from "react-i18next";
import { NameInputList } from "../name-input-list";
import { entryOptionsValidator } from "./entry-validator";
import { setPlayerNamesAction } from "./actions/set-entry-props";
import { useAppDispatch, useAppSelector } from "../hooks";

// Getters and setters for name input list element
export const getter = (val: string) => val;

export const setter = (newVal: string) => newVal;

export const errorGetter = (error: string[], _: string, index: number) =>
  error[index];

export function EntryPlayerList() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const playerNames = useAppSelector((state) => state.entry.playerNames);
  const playerNamesError = useAppSelector(
    (state) => entryOptionsValidator(state, t).playerNames,
  );
  const setPlayerNames = (newNames: string[]) =>
    dispatch(setPlayerNamesAction(newNames));

  return (
    <NameInputList
      values={playerNames}
      error={playerNamesError || []}
      onChange={setPlayerNames}
      getter={getter}
      setter={setter}
      errorGetter={errorGetter}
    />
  );
}
