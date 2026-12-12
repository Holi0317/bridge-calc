import * as React from "react";
import { useTranslation } from "react-i18next";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";
import { styled } from "@mui/material/styles";
import { computeData } from "./compute-data";
import type { GameState } from "../reducer";

const TableContainer = styled(Paper)({
  overflowX: "auto",
});

const ScoreboardTableElement = styled(Table)({
  whiteSpace: "nowrap",
});

const ScoreTableCell = styled(TableCell, {
  shouldForwardProp: (prop) => prop !== "$negative",
})<{ $negative?: boolean }>(({ $negative }) => ({
  color: $negative ? "var(--error-text-color) !important" : undefined,
}));

const TotalScoreRow = styled(TableRow)({
  "& td": {
    fontWeight: "bold",
  },
});

interface IScoreboardTableProps {
  entry: NonNullable<GameState>;
  mini: boolean;
}

export function ScoreboardTable({ entry, mini }: IScoreboardTableProps) {
  const { t } = useTranslation();
  const { names, scores, prevScores, totalScores, ranks, endedRounds } =
    computeData(entry);

  return (
    <TableContainer>
      <ScoreboardTableElement>
        <TableHead>
          {/* Player names */}
          <TableRow>
            <TableCell>{t("Name")}</TableCell>
            {Object.entries(names).map(([playerID, name]) => (
              <TableCell key={playerID}>{name}</TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {mini ? (
            <TableRow>
              <TableCell>{t("Previous round score")}</TableCell>
              {Object.entries(prevScores).map(([playerID, score]) => (
                <ScoreTableCell
                  align="right"
                  key={playerID}
                  $negative={score < 0}
                >
                  {score}
                </ScoreTableCell>
              ))}
            </TableRow>
          ) : (
            endedRounds.map((i) => (
              <TableRow key={i}>
                <TableCell>{t("Round {{n}}", { n: i })}</TableCell>
                {Object.entries(scores).map(([playerID, score]) => (
                  <ScoreTableCell
                    align="right"
                    key={playerID}
                    $negative={score[i - 1] < 0}
                  >
                    {score[i - 1]}
                  </ScoreTableCell>
                ))}
              </TableRow>
            ))
          )}

          {/* Total scores */}
          <TotalScoreRow>
            <TableCell>{t("Total score")}</TableCell>
            {Object.entries(totalScores).map(([playerID, total]) => (
              <ScoreTableCell
                align="right"
                key={playerID}
                $negative={total < 0}
              >
                {total}
              </ScoreTableCell>
            ))}
          </TotalScoreRow>

          {/* Rank */}
          <TableRow>
            <TableCell>{t("Rank")}</TableCell>
            {Object.entries(ranks).map(([playerID, rank]) => (
              <TableCell align="right" key={playerID}>
                {rank}
              </TableCell>
            ))}
          </TableRow>
        </TableBody>
      </ScoreboardTableElement>
    </TableContainer>
  );
}
