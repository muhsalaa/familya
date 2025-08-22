import { Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { AppLayout } from '@/components/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { paths } from '@/config/paths';
import { actionPermissions, actions } from '@/config/permissions';
import { FamilyMemberList } from '@/features/family/components/member/family-member-list';

export default function MemberRoute() {
  const { t } = useTranslation();
  return (
    <AppLayout
      title={t(paths.app.family.member.root.name)}
      action={
        <Link to={paths.app.family.member.add.getHref()}>
          <Button variant="ghost">
            <Plus className="h-4 w-4" />
            {t(paths.app.family.member.add.name)}
          </Button>
        </Link>
      }
      authorizedRolesAction={actionPermissions[actions.addFamilyMember]}
    >
      <FamilyMemberList />
    </AppLayout>
  );
}
