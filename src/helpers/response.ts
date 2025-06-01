import { errorConfigs, statusCode } from "@/configs/reqres";

export const generateErrorResponse = ({
  issues,
  code = errorConfigs.internalError.code,
  message = errorConfigs.internalError.message,
  type = errorConfigs.internalError.type,
  customMeta,
  messageCode = errorConfigs.internalError.messageCode,
}: {
  issues?: Record<string, [string, ...string[]] | undefined>;
  code?: number;
  message?: string;
  type?: string;
  customMeta?: Record<string, any>;
  messageCode?: string;
}) => {
  const error = {
    message,
    messageCode,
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
      errorType: type,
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
  customMeta?: Record<string, any>;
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
