import { Context, Next } from "hono";
import { routeRoleAccess } from "@/configs/roles-access";

/**
 * Middleware to protect routes that require authentication
 * Returns 401 if no session is found
 */
export const routeGuard = async (c: Context, next: Next) => {
  const session = c.get("session");

  if (!session) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  const routeAccessKey = `${c.req.path}-${c.req.method}`;
  const allowedRoles = routeRoleAccess[routeAccessKey];

  if (allowedRoles !== "all") {
    return c.json({ error: "Unauthorized" }, 401);
  }

  return next();
};
