import * as React from "react";
import { useTranslation } from "react-i18next";
import { format } from "date-fns";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import DeleteIcon from "@mui/icons-material/Delete";
import { PrevGameEntry } from "./types";
import { getDateLocale } from "../app/date-locale";

export interface IPrevGameProps {
  game: PrevGameEntry;
  requestDelete(): void;
  requestDetail(): void;
}

export function PrevGame({
  game,
  requestDelete,
  requestDetail,
}: IPrevGameProps) {
  const { t } = useTranslation();

  return (
    <ListItem
      secondaryAction={
        <Tooltip title={t("Delete")}>
          <IconButton aria-label="Delete" onClick={requestDelete}>
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      }
    >
      <ListItemButton onClick={requestDetail}>
        <ListItemText
          primary={t("Game on {{date}}", {
            date: format(game.startTime, "dd MMM yyyy", {
              locale: getDateLocale(),
            }),
          })}
          secondary={t("With {{players}}", {
            players: Object.values(game.names).join(", "),
          })}
        />
      </ListItemButton>
    </ListItem>
  );
}
