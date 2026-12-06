import * as React from "react";
import { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { ErrorBoundary } from "../error-boundary";
import { RouteLoading } from "../lazy-views/loading";
import { routes } from "../app/routes";

export function ShellRoutes() {
  return (
    <ErrorBoundary>
      <Routes>
        {routes.map(({ name, component: Comp, path }) => (
          <Route
            key={name}
            path={path ?? "*"}
            element={
              <Suspense fallback={<RouteLoading />}>
                <Comp />
              </Suspense>
            }
          />
        ))}
      </Routes>
    </ErrorBoundary>
  );
}
