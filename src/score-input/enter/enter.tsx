import * as React from "react";
import { Container } from "../../material/container";
import Paper from "@mui/material/Paper";
import Divider from "@mui/material/Divider";
import { styled } from "@mui/material/styles";
import { UsedTimeDisplay } from "./used-time-display";
import { StackInput } from "./stack-input";
import { ActionButtons } from "./action-buttons";
import { MiniScoreboard } from "./mini-scoreboard";
import { ProtectedView } from "../protected-view";

const ActionContainer = styled(Paper)({
  padding: "1em",
  marginBottom: "1em",
  width: "100%",
  display: "flex",
  flexDirection: "column",
  fontSize: "16px",
  fontWeight: 400,
  minHeight: "200px",
  overflow: "hidden",
  zIndex: 1,
  position: "relative",
});

export function EnterImpl() {
  return (
    <Container>
      <UsedTimeDisplay />

      <ActionContainer>
        <StackInput />
        <Divider />
        <ActionButtons />
      </ActionContainer>

      <MiniScoreboard />
    </Container>
  );
}

export function Enter() {
  return <ProtectedView comp={EnterImpl} />;
}
