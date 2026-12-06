import * as React from "react";
import { flowRight } from "../utils";
import { withTranslation, WithTranslation } from "react-i18next";
import { connect } from "react-redux";
import Grid from "@mui/material/Grid";
import { Container } from "../material/container";
import AvPlayArrow from "@mui/icons-material/PlayArrow";
import AvFiberNew from "@mui/icons-material/FiberNew";
import AvSkipPrevious from "@mui/icons-material/SkipPrevious";
import ActionSettings from "@mui/icons-material/SettingsRounded";
import ActionInfo from "@mui/icons-material/Info";
import ActionBugReport from "@mui/icons-material/BugReport";
import { Tile } from "./tile";
import { showContinueSelector } from "./show-continue-selector";
import { IRootState } from "../types";

const mapStateToProps = (state: IRootState) => ({
  showContinue: showContinueSelector(state),
});

type stateType = ReturnType<typeof mapStateToProps>;

type MenuProps = stateType & WithTranslation;

export function MenuImpl({ showContinue, t }: MenuProps) {
  return (
    <Container>
      {showContinue ? (
        <Tile
          icon={<AvPlayArrow color="action" />}
          title={t("Continue")}
          to="/score-input"
        />
      ) : null}

      <Grid container spacing={8}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Tile
            icon={<AvFiberNew color="action" />}
            title={t("New Game")}
            to="/entry"
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Tile
            icon={<AvSkipPrevious color="action" />}
            title={t("Previous games")}
            to="/prev-games"
          />
        </Grid>
      </Grid>

      <Grid container spacing={8}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Tile
            icon={<ActionSettings color="action" />}
            title={t("Settings")}
            to="/global-settings"
          />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Tile
            icon={<ActionInfo color="action" />}
            title={t("Information")}
            to="https://github.com/holi0317/bridge-calc/wikis/home"
            external={true}
            target="_blank"
          />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Tile
            icon={<ActionBugReport color="action" />}
            title={t("Support/bug")}
            to="https://github.com/holi0317/bridge-calc/issues"
            external={true}
            target="_blank"
          />
        </Grid>
      </Grid>
    </Container>
  );
}

export const Menu = flowRight(
  withTranslation(),
  connect(mapStateToProps)
)(MenuImpl);
