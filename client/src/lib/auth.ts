import { magicLinkClient } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/react';

import { env } from '@/config/env';

export const { signIn, signUp, signOut, useSession, magicLink, getSession } =
  createAuthClient({
    baseURL: env.BETTER_AUTH_URL,
    plugins: [magicLinkClient()],
  });

export const verifyToken = async (token: string) => {
  return await magicLink.verify({ query: { token } });
};
