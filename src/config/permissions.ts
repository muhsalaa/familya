import { UserRole } from '@/types/api';

export const actions = {
  editFamily: 'EDIT_FAMILY',
  addFamilyMember: 'ADD_FAMILY_MEMBER',
  editFamilyMember: 'EDIT_FAMILY_MEMBER',
};

export const routePermissions = {
  '/app': 'all',
  '/app/family/profile': 'all',
  '/app/family/profile/edit': [UserRole.FATHER, UserRole.SUPER_ADMIN],
  '/app/family/member': 'all',
  '/app/family/create': 'all',
  '/app/family/member/add': [UserRole.FATHER, UserRole.SUPER_ADMIN],
  '/app/family/member/edit': [UserRole.FATHER, UserRole.SUPER_ADMIN],
};

export const actionPermissions = {
  [actions.editFamily]: [UserRole.FATHER, UserRole.SUPER_ADMIN],
  [actions.addFamilyMember]: [UserRole.FATHER, UserRole.SUPER_ADMIN],
  [actions.editFamilyMember]: [UserRole.FATHER, UserRole.SUPER_ADMIN],
};
