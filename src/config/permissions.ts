import { UserRole } from '@/types/api';

export const actions = {
  editFamily: 'EDIT_FAMILY',
};

export const routePermissions = {
  '/app': 'all',
  '/app/family/profile': 'all',
  '/app/family/profile/edit': [UserRole.FATHER, UserRole.SUPER_ADMIN],
  '/app/family/member': 'all',
};

export const actionPermissions = {
  [actions.editFamily]: [UserRole.FATHER, UserRole.SUPER_ADMIN],
};
