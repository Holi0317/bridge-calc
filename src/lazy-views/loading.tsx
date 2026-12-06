import * as React from "react";
import { Spinner } from "../material/spinner";
import classes from "./loading.module.css";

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
    <div className={classes.container}>
      <Spinner />
    </div>
  );
}
