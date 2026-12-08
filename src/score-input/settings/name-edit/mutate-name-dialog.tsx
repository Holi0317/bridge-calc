import * as React from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Dialog from "@mui/material/Dialog";
import Button from "@mui/material/Button";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import { Dropdown } from "../../../material/dropdown";
import { makerSourceSelector } from "../selectors/maker-source";
import { namesSelector } from "../selectors/names";
import { expectedRoundsSelector } from "../selectors/expected-rounds";
import { changePlayersAction } from "../../actions/change-players";
import { showToastAction } from "../../../toast-singleton/actions/show-toast";
import { initSettingsAction } from "../actions/init-settings";
import { useAppDispatch, useAppSelector } from "../../../hooks";
import { IPlayerMap } from "../../../types";

interface IMutateNameDialogProps {
  open: boolean;
  onRequestClose(): void;
}

export function MutateNameDialog({
  open,
  onRequestClose,
}: IMutateNameDialogProps) {
  const { t } = useTranslation();
  const names = useAppSelector(namesSelector);
  const rounds = useAppSelector(expectedRoundsSelector);
  const makers = useAppSelector(makerSourceSelector);
  const currentGame = useAppSelector((state) => state.currentGame);
  const dispatch = useAppDispatch();
  const changePlayers = (
    names: IPlayerMap<string>,
    maker: string,
    rounds: number,
  ) => dispatch(changePlayersAction(names, maker, rounds));
  const init = () => dispatch(initSettingsAction(currentGame));
  const showToast = (message: string) => dispatch(showToastAction(message));

  const [chosenMaker, setChosenMaker] = useState("");

  const makerChanged = (ID: string) => {
    setChosenMaker(ID);
  };

  const confirm = () => {
    changePlayers(names, chosenMaker, rounds);

    // Reset setting state after a tick
    window.setTimeout(() => {
      init();
      onRequestClose();
      showToast(t("Player name changed!"));
    }, 0);
  };

  return (
    <Dialog onClose={onRequestClose} open={open}>
      <DialogTitle>{t("Choose the maker for this round")}</DialogTitle>

      <DialogContent>
        <Dropdown
          label={t("Maker")}
          value={chosenMaker}
          source={makers}
          onChange={makerChanged}
        />
        <div>{t("Expected rounds: {{rounds}}", { rounds })}</div>
      </DialogContent>

      <DialogActions>
        <Button color="primary" onClick={onRequestClose}>
          {t("Cancel")}
        </Button>
        <Button disabled={chosenMaker === ""} color="primary" onClick={confirm}>
          {t("Submit")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
