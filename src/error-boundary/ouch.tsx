import * as React from "react";
import { useTranslation } from "react-i18next";
import { styled } from "@mui/material/styles";

const CenterContainer = styled("div")({
  height: "100%",
  margin: "0.5em",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexFlow: "column",
  textAlign: "center",
});

const Text = styled("div")({
  color: "var(--text-color)",
});

const SadFace = styled(Text)({
  fontWeight: 700,
  fontSize: 72,
  paddingBottom: "1em",
});

const ErrorMessage = styled(Text)({
  fontWeight: 200,
  fontSize: 12,
});

const ReloadLink = styled("div")({
  color: "#428bca",
  textDecoration: "underline",
  cursor: "pointer",
});

function reload() {
  window.location.reload();
}

interface IOuchProps {
  error: Error;
}

export function Ouch({ error }: IOuchProps) {
  const { t } = useTranslation();

  return (
    <CenterContainer>
      <SadFace>:-(</SadFace>
      <Text>{t("Ouch! An error has occurred.")}</Text>
      <ReloadLink onClick={reload}>
        {t("Hopefully your data is safe. Refresh page may fix the problem.")}
      </ReloadLink>
      <ErrorMessage>
        {t("Error message: {{message}}", { message: error.message })}
      </ErrorMessage>
    </CenterContainer>
  );
}
