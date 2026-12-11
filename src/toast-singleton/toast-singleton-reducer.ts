import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IShowToastActionPayload } from "./actions/show-toast";

export interface IToastSingletonState {
  open: boolean;
  message: string;
  autoHideDuration: number;
}

const defaultState: IToastSingletonState = {
  open: false,
  message: "",
  autoHideDuration: 3000,
};

export const toastSingletonSlice = createSlice({
  name: "TOAST",
  initialState: defaultState,
  reducers: {
    SHOW: {
      reducer: (state, action: PayloadAction<IShowToastActionPayload>) => {
        state.open = true;
        state.message = action.payload.message;
        state.autoHideDuration = action.payload.autoHideDuration;
      },
      prepare(message: string, autoHideDuration = 3000) {
        return { payload: { message, autoHideDuration } };
      },
    },
    CLOSE: {
      reducer: (state) => {
        state.open = false;
      },
      prepare() {
        return { payload: undefined };
      },
    },
  },
});

export const toastSingletonReducer = toastSingletonSlice.reducer;
