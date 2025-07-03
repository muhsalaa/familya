import type { BaseIssue } from "valibot";
import { statusCode } from "@/configs/reqres";
import { snakeToCamel } from "@/utils/converter";

export type ValidationError = BaseIssue<unknown>;

export const defaultErrorMessage = {
  404: "Page not found",
  401: "Invalid credentials",
  403: "You don't have permission to access this resource",
  400: "Bad request, please check your request body",
  500: "Something went wrong on our side, please try again later",
  422: "There was a problem with the data you sent, please try again",
  200: "Success",
};

export const generateErrorResponse = ({
  issues,
  code = statusCode.internalError,
  messageCode,
  message = defaultErrorMessage[code as keyof typeof defaultErrorMessage],
  customMeta,
  fatal,
  type,
  errorArgs,
}: {
  issues?: ValidationError[];
  code?: number;
  messageCode?: string;
  message?: string;
  customMeta?: Record<string, unknown>;
  fatal?: boolean;
  type?: string;
  errorArgs?: Record<string, unknown>;
}) => {
  const error = {
    message,
    messageCode: (messageCode || code).toString(),
    errorArgs,
    success: false,
    code,
    details: issues?.map((issue) => {
      return {
        field: issue.path?.[0]?.key,
        type: snakeToCamel(issue.type),
        kind: issue.kind,
        message: issue.message,
        expected: issue.expected,
        received: issue.received,
        requirement: issue.requirement,
      };
    }),
    meta: {
      timestamp: new Date().toISOString(),
      documentationUrl: "",
      fatal,
      type,
      ...customMeta,
    },
  };

  return error;
};

export const generateSuccessResponse = <T>({
  message,
  code = statusCode.success,
  customMeta,
  data,
  pagination,
}: {
  message?: string;
  code?: number;
  customMeta?: Record<string, unknown>;
  data?: T;
  pagination?: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
  };
}) => {
  const success = {
    message,
    success: true,
    code,
    meta: {
      timestamp: new Date().toISOString(),
      documentationUrl: "",
      pagination,
      ...customMeta,
    },
    data,
  };

  return success;
};
