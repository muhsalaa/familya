import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, Link } from 'react-router';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Separator } from '@/components/ui/separator';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { buildCrumbs, paths as pathsConfig } from '@/config/paths';
import { useStore } from '@/lib/store';

interface BreadcrumbItem {
  label: string;
  href: string;
  static?: boolean;
}

export function Header() {
  const isLoadingUser = useStore((state) => state.isLoadingUser);

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] border-b ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
      <div className="flex items-center gap-2 px-4 h-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        {isLoadingUser ? (
          <div className="h-7 w-50 rounded-lg bg-loading animate-pulse"></div>
        ) : (
          <BreeadCrumbs />
        )}
      </div>
      <div className="ml-auto mr-4 md:hidden">
        {isLoadingUser ? (
          <div className="h-10 w-10 rounded-lg bg-loading animate-pulse"></div>
        ) : (
          <UserMobileAvatar />
        )}
      </div>
    </header>
  );
}

const UserMobileAvatar = () => {
  const familyImage = useStore((state) => state.familyImage);
  const familyNameDisplay = useStore((state) => state.familyNameDisplay);
  const familyName = useStore((state) => state.familyName);

  return (
    <Avatar className="h-10 w-10 rounded-lg">
      <AvatarImage
        src={familyImage}
        alt={familyNameDisplay}
        className="object-cover"
      />
      <AvatarFallback className="rounded-lg">{familyName?.[0]}</AvatarFallback>
    </Avatar>
  );
};

const BreeadCrumbs = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const isNotFound = useStore((state) => state.isNotFound);
  const isNoFamily = useStore((state) => state.isNoFamily);

  const overrideHeader = isNotFound || isNoFamily;
  const overrideHeaderTitle = isNotFound
    ? t('general.page-not-found')
    : t('general.page-no-family');

  const breadcrumbs = useMemo(
    () => {
      const paths = location.pathname.split('/').filter(Boolean).slice(1);

      // if no paths, then its home
      if (!paths.length) {
        return [
          {
            label: t(pathsConfig.app.dashboard.name),
            href: '/app',
          },
        ];
      }

      return buildCrumbs(paths, pathsConfig.app);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [location.pathname, i18n.language],
  );

  if (overrideHeader) {
    return <span>{overrideHeaderTitle}</span>;
  }

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {breadcrumbs.map((item, index) => (
          <React.Fragment key={item.href}>
            <BreadcrumbItem>
              {index === breadcrumbs.length - 1 || item.static ? (
                <BreadcrumbPage>{item.label}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink asChild>
                  <Link to={item.href}>{item.label}</Link>
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
            {index < breadcrumbs.length - 1 && <BreadcrumbSeparator />}
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
};
