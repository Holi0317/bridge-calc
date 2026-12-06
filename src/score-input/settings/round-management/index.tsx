import * as React from "react";
import { bindActionCreators } from "redux";
import { flowRight } from "../../../utils";
import { withTranslation, WithTranslation } from "react-i18next";
import { connect } from "react-redux";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { expandedPanelSelector } from "../selectors/expanded-panel";
import { toggleExpandAction } from "../actions/toggle-expand";
import { PANEL } from "../panel";
import { SkipRounds } from "./skip-rounds";
import { IRootState, Dispatch } from "../../../types";
import classes from "../settings.module.css";

const mapStateToProps = (state: IRootState) => ({
  expanded: expandedPanelSelector(state) === PANEL.ROUND_MANAGEMENT,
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

export class RoundManagementImpl extends React.Component<
  stateType & dispatchType & WithTranslation
> {
  public render() {
    const { expanded, toggleExpand, t } = this.props;

    return (
      <Accordion
        expanded={expanded}
        onChange={() => toggleExpand(PANEL.ROUND_MANAGEMENT)}
      >
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <div className={classes.panelHeading}>
            <Typography className={classes.heading}>
              {t("Skip rounds")}
            </Typography>
          </div>
          <div className={classes.panelSubheading}>
            <Typography
              className={classes.secondaryHeading}
              color="textSecondary"
            >
              {t("Jump to other rounds")}
            </Typography>
          </div>
        </AccordionSummary>

        <SkipRounds />
      </Accordion>
    );
  }
}

export const RoundManagement = flowRight(
  withTranslation(),
  connect(mapStateToProps, mapDispatchToProps)
)(RoundManagementImpl);
