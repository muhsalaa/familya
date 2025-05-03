import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { magicLink } from "better-auth/plugins";
import { createAuthMiddleware, APIError } from "better-auth/api";

import { db } from "./db";
import { resend } from "./email-client";
import { user, session, account, verification } from "./db/schema";
import { devAndProd } from "../utils/dev-and-prod";
import { EMAIL_PROVIDER_WHITELIST } from "../configs/auth";
import {
  checkUserInvitation,
  createNewUserFamilyMember,
} from "@/services/family-member";
import { createNewFamily } from "@/services/family";
import { updateUser } from "@/services/user";
import { Context } from "vm";
import { Next } from "hono";

export const auth = betterAuth({
  trustedOrigins: devAndProd(
    [
      "http://localhost:3000",
      "http://localhost:5173",
      "http://localhost:4173",
      "http://localhost:4000",
    ],
    ["https://familya.id"]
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
    enabled: true,
    autoSignIn: false,
    requireEmailVerification: false,
  },
  plugins: [
    magicLink({
      sendMagicLink: async ({ email, token, url: originalUrl }, request) => {
        if (email === "test@gmail.com") {
          return;
        }

        const requestUrl = new URL(originalUrl);
        const callbackURL = new URLSearchParams(requestUrl.search).get(
          "callbackURL"
        );
        const url =
          process.env.CLIENT_BASE_URL +
          `/auth/verify?token=${token}${callbackURL ? `&callbackURL=${callbackURL}` : ""}`;

        const { data, error } = await resend.emails.send({
          from: "Familya <auth@mail.lorongwaktu.xyz>",
          to: email,
          subject: "Familya sign in magic link",
          html: `Click the link to login into your account: ${url}`,
        });
      },
      disableSignUp: true,
    }),
  ],
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path.startsWith("/sign-up")) {
        const email = ctx.body?.email;

        // only allows some email provider
        if (!EMAIL_PROVIDER_WHITELIST.includes(email?.split("@")![1])) {
          throw new APIError("BAD_REQUEST", {
            message: `Email provider ${email?.split("@")![1] || "???"} is not allowed list, please use another email provider`,
          });
        }
      }
    }),
    after: createAuthMiddleware(async (ctx) => {
      if (ctx.path.startsWith("/sign-up")) {
        // returned data from before hook, might contain successful sign up data
        const returned = ctx.context.returned as
          | { user: { id: string; name: string; email: string } }
          | undefined;

        // check if user successfully signed up
        if (returned?.user?.id) {
          const { id, name } = returned.user;

          // ! TODO -> implement invitation later
          // check if user is invited as a member of a family
          const isInvitedMember = false; // await checkUserInvitation(email);

          if (isInvitedMember) {
            return;
          } else {
            const family = await createNewFamily(id, name.split(" ").at(-1)!);

            await createNewUserFamilyMember(family.id, id);
            await updateUser(id, {
              activeFamilyId: family.id, // set current active family
            });
          }
        }
      }
    }),
  },
  // advanced: {
  //   crossSubDomainCookies: {
  //     enabled: true,
  //   },
  // },
});

export type UserType = typeof auth.$Infer.Session.user | null;
export type SessionType = typeof auth.$Infer.Session.session | null;
export type SaveSessionType = typeof auth.$Infer.Session.session;
