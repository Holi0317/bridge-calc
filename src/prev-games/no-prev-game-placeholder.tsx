import * as React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { JokerIcon } from "./joker-icon";
import { styled } from "@mui/material/styles";

const Container = styled("div")({
  height: "100%",
  marginTop: "1em",
  display: "flex",
  flexFlow: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
});

const StyledJokerIcon = styled(JokerIcon)({
  width: "8em",
  height: "8em",
  marginBottom: "1em",
  fill: "rgba(0, 0, 0, 0.66)",
});

const StartLink = styled(Link)({
  color: "#428bca",
});

export function NoPrevGamePlaceholder() {
  const { t } = useTranslation();

  return (
    <Container>
      <StyledJokerIcon />
      <div>{t("You have not played any game yet.")}</div>
      <StartLink to="/entry">{t("Click here to start a new game")}</StartLink>
    </Container>
  );
}
