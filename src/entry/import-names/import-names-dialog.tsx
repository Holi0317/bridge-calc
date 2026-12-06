import * as React from "react";
import { connect } from "react-redux";
import { flowRight } from "../../utils";
import { withTranslation, WithTranslation } from "react-i18next";
import { bindActionCreators } from "redux";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import { ImportNamesContent } from "./import-names-content";
import { setImportOpenAction } from "../actions/set-entry-props";
import { Dispatch, IRootState } from "../../types";

const mapStateToProps = (state: IRootState) => ({
  open: state.entry.importOpened,
});

const mapDispatchToProps = (dispatch: Dispatch) =>
  bindActionCreators(
    {
      setImportOpen: setImportOpenAction,
    },
    dispatch
  );

type stateType = ReturnType<typeof mapStateToProps>;
type dispatchType = ReturnType<typeof mapDispatchToProps>;

type ImportNamesDialogProps = stateType & dispatchType & WithTranslation;

export class ImportNamesDialogImpl extends React.Component<ImportNamesDialogProps> {
  public render() {
    const { open, t } = this.props;

    return (
      <Dialog open={open} onClose={this.close}>
        <DialogTitle>{t("Import names from previous games")}</DialogTitle>
        <DialogContent>
          <ImportNamesContent />
        </DialogContent>
        <DialogActions>
          <Button color="primary" onClick={this.close}>
            {t("Cancel")}
          </Button>
        </DialogActions>
      </Dialog>
    );
  }

  private close = () => {
    this.props.setImportOpen(false);
  };
}

export const ImportNamesDialog = flowRight(
  withTranslation(),
  connect(mapStateToProps, mapDispatchToProps)
)(ImportNamesDialogImpl);
