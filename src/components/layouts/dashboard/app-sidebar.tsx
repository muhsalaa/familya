import {
  Banknote,
  Cog,
  Command,
  Home,
  PencilRuler,
  UsersRound,
} from 'lucide-react';
import * as React from 'react';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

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
import { UserRole } from '@/types/api';

import { NavMain } from './nav-main';
// import { NavSecondary } from './nav-secondary';
import { NavUser } from './nav-user';

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { t, i18n } = useTranslation();

  const data = useMemo(
    () => ({
      navMain: [
        {
          title: t('menus.dashboard'),
          url: paths.app.dashboard.getHref(),
          icon: Home,
        },
        {
          title: t('menus.family'),
          url: paths.app.family.root.getHref(),
          icon: UsersRound,
          items: [
            {
              title: t('menus.profile'),
              url: paths.app.family.profile.root.getHref(),
            },
            {
              title: t('menus.member'),
              url: paths.app.family.member.getHref(),
            },
          ],
        },
        {
          title: 'Keuangan',
          url: '#',
          icon: Banknote,
          items: [
            {
              title: 'Pengeluaran',
              url: '#',
            },
            {
              title: 'Pemasukan',
              url: '#',
            },
            {
              title: 'Biaya Pendidikan',
              url: '#',
              roles: [UserRole.FATHER],
            },
            {
              title: 'Tabungan',
              url: '#',
              roles: [UserRole.FATHER, UserRole.MOTHER],
            },
          ],
        },
        {
          title: 'Alat',
          url: '#',
          icon: PencilRuler,
          roles: [UserRole.FATHER, UserRole.MOTHER],
          items: [
            {
              title: 'Kalkulator Waris',
              url: '#',
            },
            {
              title: 'Kalkulator Pajak',
              url: '#',
            },
            {
              title: 'PPDB',
              url: '#',
            },
          ],
        },
        {
          title: 'Pengaturan',
          url: '#',
          icon: Cog,
          roles: [UserRole.FATHER],
          items: [
            {
              title: 'Batas Akhir',
              url: '#',
            },
            {
              title: 'Keluarga',
              url: '#',
            },
          ],
        },
      ],
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [i18n.language],
  );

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
                  <span className="truncate font-semibold">Familya</span>
                  <span className="truncate text-xs">
                    {t('general.family-management')}
                  </span>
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
