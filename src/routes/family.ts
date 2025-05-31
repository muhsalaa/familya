import { Hono } from "hono";
import { SaveSessionType, UserType } from "@/lib/auth";
import { routeGuard } from "@/middleware/route-guard";
import { updateFamilyData } from "@/services/family";

export const familyRoutes = new Hono<{
  Variables: {
    user: UserType;
    session: SaveSessionType;
  };
}>().use(routeGuard);

familyRoutes.put("/:id", async (c) => {
  const familyId = c.req.param("id");
  const body = await c.req.json();

  await updateFamilyData(familyId, body);

  return c.json({ message: "Family updated successfully" });
});
