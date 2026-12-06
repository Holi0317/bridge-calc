import * as React from "react";
import { bindActionCreators } from "redux";
import { withTranslation, WithTranslation } from "react-i18next";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";
import { flowRight } from "../utils";
import { entryOptionsValidator, isEntryOptionsValid } from "./entry-validator";
import { startAction } from "../score-input/actions/start";
import { IRootState, Dispatch } from "../types";
import classes from "./entry.module.css";

const mapStateToProps = (state: IRootState, { t }: WithTranslation) => ({
  rounds: state.entry.rounds,
  playerNames: state.entry.playerNames,
  startingRound: state.entry.startingRound,
  valid: isEntryOptionsValid(state, t),
  miscError: entryOptionsValidator(state, t).misc,
});

const mapDispatchToProps = (dispatch: Dispatch) =>
  bindActionCreators({ start: startAction }, dispatch);

type stateType = ReturnType<typeof mapStateToProps>;
type dispatchType = ReturnType<typeof mapDispatchToProps>;

type EntryStartButtonProps = stateType & dispatchType & WithTranslation;

export function EntryStartButtonImpl(props: EntryStartButtonProps) {
  const { rounds, playerNames, startingRound, valid, miscError, start, t } =
    props;
  const navigate = useNavigate();

  const startGame = () => {
    start(rounds, playerNames, startingRound);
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

export const EntryStartButton = flowRight(
  withTranslation(),
  connect(mapStateToProps, mapDispatchToProps)
)(EntryStartButtonImpl);
