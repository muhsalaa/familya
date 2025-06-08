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
  return updateFamily(familyId, {
    familyName: familyData.familyName,
    familyVision: familyData.familyVision,
    familyMission: familyData.familyMission,
    homeAddress: familyData.homeAddress,
    postalCode: familyData.postalCode,
    familyImage: familyData.familyImage,
    importantNumbers: familyData.importantNumbers,
  });
};
