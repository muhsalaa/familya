import { useSearchParams } from 'react-router';

import { AppContentLoader } from '@/components/common/app-loader';
import { useGetFamilyMembers } from '@/features/family/api/get-family-members';
import { useStore } from '@/lib/store';

export const FamilyMemberEdit = () => {
  const [searchParams] = useSearchParams();

  const id = searchParams.get('id');

  const activeFamilyId = useStore((state) => state.activeFamilyId);
  const { data: response, isLoading } = useGetFamilyMembers({
    familyId: activeFamilyId,
  });

  if (isLoading) {
    return <AppContentLoader />;
  }

  const member = response?.data?.find((member) => member.id === id);

  if (!member) {
    return <div>Member not found</div>;
  }

  return (
    <div>
      FamilyMemberEdit {id}{' '}
      <div className="mt-10">
        {new Date(member.invitationExpiry) < new Date() && <div>Expired</div>}
        <pre>{JSON.stringify(member, null, 2)}</pre>
      </div>
    </div>
  );
};
