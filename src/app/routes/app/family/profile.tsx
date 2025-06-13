import { Edit } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { AppLayout } from '@/components/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { paths } from '@/config/paths';
import { actionPermissions, actions } from '@/config/permissions';
import { FamilyDisplay } from '@/features/family/components/family-display';

export default function ProfileRoute() {
  const { t } = useTranslation();

  return (
    <AppLayout
      title={t('family.profile')}
      action={
        <Link to={paths.app.family.profile.edit.getHref()}>
          <Button variant="ghost">
            <Edit className="h-4 w-4" />
            {t('general.change')}
          </Button>
        </Link>
      }
      authorizedRolesAction={actionPermissions[actions.editFamily]}
    >
      <FamilyDisplay />
    </AppLayout>
  );
}
