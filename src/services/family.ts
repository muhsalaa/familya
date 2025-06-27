import type { Family } from "@/entity/family";
import {
  createFamily,
  getFamilyByHeadId,
  updateFamily,
} from "@/repository/family";

export const createNewFamily = async (familyData: {
  familyHeadId: string;
  familyName: string;
  homeAddress: string;
  postalCode: string;
  familyImage: string;
}) => {
  return createFamily(familyData);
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
    updatedAt: new Date(),
  });
};

export const getFamilyDataByFamilyHeadId = async (familyHeadId: string) => {
  return getFamilyByHeadId(familyHeadId);
};
