import * as React from "react";
import { keyframes } from "@emotion/react";
import { styled } from "@mui/material/styles";
import { Spinner } from "../material/spinner";

const show = keyframes`
  0%, 50% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
`;

const LoadingContainer = styled("div")({
  animation: `${show} 1s linear`,
});

const DELAY_MS = 200;

/**
 * Suspense fallback that mirrors react-loadable's `pastDelay` behavior:
 * render nothing until the chunk load takes longer than DELAY_MS to avoid
 * a spinner flash on fast loads.
 */
export function RouteLoading() {
  const [pastDelay, setPastDelay] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setPastDelay(true), DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  if (!pastDelay) {
    return null;
  }

  return (
    <LoadingContainer>
      <Spinner />
    </LoadingContainer>
  );
}
