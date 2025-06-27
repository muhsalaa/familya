import { createBrowserRouter, Navigate } from 'react-router';
import { RouterProvider } from 'react-router/dom';

import FamilyRoot from '@/app/routes/app/family/root';
import { ProtectedRoute } from '@/components/common/protected-route';
import { paths } from '@/config/paths';

import {
  default as AppRoot,
  ErrorBoundary as AppRootErrorBoundary,
} from './routes/app/root';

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
      Component: () => <Navigate to={paths.auth.login.path} replace />,
    },
    // {
    //   path: paths.auth.register.path,
    //   lazy: () => import('./routes/auth/register').then(convert()),
    // },
    {
      path: paths.auth.login.path,
      lazy: () => import('./routes/auth/login').then(convert()),
    },
    {
      path: paths.auth.verify.path,
      lazy: () => import('./routes/auth/verify').then(convert()),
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
          lazy: () => import('./routes/app/dashboard').then(convert()),
        },
        {
          path: paths.app.family.root.path,
          element: <FamilyRoot />,
          children: [
            {
              index: true,
              Component: () => (
                <Navigate to={paths.app.family.profile.root.path} replace />
              ),
            },
            {
              path: paths.app.family.create.path,
              lazy: () => import('./routes/app/family/create').then(convert()),
            },
            {
              path: paths.app.family.profile.root.path,
              lazy: () => import('./routes/app/family/profile').then(convert()),
            },
            {
              path: paths.app.family.profile.edit.path,
              lazy: () =>
                import('./routes/app/family/profile-edit').then(convert()),
            },
            {
              path: paths.app.family.member.root.path,
              lazy: () => import('./routes/app/family/member').then(convert()),
            },
            {
              path: paths.app.family.member.add.path,
              lazy: () =>
                import('./routes/app/family/member-add').then(convert()),
            },
            {
              path: paths.app.family.member.edit.path,
              lazy: () =>
                import('./routes/app/family/member-edit').then(convert()),
            },
          ],
        },
      ],
    },
    {
      path: paths.error.path,
      lazy: () => import('./routes/error').then(convert()),
    },
    {
      path: '*',
      lazy: () => import('./routes/not-found').then(convert()),
    },
  ]);

export const AppRouter = () => {
  const router = createAppRouter();

  return <RouterProvider router={router} />;
};
