import { Hono } from "hono";
import { getUserWithFamily } from "@/services/user";
import { SaveSessionType, UserType } from "@/lib/auth";
import { routeGuard } from "@/middleware/route-guard";

export const userRoutes = new Hono<{
  Variables: {
    user: UserType;
    session: SaveSessionType;
  };
}>().use(routeGuard);

userRoutes.get("/with-family", async (c) => {
  const session = c.get("session");

  const family = await getUserWithFamily(session.userId);
  return c.json(family);
});
