import * as React from "react";
import { useAppSelector } from "../../hooks";
import { Container } from "../../material/container";
import { ScoreboardTable } from "./scoreboard-table";
import classes from "./scoreboard.module.css";

export function Scoreboard() {
  const entry = useAppSelector((state) => state.currentGame);

  return (
    <Container>
      {entry && (
        <div className={classes.scoreboardContainer}>
          <ScoreboardTable entry={entry} mini={false} />
        </div>
      )}
    </Container>
  );
}
