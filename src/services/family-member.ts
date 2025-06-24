import { familyRole } from "@/configs/roles-access";
import {
	createFamilyMember as _createFamilyMember,
	getFamilyMemberByEmail,
	getFamilyMembers,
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

export const createFamilyMember = async (familyId: string, userId: string) => {
	await _createFamilyMember({
		familyId,
		userId,
		role: familyRole.father,
		invitationStatus: "ACCEPTED",
		invitationExpiry: new Date(),
	});
};

export const getFamilyMembersByFamilyId = async (familyId: string) => {
	const familyMembers = await getFamilyMembers(familyId);

	return familyMembers;
};
