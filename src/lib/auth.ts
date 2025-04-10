import { magicLinkClient } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/react';
import { z } from 'zod';

import { env } from '@/config/env';

export const loginInputSchema = z.object({
  email: z.string().min(1, 'Required').email('Invalid email'),
});
export const registerInputSchema = z.object({
  email: z.string().min(1, 'Required').email('Invalid email'),
  name: z.string().min(1, 'Required'),
});

export type LoginInput = z.infer<typeof loginInputSchema>;
export type RegisterInput = z.infer<typeof registerInputSchema>;

export const { signIn, signUp, signOut, useSession, magicLink, getSession } =
  createAuthClient({
    baseURL: env.BETTER_AUTH_URL, // the base url of your auth server
    plugins: [magicLinkClient()],
  });

export const verifyToken = async (token: string) => {
  return await magicLink.verify({ query: { token } });
};
