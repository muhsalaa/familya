import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { QueryConfig, queryKeys } from '@/lib/react-query';
import { IUser } from '@/types/api';

export const getUser = (): Promise<IUser> => {
  return api.get('/user');
};

export const updateUserActiveFamily = (familyId: string): Promise<void> => {
  return api.put('/user/change-active-family', { familyId });
};

export const useGetUser = ({
  queryConfig,
  enabled = true,
}: {
  queryConfig?: QueryConfig<typeof getUser>;
  enabled?: boolean;
} = {}) => {
  return useQuery({
    queryKey: queryKeys.getUser(),
    queryFn: getUser,
    retry: 2,
    staleTime: Infinity,
    enabled,
    ...queryConfig,
  });
};

export const useUpdateUserActiveFamily = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUserActiveFamily,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.getUser() });
    },
    retry: 0,
  });
};
