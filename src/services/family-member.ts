import { familyRole } from "@/configs/roles-access";
import {
  createFamilyMember,
  getFamilyMemberByEmail,
  getFamilyMemberByUserAndFamilyId,
} from "@/repository/family-member";

export const checkUserInvitation = async (email: string) => {
  const invitation = await getFamilyMemberByEmail(email);

  if (!invitation[0]) {
    return false;
  }

  if (
    invitation[0].invitationStatus === "PENDING" &&
    invitation[0].invitationExpiry > new Date()
  ) {
    return true;
  }

  return false;
};

export const createNewUserFamilyMember = async (
  familyId: string,
  userId: string
) => {
  await createFamilyMember({
    familyId,
    userId,
    role: familyRole.father,
    invitationStatus: "ACCEPTED",
    invitationExpiry: new Date(),
  });
};

export const findUserRole = async (userId: string, familyId: string) => {
  const familyMember = await getFamilyMemberByUserAndFamilyId(userId, familyId);

  return familyMember?.role || "GUEST";
};
