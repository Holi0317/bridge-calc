import * as React from "react";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { activatedThemeSelector } from "./selectors/activated-theme";
import { cssPropsSelector } from "./selectors/css-props";
import { useAppSelector } from "../hooks";

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const theme = useAppSelector(activatedThemeSelector);
  const cssProps = useAppSelector(cssPropsSelector);

  cssProps.forEach((value, key) => {
    document.body.style.setProperty(key, value);
  });

  return <MuiThemeProvider theme={theme}>{children}</MuiThemeProvider>;
}
