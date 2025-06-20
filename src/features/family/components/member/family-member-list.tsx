import { Link } from 'react-router';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { paths } from '@/config/paths';
import { useStore } from '@/lib/store';

export const FamilyMemberList = () => {
  const familyMembers = useStore((state) => state.familyMembers);

  return (
    <Card>
      <CardHeader>
        <CardTitle>mantaps</CardTitle>
      </CardHeader>
      <CardContent>
        <Link to={paths.app.family.member.edit.getHref()}>edit ditttt</Link>
        <pre>{JSON.stringify(familyMembers, null, 2)}</pre>
      </CardContent>
    </Card>
  );
};
