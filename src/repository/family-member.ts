import { and, eq } from "drizzle-orm";
import type { FamilyMember } from "@/entity/family-member";
import { db } from "@/lib/db";
import { familyMember } from "@/lib/db/schema";

export const createFamilyMember = async (familyMemberData: FamilyMember) => {
	await db.insert(familyMember).values(familyMemberData);
};

export const getFamilyMemberByEmail = async (email: string) => {
	return await db.query.familyMember.findMany({
		where: eq(familyMember.invitationEmail, email),
	});
};

export const getFamilyMemberByUserAndFamilyId = async (
	userId: string,
	familyId: string,
) => {
	return await db.query.familyMember.findFirst({
		where: and(
			eq(familyMember.userId, userId),
			eq(familyMember.familyId, familyId),
		),
	});
};

export const getFamilyMembers = async (familyId: string) => {
	return await db.query.familyMember.findMany({
		where: eq(familyMember.familyId, familyId),
		with: {
			user: {
				columns: {
					id: true,
					name: true,
					email: true,
				},
			},
		},
	});
};
