import * as React from "react";
import { useTranslation } from "react-i18next";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import { GameStage } from "../game-stage";
import { stageSelector } from "../selectors/stage";
import { isStackInputValid } from "./stack-input-validator";
import { bidAction } from "../actions/bid";
import { winAction } from "../actions/win";
import { undoAction } from "../actions/undo";
import { useAppSelector, useAppDispatch } from "../../hooks";

const ButtonContainer = styled("div")({
  marginTop: "0.5em",
  paddingTop: "0.5em",
  display: "flex",
});

const Stretch = styled("div")({
  flexGrow: 1,
});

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
    <ButtonContainer>
      <Button
        variant="contained"
        color="primary"
        disabled={nextDisabled}
        onClick={next}
      >
        {t("Next")}
      </Button>
      <Stretch />
      <Button variant="contained" disabled={undoDisabled} onClick={undo}>
        {t("Undo")}
      </Button>
    </ButtonContainer>
  );
}
