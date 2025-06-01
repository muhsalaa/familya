import { getUserWithFamily, updateUserData } from "@/repository/user";

export const updateUserActiveFamilyId = async (
  userId: string,
  activeFamilyId: string
) => {
  await updateUserData(userId, {
    activeFamilyId,
  });
};

export const getUserWithFamilyData = async (userId: string) => {
  return getUserWithFamily(userId);
};
