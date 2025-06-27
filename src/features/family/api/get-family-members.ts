import { useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import { queryKeys } from '@/lib/react-query';
import { IFamilyMember, ApiResponse } from '@/types/api';

export const getFamilyMembers = (): Promise<
  ApiResponse<Omit<IFamilyMember, 'family'>[]>
> => {
  return api.get('/family/members');
};

export const useGetFamilyMembers = ({ familyId }: { familyId: string }) => {
  return useQuery({
    queryKey: [...queryKeys.getFamilyMembers(), familyId],
    queryFn: getFamilyMembers,
    select: (data) => ({
      ...data,
      data: data.data.sort((a, b) => {
        // Define role priority
        const rolePriority = {
          FATHER: 0,
          MOTHER: 1,
          CHILDREN: 2,
        };

        // Get priority for each role, defaulting to highest number for unknown roles
        const priorityA =
          rolePriority[a.role as keyof typeof rolePriority] ?? 999;
        const priorityB =
          rolePriority[b.role as keyof typeof rolePriority] ?? 999;

        return priorityA - priorityB;
      }),
    }),
  });
};
