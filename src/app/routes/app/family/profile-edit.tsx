import { useTranslation } from 'react-i18next';

import { AppLayout } from '@/components/layouts/app-layout';
import { paths } from '@/config/paths';
import { FamilyProfileEdit } from '@/features/family/components/profile/family-profile-edit';

export default function ProfileEditRoute() {
  const { t } = useTranslation();

  return (
    <AppLayout
      title={t(paths.app.family.profile.edit.name)}
      backUrl={paths.app.family.profile.root.getHref()}
    >
      <FamilyProfileEdit />
    </AppLayout>
  );
}
