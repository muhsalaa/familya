import { useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { queryKeys } from '@/lib/react-query';
import { IUser, ApiResponse } from '@/types/api';

export const getUser = (): Promise<ApiResponse<IUser>> => {
  return api.get('/user');
};

export const useGetUser = () => {
  return useQuery({
    queryKey: queryKeys.getUser(),
    queryFn: getUser,
    retry: false,
    staleTime: Infinity,
  });
};
