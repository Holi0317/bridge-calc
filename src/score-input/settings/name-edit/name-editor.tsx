import * as React from "react";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionActions from "@mui/material/AccordionActions";
import { SettingsPlayerList } from "./settings-player-list";
import { SettingsAddPlayer } from "./settings-add-player";
import { ActionButtons } from "./action-buttons";
import { MutateNameDialog } from "./mutate-name-dialog";

interface INameEditState {
  dialogOpen: boolean;
}

export class NameEditor extends React.Component {
  public state: INameEditState = {
    dialogOpen: false,
  };

  public render() {
    const { dialogOpen } = this.state;

    return (
      <>
        <AccordionDetails>
          <SettingsPlayerList />
        </AccordionDetails>

        <AccordionDetails>
          <SettingsAddPlayer />
        </AccordionDetails>

        <AccordionActions>
          <ActionButtons requestDialog={this.openDialog} />
        </AccordionActions>

        <MutateNameDialog open={dialogOpen} onRequestClose={this.closeDialog} />
      </>
    );
  }

  private openDialog = () => {
    this.setState(() => ({
      dialogOpen: true,
    }));
  };

  private closeDialog = () => {
    this.setState(() => ({
      dialogOpen: false,
    }));
  };
}
