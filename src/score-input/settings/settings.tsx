import * as React from "react";
import { Container } from "../../material/container";
import { NameEdit } from "./name-edit";
import { RoundManagement } from "./round-management";
import { SettingsInitializer } from "./settings-initializer";
import { ChangeMaker } from "./change-maker";
import { ProtectedView } from "../protected-view";
import { PanelContainer } from "./settings.styles";

export function SettingsImpl() {
  return (
    <Container>
      <PanelContainer>
        <NameEdit />
        <ChangeMaker />
        <RoundManagement />
      </PanelContainer>

      <SettingsInitializer />
    </Container>
  );
}

export function Settings() {
  return <ProtectedView comp={SettingsImpl} />;
}
