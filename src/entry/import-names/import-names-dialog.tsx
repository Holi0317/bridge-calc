import * as React from "react";
import { useTranslation } from "react-i18next";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import { ImportNamesContent } from "./import-names-content";
import { setImportOpenAction } from "../actions/set-entry-props";
import { useAppDispatch, useAppSelector } from "../../hooks";

export function ImportNamesDialog() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const open = useAppSelector((state) => state.entry.importOpened);
  const close = () => dispatch(setImportOpenAction(false));

  return (
    <Dialog open={open} onClose={close}>
      <DialogTitle>{t("Import names from previous games")}</DialogTitle>
      <DialogContent>
        <ImportNamesContent />
      </DialogContent>
      <DialogActions>
        <Button color="primary" onClick={close}>
          {t("Cancel")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
