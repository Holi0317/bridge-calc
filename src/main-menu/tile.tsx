import * as React from "react";
import { TileLink } from "./tile-link";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";

const TilePaper = styled(Paper)({
  width: "100%",
  minHeight: 200,
  transition: "background 0.5s",
  transitionTimingFunction: "ease-in-out, cubic-bezier(0.4, 0, 1, 1)",
  willChange: "background",
  margin: "0.5em 0 1em",
  overflow: "hidden",
  boxSizing: "border-box",
  textAlign: "center",
  "&:active": {
    background: "var(--selected-color)",
  },
});

const IconContainer = styled("div")({
  margin: "0 auto",
  "& > svg": {
    width: "92px !important",
    height: "92px !important",
  },
});

const TitleContainer = styled(Typography)({
  display: "inline-block",
  padding: 16,
});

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
      <TilePaper elevation={4}>
        <IconContainer>{icon}</IconContainer>
        <TitleContainer variant="h6">{title}</TitleContainer>
      </TilePaper>
    </TileLink>
  );
}
