import { UserRole } from '@/types/api';

export const paths = {
  home: {
    path: '/',
    getHref: () => '/',
  },
  error: {
    path: '/error',
    getHref: () => '/error',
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
        // indicating this is a static breadcrumb
        static: true,
      },
      profile: {
        root: {
          path: 'profile',
          getHref: () => '/app/family/profile',
          name: 'Profil',
        },
        edit: {
          path: 'profile/edit',
          getHref: () => '/app/family/profile/edit',
          name: 'Rubah Profil',
          rolesAccess: [UserRole.FATHER, UserRole.MOTHER],
        },
      },
      member: {
        path: 'member',
        getHref: () => '/app/family/member',
        name: 'Anggota',
      },
    },
  },
} as const;

type BreadcrumbItem = {
  label: string;
  href: string;
  static?: boolean;
};

type RouteConfig = {
  path: string;
  getHref: () => string;
  name: string;
  static?: boolean;
};

type PathObject = {
  root?: RouteConfig;
  [key: string]: RouteConfig | PathObject | undefined;
};

export const buildCrumbs = (
  paths: string[],
  pathObject: PathObject,
  crumbs: BreadcrumbItem[] = [],
): BreadcrumbItem[] => {
  const currentPath = paths[0];
  const nextPath = paths[1];

  const currentPathConfig = pathObject[currentPath];

  if (
    currentPathConfig &&
    'root' in currentPathConfig &&
    currentPathConfig.root
  ) {
    crumbs.push({
      label: currentPathConfig.root.name,
      href: currentPathConfig.root.getHref(),
      static: currentPathConfig.root.static,
    });
  } else if (currentPathConfig) {
    crumbs.push({
      label: (currentPathConfig as RouteConfig).name,
      href: (currentPathConfig as RouteConfig).getHref(),
      static: (currentPathConfig as RouteConfig).static,
    });
  }

  if (nextPath && currentPathConfig) {
    return buildCrumbs(paths.slice(1), currentPathConfig as PathObject, crumbs);
  }

  return crumbs;
};
