import * as React from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Button from "@mui/material/Button";
import Collapse from "@mui/material/Collapse";
import { EntryOptions } from "./entry-options";
import { styled } from "@mui/material/styles";

const OptionsSection = styled("div")({
  marginTop: "1em",
});

const OptionsButton = styled(Button)({
  width: "100%",
});

export function CollapsedEntryOptions() {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);

  const toggleOptionOpen = () => setExpanded((prev) => !prev);

  return (
    <OptionsSection>
      <OptionsButton variant="contained" onClick={toggleOptionOpen}>
        {t("Options")}
      </OptionsButton>
      <Collapse in={expanded}>
        <EntryOptions />
      </Collapse>
    </OptionsSection>
  );
}
