import {
  IFamily,
  IFamilyMember,
  IUser,
  RoleConfig,
  UserRole,
} from '@/types/api';
import { SliceType } from '@/types/zustand';

type State = {
  name: string;
  email: string;
  avatar: string;
  familyName: string;
  familyNameDisplay: string;
  familyImage: string;
  familyMembers: IFamilyMember[];
  importantNumbers: Array<{ title: string; value: string }>;
  familyVision: string;
  familyMission: string;
  familyHeadName: string;
  homeAddress: string;
  postalCode: string;
  activeFamilyId: string;
  family: IFamily | null;
  isFamilyHead: boolean;
  roleInFamily: UserRole;
  roleConfig: RoleConfig;
  memberImage: string;
};

type Actions = {
  setUserData: (userData: IUser) => void;
};

export type UserSlice = State & Actions;

export const createUserSlice: SliceType<UserSlice> = (set) => ({
  name: '',
  email: '',
  avatar: '',
  familyName: '',
  familyNameDisplay: '',
  familyImage: '',
  familyMembers: [],
  familyVision: '',
  familyMission: '',
  familyHeadName: '',
  importantNumbers: [],
  homeAddress: '',
  postalCode: '',
  activeFamilyId: '',
  family: null,
  isFamilyHead: false,
  roleInFamily: UserRole.CHILDREN,
  roleConfig: RoleConfig.GENERAL,
  memberImage: '',
  setUserData: (userData: IUser) => {
    const importantNumbers = userData.family?.importantNumbers;

    set({
      name: userData.name,
      email: userData.email,
      avatar: userData.image || '',
      familyName: userData.family?.familyName,
      familyNameDisplay: userData.family?.familyName,
      familyImage: userData.family?.familyImage || '',
      familyMembers: userData.familyMembers || [],
      familyVision: userData.family?.familyVision || '',
      familyMission: userData.family?.familyMission || '',
      familyHeadName: userData.family?.head.name,
      importantNumbers:
        Array.isArray(importantNumbers) && importantNumbers.length > 0
          ? importantNumbers
          : [],
      homeAddress: userData.family?.homeAddress || '',
      postalCode: userData.family?.postalCode || '',
      activeFamilyId: userData.activeFamilyId || '',
      family: userData.family || null,
      isFamilyHead: [UserRole.FATHER, UserRole.SUPER_ADMIN].includes(
        userData.familyMembers?.find(
          (member) => member.familyId === userData.activeFamilyId,
        )?.role as UserRole,
      ),
      roleInFamily: userData.familyMembers?.find(
        (member) => member.familyId === userData.activeFamilyId,
      )?.role,
      roleConfig: userData.family?.roleConfig,
      memberImage: userData.familyMembers?.find(
        (member) => member.familyId === userData.activeFamilyId,
      )?.image,
    });
  },
});

// {
//   "id": "9c554741-cf3d-4b64-8dd5-8089c49e7632",
//   "name": "Hehe Mantaop",
//   "email": "muhsalaa@gmail.com",
//   "emailVerified": true,
//   "image": null,
//   "password": null,
//   "activeFamilyId": "1a0fd768-c7fb-48cd-a235-78fb7abf1122",
//   "createdAt": "2025-05-01T09:57:11.978Z",
//   "updatedAt": "2025-05-01T09:57:11.978Z",
//   "family": {
//     "id": "1a0fd768-c7fb-48cd-a235-78fb7abf1122",
//     "familyHeadId": "9c554741-cf3d-4b64-8dd5-8089c49e7632",
//     "familyName": "Mantaop",
//     "familyVision": null,
//     "familyMission": null,
//     "familyImage": null,
//     "homeAddress": null,
//     "createdAt": "2025-05-01T09:57:12.617Z",
//     "updatedAt": "2025-05-01T09:57:12.617Z"
//   },
//   "familyMembers": [
//     {
//       "id": "e236801a-bade-4d68-aaf6-24a9a5bb3a8d",
//       "familyId": "1a0fd768-c7fb-48cd-a235-78fb7abf1122",
//       "userId": "9c554741-cf3d-4b64-8dd5-8089c49e7632",
//       "role": "FATHER",
//       "invitationStatus": "ACCEPTED",
//       "invitationEmail": null,
//       "invitationExpiry": "2025-05-01T09:57:12.610Z",
//       "createdAt": "2025-05-01T09:57:12.779Z",
//       "updatedAt": "2025-05-01T09:57:12.779Z",
//       "family": {
//         "familyName": "Mantaop",
//         "familyImage": null
//       }
//     }
//   ]
// }
