import { Hono } from "hono";
import { SaveSessionType, UserType } from "@/lib/auth";
import { routeGuard } from "@/middleware/route-guard";
import { updateFamilyData } from "@/services/family";
import {
  string,
  object,
  InferOutput,
  pipe,
  minLength,
  length,
  regex,
  union,
  literal,
  safeParse,
  flatten,
} from "valibot";
import {
  generateErrorResponse,
  generateSuccessResponse,
} from "@/helpers/response";
import { errorConfigs, statusCode } from "@/configs/reqres";

export const familyRoutes = new Hono<{
  Variables: {
    user: UserType;
    session: SaveSessionType;
  };
}>().use(routeGuard);

familyRoutes.put("/:id", async (c) => {
  const FamilyInputSchema = object({
    familyName: pipe(string(), minLength(1)),
    familyVision: string(),
    familyMission: string(),
    homeAddress: string(),
    postalCode: union([pipe(string(), length(5), regex(/^\d+$/)), literal("")]),
    familyImage: string(),
  });
  const familyId = c.req.param("id");
  const body = await c.req.json();

  const validatedBody = safeParse(FamilyInputSchema, body);

  if (!validatedBody.success) {
    const issues = flatten(validatedBody.issues);
    const error = generateErrorResponse({
      issues: issues.nested,
      ...errorConfigs.validationError,
    });

    return c.json(error, statusCode.validationError);
  }

  await updateFamilyData(familyId, validatedBody.output);

  return c.json(
    generateSuccessResponse({ message: "Family updated successfully" }),
    statusCode.success
  );
});
