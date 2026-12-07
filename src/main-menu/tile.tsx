import * as React from "react";
import { TileLink } from "./tile-link";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import classes from "./tile.module.css";

export interface ITileProps {
  /** Title of the tile */
  title: string;
  /** Icon for the title, in React element format */
  icon: React.ReactNode;
  /** Path of the link for this tile links to */
  to?: string;
  /** `true` for external (not in the scope of this app) link */
  external?: boolean;
  /** Same functionality as HTML anchor element's `target` props */
  target?: string;
}

/**
 * A tile represents a block on menu
 */
export function Tile({ title, icon, external, target, to }: ITileProps) {
  const linkTo = to || "/";

  return (
    <TileLink to={linkTo} external={external} target={target}>
      <Paper className={classes.tile} elevation={4}>
        <div className={classes.iconContainer}>{icon}</div>
        <Typography className={classes.titleContainer} variant="h6">
          {title}
        </Typography>
      </Paper>
    </TileLink>
  );
}
