import {
  MutationFunction,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { MutationConfig, queryKeys } from '@/lib/react-query';
import { IFamily } from '@/types/api';

export const createFamily: MutationFunction<IFamily, Partial<IFamily>> = async (
  family,
) => {
  return api.post('/family', family);
};

export const useCreateFamily = (
  mutationConfig?: MutationConfig<typeof createFamily>,
) => {
  const queryClient = useQueryClient();

  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    mutationFn: createFamily,
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.getUser() });
      onSuccess?.(...args);
    },
    ...restConfig,
  });
};
