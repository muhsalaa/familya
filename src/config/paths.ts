export const paths = {
  home: {
    path: '/',
    getHref: () => '/',
  },
  auth: {
    root: {
      path: '/auth',
      getHref: () => '/auth',
    },
    register: {
      path: '/auth/register',
      getHref: (redirectTo?: string | null | undefined) =>
        `/auth/register${
          redirectTo ? `?redirectTo=${encodeURIComponent(redirectTo)}` : ''
        }`,
    },
    login: {
      path: '/auth/login',
      getHref: (redirectTo?: string | null | undefined) =>
        `/auth/login${
          redirectTo ? `?redirectTo=${encodeURIComponent(redirectTo)}` : ''
        }`,
    },
    verify: {
      path: '/auth/verify',
      getHref: () => '/auth/verify',
    },
  },
  app: {
    root: {
      path: '/app',
      getHref: () => '/app',
    },
    dashboard: {
      path: '',
      getHref: () => '/app',
    },
    assets: {
      path: 'assets',
      getHref: () => '/app/assets',
    },
  },
} as const;
