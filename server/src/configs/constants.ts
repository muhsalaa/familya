export const APP_CONSTANTS = {
  // Family member invitation settings
  MAX_PENDING_INVITATIONS: 4,
  MAX_REINVITE_COUNT: 2,
  INVITATION_EXPIRY_HOURS: 48,

  // Auth rate limiting
  AUTH_RATE_LIMIT_WINDOW_SECONDS: 120,
  AUTH_RATE_LIMIT_MAX_REQUESTS: 1,
  AUTH_TOKEN_EXPIRY_SECONDS: 6000,

  // Email settings
  EMAIL_FROM: `Familya <auth@${process.env.MAIL_SENDER}>`,

  // Test email for development
  TEST_EMAIL: "test@proton.me",

  // API base path
  API_BASE_PATH: "/api",

  // Language settings
  DEFAULT_LANGUAGE: "id" as const,
  SUPPORTED_LANGUAGES: ["id", "en"] as const,

  // Validation limits
  VALIDATION_LIMITS: {
    NAME_MIN_LENGTH: 1,
    NAME_MAX_LENGTH: 120,
    PHONE_MIN_LENGTH: 9,
    PHONE_MAX_LENGTH: 15,
    URL_MAX_LENGTH: 2500,
    VISION_MAX_LENGTH: 500,
    MISSION_MAX_LENGTH: 20000,
    ADDRESS_MAX_LENGTH: 500,
    POSTAL_CODE_LENGTH: 5,
    IMPORTANT_NUMBER_TITLE_MAX_LENGTH: 120,
    IMPORTANT_NUMBER_DESC_MAX_LENGTH: 200,
    IMPORTANT_NUMBERS_MAX_COUNT: 12,
  },

  // Phone number validation
  PHONE_REGEX: /^628\d{6,12}$/,
  POSTAL_CODE_REGEX: /^\d+$/,
} as const;
