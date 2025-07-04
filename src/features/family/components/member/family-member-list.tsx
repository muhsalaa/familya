import {
  ArrowsUpFromLine,
  Edit,
  MoreHorizontal,
  Trash2,
  UserRoundPen,
} from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { AppContentLoader } from '@/components/common/app-loader';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { paths } from '@/config/paths';
import { roleName } from '@/config/settings';
import { useGetFamilyMembers } from '@/features/family/api/get-family-members';
import { useStore } from '@/lib/store';
import { InvitationStatus, UserRole } from '@/types/api';

const userStatusVariant = {
  ACTIVE: 'bg-blue-500 text-white dark:bg-blue-600',
  INACTIVE: 'bg-secondary',
  BLOCKED: 'bg-destructive text-white',
  NONE: 'hidden',
  PENDING: 'bg-yellow-500 text-white dark:bg-yellow-600',
  REJECTED: 'bg-destructive text-white',
  EXPIRED: 'bg-destructive text-white',
};

export const FamilyMemberList = () => {
  const { t } = useTranslation();

  // const [open, setOpen] = React.useState(false);

  const activeFamilyId = useStore((state) => state.activeFamilyId);
  const roleConfig = useStore((state) => state.roleConfig);
  const isFamilyHead = useStore((state) => state.isFamilyHead);

  const { data: response, isLoading } = useGetFamilyMembers({
    familyId: activeFamilyId,
  });

  const handleReinvite = (e: React.MouseEvent) => {
    e.preventDefault();
    // setOpen(true);
  };

  if (isLoading) {
    return <AppContentLoader />;
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Daftar Anggota</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {response?.data?.map((member) => (
              <li
                key={member.id}
                className="flex items-center gap-2 sm:gap-8 justify-between"
              >
                <div className="flex items-center gap-2 overflow-hidden">
                  <Avatar className="size-12 md:size-16 rounded-lg border-primary">
                    <AvatarImage
                      src={member.image}
                      alt={member.name}
                      className="object-cover"
                    />
                    <AvatarFallback className="rounded-lg">
                      {member.name?.[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col overflow-hidden">
                    <span className="truncate text-sm md:text-base font-semibold">
                      {member.name}
                    </span>
                    <span className="truncate text-xs md:text-sm">
                      {member.user?.email || member.invitationEmail}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-end flex-wrap gap-2">
                  <div className="text-sm">
                    {t(
                      `general.role.${
                        roleName[roleConfig][
                          member.role as keyof typeof roleName.FAMILY
                        ]
                      }`,
                    )}
                  </div>
                  <div className="text-sm">
                    <Badge
                      className={
                        userStatusVariant[
                          (member.invitationStatus !== InvitationStatus.ACCEPTED
                            ? member.invitationStatus
                            : member.memberStatus) as keyof typeof userStatusVariant
                        ]
                      }
                    >
                      {member.invitationStatus !== InvitationStatus.ACCEPTED
                        ? t(`family.member-status.${member.invitationStatus}`)
                        : t(`family.member-status.${member.memberStatus}`)}
                    </Badge>
                  </div>{' '}
                  {member.role !== UserRole.FATHER && isFamilyHead && (
                    <AlertDialog>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-5 w-4 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                          <Link
                            to={paths.app.family.member.edit.getHref(member.id)}
                          >
                            <DropdownMenuItem>
                              <Edit /> {t('family.edit-data')}
                            </DropdownMenuItem>
                          </Link>
                          <DropdownMenuItem>
                            <UserRoundPen /> {t('family.manage-access')}
                          </DropdownMenuItem>
                          {member.invitationStatus ===
                            InvitationStatus.REJECTED ||
                            (member.invitationStatus ===
                              InvitationStatus.EXPIRED && (
                              <DropdownMenuItem asChild>
                                <AlertDialogTrigger className="w-full">
                                  <ArrowsUpFromLine /> Reinvite
                                </AlertDialogTrigger>
                              </DropdownMenuItem>
                            ))}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem asChild variant="destructive">
                            <AlertDialogTrigger className="w-full">
                              <Trash2 /> {t('family.delete-member')}
                            </AlertDialogTrigger>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            Are you absolutely sure?
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently
                            delete your account and remove your data from our
                            servers.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={handleReinvite}>
                            Continue
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </>
  );
};
