import {
  CircleOff,
  Edit,
  MoreHorizontal,
  Trash2,
  UserRoundPen,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { AppContentLoader } from '@/components/common/app-loader';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
import { UserRole } from '@/types/api';

export const FamilyMemberList = () => {
  const { t } = useTranslation();

  const activeFamilyId = useStore((state) => state.activeFamilyId);
  const roleConfig = useStore((state) => state.roleConfig);
  const isFamilyHead = useStore((state) => state.isFamilyHead);

  const { data: response, isLoading } = useGetFamilyMembers({
    familyId: activeFamilyId,
  });

  if (isLoading) {
    return <AppContentLoader />;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Daftar Anggota</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {response?.data?.map((member) => (
            <li
              key={member.id}
              className="flex items-center gap-2 justify-between"
            >
              <div className="flex items-center gap-2">
                <Avatar className="size-12 md:size-16 rounded-lg border-primary">
                  <AvatarImage
                    src={member.image}
                    alt={member.user?.name}
                    className="object-cover"
                  />
                  <AvatarFallback className="rounded-lg">
                    {member.user?.name?.[0]}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="truncate text-sm md:text-base font-semibold">
                    {member.user?.name}
                  </span>
                  <span className="truncate text-xs md:text-sm">
                    {member.user?.email}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-10">
                <div className="text-sm mr-auto hidden md:block">
                  {t(
                    `general.role.${
                      roleName[roleConfig][
                        member.role as keyof typeof roleName.FAMILY
                      ]
                    }`,
                  )}
                </div>
                {member.role !== UserRole.FATHER && isFamilyHead && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                      <Link
                        to={paths.app.family.member.edit.getHref(member.id)}
                      >
                        <DropdownMenuItem>
                          <Edit /> Edit Data
                        </DropdownMenuItem>
                      </Link>
                      <DropdownMenuItem>
                        <UserRoundPen /> Change Role
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <CircleOff /> Block Member
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem variant="destructive">
                        <Trash2 /> Delete Member
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
                {member.role === UserRole.FATHER && isFamilyHead && (
                  <div className="h-8 w-8"></div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};
