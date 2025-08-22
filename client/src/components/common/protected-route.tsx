import { Navigate, useLocation } from 'react-router';

import { paths } from '@/config/paths';
import { useSession } from '@/lib/auth';

export const ProtectedRoute = ({ children }: React.PropsWithChildren) => {
  const session = useSession();
  const location = useLocation();

  if (!session.data) {
    return (
      <Navigate to={paths.auth.login.getHref(location.pathname)} replace />
    );
  }

  return children;
};
