import { User } from "@/entity/user";
import { getUserWithFamily, updateUserData } from "@/repository/user";

export const updateUser = async (userId: string, userData: Partial<User>) => {
  await updateUserData(userId, userData);
};

export const getUserWithFamilyData = async (userId: string) => {
  return getUserWithFamily(userId);
};
