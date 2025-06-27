import i18n from '../i18n';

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
      path: '/auth',
      getHref: (redirectTo?: string | null | undefined) =>
        `/auth${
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
      name: 'menus.dashboard',
    },
    dashboard: {
      path: '',
      getHref: () => '/app',
      name: 'menus.dashboard',
    },
    family: {
      root: {
        path: 'family',
        getHref: () => '/app/family',
        name: 'menus.family.root',
        // indicating this is a static breadcrumb
        static: true,
      },
      create: {
        path: 'create',
        getHref: () => '/app/family/create',
        name: 'menus.family.create',
      },
      profile: {
        root: {
          path: 'profile',
          getHref: () => '/app/family/profile',
          name: 'menus.family.profile.root',
        },
        edit: {
          path: 'profile/edit',
          getHref: () => '/app/family/profile/edit',
          name: 'menus.family.profile.edit',
        },
      },
      member: {
        root: {
          path: 'member',
          getHref: () => '/app/family/member',
          name: 'menus.family.member.root',
        },
        add: {
          path: 'member/add',
          getHref: () => '/app/family/member/add',
          name: 'menus.family.member.add',
        },
        edit: {
          path: 'member/edit',
          getHref: (id?: string) =>
            `/app/family/member/edit${id ? `?id=${id}` : ''}`,
          name: 'menus.family.member.edit',
        },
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
  getHref: (id?: string) => string;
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
      label: i18n.t(currentPathConfig.root.name),
      href: currentPathConfig.root.getHref(),
      static: currentPathConfig.root.static,
    });
  } else if (currentPathConfig) {
    crumbs.push({
      label: i18n.t((currentPathConfig as RouteConfig).name),
      href: (currentPathConfig as RouteConfig).getHref(),
      static: (currentPathConfig as RouteConfig).static,
    });
  }

  if (nextPath && currentPathConfig) {
    return buildCrumbs(paths.slice(1), currentPathConfig as PathObject, crumbs);
  }

  return crumbs;
};
