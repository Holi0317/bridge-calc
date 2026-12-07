import * as React from "react";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionActions from "@mui/material/AccordionActions";
import { SettingsPlayerList } from "./settings-player-list";
import { SettingsAddPlayer } from "./settings-add-player";
import { ActionButtons } from "./action-buttons";
import { MutateNameDialog } from "./mutate-name-dialog";

export function NameEditor() {
  const [dialogOpen, setDialogOpen] = React.useState(false);

  return (
    <>
      <AccordionDetails>
        <SettingsPlayerList />
      </AccordionDetails>

      <AccordionDetails>
        <SettingsAddPlayer />
      </AccordionDetails>

      <AccordionActions>
        <ActionButtons requestDialog={() => setDialogOpen(true)} />
      </AccordionActions>

      <MutateNameDialog
        open={dialogOpen}
        onRequestClose={() => setDialogOpen(false)}
      />
    </>
  );
}
