import * as React from "react";
import { useTranslation } from "react-i18next";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { changeMakerDisabledSelector } from "../selectors/change-maker-disabled";
import { expandedPanelSelector } from "../selectors/expanded-panel";
import { toggleExpandAction } from "../actions/toggle-expand";
import { PANEL } from "../panel";
import { MakerEditor } from "./maker-editor";
import { useAppDispatch, useAppSelector } from "../../../hooks";
import classes from "../settings.module.css";

export function ChangeMaker() {
  const { t } = useTranslation();
  const disabled = useAppSelector(changeMakerDisabledSelector);
  const expanded = useAppSelector(
    (state) => expandedPanelSelector(state) === PANEL.CHANGE_MAKER,
  );
  const dispatch = useAppDispatch();
  const toggleExpand = (panel: PANEL) => dispatch(toggleExpandAction(panel));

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
