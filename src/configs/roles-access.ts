import { familyRoleEnum } from "@/lib/db/schema";

export const familyRole = {
  father: familyRoleEnum.enumValues[0],
  mother: familyRoleEnum.enumValues[1],
  children: familyRoleEnum.enumValues[2],
  admin: familyRoleEnum.enumValues[3],
  superAdmin: familyRoleEnum.enumValues[4],
  member: familyRoleEnum.enumValues[5],
};

export const routeRoleAccess: Record<string, string[] | "all"> = {
  "/api/user-GET": "all",
  "/api/user-PUT": "all",
  "/api/family-PUT": [familyRole.father, familyRole.superAdmin],
};
