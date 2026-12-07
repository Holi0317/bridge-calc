import * as React from "react";
import { useTranslation } from "react-i18next";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import ContentAdd from "@mui/icons-material/Add";
import { addRandomNameAction } from "../actions/add-name";
import { useAppDispatch, useAppSelector } from "../../../hooks";
import { settingsValidator } from "../settings-validator";
import Typography from "@mui/material/Typography";

export function SettingsAddPlayer() {
  const { t } = useTranslation();
  const error = useAppSelector((state) => settingsValidator(state, t).misc);
  const dispatch = useAppDispatch();
  const addPlayer = () => dispatch(addRandomNameAction());

  return (
    <div>
      <Tooltip title={t("Add player")}>
        <IconButton onClick={addPlayer}>
          <ContentAdd width="28px" height="28px" />
        </IconButton>
      </Tooltip>

      <Typography color="error">{error}</Typography>
    </div>
  );
}
