import * as React from "react";
import { lazy } from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "../hooks";

const Content = lazy(() =>
  import("../score-input/layout").then((mod) => ({ default: mod.Layout })),
);

export function ScoreInputView() {
  const gameRedirect = useAppSelector((state) => state.currentGame == null);

  return gameRedirect ? <Navigate to="/entry" replace /> : <Content />;
}
