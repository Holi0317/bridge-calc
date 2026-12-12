import * as React from "react";
import { useTranslation } from "react-i18next";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { expandedPanelSelector } from "../selectors/expanded-panel";
import { toggleExpandAction } from "../actions/toggle-expand";
import { PANEL } from "../panel";
import { SkipRounds } from "./skip-rounds";
import { useAppDispatch, useAppSelector } from "../../../hooks";
import { PanelHeading, PanelSubheading } from "../settings.styles";

export function RoundManagement() {
  const { t } = useTranslation();
  const expanded = useAppSelector(
    (state) => expandedPanelSelector(state) === PANEL.ROUND_MANAGEMENT,
  );
  const dispatch = useAppDispatch();
  const toggleExpand = (panel: PANEL) => dispatch(toggleExpandAction(panel));

  return (
    <Accordion
      expanded={expanded}
      onChange={() => toggleExpand(PANEL.ROUND_MANAGEMENT)}
    >
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <PanelHeading>
          <Typography>{t("Skip rounds")}</Typography>
        </PanelHeading>
        <PanelSubheading>
          <Typography color="textSecondary">
            {t("Jump to other rounds")}
          </Typography>
        </PanelSubheading>
      </AccordionSummary>

      <SkipRounds />
    </Accordion>
  );
}
