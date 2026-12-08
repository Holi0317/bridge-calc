import * as React from "react";
import { useTranslation } from "react-i18next";
import Button from "@mui/material/Button";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionActions from "@mui/material/AccordionActions";
import { Dropdown } from "../../../material/dropdown";
import { namesSelector } from "../../selectors/names";
import { roundsSelector } from "../../selectors/rounds";
import { makerSelector } from "../selectors/maker";
import { namesChangedSelector } from "../selectors/names-changed";
import { makerSourceSelector } from "../selectors/maker-source";
import { changePlayersAction } from "../../actions/change-players";
import { initSettingsAction } from "../actions/init-settings";
import { setMakerAction } from "../actions/set-maker";
import { showToastAction } from "../../../toast-singleton/actions/show-toast";
import { useAppDispatch, useAppSelector } from "../../../hooks";
import { IPlayerMap } from "../../../types";

export function MakerEditor() {
  const { t } = useTranslation();
  const maker = useAppSelector(makerSelector);
  const namesSource = useAppSelector(makerSourceSelector);
  const rounds = useAppSelector(roundsSelector);
  const names = useAppSelector(namesSelector);
  const disabled = useAppSelector(namesChangedSelector);
  const currentGame = useAppSelector((state) => state.currentGame);
  const dispatch = useAppDispatch();
  const setMaker = (maker: string) => dispatch(setMakerAction(maker));
  const changePlayers = (
    names: IPlayerMap<string>,
    maker: string,
    rounds: number,
  ) => dispatch(changePlayersAction(names, maker, rounds));
  const init = () => dispatch(initSettingsAction(currentGame));
  const showToast = (message: string) => dispatch(showToastAction(message));

  const commit = () => {
    changePlayers(names, maker!, rounds!);
    showToast(t("Maker changed!"));

    // Reset game settings in next tick
    window.setTimeout(() => {
      init();
    }, 0);
  };

  return (
    <>
      <AccordionDetails>
        <Dropdown
          label={t("Maker")}
          disabled={disabled}
          source={disabled ? [] : namesSource}
          value={disabled ? "" : maker || ""}
          onChange={setMaker}
        />
      </AccordionDetails>

      <AccordionActions>
        <Button
          variant="contained"
          color="primary"
          disabled={disabled}
          onClick={commit}
        >
          {t("Change maker")}
        </Button>
      </AccordionActions>
    </>
  );
}
