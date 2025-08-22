import { and, eq } from "drizzle-orm";
import type { FamilyMember } from "@/entity/family-member";
import { db } from "@/lib/db";
import { familyMember } from "@/lib/db/schema";

export const createFamilyMember = async (
  familyMemberData: Partial<FamilyMember>
) => {
  const _familyMember = await db
    .insert(familyMember)
    .values(familyMemberData as FamilyMember)
    .returning();

  return _familyMember[0];
};

export const getFamilyMemberByUserAndFamilyId = async (
  userId: string,
  familyId: string
) => {
  return await db.query.familyMember.findFirst({
    where: and(
      eq(familyMember.userId, userId),
      eq(familyMember.familyId, familyId)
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
          email: true,
        },
      },
    },
  });
};

export const updateFamilyMember = async (
  familyMemberId: string,
  data: Partial<FamilyMember>
) => {
  return await db
    .update(familyMember)
    .set(data)
    .where(eq(familyMember.id, familyMemberId))
    .returning();
};

export const getFamilyMemberById = async (familyMemberId: string) => {
  return await db.query.familyMember.findFirst({
    where: eq(familyMember.id, familyMemberId),
  });
};

export const deleteFamilyMemberById = async (familyMemberId: string) => {
  return await db
    .delete(familyMember)
    .where(eq(familyMember.id, familyMemberId));
};
