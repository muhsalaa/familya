import { useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { QueryConfig, queryKeys } from '@/lib/react-query';
import { User } from '@/types/api';

export const getUser = (): Promise<User> => {
  return api.get('/user/with-family');
};

export const useGetUser = ({
  queryConfig,
}: {
  queryConfig?: QueryConfig<typeof getUser>;
} = {}) => {
  return useQuery({
    queryKey: queryKeys.withFamily(),
    queryFn: getUser,
    retry: 2,
    staleTime: Infinity,
    ...queryConfig,
  });
};
