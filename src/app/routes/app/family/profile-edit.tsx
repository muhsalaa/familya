import { AppLayout } from '@/components/layouts/app-layout';
import { FamilyProfileForm } from '@/features/family/components/family-profile-form';

export default function ProfileEditRoute() {
  return (
    <AppLayout title="Rubah Profil">
      <FamilyProfileForm />
    </AppLayout>
  );
}
