import * as React from "react";
import { styled } from "@mui/material/styles";

const StyledContainer = styled("div")({
  flex: "1 1 100%",
  paddingLeft: 16,
  paddingRight: 16,
  margin: "0 auto 100px",
  "@media (min-width: 768px) and (max-width: 992px)": {
    maxWidth: 750,
  },
  "@media (min-width: 992px) and (max-width: 1200px)": {
    maxWidth: 960,
  },
  "@media (min-width: 1200px)": {
    maxWidth: 1140,
  },
});

interface IContainerProps {
  children: React.ReactNode;
}

export function Container({ children }: IContainerProps) {
  return <StyledContainer>{children}</StyledContainer>;
}
