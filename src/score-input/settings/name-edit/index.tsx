import * as React from "react";
import { bindActionCreators } from "redux";
import { flowRight } from "../../../utils";
import { withTranslation, WithTranslation } from "react-i18next";
import { connect } from "react-redux";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { toggleExpandAction } from "../actions/toggle-expand";
import { nameEditDisabledSelector } from "../selectors/name-edit-disabled";
import { expandedPanelSelector } from "../selectors/expanded-panel";
import { PANEL } from "../panel";
import { NameEditor } from "./name-editor";
import { Dispatch, IRootState } from "../../../types";
import classes from "../settings.module.css";

const mapStateToProps = (state: IRootState) => ({
  disabled: nameEditDisabledSelector(state),
  expanded: expandedPanelSelector(state) === PANEL.NAME_EDIT,
});

const mapDispatchToProps = (dispatch: Dispatch) =>
  bindActionCreators(
    {
      toggleExpand: toggleExpandAction,
    },
    dispatch
  );

type stateType = ReturnType<typeof mapStateToProps>;
type dispatchType = ReturnType<typeof mapDispatchToProps>;

export class NameEditImpl extends React.Component<
  stateType & dispatchType & WithTranslation
> {
  public render() {
    const { expanded, disabled, toggleExpand, t } = this.props;
    const subHeading = disabled
      ? t("Player name edit is disabled when editing maker")
      : t("Add, remove or change names of players");

    return (
      <Accordion
        expanded={expanded && !disabled}
        disabled={disabled}
        onChange={() => toggleExpand(PANEL.NAME_EDIT)}
      >
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <div className={classes.panelHeading}>
            <Typography className={classes.heading}>
              {t("Edit players")}
            </Typography>
          </div>
          <div className={classes.panelSubheading}>
            <Typography
              className={classes.secondaryHeading}
              color="textSecondary"
            >
              {subHeading}
            </Typography>
          </div>
        </AccordionSummary>

        <NameEditor />
      </Accordion>
    );
  }
}

export const NameEdit = flowRight(
  withTranslation(),
  connect(mapStateToProps, mapDispatchToProps)
)(NameEditImpl);
