import * as React from "react";
import { useTranslation } from "react-i18next";
import Button from "@mui/material/Button";
import { replaceCurrentGameAction } from "../score-input/actions/replace-current-game";
import { resetGamesAtion } from "../prev-games/actions/reset-games";
import { showToastAction } from "../toast-singleton/actions/show-toast";
import { useAppDispatch } from "../hooks";

export function PurgeData() {
  const dispatch = useAppDispatch();
  const { t } = useTranslation();

  const clear = () => {
    dispatch(replaceCurrentGameAction(null));
    dispatch(resetGamesAtion());
    dispatch(showToastAction(t("All data is cleared")));
  };

  return (
    <div>
      <Button variant="contained" color="primary" onClick={clear}>
        {t("Clear all data")}
      </Button>
    </div>
  );
}
