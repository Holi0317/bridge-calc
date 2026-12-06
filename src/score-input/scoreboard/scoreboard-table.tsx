import * as React from "react";
import { withTranslation, WithTranslation } from "react-i18next";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";
import { GameState } from "../reducer";
import { computeData } from "./compute-data";
import classes from "./scoreboard.module.css";

interface IScoreboardTableProps extends WithTranslation {
  entry: NonNullable<GameState>;
  mini: boolean;
}

export function ScoreboardTableImpl({ entry, mini, t }: IScoreboardTableProps) {
  const { names, scores, prevScores, totalScores, ranks, endedRounds } =
    computeData(entry);

  return (
    <Paper className={classes.tableContainer}>
      <Table className={classes.table}>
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
                <TableCell
                  align="right"
                  key={playerID}
                  className={score < 0 ? classes.errorText : ""}
                >
                  {score}
                </TableCell>
              ))}
            </TableRow>
          ) : (
            endedRounds.map((i) => (
              <TableRow key={i}>
                <TableCell>{t("Round {{n}}", { n: i })}</TableCell>
                {Object.entries(scores).map(([playerID, score]) => (
                  <TableCell
                    align="right"
                    key={playerID}
                    className={score[i - 1] < 0 ? classes.errorText : ""}
                  >
                    {score[i - 1]}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}

          {/* Total scores */}
          <TableRow className={classes.totalScore}>
            <TableCell>{t("Total score")}</TableCell>
            {Object.entries(totalScores).map(([playerID, total]) => (
              <TableCell
                align="right"
                key={playerID}
                className={total < 0 ? classes.errorText : ""}
              >
                {total}
              </TableCell>
            ))}
          </TableRow>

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
      </Table>
    </Paper>
  );
}

export const ScoreboardTable = withTranslation()(ScoreboardTableImpl);
