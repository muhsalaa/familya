import { Family } from "@/entity/family";
import { db } from "@/lib/db";
import { family } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export const createFamily = async (familyData: Family) => {
  const _family = await db.insert(family).values(familyData).returning();

  return _family[0];
};

export const getFamily = async (familyId: string) => {
  return db.query.family.findFirst({
    where: eq(family.id, familyId),
  });
};
