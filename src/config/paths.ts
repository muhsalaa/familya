export const paths = {
  home: {
    path: '/',
    getHref: () => '/',
  },
  auth: {
    root: {
      path: 'auth',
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
      path: 'app',
      getHref: () => '/app',
      name: 'Beranda',
    },
    dashboard: {
      path: '',
      getHref: () => '/app',
      name: 'Beranda',
    },
    archive: {
      path: 'archive',
      getHref: () => '/app/archive',
      name: 'Arsip',
    },
    family: {
      root: {
        path: 'family',
        getHref: () => '/app/family',
        name: 'Keluarga',
      },
      profile: {
        path: 'profile',
        getHref: () => '/app/family/profile',
        name: 'Profil',
      },
      member: {
        path: 'member',
        getHref: () => '/app/family/member',
        name: 'Anggota',
      },
    },
  },
} as const;

export const breadcrumbList = {
  app: {
    label: paths.app.dashboard.name,
    href: paths.app.dashboard.getHref(),
  },
  family: {
    label: paths.app.family.root.name,
    href: paths.app.family.root.getHref(),
  },
  profile: {
    label: paths.app.family.profile.name,
    href: paths.app.family.profile.getHref(),
  },
  member: {
    label: paths.app.family.member.name,
    href: paths.app.family.member.getHref(),
  },
};
