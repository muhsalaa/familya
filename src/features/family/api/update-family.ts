import {
  MutationFunction,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { MutationConfig, queryKeys } from '@/lib/react-query';
import { IFamily } from '@/types/api';

export const updateFamily: MutationFunction<
  IFamily,
  { familyId: string; family: Partial<IFamily> }
> = async ({ familyId, family }) => {
  return api.put('/family/' + familyId, family);
};

export const useUpdateFamily = (
  mutationConfig?: MutationConfig<typeof updateFamily>,
) => {
  const queryClient = useQueryClient();

  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    mutationFn: updateFamily,
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.getUser() });
      onSuccess?.(...args);
    },
    ...restConfig,
  });
};
