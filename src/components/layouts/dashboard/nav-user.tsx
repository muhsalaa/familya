import {
  BadgeCheck,
  ChevronsUpDown,
  LogOut,
  // Sparkles,
  // HelpCircle,
  Send,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { useShallow } from 'zustand/react/shallow';

import { useUpdateUserActiveFamily } from '@/api/user';
import { LanguageToggle } from '@/components/layouts/dashboard/language-toggle';
import { ModeToggle } from '@/components/layouts/dashboard/mode-toggle';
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
// import {
//   Tooltip,
//   TooltipContent,
//   TooltipProvider,
//   TooltipTrigger,
// } from '@/components/ui/tooltip';
import { paths } from '@/config/paths';
import { signOut } from '@/lib/auth';
import { useStore } from '@/lib/store';

export function NavUser() {
  const [
    isLoadingUser,
    activeFamilyId,
    familyMembers,
    familyNameDisplay,
    familyImage,
    name,
    // isFamilyHead,
    familyName,
  ] = useStore(
    useShallow((state) => [
      state.isLoadingUser,
      state.activeFamilyId,
      state.familyMembers,
      state.familyNameDisplay,
      state.familyImage,
      state.name,
      // state.isFamilyHead,
      state.familyName,
    ]),
  );

  const { isMobile } = useSidebar();

  const { t } = useTranslation();

  const { mutateAsync: updateUserActiveFamily } = useUpdateUserActiveFamily();
  const navigate = useNavigate();

  const updateUserActiveFamilyHandler = async (familyId: string) => {
    if (familyId !== activeFamilyId) {
      await updateUserActiveFamily(familyId);
      navigate(paths.app.root.getHref());
    }
  };

  if (isLoadingUser) {
    return (
      <div className="h-12 w-full bg-loading animate-pulse rounded-sm"></div>
    );
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarImage
                  src={familyImage}
                  alt={familyNameDisplay}
                  className="object-cover"
                />
                <AvatarFallback className="rounded-lg">
                  {familyName?.[0]}
                </AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">
                  {t('family.family-name', { familyName: familyNameDisplay })}
                </span>
                <span className="truncate text-xs">{name}</span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
            side={isMobile ? 'bottom' : 'right'}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-xs text-muted-foreground">
                {t('menus.family')}
              </DropdownMenuLabel>
              <div className="flex flex-col gap-1">
                {familyMembers?.map((member) => (
                  <DropdownMenuItem
                    className={
                      activeFamilyId === member.familyId
                        ? 'bg-sidebar-accent hover:!bg-sidebar-accent'
                        : ''
                    }
                    key={member.id}
                    onClick={() => {
                      updateUserActiveFamilyHandler(member.familyId);
                    }}
                  >
                    <Avatar className="h-8 w-8 rounded-lg">
                      <AvatarImage
                        src={member.family?.familyImage}
                        alt={member.family?.familyName}
                        className="object-cover"
                      />
                      <AvatarFallback className="rounded-lg">
                        {member.family?.familyName[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-semibold">
                        {member.family?.familyName}
                      </span>
                      <span className="truncate text-xs">{member.role}</span>
                    </div>
                  </DropdownMenuItem>
                ))}
              </div>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-xs text-muted-foreground">
                {t('general.theme')}
              </DropdownMenuLabel>
              <ModeToggle />
            </DropdownMenuGroup>
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-xs text-muted-foreground">
                {t('general.language')}
              </DropdownMenuLabel>
              <LanguageToggle />
            </DropdownMenuGroup>
            {/* {isFamilyHead && (
              <>
                <DropdownMenuSeparator />
                <div className="flex items-center w-full">
                  <DropdownMenuItem className="w-full">
                    <Sparkles className="mr-2" />
                    {t('general.upgrade-to-pro')}
                  </DropdownMenuItem>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <HelpCircle className="mx-2 flex-shrink-0 size-4 text-muted-foreground hover:text-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <div>
                          <p className="font-medium text-xs">
                            {t('general.pro-benefits')}
                          </p>
                          <ul className="list-disc pl-4 text-xs">
                            <li>Unlimited family members</li>
                            <li>Advanced asset tracking</li>
                            <li>Priority support</li>
                            <li>Custom reports</li>
                          </ul>
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </>
            )} */}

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
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => signOut()}>
              <LogOut />
              {t('general.log-out')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
