import * as React from "react";
import { flowRight } from "../../utils";
import { bindActionCreators } from "redux";
import { connect } from "react-redux";
import { withTranslation, WithTranslation } from "react-i18next";
import Typography, { TypographyProps } from "@material-ui/core/Typography";
import { Dropdown } from "../../material/dropdown";
import { GameStage } from "../game-stage";
import { stageSelector } from "../selectors/stage";
import { namesSelector } from "../selectors/names";
import { bidSelector } from "../selectors/bid";
import { winSelector } from "../selectors/win";
import { playerOrderSelector } from "../selectors/player-order";
import { stackInputValidatorWithProps } from "./stack-input-validator";
import { bidStackInputSourceSelector } from "../selectors/bid-stack-input-source";
import { winStackInputSourceSelector } from "../selectors/win-stack-input-source";
import { setBidAction } from "../actions/set-bid";
import { setWinAction } from "../actions/set-win";
import { IRootState, Dispatch } from "../../types";
import classes from "./stack-input.module.css";

// MUI v1's TypographyProps.component rejects "th"/"td" under modern
// @types/react: TypographyProps['align'] includes "inherit", which is not
// assignable to ThHTMLAttributes, so TypographyProps fails the structural
// check ElementType applies. Cast until MUI v1 is upgraded or replaced.
const asTypographyTag = (tag: "th" | "td") =>
  tag as unknown as NonNullable<TypographyProps["component"]>;

const mapStateToProps = (state: IRootState, { t }: WithTranslation) => ({
  bidDisabled: stageSelector(state) !== GameStage.waitingBid,
  winDisabled: stageSelector(state) !== GameStage.waitingWin,
  playerOrder: playerOrderSelector(state),
  bid: bidSelector(state),
  win: winSelector(state),
  names: namesSelector(state),
  error: stackInputValidatorWithProps(state, t),
  bidStackInput: bidStackInputSourceSelector(state),
  winStackInput: winStackInputSourceSelector(state),
});

const mapDispatchToProps = (dispatch: Dispatch) =>
  bindActionCreators({ setBid: setBidAction, setWin: setWinAction }, dispatch);

type stateType = ReturnType<typeof mapStateToProps>;
type dispatchType = ReturnType<typeof mapDispatchToProps>;

type StackInputProps = stateType & dispatchType & WithTranslation;

export class StackInputImpl extends React.Component<StackInputProps> {
  public render() {
    const {
      t,
      bidDisabled,
      winDisabled,
      playerOrder,
      names,
      bid,
      win,
      error,
      bidStackInput,
      winStackInput,
    } = this.props;

    return (
      <div className={classes.tableContainer}>
        <table className={classes.table}>
          <thead className={classes.head}>
            <tr>
              <th />
              {playerOrder.map((playerID) => (
                <Typography component={asTypographyTag("th")} key={playerID}>
                  {names[playerID]}
                </Typography>
              ))}
            </tr>
          </thead>
          <tbody className={classes.body}>
            <tr>
              <Typography component={asTypographyTag("td")}>
                {t("Bid")}
              </Typography>
              {playerOrder.map((playerID) => (
                <td key={playerID}>
                  <Dropdown
                    value={bid[playerID]}
                    source={bidStackInput[playerID]}
                    label={t("Bid for {{name}}", { name: names[playerID] })}
                    disabled={bidDisabled}
                    error={error.bid[playerID]}
                    onChange={this.setBid(playerID)}
                  />
                </td>
              ))}
            </tr>

            <tr>
              <Typography component={asTypographyTag("td")}>
                {t("Win")}
              </Typography>
              {playerOrder.map((playerID) => (
                <td key={playerID}>
                  <Dropdown
                    value={win[playerID] == null ? "" : win[playerID]}
                    source={winStackInput[playerID]}
                    label={t("Win for {{name}}", { name: names[playerID] })}
                    disabled={winDisabled}
                    error={error.win[playerID]}
                    onChange={this.setWin(playerID)}
                  />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  private setBid = (playerID: string) => {
    return (value: number) => {
      const { bid, setBid } = this.props;
      setBid({
        ...bid,
        [playerID]: value,
      });
    };
  };

  private setWin = (playerID: string) => {
    return (value: number) => {
      const { win, setWin } = this.props;
      setWin({
        ...win,
        [playerID]: value,
      });
    };
  };
}

export const StackInput = flowRight(
  withTranslation(),
  connect(mapStateToProps, mapDispatchToProps)
)(StackInputImpl);
