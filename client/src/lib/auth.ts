import { magicLinkClient } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/react';
// import { hcWithType } from 'server/dist/client';

import { env } from '@/config/env';

// const SERVER_URL = env.BETTER_AUTH_URL || 'http://localhost:3000';

// const client = hcWithType(SERVER_URL);

export const { signIn, signUp, signOut, useSession, magicLink, getSession } =
  createAuthClient({
    baseURL: env.BETTER_AUTH_URL,
    plugins: [magicLinkClient()],
  });

export const verifyToken = async (token: string) => {
  return await magicLink.verify({ query: { token } });
};
