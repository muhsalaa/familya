import FamilyaIcon from '@/assets/images/familya-logo.svg?react';
import { AppLayout } from '@/components/layouts/app-layout';

export default function DashboardRoute() {
  return (
    <AppLayout title="Beranda">
      <FamilyaIcon className="w-48 h-48" />
    </AppLayout>
  );
}
