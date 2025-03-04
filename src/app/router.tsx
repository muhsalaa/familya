/* eslint-disable @typescript-eslint/no-explicit-any */

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import { paths } from "@/config/paths";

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
      path: "*",
      lazy: () => import("./routes/not-found").then(convert()),
    },
  ]);

export const AppRouter = () => {
  const router = createAppRouter();

  return <RouterProvider router={router} />;
};
