import { Hono } from "hono";
import { SaveSessionType, UserType } from "@/lib/auth";
import { routeGuard } from "@/middleware/route-guard";
import { updateFamilyData } from "@/services/family";
import {
  string,
  object,
  pipe,
  minLength,
  length,
  regex,
  union,
  literal,
  safeParse,
  flatten,
  maxLength,
  array,
  url,
} from "valibot";
import {
  generateErrorResponse,
  generateSuccessResponse,
} from "@/helpers/response";
import { statusCode } from "@/configs/reqres";
import { actions } from "@/configs/locale";
import { trimData } from "@/utils/data";
import { familyRole } from "@/configs/roles-access";
import { authorizeUser } from "@/services/auth";

export const familyRoutes = new Hono<{
  Variables: {
    user: UserType;
    session: SaveSessionType;
  };
}>().use(routeGuard);

familyRoutes.put("/:id", async (c) => {
  const familyId = c.req.param("id");
  const session = c.get("session");

  /**
   * AUTHORIZATION
   */
  const authorized = await authorizeUser({
    roles: [familyRole.father, familyRole.admin],
    familyId,
    userId: session.userId,
  });

  if (!authorized) {
    return c.json(
      generateErrorResponse({
        code: statusCode.forbidden,
      }),
      statusCode.forbidden
    );
  }

  /**
   * VALIDATION
   */
  const lang = c.get("language") as "en" | "id";

  const FamilyInputSchema = object({
    familyName: pipe(
      string(),
      minLength(1, actions.validation.required("familyName", lang)),
      maxLength(120, actions.validation.maxLength(120, "familyName", lang))
    ),
    familyVision: pipe(
      string(),
      maxLength(500, actions.validation.maxLength(500, "familyVision", lang))
    ),
    familyMission: pipe(
      string(),
      maxLength(2500, actions.validation.maxLength(2500, "familyMission", lang))
    ),
    homeAddress: pipe(
      string(),
      maxLength(500, actions.validation.maxLength(500, "homeAddress", lang))
    ),
    postalCode: union([
      pipe(
        string(),
        length(5, actions.validation.length(5, "postalCode", lang)),
        regex(/^\d+$/, actions.validation.regex("postalCode", lang))
      ),
      literal(""),
    ]),
    familyImage: pipe(
      string(),
      url(),
      maxLength(1000, actions.validation.maxLength(1000, "familyImage", lang))
    ),
    importantNumbers: pipe(
      array(
        object({
          title: pipe(
            string(),
            minLength(1, actions.validation.required("title", lang)),
            maxLength(120, actions.validation.maxLength(120, "title", lang))
          ),
          value: pipe(
            string(),
            regex(/^[^<>&'"]*$/, actions.validation.regex("value", lang)),
            minLength(1, actions.validation.required("value", lang)),
            maxLength(200, actions.validation.maxLength(200, "value", lang))
          ),
        })
      ),
      maxLength(
        12,
        actions.validation.maxLengthArray(12, "importantNumbers", lang)
      )
    ),
  });

  const body = await c.req.json();

  const validatedBody = safeParse(FamilyInputSchema, body);

  if (!validatedBody.success) {
    const issues = flatten(validatedBody.issues);
    const error = generateErrorResponse({
      issues: issues.nested,
      code: statusCode.validationError,
    });

    return c.json(error, statusCode.validationError);
  }

  /**
   * CLEANING
   */
  const cleanedData = trimData(validatedBody.output);

  /**
   * DATABASE TRANSACTION
   */
  try {
    await updateFamilyData(familyId, cleanedData);
    return c.json(
      generateSuccessResponse({ message: "Family updated successfully" }),
      statusCode.success
    );
  } catch (error) {
    return c.json(
      generateErrorResponse({
        code: statusCode.internalError,
      }),
      statusCode.internalError
    );
  }
});
