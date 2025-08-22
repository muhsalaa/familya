import { Hono } from "hono";
import { generateSuccessResponse } from "@/helpers/response";
import type { SaveSessionType, UserType } from "@/lib/auth";
import { routeGuard } from "@/middleware/route-guard";
import {
	getUserWithFamilyData,
	updateUserActiveFamilyId,
} from "@/services/user";

export const userRoutes = new Hono<{
	Variables: {
		user: UserType;
		session: SaveSessionType;
	};
}>().use(routeGuard);

userRoutes.get("/", async (c) => {
	const session = c.get("session");

	const family = await getUserWithFamilyData(session.userId);
	return c.json(
		generateSuccessResponse({
			data: family,
			message: "User retrieved successfully",
		}),
	);
});

userRoutes.put("/change-active-family", async (c) => {
	const session = c.get("session");

	const data: { familyId: string } = await c.req.json();

	await updateUserActiveFamilyId(session.userId, data.familyId);

	return c.json(
		generateSuccessResponse({
			message: "User updated successfully",
		}),
	);
});
