import * as React from "react";
import { useTranslation } from "react-i18next";
import { NameInputList } from "../../../name-input-list";
import {
  nameInputListSourceSelector,
  PlayerName,
} from "../selectors/name-input-list-source";
import { setNamesFromArrayAction } from "../actions/set-names";
import { settingsValidator } from "../settings-validator";
import { IPlayerMap, IRootState } from "../../../types";
import { useAppDispatch, useAppSelector } from "../../../hooks";

/**
 * Get player name from PlayerName type.
 * Used as getter of name-input-list component.
 */
const getter = ([, name]: PlayerName) => name;

/**
 * Set player name for PlayerName type.
 * Used as setter of name-input-list component.
 */
const setter = (newVal: string, [ID]: PlayerName): PlayerName => [ID, newVal];

/**
 * Error getter for name-input-list component
 */
const errorGetter = (error: IPlayerMap<string>, [ID]: PlayerName) => error[ID];

export function SettingsPlayerList() {
  const { t } = useTranslation();
  const names = useAppSelector(nameInputListSourceSelector);
  const errors = useAppSelector(
    (state: IRootState) => settingsValidator(state, t).names,
  );
  const dispatch = useAppDispatch();
  const changeNames = (names: PlayerName[]) =>
    dispatch(setNamesFromArrayAction(names));

  return (
    <NameInputList
      values={names}
      error={errors}
      getter={getter}
      setter={setter}
      errorGetter={errorGetter}
      onChange={changeNames}
    />
  );
}
