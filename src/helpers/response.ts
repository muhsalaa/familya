import { locale } from "@/configs/locale";
import { statusCode } from "@/configs/reqres";

export const generateErrorResponse = ({
  issues,
  code = statusCode.internalError,
  message,
  customMeta,
  lang = "en",
  fatal,
}: {
  issues?: Record<string, [string, ...string[]] | undefined>;
  code?: number;
  message?: string;
  customMeta?: Record<string, any>;
  lang?: "en" | "id";
  fatal?: boolean;
}) => {
  const error = {
    message: message || locale[lang][code as keyof (typeof locale)["en"]],
    success: false,
    code,
    details: issues
      ? Object.entries(issues).map(([key, value]) => ({
          field: key,
          error: value?.[0],
        }))
      : [],
    meta: {
      timestamp: new Date().toISOString(),
      documentationUrl: "",
      fatal,
      lang,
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
