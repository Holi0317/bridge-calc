import * as React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import { styled } from "@mui/material/styles";
import ActionHelp from "@mui/icons-material/Help";
import NavigationArrowBack from "@mui/icons-material/ArrowBack";
import { Titles } from "./titles";

const NavbarToolbar = styled(Toolbar)({
  flexGrow: 1,
});

const Title = styled(Typography)({
  flex: 1,
});

export function Navbar() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const hasBackBtn = pathname !== "/";

  return (
    <AppBar position="static">
      <NavbarToolbar>
        {hasBackBtn && (
          <Tooltip title={t("Back to menu")}>
            <IconButton onClick={() => navigate("/")}>
              <NavigationArrowBack width="24px" height="24px" />
            </IconButton>
          </Tooltip>
        )}

        <Title variant="h6" color="inherit">
          <Titles />
        </Title>

        <Tooltip title={t("Help")}>
          <IconButton
            rel="noopener"
            target="_blank"
            href="https://github.com/holi0317/bridge-calc/wikis/home"
          >
            <ActionHelp width="24px" height="24px" />
          </IconButton>
        </Tooltip>
      </NavbarToolbar>
    </AppBar>
  );
}
