import { useTranslation } from 'react-i18next';

import { AppLayout } from '@/components/layouts/app-layout';
import { paths } from '@/config/paths';
import { FamilyProfileForm } from '@/features/family/components/family-profile-form';

export default function ProfileEditRoute() {
  const { t } = useTranslation();

  return (
    <AppLayout
      title={t('family.edit-data')}
      backUrl={paths.app.family.profile.root.getHref()}
    >
      <FamilyProfileForm />
    </AppLayout>
  );
}
