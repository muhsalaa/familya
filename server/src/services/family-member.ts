import {
  type FamilyMember,
  InvitationStatus,
  MemberStatus,
} from "@/entity/family-member";

import {
  createFamilyMember as _createFamilyMember,
  deleteFamilyMemberById,
  getFamilyMemberById,
  getFamilyMembers,
  updateFamilyMember,
} from "@/repository/family-member";
import type { FamilyMemberInputData } from "@/schema/family";
import { getFamily } from "@/repository/family";
import { sendInvitationEmail } from "@/helpers/email";
import { APP_CONSTANTS } from "@/configs/constants";

export const createFamilyMember = async (data: Partial<FamilyMember>) => {
  await _createFamilyMember({
    ...data,
    invitationStatus: InvitationStatus.ACCEPTED,
    invitationExpiry: new Date(),
  });
};

export const getFamilyMembersByFamilyId = async (familyId: string) => {
  const familyMembers = await getFamilyMembers(familyId);

  return familyMembers;
};

export const createFamilyMemberInvitation = async (
  familyId: string,
  memberData: FamilyMemberInputData,
  lang: "id" | "en"
) => {
  // Check pending invitations limit
  const familyMembers = await getFamilyMembers(familyId);

  const pendingInvitationsCount = familyMembers.filter(
    (member) => member.invitationStatus === InvitationStatus.PENDING
  ).length;

  if (pendingInvitationsCount >= APP_CONSTANTS.MAX_PENDING_INVITATIONS) {
    throw new Error("FAMILY_MEMBER_INVITATION_LIMIT_REACHED");
  }

  // Check if email already invited
  if (
    familyMembers.some((member) => member.invitationEmail === memberData.email)
  ) {
    throw new Error("EMAIL_ALREADY_INVITED");
  }

  // create family member
  const exp =
    Math.floor(Date.now() / 1000) +
    APP_CONSTANTS.INVITATION_EXPIRY_HOURS * 60 * 60;
  const familyMember = await _createFamilyMember({
    familyId,
    name: memberData.name,
    role: memberData.role,
    phoneNumber: memberData.phoneNumber,
    image: memberData.image,
    dateOfBirth: new Date(memberData.dateOfBirth),
    invitationStatus: InvitationStatus.PENDING,
    invitationExpiry: new Date(exp * 1000),
    invitationEmail: memberData.email,
    memberStatus: MemberStatus.NONE,
  });

  // get family name
  const family = await getFamily(familyId);

  // send invitation
  await sendInvitationEmail({
    email: memberData.email,
    familyMemberId: familyMember?.id as string,
    familyName: family?.familyName || "",
    familyId,
    lang,
    exp,
  });
};

export const reinviteFamilyMember = async (
  familyId: string,
  lang: "id" | "en",
  familyMemberId: string
) => {
  const exp =
    Math.floor(Date.now() / 1000) +
    APP_CONSTANTS.INVITATION_EXPIRY_HOURS * 60 * 60;

  const familyMember = await getFamilyMemberById(familyMemberId);

  if (!familyMember) {
    throw new Error("FAMILY_MEMBER_NOT_FOUND");
  }

  if (familyMember.reinviteCount >= APP_CONSTANTS.MAX_REINVITE_COUNT) {
    throw new Error("REINVITE_LIMIT_REACHED");
  }

  if (
    familyMember.invitationStatus === InvitationStatus.EXPIRED ||
    familyMember.invitationStatus === InvitationStatus.ACCEPTED ||
    familyMember.invitationExpiry
      ? new Date(familyMember.invitationExpiry as Date) < new Date()
      : false
  ) {
    throw new Error("FAMILY_MEMBER_NOT_PENDING");
  }

  // get family name
  const family = await getFamily(familyId);

  // send invitation
  await sendInvitationEmail({
    email: familyMember.invitationEmail as string,
    familyMemberId,
    familyName: family?.familyName || "",
    familyId,
    lang,
    exp,
  });

  await updateFamilyMember(familyMemberId, {
    invitationStatus: InvitationStatus.PENDING,
    invitationExpiry: new Date(exp * 1000),
    reinviteCount: familyMember.reinviteCount + 1,
  });
};

export const deleteFamilyMember = async (familyMemberId: string) => {
  await deleteFamilyMemberById(familyMemberId);
};
