import * as React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";
import { entryOptionsValidator, isEntryOptionsValid } from "./entry-validator";
import { startAction } from "../score-input/actions/start";
import { useAppDispatch, useAppSelector } from "../hooks";
import classes from "./entry.module.css";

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
    <div className={classes.startBtnContainer}>
      <Button
        variant="contained"
        color="primary"
        disabled={!valid}
        onClick={startGame}
      >
        {t("Start")}
      </Button>
      <span className={classes.errorMessage}>{miscError}</span>
    </div>
  );
}
