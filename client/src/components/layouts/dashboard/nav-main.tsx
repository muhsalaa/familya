import clsx from 'clsx';
import { ChevronRight, type LucideIcon } from 'lucide-react';
import { Link, useLocation } from 'react-router';

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  useSidebar,
} from '@/components/ui/sidebar';
import { useStore } from '@/lib/store';
import { UserRole } from '@/types/api';

export function NavMain({
  items,
}: {
  items: {
    title: string;
    url: string;
    icon?: LucideIcon;
    isActive?: boolean;
    roles?: UserRole[];
    items?: {
      title: string;
      url: string;
      roles?: UserRole[];
    }[];
  }[];
}) {
  const isNotFound = useStore((state) => state.isNotFound);
  const isLoadingUser = useStore((state) => state.isLoadingUser);
  const userRole = useStore((state) => state.roleInFamily);

  const location = useLocation();
  const { state } = useSidebar();

  const checkActivePath = (url: string) => {
    if (isNotFound) return false;
    if (url === '/app') return location.pathname === url;
    return location.pathname.startsWith(url);
  };

  const checkActiveSubPath = (url: string) => {
    if (isNotFound) return false;
    return location.pathname.includes(url);
  };

  if (isLoadingUser) {
    return state === 'expanded' ? (
      <div className="p-2">
        <div className="bg-loading w-1/3 h-6 rounded animate-pulse mb-2"></div>
        <div className="bg-loading w-full h-8 rounded animate-pulse mb-2"></div>
        <div className="bg-loading w-full h-8 rounded animate-pulse mb-2"></div>
        <div className="bg-loading w-full h-8 rounded animate-pulse mb-2"></div>
      </div>
    ) : (
      <div className="p-2">
        <div className="bg-loading size-8 rounded animate-pulse mb-2"></div>
        <div className="bg-loading size-8 rounded animate-pulse mb-2"></div>
        <div className="bg-loading size-8 rounded animate-pulse mb-2"></div>
      </div>
    );
  }

  // return null if userRole is not defined (user dont have family yet)
  if (!userRole) return null;

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Menu</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) =>
          item.items ? (
            !item.roles || item.roles?.includes(userRole) ? (
              <Collapsible
                key={item.title}
                asChild
                defaultOpen={item.isActive}
                className="group/collapsible"
              >
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <Link
                      to={
                        state === 'collapsed'
                          ? item.items[0]?.url
                          : // stay to current page on collapsible collapsed
                            location.pathname
                      }
                    >
                      <SidebarMenuButton
                        tooltip={item.title}
                        className={clsx(
                          // if path active and collapsible closed. show active state
                          checkActivePath(item.url) &&
                            'group-data-[state=closed]/collapsible:bg-sidebar-accent',
                        )}
                        isActive={
                          // if sidebar is collapsed, show active state only if path matches
                          state === 'collapsed'
                            ? checkActivePath(item.url)
                            : false
                        }
                      >
                        {item.icon && <item.icon />}
                        <span>{item.title}</span>
                        <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                      </SidebarMenuButton>
                    </Link>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {item.items?.map((subItem) =>
                        !subItem.roles || subItem.roles?.includes(userRole) ? (
                          <Link to={subItem.url} key={subItem.title}>
                            <SidebarMenuButton
                              tooltip={subItem.title}
                              isActive={checkActiveSubPath(subItem.url)}
                            >
                              <span>{subItem.title}</span>
                            </SidebarMenuButton>
                          </Link>
                        ) : null,
                      )}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            ) : null
          ) : !item.roles || item.roles?.includes(userRole) ? (
            <SidebarMenuItem key={item.title}>
              <Link to={item.url}>
                <SidebarMenuButton
                  tooltip={item.title}
                  isActive={checkActivePath(item.url)}
                >
                  {item.icon && <item.icon />}
                  <span>{item.title}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ) : null,
        )}
      </SidebarMenu>
    </SidebarGroup>
  );
}
