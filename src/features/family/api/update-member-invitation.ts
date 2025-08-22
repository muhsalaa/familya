import {
  MutationFunction,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { MutationConfig, queryKeys } from '@/lib/react-query';

export const updateMemberInvitation: MutationFunction<void, string> = async (
  familyId,
) => {
  return api.put('/family/members/reinvite/' + familyId);
};

export const useUpdateMemberInvitation = (
  mutationConfig?: MutationConfig<typeof updateMemberInvitation>,
) => {
  const queryClient = useQueryClient();

  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    mutationFn: updateMemberInvitation,
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.getFamilyMembers() });
      onSuccess?.(...args);
    },
    ...restConfig,
  });
};
