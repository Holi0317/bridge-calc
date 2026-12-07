import * as React from "react";
import { initSettingsAction } from "./actions/init-settings";
import { useAppDispatch, useAppSelector } from "../../hooks";

export function SettingsInitializer() {
  const currentGame = useAppSelector((state) => state.currentGame);
  const dispatch = useAppDispatch();

  React.useEffect(() => {
    dispatch(initSettingsAction(currentGame));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
