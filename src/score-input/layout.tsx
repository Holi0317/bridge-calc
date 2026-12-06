import * as React from "react";
import { Suspense } from "react";
import { matchPath, useLocation, useNavigate } from "react-router-dom";
import { flowRight } from "../utils";
import { withTranslation, WithTranslation } from "react-i18next";
import { routes } from "./routes";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Paper from "@mui/material/Paper";
import { ErrorBoundary } from "../error-boundary";
import { RouteLoading } from "../lazy-views/loading";

function getActive(pathname: string): number {
  const index = routes.findIndex(
    (route) => route.path != null && matchPath(route.path, pathname) != null
  );
  return index === -1 ? 0 : index;
}

type LayoutProps = WithTranslation;

export function LayoutImpl({ t }: LayoutProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const active = getActive(pathname);
  const Comp = routes[active].component;

  const tabChange = (_event: React.SyntheticEvent, routeIndex: number) => {
    const { path } = routes[routeIndex];
    if (path) {
      navigate(path);
    }
  };

  return (
    <div>
      <Paper>
        <Tabs
          value={active}
          onChange={tabChange}
          indicatorColor="primary"
          textColor="primary"
          centered
        >
          {routes.map((route, index) => (
            <Tab key={index} label={t(route.name)} value={index} />
          ))}
        </Tabs>
      </Paper>
      <ErrorBoundary>
        <Suspense fallback={<RouteLoading />}>
          <Comp />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}

export const Layout = flowRight(withTranslation())(LayoutImpl);
