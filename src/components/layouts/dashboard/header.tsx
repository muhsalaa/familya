import React from 'react';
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
import { breadcrumbList } from '@/config/paths';
import { useUser } from '@/hooks/use-user';

interface BreadcrumbItem {
  label: string;
  href: string;
}

const getBreadcrumbs = (pathname: string): BreadcrumbItem[] => {
  const paths = pathname.split('/').filter(Boolean);

  // Remove first path if there are more than one segments
  if (paths.length > 1) {
    paths.shift();
  }

  return paths.map((path) => {
    return breadcrumbList[path as keyof typeof breadcrumbList];
  });
};

export function Header() {
  const location = useLocation();
  const breadcrumbs = getBreadcrumbs(location.pathname);

  const { userData, isLoading } = useUser();

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] border-b ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
      <div className="flex items-center gap-2 px-4 h-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        <Breadcrumb>
          <BreadcrumbList>
            {breadcrumbs.map((item, index) => (
              <React.Fragment key={item.href}>
                <BreadcrumbItem>
                  {index < breadcrumbs.length + 1 ? (
                    <BreadcrumbPage>{item.label}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink>
                      <Link to={item.href}>{item.label}</Link>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {index < breadcrumbs.length - 1 && <BreadcrumbSeparator />}
              </React.Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <div className="ml-auto mr-4">
        {isLoading ? (
          <div className="h-10 w-10 rounded-lg bg-loading animate-pulse"></div>
        ) : (
          <Avatar className="h-10 w-10 rounded-lg">
            <AvatarImage
              src={userData.familyImage}
              alt={userData.familyNameDisplay}
            />
            <AvatarFallback className="rounded-lg">
              {userData.name?.[0]}
            </AvatarFallback>
          </Avatar>
        )}
      </div>
    </header>
  );
}
