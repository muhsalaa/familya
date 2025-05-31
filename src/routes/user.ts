import { Hono } from "hono";
import { getUserWithFamilyData, updateUser } from "@/services/user";
import { SaveSessionType, UserType } from "@/lib/auth";
import { routeGuard } from "@/middleware/route-guard";
import { User } from "@/entity/user";

export const userRoutes = new Hono<{
  Variables: {
    user: UserType;
    session: SaveSessionType;
  };
}>().use(routeGuard);

userRoutes.get("/", async (c) => {
  const session = c.get("session");

  const family = await getUserWithFamilyData(session.userId);
  return c.json(family);
});

userRoutes.put("/", async (c) => {
  const session = c.get("session");

  const data: Partial<User> = await c.req.json();

  await updateUser(session.userId, data);
  return c.json({ message: "User updated successfully" });
});
