import * as React from "react";
import { matchPath, useLocation } from "react-router-dom";
import { routes } from "../app/routes";

export function Titles() {
  const { pathname } = useLocation();
  const route =
    routes.find((r) => r.path != null && matchPath(r.path, pathname) != null) ??
    routes[routes.length - 1];
  const Title = route.title;
  return (
    <span>
      <Title />
    </span>
  );
}
