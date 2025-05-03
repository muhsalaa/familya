import { createFamily } from "@/repository/family";

export const createNewFamily = async (
  familyHeadId: string,
  familyName: string
) => {
  return createFamily({
    familyHeadId,
    familyName,
  });
};
