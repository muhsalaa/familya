import { useLocation } from 'react-router';

import { routePermissions } from '@/config/permissions';
import { useUser } from '@/hooks/use-user';
import { UserRole } from '@/types/api';

export const usePermissions = () => {
  const location = useLocation();
  const { userData, isLoading } = useUser();

  const role = userData.roleInFamily;
  const authorizedRoles =
    routePermissions[location.pathname as keyof typeof routePermissions];

  const checkRolesPermissionAccess = () => {
    if (authorizedRoles === 'all') return true;
    return authorizedRoles?.includes(role!);
  };

  const checkRolesPermissionAction = (roles?: ReadonlyArray<UserRole>) => {
    if (!roles) return true;
    return roles?.includes(role!);
  };

  return {
    userData,
    role,
    checkRolesPermissionAccess,
    checkRolesPermissionAction,
    isLoading,
  };
};
