import { createSelector } from "reselect";
import { createTheme, Components, Theme } from "@mui/material/styles";
import { selectedThemeSelector } from "./selected-theme";
import { isDarkThemeSelector } from "./is-dark-theme";
import { themes, pinkTheme } from "../color-presets";

/**
 * App-wide component defaults. MUI v5+ stops applying the AppBar `color`
 * prop in dark mode (falls back to a neutral background). The app always
 * had an accent-colored app bar, so opt back in globally.
 */
export const themeComponents: Components<Theme> = {
  MuiAppBar: {
    defaultProps: {
      enableColorOnDark: true,
    },
  },
};

/**
 * Select currently activated theme.
 * If selected theme is not found, would resort to use pink theme
 */
export const activatedThemeSelector = createSelector(
  selectedThemeSelector,
  isDarkThemeSelector,
  (selectedTheme: string, dark: boolean): Theme => {
    const type = dark ? "dark" : "light";
    const options = themes.get(selectedTheme) || pinkTheme;

    return createTheme({
      ...options,
      palette: {
        ...options.palette,
        mode: type,
      },
      components: themeComponents,
    });
  },
);
