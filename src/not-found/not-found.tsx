import * as React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import AlertError from "@mui/icons-material/Error";
import { styled } from "@mui/material/styles";

const NotFoundContainer = styled("div")({
  height: "100%",
  marginTop: "1em",
  display: "flex",
  flexFlow: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
});

const Icon = styled(AlertError)({
  width: "8em !important",
  height: "8em !important",
  marginBottom: "1em !important",
  fill: "var(--text-color) !important",
});

const Text = styled("div")({
  fontSize: 22,
  color: "var(--text-color)",
});

const StyledLink = styled(Link)({
  color: "#428bca",
});

export function NotFound() {
  const { t } = useTranslation();

  return (
    <NotFoundContainer>
      <Icon />
      <Text>{t("Page not found!")}</Text>
      <StyledLink to="/">{t("Click here to return to main menu")}</StyledLink>
    </NotFoundContainer>
  );
}
