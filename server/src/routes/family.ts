import { Hono } from "hono";
import { safeParse } from "valibot";

import { statusCode } from "@/configs/reqres";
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
  createFamilyMemberInvitation,
  deleteFamilyMember,
  getFamilyMembersByFamilyId,
  reinviteFamilyMember,
} from "@/services/family-member";
import { getUserFamilyIds, updateUserActiveFamilyId } from "@/services/user";
import { trimData } from "@/utils/data";
import {
  InvitationStatus,
  MemberRole,
  MemberStatus,
} from "@/entity/family-member";
import {
  FamilyMemberInputSchema,
  FamilyInputSchema,
  InitialFamilyInputSchema,
} from "@/schema/family";
import { checkEmailProvider } from "@/helpers/email";

export const familyRoutes = new Hono<{
  Variables: {
    user: UserType;
    session: SaveSessionType;
  };
}>().use(routeGuard);

familyRoutes.put("/", async (c) => {
  const session = c.get("session");

  /**
   * AUTHORIZATION
   */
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

  const familyId = data.activeFamilyId;
  const authorized = await authorizeUser({
    roles: [MemberRole.FATHER],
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
   * PROCESSING
   */
  try {
    await updateFamilyData(familyId, cleanedData);
    return c.json(
      generateSuccessResponse({ message: "Family updated successfully" }),
      statusCode.success
    );
  } catch (error) {
    console.error(error);
    return c.json(
      generateErrorResponse({
        code: statusCode.internalError,
      }),
      statusCode.internalError
    );
  }
});

familyRoutes.post("/", async (c) => {
  const session = c.get("session");

  /**
   * AUTHORIZATION
   */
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

  /**
   * CLEANING
   */
  const cleanedData = trimData(validatedBody.output);

  /**
   * PROCESSING
   */
  const { familyHeadName, ...rest } = cleanedData;

  try {
    const family = await createNewFamily({
      familyHeadId: session.userId,
      ...rest,
    });
    const familyId = family?.id as string;
    await createFamilyMember({
      familyId,
      userId: session.userId,
      role: MemberRole.FATHER,
      name: familyHeadName,
      invitationStatus: InvitationStatus.ACCEPTED,
      memberStatus: MemberStatus.ACTIVE,
      invitationExpiry: undefined,
      invitationEmail: data?.email,
    });
    await updateUserActiveFamilyId(session.userId, familyId);

    return c.json(
      generateSuccessResponse({
        message: "Family created successfully",
      })
    );
  } catch (error) {
    console.error(error);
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

familyRoutes.post("/members", async (c) => {
  const session = c.get("session");
  const lang = c.get("language");

  /**
   * AUTHORIZATION
   */

  // check if user has active family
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

  const familyId = data.activeFamilyId;

  // check if user is father of the family
  const authorized = await authorizeUser({
    roles: [MemberRole.FATHER],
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
  const body = await c.req.json();
  const validatedBody = safeParse(FamilyMemberInputSchema, body);

  if (!validatedBody.success) {
    return c.json(
      generateErrorResponse({
        issues: validatedBody.issues,
        code: statusCode.validationError,
        type: "validation",
      }),
      statusCode.validationError
    );
  }

  const { provider, allowed } = checkEmailProvider(validatedBody.output.email);

  // only allows some email provider
  if (!allowed) {
    return c.json(
      generateErrorResponse({
        code: statusCode.badRequest,
        messageCode: `${statusCode.badRequest}-invalid-email-provider`,
        message: `Email provider ${provider || "???"} is not allowed list, please use another email provider.`,
        errorArgs: {
          arg1: provider,
        },
      }),
      statusCode.badRequest
    );
  }

  /**
   * CLEANING
   */
  const cleanedData = trimData(validatedBody.output);

  /**
   * PROCESSING
   */
  try {
    await createFamilyMemberInvitation(
      familyId,
      cleanedData,
      lang as "id" | "en"
    );

    return c.json(
      generateSuccessResponse({
        message: "Family member invitation sent successfully",
      }),
      statusCode.success
    );
  } catch (error) {
    console.error(error);

    if (error instanceof Error) {
      if (error.message === "FAMILY_MEMBER_INVITATION_LIMIT_REACHED") {
        return c.json(
          generateErrorResponse({
            code: statusCode.badRequest,
            messageCode: `${statusCode.badRequest}-family-member-invitation-limit-reached`,
          }),
          statusCode.badRequest
        );
      }

      if (error.message === "EMAIL_ALREADY_INVITED") {
        return c.json(
          generateErrorResponse({
            code: statusCode.badRequest,
            messageCode: `${statusCode.badRequest}-email-already-invited`,
            errorArgs: {
              arg1: cleanedData.email,
            },
          }),
          statusCode.badRequest
        );
      }
    }

    return c.json(
      generateErrorResponse({
        code: statusCode.internalError,
      }),
      statusCode.internalError
    );
  }
});

familyRoutes.put("/members/reinvite/:id", async (c) => {
  const session = c.get("session");
  const familyMemberId = c.req.param("id");
  const lang = c.get("language");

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

  const familyId = data.activeFamilyId;

  const authorized = await authorizeUser({
    roles: [MemberRole.FATHER],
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

  try {
    await reinviteFamilyMember(familyId, lang as "id" | "en", familyMemberId);
    return c.json(
      generateSuccessResponse({
        message: "Family member reinvited successfully",
      }),
      statusCode.success
    );
  } catch (error) {
    console.error(error);

    if (error instanceof Error) {
      if (error.message === "FAMILY_MEMBER_NOT_FOUND") {
        return c.json(
          generateErrorResponse({
            code: statusCode.notFound,
            messageCode: `${statusCode.notFound}-family-member-not-found`,
          }),
          statusCode.notFound
        );
      }

      if (error.message === "REINVITE_LIMIT_REACHED") {
        return c.json(
          generateErrorResponse({
            code: statusCode.badRequest,
            messageCode: `${statusCode.badRequest}-reinvite-limit-reached`,
          }),
          statusCode.badRequest
        );
      }

      if (error.message === "FAMILY_MEMBER_NOT_PENDING") {
        return c.json(
          generateErrorResponse({
            code: statusCode.badRequest,
            messageCode: `${statusCode.badRequest}-family-member-not-pending`,
          }),
          statusCode.badRequest
        );
      }
    }

    return c.json(
      generateErrorResponse({
        code: statusCode.internalError,
      }),
      statusCode.internalError
    );
  }
});

familyRoutes.delete("/members/:id", async (c) => {
  const session = c.get("session");

  /**
   * AUTHORIZATION
   */

  // check if user has active family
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

  const familyId = data.activeFamilyId;

  // check if user is father of the family
  const authorized = await authorizeUser({
    roles: [MemberRole.FATHER],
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

  const familyMemberId = c.req.param("id");

  try {
    await deleteFamilyMember(familyMemberId);
    return c.json(
      generateSuccessResponse({
        message: "Family member deleted successfully",
      }),
      statusCode.success
    );
  } catch (error) {
    console.error(error);

    return c.json(
      generateErrorResponse({
        code: statusCode.internalError,
      }),
      statusCode.internalError
    );
  }
});
