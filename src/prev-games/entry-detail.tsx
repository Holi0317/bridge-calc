import * as React from "react";
import { translate } from "react-i18next";
import { TranslationFunction } from "i18next";
import { format, formatDistance } from "date-fns";
import Table from "@material-ui/core/Table";
import TableBody from "@material-ui/core/TableBody";
import TableRow from "@material-ui/core/TableRow";
import TableCell from "@material-ui/core/TableCell";
import { GameStage } from "../score-input/game-stage";
import { PrevGameEntry } from "./types";
import { ITranslateMixin } from "../types";
import { getDateLocale } from "../app/date-locale";

function gameStage(stage: GameStage, t: TranslationFunction): string {
  switch (stage) {
    case GameStage.waitingBid:
      return t("Waiting for Bid stack");
    case GameStage.waitingWin:
      return t("Waiting for win stack");
    case GameStage.ended:
      return t("Ended");
  }
}

interface IEntryDetailProps extends ITranslateMixin {
  entry: PrevGameEntry;
}

export class EntryDetailImpl extends React.Component<IEntryDetailProps> {
  public render() {
    const { entry, t } = this.props;

    return (
      <Table>
        <TableBody>
          <TableRow>
            <TableCell>{t("Starting time")}</TableCell>
            <TableCell>
              {format(entry.startTime, "dd MMM yyyy HH:mm:ss", {
                locale: getDateLocale(),
              })}
            </TableCell>
          </TableRow>

          <TableRow>
            <TableCell>{t("ID")}</TableCell>
            <TableCell>{entry.id}</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>{t("Current Stage")}</TableCell>
            <TableCell>{gameStage(entry.stage, t)}</TableCell>
          </TableRow>

          <TableRow>
            <TableCell>{t("Total rounds")}</TableCell>
            <TableCell>{entry.rounds}</TableCell>
          </TableRow>

          {entry.stage === GameStage.ended ? (
            <TableRow>
              <TableCell>{t("Ending time")}</TableCell>
              <TableCell>
                {format(entry.endTime, "dd MMM yyyy HH:mm:ss", {
                  locale: getDateLocale(),
                })}
              </TableCell>
            </TableRow>
          ) : (
            <TableRow>
              <TableCell>{t("Current round")}</TableCell>
              <TableCell>{entry.currentRound}</TableCell>
            </TableRow>
          )}

          {entry.stage === GameStage.ended && (
            <TableRow>
              <TableCell>{t("Time used")}</TableCell>
              <TableCell>
                {formatDistance(entry.startTime, entry.endTime, {
                  locale: getDateLocale(),
                })}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    );
  }
}

export const EntryDetail = translate()(EntryDetailImpl);
