import { Family } from "@/entity/family";
import { createFamily, updateFamily } from "@/repository/family";

export const createNewFamily = async (
  familyHeadId: string,
  familyName: string
) => {
  return createFamily({
    familyHeadId,
    familyName,
  });
};

export const updateFamilyData = async (
  familyId: string,
  familyData: Partial<Family>
) => {
  return updateFamily(familyId, familyData);
};
