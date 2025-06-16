import { locale } from "@/configs/locale";
import { statusCode } from "@/configs/reqres";
import { snakeToCamel } from "@/utils/converter";
import { type BaseIssue } from "valibot";

export type ValidationError = BaseIssue<unknown>;

export const generateErrorResponse = ({
  issues,
  code = statusCode.internalError,
  messageCode,
  message,
  customMeta,
  lang = "en",
  fatal,
  type,
}: {
  issues?: ValidationError[];
  code?: number;
  messageCode?: string;
  message?: string;
  customMeta?: Record<string, any>;
  lang?: "en" | "id";
  fatal?: boolean;
  type?: string;
}) => {
  const error = {
    message: message || locale[lang][code as keyof (typeof locale)["en"]],
    messageCode: (messageCode || code).toString(),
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
      lang,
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
  lang = "en",
}: {
  message?: string;
  code?: number;
  customMeta?: Record<string, any>;
  data?: T;
  pagination?: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
  };
  lang?: "en" | "id";
}) => {
  const success = {
    message,
    success: true,
    code,
    meta: {
      timestamp: new Date().toISOString(),
      documentationUrl: "",
      pagination,
      lang,
      ...customMeta,
    },
    data,
  };

  return success;
};
