import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface IThemeState {
  /** Currently selected theme */
  theme: string;
  /** Dark */
  dark: boolean;
}

const defaultState: IThemeState = {
  theme: "Pink",
  dark: false,
};

export const themeSlice = createSlice({
  name: "THEME",
  initialState: defaultState,
  reducers: {
    SET_THEME: {
      reducer: (state, action: PayloadAction<string>) => {
        state.theme = action.payload;
      },
      prepare(theme: string) {
        return { payload: theme };
      },
    },
    TOGGLE_DARK: {
      reducer: (state) => {
        state.dark = !state.dark;
      },
      prepare() {
        return { payload: undefined };
      },
    },
  },
});

export const themeReducer = themeSlice.reducer;
