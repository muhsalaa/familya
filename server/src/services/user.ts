import { getFamilyMemberByUserAndFamilyId } from "@/repository/family-member";
import {
  getUserFamilyIds as _getUserFamilyIds,
  getUserWithFamily,
  updateUserData,
} from "@/repository/user";

export const updateUserActiveFamilyId = async (
  userId: string,
  activeFamilyId: string
) => {
  await updateUserData(userId, {
    activeFamilyId,
    updatedAt: new Date(),
  });
};

export const getUserWithFamilyData = async (userId: string) => {
  return await getUserWithFamily(userId);
};

export const getUserFamilyIds = async (userId: string) => {
  return await _getUserFamilyIds(userId);
};

export const findUserRole = async (userId: string, familyId: string) => {
  const familyMember = await getFamilyMemberByUserAndFamilyId(userId, familyId);

  return familyMember?.role || "GUEST";
};
