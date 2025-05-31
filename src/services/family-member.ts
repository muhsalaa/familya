import {
  createFamilyMember,
  getFamilyMemberByEmail,
  getFamilyMemberByUserId,
} from "@/repository/family-member";
import { getUserActiveFamilyId } from "@/repository/user";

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
    role: "FATHER",
    invitationStatus: "ACCEPTED",
    invitationExpiry: new Date(),
  });
};

export const findUserRole = async (userId: string) => {
  const user = await getUserActiveFamilyId(userId);
  const familyMembers = await getFamilyMemberByUserId(userId);

  return (
    familyMembers?.find((member) => member.familyId === user?.activeFamilyId)
      ?.role || "GUEST"
  );
};
