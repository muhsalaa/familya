import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { magicLink } from "better-auth/plugins";
import { devAndProd } from "../utils/dev-and-prod";
import { db } from "./db";
import { account, session, user, verification } from "./db/schema";
import { sendEmail } from "./email-client";
import { translateManually } from "@/utils/language";
import { checkEmailProvider } from "@/helpers/email";
import { statusCode } from "@/configs/reqres";
import { APP_CONSTANTS } from "@/configs/constants";

// auth.$context.then((ctx) => {
//   console.log(ctx);
// });

export const auth = betterAuth({
  trustedOrigins: devAndProd(
    [
      "http://localhost:3000",
      "http://localhost:5173",
      "http://localhost:4173",
      "http://localhost:4000",
    ],
    ["https://rumah.familya.id"]
  ),
  advanced: {
    database: {
      // let database (postgres) generate id https://www.better-auth.com/docs/concepts/database#id-generation
      generateId: false,
    },
  },
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      user,
      session,
      account,
      verification,
    },
  }),
  emailAndPassword: {
    enabled: false,
    autoSignIn: false,
    requireEmailVerification: false,
  },
  rateLimit: {
    enabled: true,
    customRules: {
      "/sign-in/magic-link": {
        window: APP_CONSTANTS.AUTH_RATE_LIMIT_WINDOW_SECONDS,
        max: APP_CONSTANTS.AUTH_RATE_LIMIT_MAX_REQUESTS,
      },
    },
  },
  plugins: [
    magicLink({
      sendMagicLink: async ({ email, token, url: originalUrl }, request) => {
        const cookieString = request?.headers?.get("cookie");
        const cookiesMap = new Bun.CookieMap(cookieString || "");
        const lang = (cookiesMap.get("language") || "id") as "id" | "en";

        if (email === APP_CONSTANTS.TEST_EMAIL) {
          return;
        }

        const requestUrl = new URL(originalUrl);
        const callbackURL = new URLSearchParams(requestUrl.search).get(
          "callbackURL"
        );
        const url =
          process.env.CLIENT_BASE_URL +
          `/auth/verify?token=${token}${callbackURL ? `&callbackURL=${callbackURL}` : ""}`;

        await sendEmail({
          to: email,
          subject: translateManually({
            lang,
            en: "Familya sign in magic link",
            id: "Link untuk masuk ke Familya",
          }),
          html: translateManually({
            lang,
            en: `Click the link to login into your account: ${url}`,
            id: `Klik link ini untuk masuk ke Familya: ${url}`,
          }),
        });
      },
      disableSignUp: false,
      expiresIn: APP_CONSTANTS.AUTH_TOKEN_EXPIRY_SECONDS,
    }),
  ],
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path.startsWith("/sign-in")) {
        const email = ctx.body?.email;
        const { provider, allowed } = checkEmailProvider(email);

        // only allows some email provider
        if (!allowed) {
          throw new APIError("BAD_REQUEST", {
            messageCode: `${statusCode.badRequest}-invalid-email-provider`,
            details: [{ field: provider }],
            message: `Email provider ${provider || "???"} is not allowed list, please use another email provider.`,
          });
        }
      }
    }),
    // after: createAuthMiddleware(async (ctx) => {
    // }),
  },
});

export type UserType = typeof auth.$Infer.Session.user | null;
export type SessionType = typeof auth.$Infer.Session.session | null;
export type SaveSessionType = typeof auth.$Infer.Session.session;
