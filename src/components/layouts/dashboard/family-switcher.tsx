import clsx from 'clsx';
import { ChevronsUpDown, HelpCircle, Plus, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { useShallow } from 'zustand/react/shallow';

import { useUpdateUserActiveFamily } from '@/api/update-user-active-family';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { paths } from '@/config/paths';
import { roleName } from '@/config/settings';
import { useStore } from '@/lib/store';

export function FamilySwitcher() {
  const [
    isLoadingUser,
    activeFamilyId,
    familyMembers,
    familyNameDisplay,
    familyImage,
    isFamilyHead,
    familyName,
    roleInFamily,
    roleConfig,
  ] = useStore(
    useShallow((state) => [
      state.isLoadingUser,
      state.activeFamilyId,
      state.familyMembers,
      state.familyNameDisplay,
      state.familyImage,
      state.isFamilyHead,
      state.familyName,
      state.roleInFamily,
      state.roleConfig,
    ]),
  );

  const { isMobile, state } = useSidebar();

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
    return state === 'expanded' ? (
      <div className="p-2">
        <div className="bg-loading w-1/3 h-6 rounded animate-pulse mb-2"></div>
        <div className="h-12 w-full bg-loading animate-pulse rounded-sm"></div>
      </div>
    ) : (
      <div className="p-2">
        <div className="bg-loading size-8 rounded animate-pulse mb-2"></div>
      </div>
    );
  }

  // return null if userRole is not defined (user dont have family yet)
  if (!roleInFamily) return null;

  return (
    <SidebarGroup>
      <SidebarGroupLabel>{t('menus.family.root')}</SidebarGroupLabel>
      <SidebarMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <div className="text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center">
                <Avatar className="h-8 w-8 rounded-lg border border-primary">
                  <AvatarImage
                    src={familyImage}
                    alt={familyNameDisplay}
                    className="object-cover"
                  />
                  <AvatarFallback className="rounded-lg">
                    {familyName[0]}
                  </AvatarFallback>
                </Avatar>
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">
                  {t('family.family-name', { familyName: familyNameDisplay })}
                </span>
                <span className="truncate text-xs">
                  {t(
                    `general.role.${
                      roleName[roleConfig][
                        roleInFamily as keyof typeof roleName.FAMILY
                      ]
                    }`,
                  )}
                </span>
              </div>
              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            align="start"
            side={isMobile ? 'bottom' : 'right'}
            sideOffset={4}
          >
            {familyMembers.map((member) => (
              <DropdownMenuItem
                key={member.id}
                className={clsx(
                  activeFamilyId === member.familyId
                    ? 'bg-sidebar-accent hover:!bg-sidebar-accent'
                    : '',
                  'gap-2 p-2',
                )}
                onClick={() => updateUserActiveFamilyHandler(member.familyId)}
              >
                <div className="flex size-6 items-center justify-center rounded-md border">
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
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">
                    {member.family?.familyName}
                  </span>
                  <span className="truncate text-xs">
                    {t(
                      `general.role.${
                        roleName[member.family.roleConfig][
                          member.role as keyof typeof roleName.FAMILY
                        ]
                      }`,
                    )}
                  </span>
                </div>
              </DropdownMenuItem>
            ))}
            {isFamilyHead && (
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
            )}
            {!isFamilyHead && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="gap-2 p-2">
                  <div className="flex size-6 items-center justify-center rounded-md border bg-transparent">
                    <Plus className="size-4" />
                  </div>
                  <div className="text-muted-foreground font-medium">
                    Buat Keluarga
                  </div>
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenu>
    </SidebarGroup>
  );
}
