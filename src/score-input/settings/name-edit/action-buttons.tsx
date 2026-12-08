import * as React from "react";
import { useTranslation } from "react-i18next";
import Button from "@mui/material/Button";
import { allowNamesCommitSelector } from "../selectors/allow-names-commit";
import { useAppSelector } from "../../../hooks";

interface IActionButtonProps {
  requestDialog(): void;
}

export function ActionButtons({ requestDialog }: IActionButtonProps) {
  const { t } = useTranslation();
  const changeDisabled = useAppSelector((state) =>
    allowNamesCommitSelector(state, t),
  );

  return (
    <Button
      variant="contained"
      color="primary"
      disabled={changeDisabled}
      onClick={requestDialog}
    >
      {t("Change names")}
    </Button>
  );
}
