import * as React from "react";
import { keyframes } from "@emotion/react";
import { styled } from "@mui/material/styles";

const rotate = keyframes`
  100% {
    transform: rotate(360deg);
  }
`;

const dash = keyframes`
  0% {
    stroke-dasharray: 1, 200;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 89, 200;
    stroke-dashoffset: -35px;
  }

  100% {
    stroke-dasharray: 89, 200;
    stroke-dashoffset: -124px;
  }
`;

const color = keyframes`
  100%, 0% {
    stroke: #d62d20;
  }

  40% {
    stroke: #0057e7;
  }

  66% {
    stroke: #008744;
  }

  80%, 90% {
    stroke: #ffa700;
  }
`;

const SpinnerContainer = styled("div")({
  position: "relative",
  margin: "0 auto",
  width: 100,
  "&::before": {
    content: '""',
    display: "block",
    paddingTop: "100%",
  },
});

const Circular = styled("svg")({
  animation: `${rotate} 2s linear infinite`,
  height: "100%",
  transformOrigin: "center center",
  width: "100%",
  position: "absolute",
  top: 0,
  bottom: 0,
  left: 0,
  right: 0,
  margin: "auto",
});

const Path = styled("circle")({
  strokeDasharray: "1, 200",
  strokeDashoffset: 0,
  animation: `${dash} 1.5s ease-in-out infinite, ${color} 6s ease-in-out infinite`,
  strokeLinecap: "round",
});

export function Spinner() {
  return (
    <SpinnerContainer>
      <Circular viewBox="25 25 50 50">
        <Path
          cx="50"
          cy="50"
          r="20"
          fill="none"
          strokeWidth="2"
          strokeMiterlimit="10"
        />
      </Circular>
    </SpinnerContainer>
  );
}
