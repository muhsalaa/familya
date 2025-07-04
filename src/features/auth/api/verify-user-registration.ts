import { MutationFunction, useMutation } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { MutationConfig } from '@/lib/react-query';

export const verifyUserRegistration: MutationFunction<
  {
    status:
      | 'SUCCESS_REJECT_FAMILY'
      | 'SUCCESS_JOIN_FAMILY'
      | 'SUCCESS_REGISTER';
    familyName?: string;
  },
  { token: string; acceptance: boolean }
> = async ({ token, acceptance }) => {
  return api.post('/auth/register', { token, acceptance });
};

export const useVerifyUserRegistration = (
  mutationConfig?: MutationConfig<typeof verifyUserRegistration>,
) => {
  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    mutationFn: verifyUserRegistration,
    onSuccess: (...args) => {
      onSuccess?.(...args);
    },
    ...restConfig,
  });
};
