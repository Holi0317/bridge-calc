import * as React from "react";
import { ToastSingleton } from "../toast-singleton";
import { SWReg } from "../sw-reg";
import { ShellRoutes } from "./routes";
import CssBaseline from "@mui/material/CssBaseline";
import { Navbar } from "./navbar";

export function Shell() {
  return (
    <div>
      <Navbar />
      <main>
        <ShellRoutes />
      </main>

      <CssBaseline />
      <ToastSingleton />
      <SWReg />
    </div>
  );
}
