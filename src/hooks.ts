import {
  useDispatch,
  useSelector,
  type TypedUseSelectorHook,
} from "react-redux";
import { Dispatch, IRootState } from "./types";

export const useAppDispatch: () => Dispatch = useDispatch;

export const useAppSelector: TypedUseSelectorHook<IRootState> = useSelector;
