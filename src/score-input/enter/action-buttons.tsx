import * as React from "react";
import { useTranslation } from "react-i18next";
import Button from "@mui/material/Button";
import { GameStage } from "../game-stage";
import { stageSelector } from "../selectors/stage";
import { isStackInputValid } from "./stack-input-validator";
import { bidAction } from "../actions/bid";
import { winAction } from "../actions/win";
import { undoAction } from "../actions/undo";
import { useAppSelector, useAppDispatch } from "../../hooks";
import classes from "./action-buttons.module.css";

export function ActionButtons() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const undoDisabled = useAppSelector(
    (state) => stageSelector(state) !== GameStage.waitingWin,
  );
  const nextDisabled = useAppSelector((state) => !isStackInputValid(state, t));
  const currentGame = useAppSelector((state) => state.currentGame);

  const undo =
    currentGame == null
      ? undefined // Material-ui needs this to be undefined instead of null
      : () => dispatch(undoAction());

  const next = () => {
    if (!currentGame) {
      // Just to eliminate state is null case
    } else if (currentGame.stage === GameStage.waitingBid) {
      dispatch(bidAction(currentGame.bid));
    } else if (currentGame.stage === GameStage.waitingWin) {
      dispatch(winAction(currentGame.win));
    }
  };

  return (
    <div className={classes.btnContainer}>
      <Button
        variant="contained"
        color="primary"
        disabled={nextDisabled}
        onClick={next}
      >
        {t("Next")}
      </Button>
      <div className={classes.stretch} />
      <Button variant="contained" disabled={undoDisabled} onClick={undo}>
        {t("Undo")}
      </Button>
    </div>
  );
}
