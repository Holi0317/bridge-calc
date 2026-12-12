import * as React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useMediaQuery, useTheme } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import AppBar from "@mui/material/AppBar";
import IconButton from "@mui/material/IconButton";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import { useAppDispatch, useAppSelector } from "../hooks";
import { ScoreboardTable } from "../score-input/scoreboard/scoreboard-table";
import { EntryDetail } from "./entry-detail";
import { modalEntrySelector } from "./selectors/modal-entry";
import { deleteGameAction } from "./actions/delete-game";
import { closeGameModalAction } from "./actions/game-modal";
import { replaceCurrentGameAction } from "../score-input/actions/replace-current-game";
import { PrevGameEntry } from "./types";
import { styled } from "@mui/material/styles";

const FlexTypography = styled(Typography)({
  flex: 1,
});

function GameModalView() {
  const { t } = useTranslation();
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const entry = useAppSelector(modalEntrySelector);
  const index = useAppSelector((state) => state.prevGames.modalEntry);
  const dispatch = useAppDispatch();
  const close = () => dispatch(closeGameModalAction());
  const del = (index: number) => dispatch(deleteGameAction(index));
  const load = (entry: PrevGameEntry) =>
    dispatch(replaceCurrentGameAction(entry));
  const navigate = useNavigate();

  const delEntry = () => {
    if (index != null) {
      close();
      del(index);
    }
  };

  const loadEntry = () => {
    if (entry != null) {
      load(entry);
      navigate("/score-input");
    }
  };

  return (
    <Dialog
      fullScreen={fullScreen}
      open={entry != null}
      maxWidth="md"
      onClose={close}
      aria-labelledby="game-modal-title"
    >
      {fullScreen ? (
        <AppBar>
          <Toolbar>
            <IconButton color="inherit" onClick={close} aria-label="Close">
              <CloseIcon />
            </IconButton>
            <FlexTypography variant="h6" color="inherit">
              {t("Previous game details")}
            </FlexTypography>
            <Button color="inherit" onClick={delEntry}>
              <Typography variant="subtitle1" color="inherit">
                {t("Load")}
              </Typography>
            </Button>
          </Toolbar>
        </AppBar>
      ) : (
        <DialogTitle id="game-modal-title">
          {t("Previous game details")}
        </DialogTitle>
      )}

      {entry != null && (
        <DialogContent>
          <EntryDetail entry={entry} />
          <ScoreboardTable entry={entry} mini={false} />
        </DialogContent>
      )}

      {!fullScreen && (
        <DialogActions>
          <Button onClick={delEntry} color="primary">
            {t("Delete")}
          </Button>
          <Button onClick={loadEntry} color="primary" autoFocus>
            {t("Load")}
          </Button>
        </DialogActions>
      )}
    </Dialog>
  );
}

/**
 * MUI v1's `withMobileDialog` was removed; replicate its default behavior
 * (fullscreen below the `sm` breakpoint) with `useMediaQuery`.
 */
export const GameModal = GameModalView;
