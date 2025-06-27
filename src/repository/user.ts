import { eq } from "drizzle-orm";
import type { User } from "@/entity/user";
import { db } from "@/lib/db";
import { user } from "@/lib/db/schema";

export const updateUserData = async (
  userId: string,
  userData: Partial<User>
) => {
  await db.update(user).set(userData).where(eq(user.id, userId));
};

export const getUserWithFamily = async (userId: string) => {
  return db.query.user.findFirst({
    where: eq(user.id, userId),
    with: {
      family: {
        with: {
          head: {
            columns: {
              id: true,
              name: true,
            },
          },
        },
      },
      familyMembers: {
        with: {
          family: {
            columns: {
              familyName: true,
              familyImage: true,
              roleConfig: true,
            },
          },
        },
        orderBy: (familyMember, { asc }) => [asc(familyMember.createdAt)],
      },
    },
  });
};

export const getUserFamilyIds = async (userId: string) => {
  return db.query.user.findFirst({
    where: eq(user.id, userId),
    columns: {
      activeFamilyId: true,
      headOfFamilyId: true,
    },
  });
};
