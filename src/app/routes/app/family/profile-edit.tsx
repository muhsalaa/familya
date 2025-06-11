import { AppLayout } from '@/components/layouts/app-layout';
import { paths } from '@/config/paths';
import { FamilyProfileForm } from '@/features/family/components/family-profile-form';

export default function ProfileEditRoute() {
  return (
    <AppLayout
      title="Rubah Data"
      backUrl={paths.app.family.profile.root.getHref()}
    >
      <FamilyProfileForm />
    </AppLayout>
  );
}
