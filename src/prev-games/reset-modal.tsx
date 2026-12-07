import { useEffect } from "react";
import { useAppDispatch } from "../hooks";
import { closeGameModalAction } from "./actions/game-modal";

/**
 * Reset dialog when this component mounts
 */
export function ResetModal() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(closeGameModalAction());
  }, [dispatch]);

  return null;
}
