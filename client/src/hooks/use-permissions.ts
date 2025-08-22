import { useLocation } from 'react-router';

import { routePermissions } from '@/config/permissions';
import type { UserRole } from '@/types/api';

export const usePermissions = (role: UserRole) => {
  const location = useLocation();

  const authorizedRoles =
    routePermissions[location.pathname as keyof typeof routePermissions];

  const checkRolesPermissionAccess = () => {
    if (authorizedRoles === 'all') return true;
    if (authorizedRoles === 'no-family') return !role;
    return authorizedRoles?.includes(role!);
  };

  const checkRolesPermissionAction = (roles?: ReadonlyArray<UserRole>) => {
    if (!roles) return true;
    return roles?.includes(role!);
  };

  return {
    checkRolesPermissionAccess,
    checkRolesPermissionAction,
  };
};
