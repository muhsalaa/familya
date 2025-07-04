import {
  MutationFunction,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { MutationConfig, queryKeys } from '@/lib/react-query';
import { IFamilyMember } from '@/types/api';

export const createFamilyMember: MutationFunction<
  IFamilyMember,
  Partial<IFamilyMember>
> = async (familyMember) => {
  return api.post('/family/members', familyMember);
};

export const useCreateFamilyMember = (
  mutationConfig?: MutationConfig<typeof createFamilyMember>,
) => {
  const queryClient = useQueryClient();

  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    mutationFn: createFamilyMember,
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.getFamilyMembers() });
      onSuccess?.(...args);
    },
    ...restConfig,
  });
};
