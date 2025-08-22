import { useMutation, useQueryClient } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { queryKeys } from '@/lib/react-query';

export const updateUserActiveFamily = (familyId: string): Promise<void> => {
  return api.put('/user/change-active-family', { familyId });
};

export const useUpdateUserActiveFamily = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUserActiveFamily,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.getUser() });
    },
    retry: false,
  });
};
