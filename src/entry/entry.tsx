import * as React from "react";
import { useTranslation } from "react-i18next";
import Divider from "@mui/material/Divider";
import { Container } from "../material/container";
import { EntryPlayerList } from "./entry-player-list";
import { InitEntryState } from "./init-entry-state";
import { EntryActionButtons } from "./entry-action-buttons";
import { CollapsedEntryOptions } from "./collapsed-entry-options";
import { EntryStartButton } from "./entry-start-button";
import { ImportNamesDialog } from "./import-names";
import { styled } from "@mui/material/styles";

const Heading = styled("h3")({
  color: "var(--text-color)",
});

export function Entry() {
  const { t } = useTranslation();

  return (
    <Container>
      <Heading>{t("Player Names")}</Heading>
      <EntryPlayerList />
      <EntryActionButtons />
      <Divider />

      <CollapsedEntryOptions />

      <EntryStartButton />
      <ImportNamesDialog />
      <InitEntryState />
    </Container>
  );
}
