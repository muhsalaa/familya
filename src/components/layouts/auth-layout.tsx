import { Navigate } from 'react-router';

import FamilyaIcon from '@/assets/images/logo-familya.svg?react';
import { paths } from '@/config/paths';
import { useSession } from '@/lib/auth';

export function AuthLayout({ children }: { children: React.ReactNode }) {
  const session = useSession();

  if (session.data) {
    return <Navigate to={paths.app.dashboard.getHref()} replace />;
  }

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <div className="flex items-center gap-2 self-center">
            <div className="flex h-10 w-10 items-center justify-center">
              <FamilyaIcon />
            </div>
            <p className="font-jomhur text-6xl leading-none -mb-3.5">familya</p>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </div>
      <div className="relative hidden bg-muted lg:block">
        <img
          src="/auth-hero.jpg"
          alt="hero of auth page"
          className="absolute inset-0 h-full w-full object-cover grayscale"
        />
      </div>
    </div>
  );
}
