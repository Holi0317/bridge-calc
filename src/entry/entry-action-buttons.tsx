import * as React from "react";
import { useTranslation } from "react-i18next";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import ContentAdd from "@mui/icons-material/Add";
import GetApp from "@mui/icons-material/GetApp";
import { addRandomPlayerAction } from "./actions/add-player";
import { setImportOpenAction } from "./actions/set-entry-props";
import { useAppDispatch } from "../hooks";
import { styled } from "@mui/material/styles";

const ActionButtonContainer = styled("div")({
  display: "flex",
  justifyContent: "space-between",
});

export function EntryActionButtons() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const addRandomPlayer = () => dispatch(addRandomPlayerAction());
  const setImportOpen = (open: boolean) => dispatch(setImportOpenAction(open));

  return (
    <ActionButtonContainer>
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
    </ActionButtonContainer>
  );
}
