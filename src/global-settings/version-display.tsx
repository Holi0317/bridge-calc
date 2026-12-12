import * as React from "react";
import { useTranslation } from "react-i18next";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";

const Text = styled("div")({
  paddingTop: "0.5em",
  "& a": {
    color: "#ff4081",
    textDecoration: "none",
  },
  "& a:hover": {
    textDecoration: "underline",
  },
});

// Variables are injected by Vite
declare const VERSION: string;
declare const HASH: string;

export function VersionDisplay() {
  const { t } = useTranslation();

  return (
    <Text>
      <Typography variant="caption">
        {t("Version: {{version}}", { version: `${VERSION}-${HASH}` })}
      </Typography>
      <Typography variant="body1">
        <a
          href="https://github.com/holi0317/bridge-calc/tags"
          rel="noopener"
          target="_blank"
        >
          {t("See Changelog")}
        </a>
      </Typography>
    </Text>
  );
}
