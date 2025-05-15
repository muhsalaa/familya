import { Edit } from 'lucide-react';
import { Link } from 'react-router';

import { AppLayout } from '@/components/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { paths } from '@/config/paths';
import { FamilyDisplay } from '@/features/family/components/family-display';
import { useUser } from '@/hooks/use-user';

export default function ProfileRoute() {
  const { userData } = useUser();

  return (
    <AppLayout
      title="Profil"
      action={
        userData.isFamilyHead && (
          <Link to={paths.app.family.profile.edit.getHref()}>
            <Button variant="ghost">
              <Edit className="h-4 w-4" />
              Rubah
            </Button>
          </Link>
        )
      }
    >
      <FamilyDisplay />
    </AppLayout>
  );
}
