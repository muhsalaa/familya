import { useTranslation } from 'react-i18next';
import { Navigate } from 'react-router';

import FamilyaIcon from '@/assets/images/familya-logo.svg?react';
import { paths } from '@/config/paths';
import { useSession } from '@/lib/auth';

export function AuthLayout({ children }: React.PropsWithChildren) {
  const session = useSession();
  const { t } = useTranslation();

  if (session.data) {
    return <Navigate to={paths.app.dashboard.getHref()} replace />;
  }

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <div className="flex items-center gap-2 self-center">
            <div className="flex aspect-square size-12 items-center justify-center rounded-lg">
              <FamilyaIcon />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-roboto font-medium text-lg leading-none">
                Familya
              </span>
              <span className="text-sm text-muted-foreground">
                {t('general.family-management')}
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </div>
      <div className="hidden bg-muted lg:block">
        <img
          src="/auth-hero.jpg"
          alt="hero of auth page"
          className="h-full w-full object-cover grayscale"
        />
      </div>
    </div>
  );
}
