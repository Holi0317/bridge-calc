import * as React from "react";
import { flowRight } from "../utils";
import { RouteComponentProps, withRouter } from "react-router";
import { bindActionCreators } from "redux";
import { connect } from "react-redux";
import { withTranslation, WithTranslation } from "react-i18next";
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
import { ScoreboardTable } from "../score-input/scoreboard/scoreboard-table";
import { EntryDetail } from "./entry-detail";
import { modalEntrySelector } from "./selectors/modal-entry";
import { deleteGameAction } from "./actions/delete-game";
import { closeGameModalAction } from "./actions/game-modal";
import { replaceCurrentGameAction } from "../score-input/actions/replace-current-game";
import { Dispatch, IRootState } from "../types";
import classes from "./prev-games.module.css";

const mapStateToProps = (state: IRootState) => ({
  entry: modalEntrySelector(state),
  index: state.prevGames.modalEntry,
});

const mapDispatchToProps = (dispatch: Dispatch) =>
  bindActionCreators(
    {
      close: closeGameModalAction,
      load: replaceCurrentGameAction,
      del: deleteGameAction,
    },
    dispatch
  );

type stateType = ReturnType<typeof mapStateToProps>;
type dispatchType = ReturnType<typeof mapDispatchToProps>;

type GameModalProps = stateType &
  dispatchType &
  WithTranslation &
  RouteComponentProps<any>;

export class GameModalImpl extends React.Component<
  GameModalProps & { fullScreen: boolean }
> {
  public render() {
    const { entry, fullScreen, close, t } = this.props;

    return (
      <Dialog
        fullScreen={fullScreen}
        open={entry != null}
        maxWidth="md"
        onClose={close}
        aria-labelledby="game-modal-title"
      >
        {fullScreen ? (
          <AppBar className={classes.appBar}>
            <Toolbar>
              <IconButton color="inherit" onClick={close} aria-label="Close">
                <CloseIcon />
              </IconButton>
              <Typography variant="h6" color="inherit" className={classes.flex}>
                {t("Previous game details")}
              </Typography>
              <Button color="inherit" onClick={this.del}>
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
            <Button onClick={this.del} color="primary">
              {t("Delete")}
            </Button>
            <Button onClick={this.load} color="primary" autoFocus>
              {t("Load")}
            </Button>
          </DialogActions>
        )}
      </Dialog>
    );
  }

  private del = () => {
    const { index, del, close } = this.props;
    if (index != null) {
      close();
      del(index);
    }
  };

  private load = () => {
    const { entry, load, history } = this.props;
    if (entry != null) {
      load(entry);
      history.push("/score-input");
    }
  };
}

/**
 * MUI v1's `withMobileDialog` was removed; replicate its default behavior
 * (fullscreen below the `sm` breakpoint) with `useMediaQuery`.
 */
function WithFullScreen(props: GameModalProps) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));
  return <GameModalImpl {...props} fullScreen={fullScreen} />;
}

export const GameModal = flowRight(
  withTranslation(),
  withRouter,
  connect(mapStateToProps, mapDispatchToProps)
)(WithFullScreen);
