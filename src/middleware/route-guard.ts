import { Context, Next } from "hono";

/**
 * Middleware to protect routes that require authentication
 * Returns 401 if no session is found
 */
export const routeGuard = async (c: Context, next: Next) => {
  const session = c.get("session");

  if (!session) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  return next();
};
