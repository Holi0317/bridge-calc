import * as React from "react";
import { flowRight } from "../../utils";
import { bindActionCreators } from "redux";
import { connect } from "react-redux";
import { withTranslation, WithTranslation } from "react-i18next";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import {
  setImportOpenAction,
  setPlayerNamesAction,
} from "../actions/set-entry-props";
import { showToastAction } from "../../toast-singleton/actions/show-toast";
import { Dispatch } from "../../types";

const mapDispatchToProps = (dispatch: Dispatch) =>
  bindActionCreators(
    {
      setImportOpen: setImportOpenAction,
      showToast: showToastAction,
      setPlayerNames: setPlayerNamesAction,
    },
    dispatch
  );

type dispatchType = ReturnType<typeof mapDispatchToProps>;

interface INameEntryProps {
  name: string[];
}

export class NameListEntryImpl extends React.Component<
  INameEntryProps & dispatchType & WithTranslation
> {
  public render() {
    return (
      <ListItem disablePadding>
        <ListItemButton onClick={this.setNames}>
          <ListItemText primary={this.props.name.join(", ")} />
        </ListItemButton>
      </ListItem>
    );
  }

  private setNames = () => {
    const { name, setImportOpen, showToast, setPlayerNames, t } = this.props;
    setPlayerNames(name);
    setImportOpen(false);
    showToast(t("Imported names successfully"));
  };
}

export const NameListEntry = flowRight(
  withTranslation(),
  connect(null, mapDispatchToProps)
)(NameListEntryImpl) as React.ComponentType<INameEntryProps>;
