import { UserRole } from '@/types/api';

export const actions = {
  editFamily: 'EDIT_FAMILY',
  addFamilyMember: 'ADD_FAMILY_MEMBER',
  editFamilyMember: 'EDIT_FAMILY_MEMBER',
};

export const routePermissions = {
  '/app': 'all',
  '/app/family/profile': 'all',
  '/app/family/profile/edit': [UserRole.FATHER],
  '/app/family/member': 'all',
  '/app/family/create': 'no-family',
  '/app/family/member/add': [UserRole.FATHER],
  '/app/family/member/edit': [UserRole.FATHER],
};

export const actionPermissions = {
  [actions.editFamily]: [UserRole.FATHER],
  [actions.addFamilyMember]: [UserRole.FATHER],
  [actions.editFamilyMember]: [UserRole.FATHER],
};
