import * as React from "react";
import { lazy } from "react";
import { connect } from "react-redux";
import { Navigate } from "react-router-dom";
import { IRootState } from "../types";

const Content = lazy(() =>
  import("../score-input/layout").then((mod) => ({ default: mod.Layout }))
);

const mapStateToProps = (state: IRootState) => ({
  gameRedirect: state.currentGame == null,
});

interface ScoreInputViewProps {
  gameRedirect: boolean;
}

export function ScoreInputViewImpl({ gameRedirect }: ScoreInputViewProps) {
  return gameRedirect ? <Navigate to="/entry" replace /> : <Content />;
}

export const ScoreInputView = connect(mapStateToProps)(ScoreInputViewImpl);
