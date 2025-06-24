import { getFamilyMemberByUserAndFamilyId } from "@/repository/family-member";
import {
	getUserActiveFamilyId as _getUserActiveFamilyId,
	getUserWithFamily,
	updateUserData,
} from "@/repository/user";

export const updateUserActiveFamilyId = async (
	userId: string,
	activeFamilyId: string,
) => {
	await updateUserData(userId, {
		activeFamilyId,
	});
};

export const getUserWithFamilyData = async (userId: string) => {
	return await getUserWithFamily(userId);
};

export const getUserActiveFamilyId = async (userId: string) => {
	return await _getUserActiveFamilyId(userId);
};

export const findUserRole = async (userId: string, familyId: string) => {
	const familyMember = await getFamilyMemberByUserAndFamilyId(userId, familyId);

	return familyMember?.role || "GUEST";
};
