import * as React from "react";
import { useAppSelector } from "../../hooks";
import { Container } from "../../material/container";
import { ScoreboardTable } from "./scoreboard-table";
import { styled } from "@mui/material/styles";

const ScoreboardContainer = styled("div")({
  marginTop: "1em",
});

export function Scoreboard() {
  const entry = useAppSelector((state) => state.currentGame);

  return (
    <Container>
      {entry && (
        <ScoreboardContainer>
          <ScoreboardTable entry={entry} mini={false} />
        </ScoreboardContainer>
      )}
    </Container>
  );
}
