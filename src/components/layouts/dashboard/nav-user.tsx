import { BadgeCheck, ChevronsUpDown, LogOut, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useShallow } from 'zustand/react/shallow';

import { LanguageToggle } from '@/components/layouts/dashboard/language-toggle';
import { ThemeToggle } from '@/components/layouts/dashboard/theme-toggle';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import { signOut } from '@/lib/auth';
import { useStore } from '@/lib/store';

export function NavUser() {
  const [isLoadingUser, memberImage, name, email, roleInFamily] = useStore(
    useShallow((state) => [
      state.isLoadingUser,
      state.memberImage,
      state.name,
      state.email,
      state.roleInFamily,
    ]),
  );

  const { isMobile } = useSidebar();

  const { t } = useTranslation();

  if (isLoadingUser && !name) {
    return (
      <div className="h-12 w-full bg-loading animate-pulse rounded-sm"></div>
    );
  }

  // return null if userRole is not defined (user dont have family yet)
  if (!roleInFamily)
    return (
      <SidebarMenuButton
        tooltip={t('general.log-out')}
        onClick={() => signOut()}
      >
        <LogOut />
        {t('general.log-out')}
      </SidebarMenuButton>
    );

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="h-8 w-8 rounded-lg border border-primary">
                <AvatarImage
                  src={memberImage}
                  alt={name}
                  className="object-cover"
                />
                <AvatarFallback className="rounded-lg">
                  {name?.[0]}
                </AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">{name}</span>
                <span className="truncate text-xs">{email}</span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-[--radix-dropdown-menu-trigger-width] min-w-48 rounded-lg"
            side={isMobile ? 'bottom' : 'right'}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-xs text-muted-foreground">
                {t('general.theme')}
              </DropdownMenuLabel>
              <ThemeToggle />
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-xs text-muted-foreground">
                {t('general.language')}
              </DropdownMenuLabel>
              <LanguageToggle />
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <BadgeCheck />
                {t('menus.account')}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Send />
                {t('menus.feedback')}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => signOut()}>
                <LogOut />
                {t('general.log-out')}
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
