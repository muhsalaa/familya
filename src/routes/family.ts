import { Hono } from "hono";
import {
  array,
  length,
  literal,
  maxLength,
  minLength,
  object,
  pipe,
  regex,
  safeParse,
  string,
  union,
  url,
} from "valibot";
import { statusCode } from "@/configs/reqres";
import { familyRole } from "@/configs/roles-access";
import {
  generateErrorResponse,
  generateSuccessResponse,
} from "@/helpers/response";
import type { SaveSessionType, UserType } from "@/lib/auth";
import { routeGuard } from "@/middleware/route-guard";
import { authorizeUser } from "@/services/auth";
import { createNewFamily, updateFamilyData } from "@/services/family";
import {
  createFamilyMember,
  getFamilyMembersByFamilyId,
} from "@/services/family-member";
import { getUserFamilyIds, updateUserActiveFamilyId } from "@/services/user";
import { trimData } from "@/utils/data";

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
    roles: [familyRole.father],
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

  const FamilyInputSchema = object({
    familyName: pipe(string(), minLength(1), maxLength(120)),
    familyVision: pipe(string(), maxLength(500)),
    familyMission: pipe(string(), maxLength(20000)),
    homeAddress: pipe(string(), maxLength(500)),
    postalCode: union([pipe(string(), length(5), regex(/^\d+$/)), literal("")]),
    familyImage: pipe(string(), url(), maxLength(1000)),
    importantNumbers: pipe(
      array(
        object({
          title: pipe(string(), minLength(1), maxLength(120)),
          value: pipe(
            string(),
            regex(/^[^<>&'"]*$/),
            minLength(1),
            maxLength(200)
          ),
        })
      ),
      maxLength(12)
    ),
  });

  const body = await c.req.json();

  const validatedBody = safeParse(FamilyInputSchema, body);

  if (!validatedBody.success) {
    const error = generateErrorResponse({
      issues: validatedBody.issues,
      code: statusCode.validationError,
      type: "validation",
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
  } catch (_) {
    return c.json(
      generateErrorResponse({
        code: statusCode.internalError,
      }),
      statusCode.internalError
    );
  }
});

familyRoutes.get("/members", async (c) => {
  const session = c.get("session");

  const data = await getUserFamilyIds(session.userId);

  if (!data?.activeFamilyId) {
    return c.json(
      generateErrorResponse({
        code: statusCode.notFound,
        messageCode: `${statusCode.notFound}-family-not-found`,
        fatal: true,
      }),
      statusCode.notFound
    );
  }

  const familyMembers = await getFamilyMembersByFamilyId(data.activeFamilyId);
  return c.json(
    generateSuccessResponse({
      data: familyMembers,
      message: "Family members retrieved successfully",
    })
  );
});

familyRoutes.post("/", async (c) => {
  const session = c.get("session");

  const data = await getUserFamilyIds(session.userId);

  if (data?.headOfFamilyId) {
    return c.json(
      generateErrorResponse({
        code: statusCode.badRequest,
        messageCode: `${statusCode.badRequest}-already-created-1-family`,
        message: "You have already created 1 family",
      }),
      statusCode.badRequest
    );
  }

  /**
   * VALIDATION
   */
  const InitialFamilyInputSchema = object({
    familyHeadName: pipe(string(), minLength(1), maxLength(120)),
    familyName: pipe(string(), minLength(1), maxLength(120)),
    homeAddress: pipe(string(), maxLength(500)),
    postalCode: union([pipe(string(), length(5), regex(/^\d+$/)), literal("")]),
    familyImage: pipe(string(), url(), maxLength(1000)),
  });

  const body = await c.req.json();

  const validatedBody = safeParse(InitialFamilyInputSchema, body);

  if (!validatedBody.success) {
    const error = generateErrorResponse({
      issues: validatedBody.issues,
      code: statusCode.validationError,
      type: "validation",
    });

    return c.json(error, statusCode.validationError);
  }

  const { familyHeadName, ...rest } = validatedBody.output;

  const family = await createNewFamily({
    familyHeadId: session.userId,
    ...rest,
  });
  await createFamilyMember({
    familyId: family.id,
    userId: session.userId,
    role: "FATHER",
    name: familyHeadName,
  });
  await updateUserActiveFamilyId(session.userId, family.id);

  return c.json(
    generateSuccessResponse({
      message: "Family created successfully",
    })
  );
});
