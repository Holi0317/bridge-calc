import * as React from "react";
import { useTranslation } from "react-i18next";
import { Dropdown } from "../material/dropdown";
import {
  setRoundsAction,
  setStartingRoundAction,
} from "./actions/set-entry-props";
import { optionsSourcesSelector } from "./selectors/options-sources";
import { useAppDispatch, useAppSelector } from "../hooks";
import { styled } from "@mui/material/styles";

const OptionsRootContainer = styled("div")({
  display: "flex",
  flexDirection: "column",
});

const OptionsDropdown = styled(Dropdown)({
  width: "100% !important",
});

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
    <OptionsRootContainer>
      <OptionsDropdown
        label={t("Number of rounds")}
        value={rounds}
        source={sources.rounds}
        onChange={setRounds}
      />

      <OptionsDropdown
        label={t("Starting round")}
        value={startingRound}
        source={sources.startingRound}
        onChange={setStartingRound}
      />
    </OptionsRootContainer>
  );
}
