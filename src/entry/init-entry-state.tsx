import * as React from "react";
import { genRandomNames } from "../example-names";
import { setPlayerNamesAction } from "./actions/set-entry-props";
import { resetAction } from "./actions/reset";
import { useAppDispatch } from "../hooks";

export function InitEntryState() {
  const dispatch = useAppDispatch();

  React.useEffect(() => {
    dispatch(resetAction());
    dispatch(setPlayerNamesAction(genRandomNames()));
  }, [dispatch]);

  return null;
}
