import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

import { NotFound } from '@/components/common/not-found';
import { usePermissions } from '@/hooks/use-permissions';
import { useStore } from '@/lib/store';
import { UserRole } from '@/types/api';

type AppLayoutProps = React.PropsWithChildren & {
  title: string;
  action?: React.ReactNode;
  // roles for action, for cases like a route can be accessed by MOTHER and FATHER
  // but only FATHER allowed to do some actions
  authorizedRolesAction?: ReadonlyArray<UserRole>;
  backUrl?: string;
};

export const AppLayout = ({
  children,
  title,
  action,
  authorizedRolesAction,
  backUrl,
}: AppLayoutProps) => {
  const isLoadingUser = useStore((state) => state.isLoadingUser);
  const role = useStore((state) => state.roleInFamily);

  const { checkRolesPermissionAccess, checkRolesPermissionAction } =
    usePermissions(role);

  if (isLoadingUser) {
    return (
      <div className="p-4 max-w-5xl">
        <div className="bg-loading w-full h-12 rounded animate-pulse mb-6"></div>
        <div className="bg-loading w-full h-[10vh] rounded animate-pulse mb-6"></div>
        <div className="bg-loading w-full h-[20vh] rounded animate-pulse"></div>
      </div>
    );
  }

  const isAuthorized = checkRolesPermissionAccess();

  if (!isAuthorized) {
    return <NotFound />;
  }

  const isAuthorizedAction = checkRolesPermissionAction(authorizedRolesAction);

  return (
    <div className="p-4 max-w-[1280px]">
      <div className="flex items-center justify-between gap-4 w-full mb-4">
        <div className="flex items-center gap-2">
          {backUrl && (
            <Link to={backUrl}>
              <ArrowLeft className="h-5 w-5" />
            </Link>
          )}
          <h1 className="text-2xl font-bold">{title}</h1>
        </div>
        {action && isAuthorizedAction ? action : null}
      </div>
      {children}
    </div>
  );
};
