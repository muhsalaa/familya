import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { QueryConfig, queryKeys } from '@/lib/react-query';
import { IUser } from '@/types/api';

export const getUser = (): Promise<IUser> => {
  return api.get('/user');
};

export const updateUser = (user: Partial<IUser>): Promise<IUser> => {
  return api.put('/user', user);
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

export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.getUser() });
    },
  });
};
