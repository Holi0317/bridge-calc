import * as React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";
import { entryOptionsValidator, isEntryOptionsValid } from "./entry-validator";
import { startAction } from "../score-input/actions/start";
import { useAppDispatch, useAppSelector } from "../hooks";
import { styled } from "@mui/material/styles";

const StartButtonContainer = styled("div")({
  marginTop: "1em",
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
});

const ErrorMessage = styled("span")({
  color: "var(--error-text-color)",
  paddingLeft: "1em",
});

export function EntryStartButton() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const rounds = useAppSelector((state) => state.entry.rounds);
  const playerNames = useAppSelector((state) => state.entry.playerNames);
  const startingRound = useAppSelector((state) => state.entry.startingRound);
  const valid = useAppSelector((state) => isEntryOptionsValid(state, t));
  const miscError = useAppSelector(
    (state) => entryOptionsValidator(state, t).misc,
  );

  const startGame = () => {
    dispatch(startAction(rounds, playerNames, startingRound));
    navigate("/score-input");
  };

  return (
    <StartButtonContainer>
      <Button
        variant="contained"
        color="primary"
        disabled={!valid}
        onClick={startGame}
      >
        {t("Start")}
      </Button>
      <ErrorMessage>{miscError}</ErrorMessage>
    </StartButtonContainer>
  );
}
