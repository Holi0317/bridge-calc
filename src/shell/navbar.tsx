import * as React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import ActionHelp from "@mui/icons-material/Help";
import NavigationArrowBack from "@mui/icons-material/ArrowBack";
import { Titles } from "./titles";
import classes from "./navbar.module.css";

export function Navbar() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const hasBackBtn = pathname !== "/";

  return (
    <AppBar position="static">
      <Toolbar className={classes.toolbar}>
        {hasBackBtn && (
          <Tooltip title={t("Back to menu")}>
            <IconButton
              className={classes.backBtn}
              onClick={() => navigate("/")}
            >
              <NavigationArrowBack width="24px" height="24px" />
            </IconButton>
          </Tooltip>
        )}

        <Typography variant="h6" color="inherit" className={classes.title}>
          <Titles />
        </Typography>

        <Tooltip title={t("Help")}>
          <IconButton
            rel="noopener"
            target="_blank"
            href="https://github.com/holi0317/bridge-calc/wikis/home"
          >
            <ActionHelp width="24px" height="24px" />
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
}
