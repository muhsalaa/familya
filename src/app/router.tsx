/* eslint-disable @typescript-eslint/no-explicit-any */

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import { paths } from "@/config/paths";

// the root directly imported
import {
  default as AppRoot,
  ErrorBoundary as AppRootErrorBoundary,
} from "./routes/app/root";
import { ProtectedRoute } from "@/components/common/protected-route";

const convert = () => (m: any) => {
  const { clientLoader, clientAction, default: Component, ...rest } = m;

  return {
    ...rest,
    loader: clientLoader?.(),
    action: clientAction?.(),
    Component,
  };
};

const createAppRouter = () =>
  createBrowserRouter([
    {
      path: paths.home.path,
      lazy: () => import("./routes/landing").then(convert()),
    },
    {
      path: paths.auth.register.path,
      lazy: () => import("./routes/auth/register").then(convert()),
    },
    {
      path: paths.auth.login.path,
      lazy: () => import("./routes/auth/login").then(convert()),
    },
    {
      path: paths.auth.verify.path,
      lazy: () => import("./routes/auth/verify").then(convert()),
    },
    {
      path: paths.app.root.path,
      element: (
        <ProtectedRoute>
          <AppRoot />
        </ProtectedRoute>
      ),
      ErrorBoundary: AppRootErrorBoundary,
      children: [
        {
          path: paths.app.dashboard.path,
          lazy: () => import("./routes/app/dashboard").then(convert()),
        },
        {
          path: paths.app.assets.path,
          lazy: () => import("./routes/app/assets").then(convert()),
        },
      ],
    },
    {
      path: "*",
      lazy: () => import("./routes/not-found").then(convert()),
    },
  ]);

export const AppRouter = () => {
  const router = createAppRouter();

  return <RouterProvider router={router} />;
};
