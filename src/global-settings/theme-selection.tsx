import * as React from "react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../hooks";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import FormGroup from "@mui/material/FormGroup";
import { Dropdown } from "../material/dropdown";
import { themeSourcesSelector } from "../theme/selectors/theme-sources";
import { selectedThemeSelector } from "../theme/selectors/selected-theme";
import { isDarkThemeSelector } from "../theme/selectors/is-dark-theme";
import { setThemeAction } from "../theme/actions/set-theme";
import { toggleDarkAction } from "../theme/actions/toggle-dark";

export function ThemeSelection() {
  const dispatch = useAppDispatch();
  const { t } = useTranslation();

  const selectedTheme = useAppSelector(selectedThemeSelector);
  const dark = useAppSelector(isDarkThemeSelector);

  const setTheme = (theme: string) => dispatch(setThemeAction(theme));
  const toggleDark = () => dispatch(toggleDarkAction());

  return (
    <>
      <Dropdown
        label={t("Change theme")}
        source={themeSourcesSelector(t)}
        value={selectedTheme}
        onChange={setTheme}
      />
      <FormGroup>
        <FormControlLabel
          label={t("Use dark theme")}
          control={
            <Switch checked={dark} onChange={toggleDark} color="primary" />
          }
        />
      </FormGroup>
    </>
  );
}
