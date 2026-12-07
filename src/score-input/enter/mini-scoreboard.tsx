import * as React from "react";
import { useAppSelector } from "../../hooks";
import { ScoreboardTable } from "../scoreboard/scoreboard-table";

export function MiniScoreboard() {
  const entry = useAppSelector((state) => state.currentGame);

  if (entry == null) {
    return null;
  }
  return <ScoreboardTable entry={entry} mini />;
}
