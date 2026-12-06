import * as React from "react";
import { bindActionCreators } from "redux";
import { flowRight } from "../../../utils";
import { withTranslation, WithTranslation } from "react-i18next";
import { connect } from "react-redux";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { changeMakerDisabledSelector } from "../selectors/change-maker-disabled";
import { expandedPanelSelector } from "../selectors/expanded-panel";
import { toggleExpandAction } from "../actions/toggle-expand";
import { PANEL } from "../panel";
import { MakerEditor } from "./maker-editor";
import { Dispatch, IRootState } from "../../../types";
import classes from "../settings.module.css";

const mapStateToProps = (state: IRootState) => ({
  disabled: changeMakerDisabledSelector(state),
  expanded: expandedPanelSelector(state) === PANEL.CHANGE_MAKER,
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

export class ChangeMakerImpl extends React.Component<
  stateType & dispatchType & WithTranslation
> {
  public render() {
    const { expanded, disabled, toggleExpand, t } = this.props;
    const subHeading = disabled
      ? t("Maker edit is disabled when editing player names")
      : t("Change maker of current round");

    return (
      <Accordion
        expanded={expanded && !disabled}
        disabled={disabled}
        onChange={() => toggleExpand(PANEL.CHANGE_MAKER)}
      >
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <div className={classes.panelHeading}>
            <Typography className={classes.heading}>
              {t("Change maker")}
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

        <MakerEditor />
      </Accordion>
    );
  }
}

export const ChangeMaker = flowRight(
  withTranslation(),
  connect(mapStateToProps, mapDispatchToProps)
)(ChangeMakerImpl);
