import * as React from "react";
import { useTranslation } from "react-i18next";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import {
  setImportOpenAction,
  setPlayerNamesAction,
} from "../actions/set-entry-props";
import { showToastAction } from "../../toast-singleton/actions/show-toast";
import { useAppDispatch } from "../../hooks";

interface INameEntryProps {
  name: string[];
}

export function NameListEntry({ name }: INameEntryProps) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const setNames = () => {
    dispatch(setPlayerNamesAction(name));
    dispatch(setImportOpenAction(false));
    dispatch(showToastAction(t("Imported names successfully")));
  };

  return (
    <ListItem disablePadding>
      <ListItemButton onClick={setNames}>
        <ListItemText primary={name.join(", ")} />
      </ListItemButton>
    </ListItem>
  );
}
