import { UseMutationOptions, DefaultOptions } from '@tanstack/react-query';

import { ApiError } from '@/types/api';

export const queryConfig = {
  queries: {
    refetchOnWindowFocus: false,
    retry: 2,
    staleTime: 1000 * 60,
  },
} satisfies DefaultOptions;

export type ApiFnReturnType<FnType extends (...args: any) => Promise<any>> =
  Awaited<ReturnType<FnType>>;

export type QueryConfig<T extends (...args: any[]) => any> = Omit<
  ReturnType<T>,
  'queryKey' | 'queryFn'
>;

export type MutationConfig<
  MutationFnType extends (...args: any) => Promise<any>,
> = UseMutationOptions<
  ApiFnReturnType<MutationFnType>,
  Error & ApiError,
  Parameters<MutationFnType>[0]
>;

export const queryKeys = {
  user: ['user'],
  family: ['family'],
  getUser: () => [...queryKeys.user, 'get-user'],
  getFamilyMembers: () => [...queryKeys.family, 'get-family-members'],
};
