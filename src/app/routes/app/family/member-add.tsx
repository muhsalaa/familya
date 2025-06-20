import { useTranslation } from 'react-i18next';

import { AppLayout } from '@/components/layouts/app-layout';
import { paths } from '@/config/paths';
import { FamilyMemberAdd } from '@/features/family/components/member/family-member-add';

export default function MemberAddRoute() {
  const { t } = useTranslation();

  return (
    <AppLayout
      title={t(paths.app.family.member.add.name)}
      backUrl={paths.app.family.member.root.getHref()}
    >
      <FamilyMemberAdd />
    </AppLayout>
  );
}
