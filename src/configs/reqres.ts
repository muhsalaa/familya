export const errorType = {
  validationError: "VALIDATION_ERROR",
  internalError: "INTERNAL_ERROR",
} as const;

export const statusCode = {
  notFound: 404,
  unauthorized: 401,
  forbidden: 403,
  badRequest: 400,
  internalError: 500,
  validationError: 400,
  success: 200,
  created: 201,
} as const;

export const errorConfigs = {
  // general
  validationError: {
    message: "Invalid request payload",
    messageCode: `${statusCode.validationError}-0001`,
    type: errorType.validationError,
    code: statusCode.validationError,
  },
  internalError: {
    message: "Internal server error",
    messageCode: `${statusCode.internalError}-0001`,
    type: errorType.internalError,
    code: statusCode.internalError,
  },
  // sepcific cases
};
