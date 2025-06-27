import { useTranslation } from 'react-i18next';

import { AppLayout } from '@/components/layouts/app-layout';
import { paths } from '@/config/paths';
import { FamilyCreate } from '@/features/family/components/create/family-create';

export default function CreateRoute() {
  const { t } = useTranslation();

  return (
    <AppLayout
      title={t(paths.app.family.create.name)}
      noFamily
      description={t('family.create-family-desc')}
    >
      <FamilyCreate />
    </AppLayout>
  );
}
