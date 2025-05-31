import { type FamilyMember } from "@/entity/family-member";
import { db } from "@/lib/db";
import { familyMember } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export const createFamilyMember = async (familyMemberData: FamilyMember) => {
  await db.insert(familyMember).values(familyMemberData);
};

export const getFamilyMemberByEmail = async (email: string) => {
  return await db.query.familyMember.findMany({
    where: eq(familyMember.invitationEmail, email),
  });
};

export const getFamilyMemberByUserId = async (userId: string) => {
  return await db.query.familyMember.findMany({
    where: eq(familyMember.userId, userId),
  });
};
