import { Hono } from "hono";
import { authService, registerUserToFamily } from "../services/auth";

import {
  generateErrorResponse,
  generateSuccessResponse,
} from "@/helpers/response";
import { statusCode } from "@/configs/reqres";

const authRoutes = new Hono();

authRoutes.on("POST", "/register", async (c) => {
  const body = await c.req.json();
  const token = body.token;
  const acceptance = body.acceptance;

  if (!token) {
    return c.json(
      generateErrorResponse({
        code: statusCode.badRequest,
      }),
      statusCode.badRequest
    );
  }

  try {
    const result = await registerUserToFamily({ token, acceptance });

    return c.json(
      generateSuccessResponse({
        message: "register family success",
        data: result,
      }),
      statusCode.success
    );
  } catch (error) {
    console.error(error);

    if (error instanceof Error) {
      let messageCode = "";

      if (error.message === "TOKEN_EXPIRED") {
        messageCode = `${statusCode.badRequest}-token-expired`;
      }

      if (error.message === "INVALID_TOKEN") {
        messageCode = `${statusCode.badRequest}-invalid-token`;
      }

      if (error.message === "FAMILY_MEMBER_NOT_FOUND") {
        messageCode = `${statusCode.badRequest}-family-member-not-found`;
      }

      return c.json(
        generateErrorResponse({
          code: statusCode.badRequest,
          messageCode,
        }),
        statusCode.badRequest
      );
    }

    return c.json(
      generateErrorResponse({
        code: statusCode.internalError,
      }),
      statusCode.internalError
    );
  }
});

authRoutes.on(["POST", "GET"], "/*", authService);

export { authRoutes };
