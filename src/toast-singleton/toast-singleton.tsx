import * as React from "react";
import { closeToastAction } from "./actions/close-toast";
import Snackbar from "@mui/material/Snackbar";
import { useAppDispatch, useAppSelector } from "../hooks";

export function ToastSingleton() {
  const param = useAppSelector((state) => state.toastSingleton);
  const dispatch = useAppDispatch();

  return (
    <Snackbar
      {...param}
      message={<span>{param.message}</span>}
      onClose={() => dispatch(closeToastAction())}
    />
  );
}
