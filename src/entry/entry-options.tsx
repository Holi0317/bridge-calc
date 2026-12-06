import * as React from "react";
import { flowRight } from "../utils";
import { bindActionCreators } from "redux";
import { withTranslation, WithTranslation } from "react-i18next";
import { connect } from "react-redux";
import { Dropdown } from "../material/dropdown";
import {
  setRoundsAction,
  setStartingRoundAction,
} from "./actions/set-entry-props";
import { optionsSourcesSelector } from "./selectors/options-sources";
import { Dispatch, IRootState } from "../types";
import classes from "./entry.module.css";

const mapStateToProps = (state: IRootState) => {
  const { entry } = state;
  return {
    sources: optionsSourcesSelector(state),
    rounds: entry.rounds,
    startingRound: entry.startingRound,
  };
};

const mapDispatchToProps = (dispatch: Dispatch) =>
  bindActionCreators(
    {
      setRounds: setRoundsAction,
      setStartingRound: setStartingRoundAction,
    },
    dispatch
  );

type stateType = ReturnType<typeof mapStateToProps>;
type dispatchType = ReturnType<typeof mapDispatchToProps>;

type EntryOptionsProps = stateType & dispatchType & WithTranslation;

export function EntryOptionsImpl({
  t,
  sources,
  rounds,
  startingRound,
  setRounds,
  setStartingRound,
}: EntryOptionsProps) {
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

export const EntryOptions = flowRight(
  withTranslation(),
  connect(mapStateToProps, mapDispatchToProps)
)(EntryOptionsImpl);
