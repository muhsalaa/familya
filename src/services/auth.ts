import { Context } from "hono";
import { auth } from "@/lib/auth";
import { findUserRole } from "./family-member";

export const authService = (c: Context) => auth.handler(c.req.raw);

export const authorizeUser = async (config: {
  roles: string[];
  familyId: string;
  userId: string;
}) => {
  const rolesInFamily = await findUserRole(config.userId, config.familyId);

  return config.roles.includes(rolesInFamily);
};
