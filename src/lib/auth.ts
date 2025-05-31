import { magicLinkClient } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/react';
import { string, object, email, pipe, minLength, InferOutput } from 'valibot';

import { env } from '@/config/env';

export const loginInputSchema = object({
  email: pipe(string(), email('Invalid email')),
});
export const registerInputSchema = object({
  email: pipe(string(), email('Invalid email')),
  name: pipe(string(), minLength(3, 'Name must be at least 3 characters long')),
});

export type LoginInput = InferOutput<typeof loginInputSchema>;
export type RegisterInput = InferOutput<typeof registerInputSchema>;

export const { signIn, signUp, signOut, useSession, magicLink, getSession } =
  createAuthClient({
    baseURL: env.BETTER_AUTH_URL, // the base url of your auth server
    plugins: [magicLinkClient()],
  });

export const verifyToken = async (token: string) => {
  return await magicLink.verify({ query: { token } });
};
