import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";

export const PanelContainer = styled("div")({
  paddingTop: "1em",
});

export const PanelHeading = styled("div")({
  flexBasis: "33.33%",
  flexShrink: 0,
  fontSize: "0.9375rem",
});

export const PanelSubheading = styled("div")({
  fontSize: "0.9375rem",
});

export const SkipRoundsButton = styled(Button)({
  marginRight: "1em !important",
  "&:last-child": {
    marginRight: "0 !important",
  },
});
