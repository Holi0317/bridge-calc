import * as React from "react";
import { bindActionCreators } from "redux";
import { flowRight } from "../utils";
import { connect } from "react-redux";
import { withTranslation, WithTranslation } from "react-i18next";
import Tooltip from "@material-ui/core/Tooltip";
import IconButton from "@material-ui/core/IconButton";
import ContentAdd from "@material-ui/icons/Add";
import GetApp from "@material-ui/icons/GetApp";
import { addRandomPlayerAction } from "./actions/add-player";
import { setImportOpenAction } from "./actions/set-entry-props";
import { Dispatch } from "../types";
import classes from "./entry.module.css";

const mapDispatchToProps = (dispatch: Dispatch) =>
  bindActionCreators(
    {
      addRandomPlayer: addRandomPlayerAction,
      setImportOpen: setImportOpenAction,
    },
    dispatch
  );

type dispatchType = ReturnType<typeof mapDispatchToProps>;

type EntryActionButtonsProps = dispatchType & WithTranslation;

export function EntryActionButtonsImpl({
  addRandomPlayer,
  setImportOpen,
  t,
}: EntryActionButtonsProps) {
  return (
    <div className={classes.actionButtonContainer}>
      <Tooltip title={t("Add player")}>
        <IconButton onClick={addRandomPlayer}>
          <ContentAdd width="28px" height="28px" />
        </IconButton>
      </Tooltip>

      <Tooltip title={t("Import names")}>
        <IconButton onClick={() => setImportOpen(true)}>
          <GetApp width="28px" height="28px" />
        </IconButton>
      </Tooltip>
    </div>
  );
}

export const EntryActionButtons = flowRight(
  withTranslation(),
  connect(null, mapDispatchToProps)
)(EntryActionButtonsImpl);
