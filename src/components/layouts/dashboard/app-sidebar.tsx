import { Banknote, Cog, Command, Home, UsersRound } from 'lucide-react';
import * as React from 'react';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { paths } from '@/config/paths';

import { NavMain } from './nav-main';
// import { NavSecondary } from './nav-secondary';
import { NavUser } from './nav-user';

const data = {
  user: {
    name: 'shadcn',
    email: 'm@example.com',
    avatar: '/avatars/shadcn.jpg',
  },
  navMain: [
    {
      title: 'Beranda',
      url: paths.app.dashboard.getHref(),
      icon: Home,
    },
    {
      title: 'Keluarga',
      url: paths.app.family.root.getHref(),
      icon: UsersRound,
      items: [
        {
          title: 'Profil',
          url: paths.app.family.profile.root.getHref(),
        },
        {
          title: 'Anggota',
          url: paths.app.family.member.getHref(),
        },
      ],
    },
    {
      title: 'Keuangan',
      url: '#',
      icon: Banknote,
      items: [],
    },
    {
      title: 'Alat',
      url: '#',
      icon: Cog,
      items: [
        {
          title: 'Kalkulator Waris',
          url: '#',
        },
      ],
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="#">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <Command className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">Acme Inc</span>
                  <span className="truncate text-xs">Enterprise</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        {/* <NavSecondary className="mt-auto" /> */}
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}
