import * as React from "react";
import { flowRight } from "../utils";
import { connect } from "react-redux";
import { withTranslation, WithTranslation } from "react-i18next";
import { gameTitleSelector } from "./selectors/game-title";
import { IRootState } from "../types";

const mapStateToProps = (state: IRootState, { t }: WithTranslation) => ({
  title: gameTitleSelector(state, t),
});

export class CurrentGameTitleImpl extends React.Component<
  ReturnType<typeof mapStateToProps>
> {
  public render() {
    const { title } = this.props;
    return <span>{title}</span>;
  }
}

export const CurrentGameTitle = flowRight(
  withTranslation(),
  connect(mapStateToProps)
)(CurrentGameTitleImpl);
