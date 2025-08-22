import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

import { AppLoader } from '@/components/common/app-loader';
import { NoFamily } from '@/components/common/no-family';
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
  // allow to render without family component
  noFamily?: boolean;
  description?: string;
};

export const AppLayout = ({
  children,
  title,
  action,
  authorizedRolesAction,
  backUrl,
  noFamily,
  description,
}: AppLayoutProps) => {
  const isLoadingUser = useStore((state) => state.isLoadingUser);
  const role = useStore((state) => state.roleInFamily);

  const { checkRolesPermissionAccess, checkRolesPermissionAction } =
    usePermissions(role);

  if (isLoadingUser) {
    return <AppLoader />;
  }

  if (!role && !noFamily) {
    return <NoFamily />;
  }

  const isAuthorized = checkRolesPermissionAccess();

  if (!isAuthorized) {
    return <NotFound />;
  }

  const isAuthorizedAction = checkRolesPermissionAction(authorizedRolesAction);

  return (
    <div className="p-4 max-w-[1280px]">
      <div className="mb-6">
        <div className="flex items-center justify-between gap-4 w-full">
          <div className="flex items-center gap-2">
            {backUrl && (
              <Link to={backUrl}>
                <ArrowLeft className="h-5 w-5" />
              </Link>
            )}
            <div className="text-2xl font-roboto font-bold">{title}</div>
          </div>
          {action && isAuthorizedAction ? action : null}
        </div>
        {description && (
          <div className="mt-2 text-muted-foreground max-w-lg">
            {description}
          </div>
        )}
      </div>
      {children}
    </div>
  );
};
