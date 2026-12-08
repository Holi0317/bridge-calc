import * as React from "react";
import { useTranslation } from "react-i18next";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { toggleExpandAction } from "../actions/toggle-expand";
import { nameEditDisabledSelector } from "../selectors/name-edit-disabled";
import { expandedPanelSelector } from "../selectors/expanded-panel";
import { PANEL } from "../panel";
import { NameEditor } from "./name-editor";
import { useAppDispatch, useAppSelector } from "../../../hooks";
import classes from "../settings.module.css";

export function NameEdit() {
  const { t } = useTranslation();
  const disabled = useAppSelector(nameEditDisabledSelector);
  const expanded = useAppSelector(
    (state) => expandedPanelSelector(state) === PANEL.NAME_EDIT,
  );
  const dispatch = useAppDispatch();
  const toggleExpand = (panel: PANEL) => dispatch(toggleExpandAction(panel));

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
