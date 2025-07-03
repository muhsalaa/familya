import { eq } from "drizzle-orm";
import type { Family } from "@/entity/family";
import { db } from "@/lib/db";
import { family } from "@/lib/db/schema";

export const createFamily = async (familyData: Partial<Family>) => {
  const _family = await db
    .insert(family)
    .values(familyData as Family)
    .returning();

  return _family[0];
};

export const getFamily = async (familyId: string) => {
  return db.query.family.findFirst({
    where: eq(family.id, familyId),
  });
};

export const getFamilyByHeadId = async (familyHeadId: string) => {
  return db.query.family.findFirst({
    where: eq(family.familyHeadId, familyHeadId),
  });
};

export const updateFamily = async (
  familyId: string,
  familyData: Partial<Family>
) => {
  await db.update(family).set(familyData).where(eq(family.id, familyId));
};
