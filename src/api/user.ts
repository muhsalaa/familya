import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { queryKeys } from '@/lib/react-query';
import { IUser } from '@/types/api';

export const getUser = (): Promise<IUser> => {
  return api.get('/user');
};

export const updateUserActiveFamily = (familyId: string): Promise<void> => {
  return api.put('/user/change-active-family', { familyId });
};

export const useGetUser = () => {
  return useQuery({
    queryKey: queryKeys.getUser(),
    queryFn: getUser,
    retry: false,
    staleTime: Infinity,
  });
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
