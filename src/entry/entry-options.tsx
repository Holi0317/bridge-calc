import * as React from "react";
import { useTranslation } from "react-i18next";
import { Dropdown } from "../material/dropdown";
import {
  setRoundsAction,
  setStartingRoundAction,
} from "./actions/set-entry-props";
import { optionsSourcesSelector } from "./selectors/options-sources";
import { useAppDispatch, useAppSelector } from "../hooks";
import classes from "./entry.module.css";

export function EntryOptions() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const sources = useAppSelector(optionsSourcesSelector);
  const rounds = useAppSelector((state) => state.entry.rounds);
  const startingRound = useAppSelector((state) => state.entry.startingRound);

  const setRounds = (value: number) => dispatch(setRoundsAction(value));
  const setStartingRound = (value: number) =>
    dispatch(setStartingRoundAction(value));

  return (
    <div className={classes.optionsRootContainer}>
      <Dropdown
        label={t("Number of rounds")}
        className={classes.optionsDropdown}
        value={rounds}
        source={sources.rounds}
        onChange={setRounds}
      />

      <Dropdown
        label={t("Starting round")}
        className={classes.optionsDropdown}
        value={startingRound}
        source={sources.startingRound}
        onChange={setStartingRound}
      />
    </div>
  );
}
