import * as React from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Button from "@mui/material/Button";
import Collapse from "@mui/material/Collapse";
import { EntryOptions } from "./entry-options";
import classes from "./entry.module.css";

export function CollapsedEntryOptions() {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);

  const toggleOptionOpen = () => setExpanded((prev) => !prev);

  return (
    <div className={classes.optionsSection}>
      <Button
        variant="contained"
        onClick={toggleOptionOpen}
        className={classes.optionsBtn}
      >
        {t("Options")}
      </Button>
      <Collapse in={expanded}>
        <EntryOptions />
      </Collapse>
    </div>
  );
}
