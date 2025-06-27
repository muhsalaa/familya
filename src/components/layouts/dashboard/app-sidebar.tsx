import { Banknote, Cog, Home, PencilRuler, UsersRound } from 'lucide-react';
import * as React from 'react';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import FamilyaIcon from '@/assets/images/familya-logo.svg?react';
import { FamilySwitcher } from '@/components/layouts/dashboard/family-switcher';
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
    () => {
      return {
        navMain: [
          {
            title: t(paths.app.dashboard.name),
            url: paths.app.dashboard.getHref(),
            icon: Home,
          },
          {
            title: t(paths.app.family.root.name),
            url: paths.app.family.root.getHref(),
            icon: UsersRound,
            items: [
              {
                title: t(paths.app.family.profile.root.name),
                url: paths.app.family.profile.root.getHref(),
              },
              {
                title: t(paths.app.family.member.root.name),
                url: paths.app.family.member.root.getHref(),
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
      };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [i18n.language],
  );

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="pointer-events-none" size="lg">
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg">
                <FamilyaIcon className="w-8 h-8" />
              </div>
              <div className="flex flex-col gap-0.5 leading-none">
                <span className="font-medium font-roboto">Familya</span>
                <span className="text-xs text-muted-foreground">
                  {t('general.family-management')}
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <FamilySwitcher />
        <NavMain items={data.navMain} />
        {/* <NavSecondary className="mt-auto" /> */}
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}
