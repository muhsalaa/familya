import { User } from "@/entity/user";
import { getUserWithFamilyData, updateUserData } from "@/repository/user";

export const updateUser = async (userId: string, userData: Partial<User>) => {
  await updateUserData(userId, userData);
};

export const getUserWithFamily = async (userId: string) => {
  return getUserWithFamilyData(userId);
};
