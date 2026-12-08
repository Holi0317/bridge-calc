import * as React from "react";
import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { GameStage } from "./game-stage";
import { stageSelector } from "./selectors/stage";
import { showToastAction } from "../toast-singleton/actions/show-toast";
import { useAppSelector, useAppDispatch } from "../hooks";

interface IProtectedViewProps {
  comp: React.ComponentType<any>;
}

export function ProtectedView({ comp: Comp }: IProtectedViewProps) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const ended = useAppSelector(
    (state) => stageSelector(state) === GameStage.ended,
  );

  useEffect(() => {
    if (ended) {
      dispatch(showToastAction(t("Game has ended")));
    }
  }, [ended, dispatch, t]);

  return (
    <>{ended ? <Navigate to="/score-input/scoreboard" replace /> : <Comp />}</>
  );
}
