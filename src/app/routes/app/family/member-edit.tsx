import { useTranslation } from 'react-i18next';

import { AppLayout } from '@/components/layouts/app-layout';
import { paths } from '@/config/paths';
import { FamilyMemberEdit } from '@/features/family/components/member/family-member-edit';

export default function MemberEditRoute() {
  const { t } = useTranslation();

  return (
    <AppLayout
      title={t(paths.app.family.member.edit.name)}
      backUrl={paths.app.family.member.root.getHref()}
    >
      <FamilyMemberEdit />
    </AppLayout>
  );
}
