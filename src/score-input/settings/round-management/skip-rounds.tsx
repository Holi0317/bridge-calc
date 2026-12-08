import * as React from "react";
import { useTranslation } from "react-i18next";
import Button from "@mui/material/Button";
import { skipAction } from "../../actions/skip";
import { initSettingsAction } from "../actions/init-settings";
import { showToastAction } from "../../../toast-singleton/actions/show-toast";
import { remainingRoundsSelector } from "../../selectors/remaining-rounds";
import { currentRoundSelector } from "../../selectors/current-round";
import { useAppDispatch, useAppSelector } from "../../../hooks";
import AccordionDetails from "@mui/material/AccordionDetails";
import classes from "../settings.module.css";

export function SkipRounds() {
  const { t } = useTranslation();
  const currentGame = useAppSelector((state) => state.currentGame);
  const currentRound = useAppSelector(currentRoundSelector);
  const remainingRounds = useAppSelector(remainingRoundsSelector);
  const dispatch = useAppDispatch();
  const skip = (times: number) => dispatch(skipAction(times));
  const init = () => dispatch(initSettingsAction(currentGame));
  const showToast = (message: string) => dispatch(showToastAction(message));

  const skipRounds = (n: number) => {
    return () => {
      if (n <= 0) {
        showToast(t("Already at the last round. Cannot skip."));
        return;
      }

      const isEndGame = remainingRounds <= n;
      skip(n);

      if (!isEndGame) {
        window.setTimeout(() => {
          init();

          if (currentRound !== null) {
            const msg = t(
              "Skipped round(s). You are now playing round {{round}}",
              { round: currentRound },
            );
            showToast(msg);
          }
        }, 0);
      }
    };
  };

  return (
    <AccordionDetails>
      <Button
        variant="outlined"
        className={classes.skipRoundsBtn}
        onClick={skipRounds(1)}
      >
        {t("Skip this round")}
      </Button>
      <Button
        variant="outlined"
        className={classes.skipRoundsBtn}
        disabled={remainingRounds <= 1}
        onClick={skipRounds(remainingRounds - 1)}
      >
        {t("Skip to last round")}
      </Button>
      <Button
        variant="outlined"
        className={classes.skipRoundsBtn}
        onClick={skipRounds(remainingRounds)}
      >
        {t("End game")}
      </Button>
    </AccordionDetails>
  );
}
